import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ReactFlowProvider } from '@xyflow/react';
import '@xyflow/react/dist/base.css';
import OrgCanvas from '../studio/canvas/OrgCanvas';
import OrgDesignPanel from './OrgDesignPanel';
import OrgUnitStructure from './OrgUnitStructure';
import OrgKeepersTab, { nextWakeText } from './OrgKeepersTab';
import OrgBudgetTab from './OrgBudgetTab';
import OrgRulesTab from './OrgRulesTab';
import ConfigFormModal from './ConfigFormModal';
import OrgRemoveKeepers from './OrgRemoveKeepers';
import OrgKeeperDeploymentNotice from './OrgKeeperDeploymentNotice';
import KeeperRevisionModal from '../KeeperRevisionModal';
import { tip } from '../Tooltip';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { orgErrorMessage } from '../../utils/organizations';
import { changeRuleToForm } from '../../utils/changeRules';
import { permissionDenied } from '../../utils/permissions';
import { rulesForUnit, workingTreeOrgSource } from '../../utils/orgCanvasSource';
import { soonestWake, unitKeepers, wakeRefreshDelay } from '../../utils/orgKeepers';

const asList = (r) => (Array.isArray(r) ? r : r?.items || []);

/**
 * The Design tab of Organization detail (LP3.2 to LP3.7): the organization canvas over the working tree, with the
 * people palette, live checks, Undo and Redo, and a unit panel with People, Keepers, Budget, and Rules tabs. Every
 * change goes through the working tree source, which uses the same unit routes and permissions as the chart editor;
 * nothing goes live until a revision is published from the page header. Change rules are only listed here and open
 * the existing rule editor (LP-007, AA-023). onReload() reads the organization again after a change.
 *
 * organization: GET /organizations/{id} (with units). options: { agents, mandates }. spend: GET /spend rows.
 * blocked: the reason editing is off (no Update permission, or a retired organization), or ''. forms: the ResourceView
 * configurations of the existing agent, keeper, and change rule forms ({ agents, keepers, changeRules }); the page
 * passes them in so this chunk does not import the views. onEditUnit(unitId), when given, adds Edit all fields to the
 * unit panel, which opens the full unit form (description, app, titles) now that the Chart tab only shows the tree
 * (UXP1-S015).
 *
 * UX pass 2: onOptionsChanged() reads the agents and keepers again, after New agent (UXP2-103), after a keeper is
 * made (UXP2-107), and when an attached keeper's wake comes due (UXP2-106). `memory` ({ unit, panel, budgets }) and
 * onMemory(update) keep the selected unit, its panel tab, and unsaved budgets in the page, so they survive the canvas
 * being swapped out below 768 pixels (UXP2-125). The keeper form keeps what was typed when it is closed, and says
 * when the agent has no deployment yet, with New deployment to make one there (UXP2-102). Removing a unit lists the
 * keepers its people carry and can pause them (UXP2-123).
 */
