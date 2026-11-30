import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from '../PageHeader';
import { ErrorBanner } from '../States';
import { tip } from '../Tooltip';
import { BotIcon, BoxIcon, OrganizationIcon, WandIcon, PlusIcon } from '../Icons';
import StudioLink from '../studio/StudioLink';
import NetworkDiagram from './NetworkDiagram';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import useCallerPermissions from '../../hooks/useCallerPermissions';
import { pathFor } from '../../config/navConfig';
import { errorMessage } from '../../utils/errors';
import { formatNumber } from '../../i18n/formatters';
import { studioPermissions } from '../../utils/studio';
import { BUILD_CATEGORIES, CATEGORY_PARAM, TEMPLATE_PARAM, buildTemplate, categoryFrom, contentCounts, draftBody, recordName, startsKeepers, templateTextKey, templatesIn } from '../../utils/buildTemplates';

const CATEGORY_ICONS = { agent: BotIcon, team: BoxIcon, organization: OrganizationIcon };

/** The counts of a template's contents as small chips ("Agents 5"); `limit` keeps only the first few kinds. */
function ContentChips({ manifest, testId, limit }) {
  const { t, i18n } = useTranslation();
  const counts = contentCounts(manifest).slice(0, limit || undefined);
  if (!counts.length) return null;
  return (
    <ul className="build-contents" aria-label={t('build.gallery.contains')} data-testid={testId}>
      {counts.map((c) => (
        <li key={c.kind} data-kind={c.kind}>
          {t(`build.kinds.${c.kind}`, { defaultValue: c.kind })} <strong>{formatNumber(c.count, {}, i18n.language)}</strong>
        </li>
      ))}
    </ul>
  );
}

function Card({ template, chosen, onChoose }) {
  const { t } = useTranslation();
  const key = templateTextKey(template);
  const Icon = template.action === 'wizard' ? WandIcon : template.action === 'manifest' ? CATEGORY_ICONS[template.category] : PlusIcon;
  return (
    <button
      type="button"
      className={`build-card${chosen ? ' is-chosen' : ''}`}
      aria-pressed={chosen}
      onClick={() => onChoose(template.id)}
      data-testid={`build-card-${template.id}`}
      data-template={template.id}
      {...tip(t(`tips.build.cards.${template.action}`))}
    >
      <span className={`build-card-icon category-${template.category}`} aria-hidden="true">
        <Icon size={16} />
      </span>
      <span className="build-card-text">
        <span className="build-card-title">{t(`${key}.name`)}</span>
        <span className="build-card-body">{t(`${key}.body`)}</span>
        {template.manifest ? (
          <ContentChips manifest={template.manifest} limit={3} />
        ) : (
          <span className="build-card-tag">{t(`build.gallery.tags.${template.action}`)}</span>
        )}
      </span>
    </button>
  );
}

/** What a person must have in place before the template's draft can apply or run: secrets, worker tools, keeper ticks. */
function Notes({ template }) {
  const { t } = useTranslation();
  return (
    <>
      {template.secrets.length > 0 && (
        <div className="warning-banner" role="note" data-testid="build-note-secrets">
          {t('build.preview.secrets', { secrets: template.secrets.join(', ') })}{' '}
          <StudioLink to={pathFor('secrets')} testId="build-note-secrets-link" tipText={t('tips.build.preview.secretsLink')}>
            {t('build.preview.secretsLink')}
          </StudioLink>
        </div>
      )}
      {template.tools.length > 0 && (
        <div className="info-banner" role="note" data-testid="build-note-tools">
          {t('build.preview.tools', { tools: template.tools.join(', ') })}
        </div>
      )}
      {startsKeepers(template) && (
        <div className="info-banner" role="note" data-testid="build-note-keepers">
          {t('build.preview.keepers')}
        </div>
      )}
    </>
  );
}

