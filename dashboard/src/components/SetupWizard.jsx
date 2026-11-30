import { Suspense, lazy, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Modal from './Modal';
import { FormField } from './FormFields';
import { Badge } from './StatusBadge';
import { tip } from './Tooltip';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { ARCHITECT_AGENT_NAME, BUILT_IN_AGENT_NAMES, SAMPLE_MANIFEST, STORAGE_KEYS } from '../utils/constants';
import SecretKindGuide from './SecretKindGuide';
import { MULTILINE_SECRET_KINDS } from '../utils/secretGuides';
import { architectBody, architectFormErrors, blankArchitectForm } from '../utils/architect';
import { enumLabel, enumOptions } from '../utils/enums';
import { enumTip } from '../utils/tips';
import { pathFor } from '../config/navConfig';
import { errorMessage } from '../utils/errors';
import { blankKeeper, keeperErrors, keeperToBody } from '../utils/keepers';
import { useTours } from '../context/TourContext';
import { manifestKindLabel, rememberWizardRun, tenantAgentSummary, writeUserFlag } from '../utils/tours';
import { DASHBOARD_BASE } from '../config/navConfig';

const RESULT_TONE = { Created: 'success', Updated: 'info', Unchanged: 'neutral', Failed: 'danger' };

/**
 * What the sample manifest apply did, in plain words (UXP1-S011): one line per resource with its dashboard kind, its
 * name, and whether it was created, updated, or left unchanged. The raw apply response stays on the Manifests page.
 */
function AppliedSummary({ result, t }) {
  const items = Array.isArray(result?.items) ? result.items : [];
  if (!items.length) return null;
  return (
    <div className="wizard-applied" role="status" data-testid="wizard-applied">
      <div className="form-section-title">{t('wizard.appliedTitle')}</div>
      <ul className="plain-list">
        {items.map((x, i) => (
          <li key={`${x.kind}/${x.name}/${i}`} data-applied-item={`${x.kind}/${x.name}`}>
            {x.result && (
              <>
                <Badge tone={RESULT_TONE[x.result] || 'neutral'} tip={enumTip(t, 'manifestApplyResult', x.result)}>
                  {enumLabel(t, 'manifestApplyResult', x.result)}
                </Badge>{' '}
              </>
            )}
            {manifestKindLabel(t, x.kind)} <code>{x.name}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The fake harness call that ends each sample keeper tick Quiet (UXP2-013): server, tool, and arguments as JSON. */
export function quietTickInvoke(summary) {
  return `garrison,garrison_keeper_complete_tick,${JSON.stringify({ outcome: 'Quiet', summary })}`;
}

/**
 * The deployment the sample keeper runs on (UXP2-013). The fake harness reports a tick only when its script calls
 * garrison_keeper_complete_tick, so the keeper gets its own deployment on builtin/fake whose mcpInvoke parameter makes
 * that call. Its weight is 0, so the agent's ordinary runs keep using the default deployment. An earlier one is reused.
 * When builtin/fake cannot be found, the agent's default deployment is used (its ticks then end Not reported).
 */
export async function keeperDeployment(apiClient, tenantId, agent, deployments, summary) {
  const name = `${agent.name}-keeper`;
  const existing = deployments.find((d) => d.name === name && d.agentId === agent.id);
  if (existing) return existing;
  const fallback = deployments.find((d) => d.name === 'echo-agent-default') || deployments.find((d) => d.agentId === agent.id) || null;
  let fake = null;
  try {
    const builtIns = await apiClient.listBuiltInHarnessProfiles();
    const list = Array.isArray(builtIns) ? builtIns : builtIns?.items || [];
    fake = list.find((p) => p.name === 'builtin/fake') || null;
  } catch {
    fake = null;
  }
  if (!fake) return fallback;
  return apiClient.createDeployment(tenantId, {
    name,
    agentId: agent.id,
    harnessProfileId: fake.id,
    environment: 'dev',
    active: true,
    weight: 0,
    timeoutSeconds: 120,
    parameters: [{ name: 'mcpInvoke', value: quietTickInvoke(summary) }],
    resourceBindings: []
  });
}

// The architect fields come with the studio chunk, loaded only when the Agent Studio step opens.
const ArchitectFields = lazy(() => import('./studio/ArchitectFields'));

const STEPS = ['welcome', 'secret', 'studio', 'manifest', 'keeper', 'invoke'];

/**
 * First-run setup: save a harness secret, give the agent architect a deployment (AD9.5, AD9.9: harness profile,
 * model, and architect prompt; the server gives it managementAccess Drafts), apply a sample manifest, create a first
 * keeper on the sample agent (AA10.8: a mandate on the fake harness deployment that wakes on its own), and test-invoke
 * an agent. Every step but the welcome can be skipped, and the wizard can be relaunched from the sidebar.
 *
 * LP4.8: the last step also offers the Learn page and the Run an agent tour. Skip wizard records, for this person, that
 * they skipped it, so Home shows them one card pointing to Learn (components/tours/HomeLearnCard).
 */
export default function SetupWizard() {
  const { t } = useTranslation();
  const { apiClient, principal } = useAuth();
  const { tenantId, wizardOpen, setWizardOpen } = useApp();
  const tours = useTours();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [secret, setSecret] = useState({ name: 'anthropic-api-key', kind: 'AnthropicApiKey', value: '' });
  const [manifest, setManifest] = useState(SAMPLE_MANIFEST);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('Say hello and describe what you can do.');
  const [architectForm, setArchitectForm] = useState(blankArchitectForm);
  const [architectAgent, setArchitectAgent] = useState(undefined);
  const [architectErrors, setArchitectErrors] = useState({});
  const [architect, setArchitect] = useState(null);
  const [keeperForm, setKeeperForm] = useState(() => ({ name: 'first-keeper', objective: t('wizard.keeper.objectiveDefault') }));
  const [keeperFieldErrors, setKeeperErrors] = useState({});
  const [keeper, setKeeper] = useState(null);
  const [agents, setAgents] = useState(null);

  // UXP2-003: the welcome says what the tenant already has, read when the wizard opens.
  useEffect(() => {
    if (!wizardOpen || !apiClient || !tenantId) return undefined;
    let active = true;
    setAgents(null);
    apiClient
      .listAgents(tenantId, { pageNumber: 1, pageSize: BUILT_IN_AGENT_NAMES.length + 1 })
      .then((r) => active && setAgents(tenantAgentSummary(r)))
      .catch(() => active && setAgents(null));
    return () => {
      active = false;
    };
  }, [wizardOpen, apiClient, tenantId]);

  const close = (dismiss) => {
    if (dismiss) localStorage.setItem(`${STORAGE_KEYS.setupDismissed}:${tenantId}`, 'true');
    setWizardOpen(false);
    setStep(0);
    setResult(null);
  };

  const skipWizard = () => {
    writeUserFlag(STORAGE_KEYS.setupSkipped, principal, tenantId, true);
    close(true);
  };

  const openLearn = () => {
    close(true);
    navigate(`${DASHBOARD_BASE}/learn`);
  };

  const takeTour = () => {
    close(true);
    tours?.startTour?.('run-an-agent');
  };

  const saveSecret = async () => {
    if (!secret.value) {
      setStep((s) => s + 1);
      return;
    }
    setBusy(true);
    try {
      await apiClient.createSecret(tenantId, { name: secret.name, kind: secret.kind, value: secret.value, active: true });
      addToast({ type: 'success', message: t('wizard.secretSaved') });
      setStep((s) => s + 1);
    } catch (e) {
      addToast({ type: 'error', message: errorMessage(t, e) });
    } finally {
      setBusy(false);
    }
  };

  const changeArchitect = (patch) => {
    setArchitectForm((f) => ({ ...f, ...patch }));
    setArchitectErrors((e) => ({ ...e, ...Object.fromEntries(Object.keys(patch).map((k) => [k, undefined])) }));
  };

  const createArchitect = async () => {
    if (architect) {
      setStep((s) => s + 1);
      return;
    }
    const errors = architectFormErrors(architectForm, t);
    setArchitectErrors(errors);
    if (Object.keys(errors).length || !architectAgent) return;
    setBusy(true);
    try {
      const created = await apiClient.createArchitect(tenantId, architectBody(architectForm));
      setArchitect(created || { name: architectForm.name });
      addToast({ type: 'success', message: t('wizard.architectCreated', { name: created?.name || architectForm.name }) });
      setStep((s) => s + 1);
    } catch (e) {
      if (e?.fields) setArchitectErrors(e.fields);
      addToast({ type: 'error', message: errorMessage(t, e) });
    } finally {
      setBusy(false);
    }
  };

  const applyManifest = async () => {
    setBusy(true);
    try {
      const r = await apiClient.applyManifest(tenantId, manifest, false);
      setResult(r);
      addToast({ type: 'success', message: t('views.manifests.applied') });
      setStep((s) => s + 1);
    } catch (e) {
      addToast({ type: 'error', message: errorMessage(t, e) });
    } finally {
      setBusy(false);
    }
  };

  // A first keeper on the sample agent: the echo-agent deployment runs on the fake harness, so it needs no credential.
  const createKeeper = async () => {
    if (keeper) {
      setStep((s) => s + 1);
      return;
    }
    const name = keeperForm.name.trim();
    const objective = keeperForm.objective.trim();
    // The agent and deployment are looked up below, so only the name and the revision fields are checked here.
    const found = keeperErrors({ ...blankKeeper(), name, objective, agentId: '-', deploymentId: '-' }, t, 'create');
    const errors = Object.fromEntries(Object.entries(found).filter(([k]) => k === 'name' || k === 'objective'));
    setKeeperErrors(errors);
    if (Object.keys(errors).length) return;
    setBusy(true);
    try {
      const agents = await apiClient.listAgents(tenantId, { pageNumber: 1, pageSize: 10, search: 'echo-agent' });
      const agent = (agents.items || []).find((a) => a.name === 'echo-agent') || (agents.items || [])[0];
      if (!agent) throw new Error(t('wizard.noAgent'));
      const deployments = await apiClient.listDeployments(tenantId, { pageNumber: 1, pageSize: 10, agentId: agent.id });
      const deployment = await keeperDeployment(apiClient, tenantId, agent, deployments.items || [], t('wizard.keeper.quietSummary'));
      const body = keeperToBody({ ...blankKeeper(), name, objective, description: t('wizard.keeper.description'), agentId: agent.id, deploymentId: deployment?.id || '' }, 'create');
      const created = await apiClient.createMandate(tenantId, body);
      setKeeper(created || { name });
      addToast({ type: 'success', message: t('wizard.keeper.created', { name: created?.name || name }) });
      setStep((s) => s + 1);
    } catch (e) {
      if (e?.fields) setKeeperErrors(e.fields);
      addToast({ type: 'error', message: errorMessage(t, e) });
    } finally {
      setBusy(false);
    }
  };

  const testInvoke = async () => {
    setBusy(true);
    try {
      const agents = await apiClient.listAgents(tenantId, { pageNumber: 1, pageSize: 10, search: 'echo-agent' });
      const agent = (agents.items || [])[0];
      if (!agent) throw new Error(t('wizard.noAgent'));
      const run = await apiClient.invokeAgent(tenantId, agent.id, { input: message }, { wait: false });
      const id = run?.id || run?.run?.id;
      rememberWizardRun(tenantId, id);
      close(true);
      if (id) navigate(pathFor('runs', id));
    } catch (e) {
      addToast({ type: 'error', message: errorMessage(t, e) });
    } finally {
      setBusy(false);
    }
  };

  const current = STEPS[step];
  return (
    <Modal
      open={wizardOpen}
      onClose={() => close(false)}
      size="large"
      title={t('wizard.title')}
      headerMeta={t('wizard.stepOf', { step: step + 1, total: STEPS.length })}
      footer={
        <>
          {/* UXP1-S011: the last step has its own way out (Run it, or Learn and the tour), so Skip setup goes. */}
          {current !== 'invoke' && (
            <button type="button" className="button-ghost" onClick={skipWizard} data-testid="wizard-skip" {...tip(t('tips.wizard.skip'))}>
              {t('wizard.skip')}
            </button>
          )}
          {step > 0 && (
            <button type="button" className="button-secondary" onClick={() => setStep((s) => s - 1)} disabled={busy} {...tip(t('tips.wizard.back'))}>
              {t('common.actions.back')}
            </button>
          )}
          {current === 'welcome' && (
            <button type="button" className="button-primary" onClick={() => setStep(1)} {...tip(t('tips.wizard.start'))}>
              {t('wizard.start')}
            </button>
          )}
          {current === 'secret' && (
            <button type="button" className="button-primary" onClick={saveSecret} disabled={busy} {...tip(t(secret.value ? 'tips.wizard.saveSecret' : 'tips.wizard.skipStep'))}>
              {secret.value ? t('wizard.saveSecret') : t('wizard.skipStep')}
            </button>
          )}
          {current === 'studio' && !architect && (
            <button type="button" className="button-secondary" onClick={() => setStep((s) => s + 1)} disabled={busy} data-testid="wizard-skip-studio" {...tip(t('tips.wizard.skipStudio'))}>
              {t('wizard.skipStep')}
            </button>
          )}
          {current === 'studio' && (
            <button
              type="button"
              className="button-primary"
              onClick={createArchitect}
              disabled={busy || (!architect && !architectAgent)}
              data-testid="wizard-create-architect"
              {...tip(t(architect ? 'tips.wizard.continue' : architectAgent === null ? 'tips.studio.architect.noAgent' : 'tips.wizard.createArchitect'))}
            >
              {architect ? t('wizard.continue') : busy ? t('components.studio.architect.creating') : t('wizard.createArchitect')}
            </button>
          )}
          {current === 'manifest' && (
            <button type="button" className="button-primary" onClick={applyManifest} disabled={busy} {...tip(t('tips.wizard.apply'))}>
              {t('views.manifests.apply')}
            </button>
          )}
          {current === 'keeper' && !keeper && (
            <button type="button" className="button-secondary" onClick={() => setStep((s) => s + 1)} disabled={busy} data-testid="wizard-skip-keeper" {...tip(t('tips.wizard.keeper.skip'))}>
              {t('wizard.skipStep')}
            </button>
          )}
          {current === 'keeper' && (
            <button type="button" className="button-primary" onClick={createKeeper} disabled={busy} data-testid="wizard-create-keeper" {...tip(t(keeper ? 'tips.wizard.continue' : 'tips.wizard.keeper.create'))}>
              {keeper ? t('wizard.continue') : t('wizard.keeper.create')}
            </button>
          )}
          {current === 'invoke' && (
            <button type="button" className="button-primary" onClick={testInvoke} disabled={busy} {...tip(t('tips.wizard.invoke'))}>
              {t('wizard.invoke')}
            </button>
          )}
        </>
      }
    >
      <ol className="wizard-steps" aria-label={t('wizard.title')}>
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? 'active' : i < step ? 'done' : ''}>
            {t(`wizard.steps.${s}`)}
          </li>
        ))}
      </ol>
      {current === 'welcome' && (
        <div className="wizard-body">
          <p data-testid="wizard-welcome-body">
            {agents === null
              ? t('wizard.welcomeIntro')
              : agents.own
                ? t('wizard.welcomeOwn')
                : agents.samples.length > 0
                  ? t('wizard.welcomeSamples', { count: agents.samples.length })
                  : t('wizard.welcomeBody')}
          </p>
          <ul className="plain-list">
            <li>{t('wizard.welcomeItem1')}</li>
            <li>{t('wizard.welcomeItemStudio')}</li>
            <li>{t('wizard.welcomeItem2')}</li>
            <li>{t('wizard.welcomeItemKeeper')}</li>
            <li>{t('wizard.welcomeItem3')}</li>
          </ul>
        </div>
      )}
      {current === 'secret' && (
        <div className="wizard-body form-grid">
          <p className="span-full">{t('wizard.secretBody')}</p>
          <FormField id="wiz-secret-name" field={{ name: 'name', type: 'text', label: t('resources.secrets.fields.name'), required: true, tip: t('tips.wizard.secretName') }} value={secret.name} onChange={(v) => setSecret({ ...secret, name: v })} />
          <FormField id="wiz-secret-kind" field={{ name: 'kind', type: 'select', label: t('resources.secrets.fields.kind'), required: true, options: enumOptions(t, 'secretKind'), tip: t('tips.resources.secrets.kind') }} value={secret.kind} onChange={(v) => setSecret({ ...secret, kind: v })} />
          <div className="span-full">
            <SecretKindGuide kind={secret.kind} />
          </div>
          <FormField id="wiz-secret-value" field={{ name: 'value', type: MULTILINE_SECRET_KINDS.includes(secret.kind) ? 'code' : 'password', rows: 8, label: t('resources.secrets.fields.value'), span: 'full', tip: t('tips.resources.secrets.value') }} value={secret.value} onChange={(v) => setSecret({ ...secret, value: v })} />
        </div>
      )}
      {current === 'studio' && (
        <div className="wizard-body" data-testid="wizard-studio">
          <p>{t('wizard.studioBody')}</p>
          {/* BH-008: what the architect is for, once set up: Build > New starts every agent, team, and organization. */}
          <p className="text-muted" data-testid="wizard-studio-build">{t('wizard.studioBuild')}</p>
          {architect ? (
            <div className="info-banner" role="status" data-testid="wizard-architect-created">
              {t('wizard.architectReady', { name: architect.name || architectForm.name })}
            </div>
          ) : (
            <>
              {architectAgent === null && (
                <div className="warning-banner" role="alert" data-testid="architect-no-agent">
                  {t('components.studio.architect.noAgent', { name: ARCHITECT_AGENT_NAME })}
                </div>
              )}
              <Suspense fallback={<p className="text-muted">{t('common.generic.loading')}</p>}>
                <ArchitectFields form={architectForm} onChange={changeArchitect} fieldErrors={architectErrors} onAgent={setArchitectAgent} idPrefix="wiz-architect" />
              </Suspense>
            </>
          )}
        </div>
      )}
      {current === 'manifest' && (
        <div className="wizard-body">
          <p>{t('wizard.manifestBody')}</p>
          <textarea className="monospace template-textarea" rows={14} value={manifest} onChange={(e) => setManifest(e.target.value)} aria-label={t('views.manifests.document')} {...tip(t('tips.wizard.manifest'))} />
        </div>
      )}
      {current === 'keeper' && (
        <div className="wizard-body form-grid" data-testid="wizard-keeper">
          <p className="span-full">{t('wizard.keeper.body')}</p>
          {keeper ? (
            <div className="info-banner span-full" role="status" data-testid="wizard-keeper-created">
              {t('wizard.keeper.ready', { name: keeper.name || keeperForm.name })}
            </div>
          ) : (
            <>
              <FormField
                id="wiz-keeper-name"
                field={{ name: 'name', type: 'text', required: true, label: t('resources.keepers.fields.name'), tip: t('tips.wizard.keeper.name') }}
                value={keeperForm.name}
                error={keeperFieldErrors.name}
                onChange={(v) => setKeeperForm((f) => ({ ...f, name: v }))}
              />
              <FormField
                id="wiz-keeper-objective"
                field={{ name: 'objective', type: 'textarea', rows: 4, required: true, span: 'full', label: t('resources.keepers.fields.objective'), tip: t('tips.wizard.keeper.objective') }}
                value={keeperForm.objective}
                error={keeperFieldErrors.objective}
                onChange={(v) => setKeeperForm((f) => ({ ...f, objective: v }))}
              />
            </>
          )}
        </div>
      )}
      {current === 'invoke' && (
        <div className="wizard-body">
          <p>{t('wizard.invokeBody')}</p>
          {result && <AppliedSummary result={result} t={t} />}
          <FormField id="wiz-message" field={{ name: 'message', type: 'textarea', label: t('views.invoke.message'), tip: t('tips.wizard.message') }} value={message} onChange={setMessage} />
          <div className="wizard-next" data-testid="wizard-next">
            <div className="form-section-title">{t('tours.wizard.nextTitle')}</div>
            <p className="text-muted">{t('tours.wizard.nextBody')}</p>
            <div className="flex gap-sm">
              <button type="button" className="button-secondary" onClick={openLearn} data-testid="wizard-open-learn" {...tip(t('tips.tours.wizardLearn'))}>
                {t('tours.wizard.learn')}
              </button>
              {tours?.startTour && (
                <button type="button" className="button-secondary" onClick={takeTour} data-testid="wizard-start-tour" {...tip(t('tips.tours.wizardTour'))}>
                  {t('tours.wizard.tour')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