export default function OrgDesigner({ organization, options = {}, spend = [], permissions = null, blocked = '', forms = {}, onReload, onOptionsChanged = null, initialUnit = '', initialPanel = '', onEditUnit = null, memory = null, onMemory = null }) {
  const { t, i18n } = useTranslation();
  const lng = i18n.language;
  const { apiClient, principal } = useAuth();
  const { tenantId } = useApp();
  const { addToast } = useToast();
  const [opError, setOpError] = useState(null);
  const [announcement, setAnnouncement] = useState('');
  const [deployments, setDeployments] = useState(null);
  const [rules, setRules] = useState({ items: [], loading: true });
  const [modal, setModal] = useState(null);
  // Keepers created here after the page loaded its list (UXP1-S017): the created record, read again from the server,
  // so the inspector and the canvas chip show the keeper's name, status, and next wake without a reload.
  const [fresh, setFresh] = useState({});
  // What was typed into a keeper form that was closed, by agent (UXP2-102).
  const [keeperDrafts, setKeeperDrafts] = useState({});
  // Pause the keepers of a unit being removed (UXP2-123); on by default.
  const [pauseOnRemove, setPauseOnRemove] = useState(true);
  // A clock for the relative next-wake text on the chips, so "in 3 minutes" keeps counting down (UXP2-106).
  const [now, setNow] = useState(() => Date.now());
  const queue = useRef(Promise.resolve());
  const lastError = useRef(null);

  const enqueue = useCallback((task) => {
    const next = queue.current.then(task, task);
    queue.current = next.catch(() => {});
    return next;
  }, []);

  const loadRules = useCallback(() => {
    if (!apiClient?.listChangeRules || !organization?.id) return;
    apiClient
      .listChangeRules(tenantId, { organization: organization.id, pageNumber: 1, pageSize: 1000 })
      .then((r) => setRules({ items: asList(r), loading: false }))
      .catch(() => setRules({ items: [], loading: false }));
  }, [apiClient, tenantId, organization?.id]);

  useEffect(() => {
    loadRules();
  }, [loadRules]);

  // Deployments feed the keeper checks when the server has no validate route yet.
  useEffect(() => {
    if (!apiClient?.listDeployments) return undefined;
    let active = true;
    apiClient
      .listDeployments(tenantId, { pageNumber: 1, pageSize: 1000 })
      .then((r) => active && setDeployments(asList(r)))
      .catch(() => active && setDeployments(null));
    return () => {
      active = false;
    };
  }, [apiClient, tenantId]);

  const agents = useMemo(() => options.agents || [], [options.agents]);
  // A keeper read again with the list wins over the copy kept when it was made, so its next wake moves on (UXP2-106).
  useEffect(() => {
    const listed = new Set((options.mandates || []).map((m) => m.id));
    setFresh((f) => (Object.keys(f).some((id) => listed.has(id)) ? Object.fromEntries(Object.entries(f).filter(([id]) => !listed.has(id))) : f));
  }, [options.mandates]);
  const mandates = useMemo(() => {
    const listed = options.mandates || [];
    const extra = Object.values(fresh).filter((m) => !listed.some((x) => x.id === m.id));
    return [...listed, ...extra];
  }, [options.mandates, fresh]);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);
  const reloadOptions = useCallback(() => Promise.resolve(onOptionsChanged ? onOptionsChanged() : onReload?.()), [onOptionsChanged, onReload]);
  // Read the keepers again shortly after the soonest attached keeper is due, so its chip shows the next wake instead of
  // a time in the past (UXP2-106).
  const attachedIds = useMemo(() => (organization?.units || []).flatMap((u) => [u.leadMandateId, ...(u.members || []).map((m) => m.mandateId)]).filter(Boolean), [organization]);
  const soonest = soonestWake(mandates, attachedIds);
  useEffect(() => {
    const wait = wakeRefreshDelay(soonest);
    if (wait === null || !onOptionsChanged) return undefined;
    const id = setTimeout(() => onOptionsChanged(), wait);
    return () => clearTimeout(id);
  }, [soonest, onOptionsChanged]);
  const source = useMemo(
    () =>
      workingTreeOrgSource({
        apiClient,
        tenantId,
        organization,
        agents,
        mandates,
        deployments,
        enqueue,
        onChanged: () => {
          setOpError(null);
          return onReload?.();
        },
        onError: (error, operation) => {
          lastError.current = error;
          // A refused budget shows inline on the Budget tab; everything else here.
          if (operation !== 'SetBudget') setOpError({ error, operation });
        }
      }),
    [apiClient, tenantId, organization, agents, mandates, deployments, enqueue, onReload]
  );

  // A keeper badge with the next wake on each person whose position has a keeper attached (LP3.4).
  const decorations = useMemo(() => {
    const byId = new Map(mandates.map((m) => [m.id, m]));
    const out = {};
    for (const u of source.load().units) {
      const keepers = {};
      for (const p of u.people || []) if (p.mandateId) keepers[p.name] = nextWakeText(t, byId.get(p.mandateId) || { status: '' }, lng, now);
      out[u.name] = { keepers };
    }
    return out;
  }, [source, mandates, t, lng, now]);

  const ruleDenied = principal?.principalType === 'Run' ? t('components.orgDesigner.rules.runToken') : permissionDenied(t, permissions, 'ChangeRule', 'Create');
  const ruleEditDenied = principal?.principalType === 'Run' ? t('components.orgDesigner.rules.runToken') : permissionDenied(t, permissions, 'ChangeRule', 'Update');
  const mandateDenied = permissionDenied(t, permissions, 'Mandate', 'Create');
  const agentDenied = permissionDenied(t, permissions, 'Agent', 'Create');
  const rawUnits = organization?.units || [];

  const openNewAgent = (unit) => {
    if (agentDenied || blocked) return;
    setModal({ kind: 'agent', unit });
  };

  const draftKey = (person) => person?.agentId || person?.name || '';
  const remember = (modalState, data) => {
    if (modalState?.kind === 'keeper' && data) setKeeperDrafts((d) => ({ ...d, [draftKey(modalState.person)]: data }));
  };
  const forget = (person) =>
    setKeeperDrafts((d) => {
      const next = { ...d };
      delete next[draftKey(person)];
      return next;
    });

  // UXP2-123: the keepers a unit's people carry, with a choice to pause the active ones along with the unit.
  const pauseDenied = permissionDenied(t, permissions, 'Mandate', 'Execute') || (apiClient?.pauseMandate ? '' : 'unavailable');
  const removeDetails = (unit) => {
    const keepers = unitKeepers(unit, mandates);
    if (!keepers.length) return null;
    return <OrgRemoveKeepers keepers={keepers} pause={pauseOnRemove} onPauseChange={setPauseOnRemove} pauseDenied={pauseDenied} />;
  };
  const onUnitRemoved = async (name, before) => {
    const keepers = unitKeepers(before, mandates).filter((k) => k.status === 'Active');
    if (!pauseOnRemove || !keepers.length || pauseDenied) return;
    const paused = [];
    for (const k of keepers) {
      try {
        await apiClient.pauseMandate(tenantId, k.id);
        paused.push(k.name);
      } catch (e) {
        addToast({ type: 'error', message: t('components.orgDesigner.removeKeepers.pauseFailed', { name: k.name, reason: orgErrorMessage(t, e) }) });
      }
    }
    if (paused.length) addToast({ type: 'success', message: t('components.orgDesigner.removeKeepers.paused', { count: paused.length, names: paused.join(', '), unit: name }) });
    await reloadOptions();
  };

  const renderPanel = ({ key, flow, organization: orgName, unit, perform, panelProps }) => {
    const structure = unit ? (
      <>
      {onEditUnit && unit.unitId && (
        <button type="button" className="button-secondary button-sm org-edit-all" onClick={() => !blocked && onEditUnit(unit.unitId)} aria-disabled={blocked ? 'true' : undefined} data-testid="org-design-edit-unit" {...tip(blocked || t('tips.orgDesigner.editAll'))}>
          {t('components.orgDesigner.editAll')}
        </button>
      )}
      <OrgUnitStructure
        key={`structure-${unit.name}-${unit.lead}-${unit.parent}`}
        flow={flow}
        unit={unit}
        choices={panelProps.choices}
        canLead
        canMove
        blocked={blocked}
        onSetLead={(agent, role) => perform('setLead', { organization: orgName, unit: unit.name, agent, role })}
        onMove={(parent) => perform('moveUnit', { organization: orgName, unit: unit.name, parent })}
      />
      </>
    ) : null;
    const extraTabs = unit
      ? [
          {
            id: 'keepers',
            label: t('components.orgDesigner.tabs.keepers'),
            tip: t('tips.orgDesigner.tabs.keepers'),
            content: (
              <OrgKeepersTab
                unit={unit}
                mandates={mandates}
                blocked={blocked}
                onAttach={(agent, mandateId) => perform('attachMandate', { organization: orgName, unit: unit.name, agent, mandateId })}
                onDetach={(agent) => perform('detachMandate', { organization: orgName, unit: unit.name, agent })}
                onCreate={(person, hasKeeper) => !mandateDenied && setModal({ kind: 'keeper', unit: unit.name, person, perform, organization: orgName, hasKeeper })}
                onEditSchedule={async (mandate) => {
                  try {
                    setModal({ kind: 'schedule', mandate: await apiClient.getMandate(tenantId, mandate.id) });
                  } catch (e) {
                    addToast({ type: 'error', message: orgErrorMessage(t, e) });
                  }
                }}
              />
            )
          },
          {
            id: 'budget',
            label: t('components.orgDesigner.tabs.budget'),
            tip: t('tips.orgDesigner.tabs.budget'),
            content: (
              <OrgBudgetTab
                key={`budget-${unit.name}-${JSON.stringify(unit.budgets || [])}`}
                unit={unit}
                units={rawUnits}
                spend={spend}
                blocked={blocked}
                draft={memory?.budgets?.[unit.name] || null}
                onDraft={onMemory ? (values) => onMemory((m) => ({ ...m, budgets: { ...(m.budgets || {}), [unit.name]: values } })) : null}
                onSave={async (period, amountUsd) => {
                  lastError.current = null;
                  const done = await perform('setBudget', { organization: orgName, unit: unit.name, period, amountUsd });
                  return done ? { ok: true } : { error: lastError.current };
                }}
              />
            )
          },
          {
            id: 'rules',
            label: t('components.orgDesigner.tabs.rules'),
            tip: t('tips.orgDesigner.tabs.rules'),
            content: (
              <OrgRulesTab
                unit={unit}
                rules={rulesForUnit(rules.items, rawUnits, unit.unitId)}
                loading={rules.loading}
                readOnly={ruleDenied}
                onAdd={() => setModal({ kind: 'rule', mode: 'create', initial: { organizationId: organization.id, unitId: unit.unitId } })}
                onEdit={(rule) => !ruleEditDenied && setModal({ kind: 'rule', mode: 'edit', initial: changeRuleToForm(rule) })}
              />
            )
          }
        ]
      : [];
    return (
      <OrgDesignPanel
        key={key}
        {...panelProps}
        structure={structure}
        extraTabs={extraTabs}
        initialTab={unit && unit.name === initialUnit ? initialPanel : ''}
        onTabChange={onMemory && unit ? (tab) => onMemory((m) => ({ ...m, unit: unit.name, panel: tab })) : null}
      />
    );
  };

  return (
    <ReactFlowProvider>
      <div className="org-designer" data-testid="org-designer">
        <div className="sr-only" role="status" aria-live="polite" data-testid="org-designer-announce">
          {announcement}
        </div>
        {opError && (
          <div className="error-banner" role="alert" data-testid="org-designer-error">
            <div>
              <strong>{t('components.orgDesigner.failed', { change: t(`components.orgDesigner.operations.${opError.operation}`, { defaultValue: opError.operation }) })}</strong>
            </div>
            <div>{orgErrorMessage(t, opError.error)}</div>
            <button type="button" className="button-ghost button-sm" onClick={() => setOpError(null)} {...tip(t('tips.studio.canvas.dismissError'))}>
              {t('components.studio.items.conflict.dismiss')}
            </button>
          </div>
        )}
        <OrgCanvas
          source={source}
          scopeId={`org-${organization?.id || ''}`}
          blocked={blocked}
          palette
          decorations={decorations}
          renderPanel={renderPanel}
          onNewAgent={agentDenied || blocked ? null : openNewAgent}
          agents={agents}
          say={setAnnouncement}
          initialUnit={initialUnit}
          onSelectUnit={onMemory ? (name) => onMemory((m) => (m.unit === (name || null) ? m : { ...m, unit: name || null, panel: null })) : null}
          removeDetails={removeDetails}
          onUnitRemoved={onUnitRemoved}
        />
      </div>
      {modal?.kind === 'keeper' && forms.keepers && (
        <ConfigFormModal
          key={`keeper-${draftKey(modal.person)}-${modal.round || 0}`}
          config={forms.keepers}
          testId="org-keeper-form"
          title={t(modal.hasKeeper ? 'components.orgDesigner.keepers.createAnotherTitle' : 'components.orgDesigner.keepers.createTitle', { name: modal.person.name })}
          initial={{ ...(keeperDrafts[draftKey(modal.person)] || {}), agentId: modal.person.agentId || '', ...(modal.deploymentId ? { deploymentId: modal.deploymentId } : {}) }}
          notice={(data, formOptions) => (
            <OrgKeeperDeploymentNotice
              agentName={modal.person.name}
              data={data}
              options={formOptions}
              restored={!!keeperDrafts[draftKey(modal.person)]}
              createDenied={forms.deployments ? permissionDenied(t, permissions, 'Deployment', 'Create') : 'unavailable'}
              onCreate={() => {
                remember(modal, data);
                setModal({ kind: 'deployment', keeper: modal });
              }}
              onStartOver={() => {
                forget(modal.person);
                setModal({ ...modal, deploymentId: null, round: (modal.round || 0) + 1 });
              }}
            />
          )}
          onClose={(data) => {
            remember(modal, data);
            setModal(null);
          }}
          onSaved={async (created) => {
            const pending = modal;
            setModal(null);
            forget(pending.person);
            if (created?.id) {
              setFresh((f) => ({ ...f, [created.id]: created }));
              if (apiClient?.getMandate)
                apiClient
                  .getMandate(tenantId, created.id)
                  .then((m) => m?.id && setFresh((f) => ({ ...f, [m.id]: m })))
                  .catch(() => {});
            }
            // UXP2-108: Add another keeper leaves the keeper already attached in place; the new one is listed to attach.
            if (created?.id && !pending.hasKeeper) await pending.perform('attachMandate', { organization: pending.organization, unit: pending.unit, agent: pending.person.name, mandateId: created.id });
            else onReload?.();
            reloadOptions();
          }}
        />
      )}
      {modal?.kind === 'deployment' && forms.deployments && (
        <ConfigFormModal
          config={forms.deployments}
          testId="org-deployment-form"
          title={t('components.orgDesigner.keepers.deploymentTitle', { name: modal.keeper.person.name })}
          initial={{ agentId: modal.keeper.person.agentId || '' }}
          onClose={() => setModal({ ...modal.keeper, round: (modal.keeper.round || 0) + 1 })}
          onSaved={async (created) => {
            const back = modal.keeper;
            if (apiClient?.listDeployments)
              await apiClient
                .listDeployments(tenantId, { pageNumber: 1, pageSize: 1000 })
                .then((r) => setDeployments(asList(r)))
                .catch(() => {});
            setModal({ ...back, deploymentId: created?.id || null, round: (back.round || 0) + 1 });
          }}
        />
      )}
      {modal?.kind === 'schedule' && <KeeperRevisionModal mandate={modal.mandate} onClose={() => setModal(null)} onSaved={() => onReload?.()} />}
      {modal?.kind === 'rule' && forms.changeRules && (
        <ConfigFormModal
          config={forms.changeRules}
          mode={modal.mode}
          testId="org-rule-form"
          initial={modal.initial}
          onClose={() => setModal(null)}
          onSaved={() => {
            setModal(null);
            loadRules();
          }}
        />
      )}
      {modal?.kind === 'agent' && forms.agents && (
        <ConfigFormModal
          config={forms.agents}
          testId="org-agent-form"
          title={modal.unit ? t('components.orgDesigner.palette.newAgentTitle', { unit: modal.unit }) : undefined}
          onClose={() => setModal(null)}
          onSaved={async (created) => {
            const unit = modal.unit;
            setModal(null);
            // UXP2-103: read the agents again, so the new agent is in the palette and the lead suggestions at once.
            await Promise.all([onReload?.(), reloadOptions()]);
            if (created?.name && unit) await source.addMember({ organization: organization.name, unit, agent: created.id || created.name, role: '' });
          }}
        />
      )}
    </ReactFlowProvider>
  );
}