function Preview({ template, preview, denied, busy, error, onUse, form, setForm }) {
  const { t } = useTranslation();
  const key = templateTextKey(template);
  const name = t(`${key}.name`);
  const blankOrg = template.action === 'blankOrganization';
  const orgName = recordName(form.organizationName);
  const blocked = denied || (blankOrg && !orgName);
  const action = template.action === 'wizard' ? 'wizard' : template.action === 'manifest' ? 'manifest' : 'blank';

  return (
    <section className="panel build-preview" aria-labelledby="build-preview-title" data-testid="build-preview" data-template={template.id}>
      <div className="build-preview-head">
        <div>
          <div className="build-preview-category">{t(`build.categories.${template.category}.name`)}</div>
          <h2 id="build-preview-title" className="build-preview-title">
            {name}
          </h2>
          <p className="text-muted">{t(`${key}.body`)}</p>
        </div>
      </div>
      {template.manifest ? (
        preview?.error ? (
          <ErrorBanner message={errorMessage(t, preview.error)} />
        ) : !preview?.graph ? (
          <div className="build-preview-loading text-muted" role="status" data-testid="build-preview-loading">
            {t('build.preview.loading')}
          </div>
        ) : (
          <NetworkDiagram graph={preview.graph} compact height="clamp(340px, 48vh, 520px)" testId="build-preview-diagram" />
        )
      ) : (
        <div className="build-preview-explain" data-testid="build-preview-explain">
          {t(`build.preview.explain.${template.action}`)}
        </div>
      )}
      {template.manifest && (
        <div className="build-preview-contains">
          <span className="build-preview-label">{t('build.gallery.contains')}</span>
          <ContentChips manifest={template.manifest} testId="build-preview-contents" />
        </div>
      )}
      <Notes template={template} />
      {template.action !== 'wizard' && (
        <div className="build-preview-form form-grid">
          {blankOrg && (
            <>
              <div className="field">
                <label htmlFor="build-org-name" {...tip(t('tips.build.preview.organizationName'))}>
                  {t('build.preview.organizationName')}
                </label>
                <input
                  id="build-org-name"
                  value={form.organizationName}
                  maxLength={64}
                  placeholder="refund-operations"
                  onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                  data-testid="build-org-name"
                  {...tip(t('tips.build.preview.organizationName'))}
                />
                <div className="field-hint">{orgName && orgName !== form.organizationName ? t('build.preview.organizationNameAs', { name: orgName }) : t('build.preview.organizationNameHint')}</div>
              </div>
              <div className="field">
                <label htmlFor="build-org-description" {...tip(t('tips.build.preview.organizationDescription'))}>
                  {t('build.preview.organizationDescription')}
                </label>
                <input id="build-org-description" value={form.organizationDescription} maxLength={1024} onChange={(e) => setForm({ ...form, organizationDescription: e.target.value })} data-testid="build-org-description" {...tip(t('tips.build.preview.organizationDescription'))} />
              </div>
            </>
          )}
          <div className="field">
            <label htmlFor="build-draft-title" {...tip(t('tips.build.preview.draftTitle'))}>
              {t('build.preview.draftTitle')}
            </label>
            <input id="build-draft-title" value={form.title} maxLength={256} placeholder={name} onChange={(e) => setForm({ ...form, title: e.target.value })} data-testid="build-draft-title" {...tip(t('tips.build.preview.draftTitle'))} />
          </div>
        </div>
      )}
      {error && <ErrorBanner message={errorMessage(t, error)} />}
      <div className="build-preview-actions">
        <p className="text-muted build-preview-after">{t(`build.preview.after.${action}`)}</p>
        <button
          type="button"
          className="button-primary"
          onClick={() => !blocked && !busy && onUse()}
          aria-disabled={blocked || busy ? 'true' : undefined}
          data-testid="build-use"
          {...tip(denied || (blankOrg && !orgName ? t('tips.build.preview.nameFirst') : t(`tips.build.preview.use.${action}`)))}
        >
          {busy ? t('build.preview.creating') : t(`build.preview.use.${action}`)}
        </button>
      </div>
    </section>
  );
}

/**
 * Build > New (BH-003): the template gallery. Cards come in three categories (an agent, a team of agents, an
 * organization), filtered by `?category=`; `?template=` selects one. Selecting a card shows its network diagram, drawn
 * by POST /studio/graph-preview without creating anything (BH-004), with what it contains and what it needs. "Use this
 * template" creates a studio draft seeded with the template (BH-005) and opens it on its Diagram tab; Blank agent opens
 * an empty draft at the architect; "Describe it to the architect" opens the agent wizard. Nothing applies until the
 * draft is approved (BH-002).
 */
export default function BuildGallery() {
  const { t } = useTranslation();
  const { apiClient } = useAuth();
  const { tenantId } = useApp();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const permissions = useCallerPermissions();
  const denied = studioPermissions(t, permissions).create;
  const [searchParams, setSearchParams] = useSearchParams();
  const category = categoryFrom(searchParams.get(CATEGORY_PARAM));
  const shown = templatesIn(category);
  const requested = buildTemplate(searchParams.get(TEMPLATE_PARAM));
  const template = requested && shown.includes(requested) ? requested : shown[0];
  const [previews, setPreviews] = useState({});
  const [form, setForm] = useState({ title: '', organizationName: '', organizationDescription: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const setParam = (name, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);
    if (name === CATEGORY_PARAM) next.delete(TEMPLATE_PARAM);
    setSearchParams(next, { replace: true });
  };

  // Each template's diagram is read once per tenant and kept while the gallery is open.
  useEffect(() => {
    setPreviews({});
  }, [tenantId]);
  const templateId = template?.id;
  const manifest = template?.manifest;
  const known = !!previews[templateId];
  useEffect(() => {
    if (!manifest || known || !apiClient?.previewStudioGraph) return undefined;
    let live = true;
    apiClient
      .previewStudioGraph(tenantId, manifest)
      .then((graph) => live && setPreviews((p) => ({ ...p, [templateId]: { graph: graph || { nodes: [], edges: [] } } })))
      .catch((e) => live && setPreviews((p) => ({ ...p, [templateId]: { error: e } })));
    return () => {
      live = false;
    };
  }, [apiClient, tenantId, templateId, manifest, known]);

  useEffect(() => {
    setForm({ title: '', organizationName: '', organizationDescription: '' });
    setError(null);
  }, [templateId]);

  const use = async () => {
    if (!template) return;
    if (template.action === 'wizard') {
      navigate(pathFor('agentWizard', 'new'));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const body = draftBody(template, { title: form.title || t(`${templateTextKey(template)}.name`), organizationName: form.organizationName, organizationDescription: form.organizationDescription });
      const created = await apiClient.createStudioDraft(tenantId, body);
      addToast({ type: 'success', message: t('components.studio.newDraft.created', { title: created?.title || created?.id }) });
      if (created?.id) navigate(pathFor('studio', created.id, template.action === 'blank' ? { tab: 'architect' } : undefined));
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  };

  const groups = useMemo(() => BUILD_CATEGORIES.filter((c) => !category || c === category).map((c) => ({ category: c, templates: shown.filter((x) => x.category === c) })), [category, shown]);

  return (
    <div className="build-new" data-testid="build-gallery">
      <PageHeader title={t('nav.items.buildNew.label')} subtitle={t('build.gallery.subtitle')} />
      <div className="build-filters" role="radiogroup" aria-label={t('build.gallery.filterLabel')}>
        {[null, ...BUILD_CATEGORIES].map((c) => (
          <button
            key={c || 'all'}
            type="button"
            role="radio"
            aria-checked={category === c}
            className={`button-sm ${category === c ? 'button-primary' : 'button-secondary'}`}
            onClick={() => setParam(CATEGORY_PARAM, c)}
            data-testid={`build-filter-${c || 'all'}`}
            {...tip(t(c ? `tips.build.categories.${c}` : 'tips.build.categories.all'))}
          >
            {t(c ? `build.categories.${c}.name` : 'build.categories.all')}
          </button>
        ))}
      </div>
      <div className="build-layout">
        <div className="build-cards">
          {groups.map((group) => (
            <section key={group.category} className="build-category" aria-labelledby={`build-category-${group.category}`} data-category={group.category}>
              <h3 id={`build-category-${group.category}`} className="build-category-title">
                {t(`build.categories.${group.category}.name`)}
              </h3>
              <p className="build-category-body text-muted">{t(`build.categories.${group.category}.body`)}</p>
              <div className="build-card-list">
                {group.templates.map((x) => (
                  <Card key={x.id} template={x} chosen={x === template} onChoose={(id) => setParam(TEMPLATE_PARAM, id)} />
                ))}
              </div>
            </section>
          ))}
        </div>
        {template && <Preview template={template} preview={previews[template.id]} denied={denied} busy={busy} error={error} onUse={use} form={form} setForm={setForm} />}
      </div>
    </div>
  );
}
