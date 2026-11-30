import { cloneElement, isValidElement, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PageHeader from './PageHeader';
import TableFrame from './TableFrame';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';
import JsonViewerModal from './JsonViewerModal';
import ActionMenu from './ActionMenu';
import FormFields from './FormFields';
import Explainer from './Explainer';
import FieldWarnings, { fieldWarningsOf } from './FieldWarnings';
import { tip } from './Tooltip';
import { EmptyState, ErrorBanner } from './States';
import { BuildIcon, PlusIcon, TrashIcon } from './Icons';
import { pathFor } from '../config/navConfig';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import useAutoRefresh from '../hooks/useAutoRefresh';
import useDebounce from '../hooks/useDebounce';
import { savedPageSize, persistPageSize } from '../hooks/usePageSizePref';
import { buildListParams, sortLocal, SERVER_SORT_KEYS, stripForDuplicate, toLocalInput, toUtcIso } from '../utils/query';
import { errorMessage, errorDetail, isMissingEndpoint, fieldErrorMessages, withListItemErrors } from '../utils/errors';

/** A free-text filter (for example a run ID) that applies after typing pauses, so each keystroke is not a request. */
function TextFilter({ filter, value, onChange, tipText, t }) {
  const [text, setText] = useState(value || '');
  const debounced = useDebounce(text, 350);
  useEffect(() => setText(value || ''), [value]);
  useEffect(() => {
    if ((debounced || '') !== (value || '')) onChange(debounced.trim());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);
  const label = filter.label(t);
  return (
    <label className="filter-text" {...tip(tipText)}>
      <span className="sr-only">{label}</span>
      <input type="search" className="filter-search" value={text} placeholder={filter.placeholder ? filter.placeholder(t) : label} aria-label={label} data-filter={filter.name} {...tip(tipText)} onChange={(e) => setText(e.target.value)} />
    </label>
  );
}

/** Filter values the server receives: every filter except those marked clientSide. */
function serverFilters(config, filters) {
  const local = new Set((config.filters || []).filter((f) => f.clientSide).map((f) => f.name));
  return Object.fromEntries(Object.entries(filters || {}).filter(([k]) => !local.has(k)));
}

/** Rows kept by clientSide filters (for lists the server cannot filter): `matches(row, value)`, or equality on the field. */
function applyClientFilters(config, filters, rows) {
  const local = (config.filters || []).filter((f) => f.clientSide && filters?.[f.name]);
  if (!local.length) return rows;
  return rows.filter((row) => local.every((f) => (f.matches ? f.matches(row, filters[f.name]) : row?.[f.name] === filters[f.name])));
}

/**
 * Generic record page: header with + Add, search and filter row, server-paginated table with Select Columns,
 * sortable headers, row actions (View, Edit, Duplicate, Delete, View JSON, extras), bulk delete, purpose-built
 * create/edit/view modal from field descriptors, custom confirmations, and loading/empty/error states.
 * Filters are selects (options may be a function of the lookups), date pickers, or free text (type 'text'); a filter with
 * `clientSide: true` is applied to the loaded page instead of being sent to the server;
 * `toDuplicate(row)` replaces the generic Duplicate stripping for records whose children keep references (pipelines);
 * `search: false` hides the name search for lists the server cannot search, and `searchPlaceholder(t)` and
 * `searchTip(t)` say what a list's search matches when it is not the name; `lockedReason(row, ctx)` shows Edit and
 * Delete disabled with that explanation for records that cannot change; `bulkDelete: false` turns off row selection;
 * `deniedReason(action, row, ctx)` ('create', 'update', 'delete') returns the missing permission's explanation, which
 * keeps the add button, Edit, and Delete visible but disabled with that tooltip (ctx carries the lookups, so
 * `loadLookups({ apiClient, tenantId, principal })` can load the caller's permissions); `fieldErrorSpecial(t)` refines
 * translated field codes (see fieldErrorMessages); `errorFields(error, t)` places a refusal that is not a validation
 * error (for example 409 AppSlugTaken) on a field; on a form with steps, saving with errors opens the first step
 * that has one (a custom field claims extra keys with `errorKeys`). `createFromUrl(searchParams)` opens the create form
 * preset from the URL (see below). `view: { label(t), tip(t), open(row, ctx) }` replaces
 * the View action and row clicks with a custom viewer (memory content, AA4.13); `intro(ctx)` also receives the
 * lookups, `filters`, and `setFilters`, so a panel above the table can drive server filters (the memory scope list).
 */
export default function ResourceView({ config }) {
  const { t, i18n } = useTranslation();
  const { apiClient, principal } = useAuth();
  const { tenantId } = useApp();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tableId = config.id;
  const ctx = useMemo(() => ({ apiClient, principal, tenantId, t, i18n, navigate, addToast }), [apiClient, principal, tenantId, t, i18n, navigate, addToast]);

  const [items, setItems] = useState([]);
  const [page, setPage] = useState({ pageNumber: 1, pageSize: savedPageSize(tableId), totalCount: 0 });
  const [sort, setSort] = useState({ key: config.defaultSort || 'createdUtc', dir: config.defaultSortDir || 'desc' });
  // ?search= preselects the name search, so other pages can link to one record (for example an approval's deployment).
  const [search, setSearch] = useState(() => searchParams.get('search') || '');
  const debouncedSearch = useDebounce(search, 350);
  const [filters, setFilters] = useState(() => {
    const initial = { ...(config.defaultFilters || {}) };
    for (const key of config.urlFilters || []) {
      const v = searchParams.get(key);
      if (v) initial[key] = v;
    }
    return initial;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [saveWarnings, setSaveWarnings] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const [jsonValue, setJsonValue] = useState(null);
  const [busy, setBusy] = useState(false);
  const [autoRefreshSeconds, setAutoRefreshSeconds] = useState(config.autoRefresh ?? 0);
  const [extraModal, setExtraModal] = useState(null);
  const [options, setOptions] = useState({});
  const [step, setStep] = useState(0);
  const [lookups, setLookups] = useState({});
  const [deletePreview, setDeletePreview] = useState(null);
  // The last list response without its rows, for pages that show envelope fields such as respondingNodeId.
  const [listInfo, setListInfo] = useState(null);
  const requestSeq = useRef(0);

  // Names for ID columns (M1-20). Reloaded with the list so new records resolve too.
  const loadLookups = useCallback(() => {
    if (!apiClient || !config.loadLookups) return;
    config
      .loadLookups({ apiClient, tenantId, principal })
      .then(setLookups)
      .catch(() => setLookups({}));
  }, [apiClient, tenantId, principal, config]);
  useEffect(loadLookups, [loadLookups]);

  const load = useCallback(
    (pageNumber = 1, pageSize = page.pageSize) => {
      if (!apiClient) return;
      const seq = ++requestSeq.current;
      setLoading(true);
      setError(null);
      const params = buildListParams({
        pageNumber,
        pageSize,
        sortKey: SERVER_SORT_KEYS.includes(sort.key) ? sort.key : undefined,
        sortDir: sort.dir,
        search: debouncedSearch,
        filters: serverFilters(config, filters)
      });
      config.api
        .list(apiClient, tenantId, params)
        .then((r) => {
          if (seq !== requestSeq.current) return;
          setItems(r.items || []);
          setListInfo(r);
          setPage({ pageNumber: r.pageNumber || pageNumber, pageSize, totalCount: r.totalCount ?? (r.items || []).length });
          setSelected([]);
        })
        .catch((e) => seq === requestSeq.current && setError(e))
        .finally(() => seq === requestSeq.current && setLoading(false));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [apiClient, tenantId, sort.key, sort.dir, debouncedSearch, filters, config]
  );

  useEffect(() => {
    load(1);
  }, [load]);

  // A list with default filters (open escalations, active freezes) that comes back empty: ask once, without them, whether
  // the tenant has any record of this kind, so the page can tell "none yet" from "none in this view" (UXP1-S007).
  const [anyRecords, setAnyRecords] = useState(null);
  const probeDefaults = Object.values(config.defaultFilters || {}).some((v) => v) && !loading && !error && items.length === 0;
  useEffect(() => {
    if (!probeDefaults || !apiClient || anyRecords !== null) return undefined;
    let live = true;
    config.api
      .list(apiClient, tenantId, buildListParams({ pageNumber: 1, pageSize: 1, filters: {} }))
      .then((r) => live && setAnyRecords((r.totalCount ?? (r.items || []).length) > 0 || (r.items || []).length > 0))
      .catch(() => live && setAnyRecords(true));
    return () => {
      live = false;
    };
  }, [probeDefaults, apiClient, tenantId, config, anyRecords]);
  useEffect(() => {
    if (items.length > 0 && anyRecords === false) setAnyRecords(true);
  }, [items.length, anyRecords]);

  // Window events that change what the lookups hold (for example a freeze applied from a row action, AA3.8) reload
  // them and the list, so row menus and badges follow at once.
  const lookupsEventsRef = useRef(null);
  useEffect(() => {
    lookupsEventsRef.current = () => {
      loadLookups();
      load(page.pageNumber);
    };
  });
  useEffect(() => {
    const events = config.lookupsEvents || [];
    if (events.length === 0) return undefined;
    const handler = () => lookupsEventsRef.current?.();
    for (const name of events) window.addEventListener(name, handler);
    return () => {
      for (const name of events) window.removeEventListener(name, handler);
    };
  }, [config]);

  useAutoRefresh(() => !editing && !jsonValue && load(page.pageNumber, page.pageSize), autoRefreshSeconds);

  const displayItems = applyClientFilters(config, filters, SERVER_SORT_KEYS.includes(sort.key) ? items : sortLocal(items, sort.key, sort.dir));
  const canManage = !config.canManage || config.canManage(ctx);
  const isEditable = (row) => canManage && (config.isEditable ? config.isEditable(row) : !row?.isBuiltIn);
  const canDelete = (row) => canManage && (config.canDelete ? config.canDelete(row) : !row?.isProtected && !row?.isBuiltIn);
  // Records that can never be edited or deleted here (for example derived capabilities) keep Edit and Delete in the menu,
  // disabled, with a tooltip that says why; lockedReason(row, ctx) returns that text, or '' for records that are not locked.
  const lockedTip = (row) => (canManage && config.lockedReason ? config.lockedReason(row, ctx) || '' : '');
  // Actions the caller lacks the permission for stay visible but disabled, with the missing permission as the tooltip.
  const deniedTip = (action, row) => (canManage && config.deniedReason ? config.deniedReason(action, row, { ...ctx, lookups }) || '' : '');
  const blockedTip = (action, row) => lockedTip(row) || deniedTip(action, row);

  const open = (mode, data) => {
    setFieldErrors({});
    setStep(0);
    setEditing({ mode, data });
    if (config.loadOptions) {
      config
        .loadOptions(ctx)
        .then((opts) => {
          setOptions(opts);
          // Defaults that depend on the pick lists (for example built-in prompt templates) apply to new records only.
          if (config.withOptions && mode === 'create') setEditing((e) => (e && e.mode === 'create' ? { ...e, data: config.withOptions(e.data, opts) } : e));
        })
        .catch(() => setOptions({}));
    }
  };
  // A link can open the create form preset (for example a new EvalSet trigger from the performance page):
  // createFromUrl(searchParams) returns { data, clear } or null; data is merged over the blank record and the clear
  // parameters leave the URL so a reload does not open the form again.
  const createFromUrlDone = useRef(false);
  useEffect(() => {
    if (createFromUrlDone.current || !config.createFromUrl || !apiClient) return;
    const preset = config.createFromUrl(searchParams);
    if (!preset) return;
    createFromUrlDone.current = true;
    open('create', { ...(config.blank ? config.blank(ctx) : {}), ...(preset.data || {}) });
    if ((preset.clear || []).length) {
      const next = new URLSearchParams(searchParams);
      for (const key of preset.clear) next.delete(key);
      setSearchParams(next, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config, apiClient, searchParams]);
  // Read the pick lists again, for example after the person added a record on another page (a secret, a profile).
  const reloadOptions = useCallback(() => {
    if (!config.loadOptions) return;
    config
      .loadOptions(ctx)
      .then(setOptions)
      .catch(() => {});
  }, [config, ctx]);
  // Forms whose choices live on other pages read them again when the person comes back to this tab.
  useEffect(() => {
    if (!editing || !config.reloadOptionsOnFocus) return undefined;
    const onFocus = () => reloadOptions();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [editing, config.reloadOptionsOnFocus, reloadOptions]);
  const openRow = (row) => {
    if (config.view) config.view.open(row, extraCtx());
    else if (config.detailPath) navigate(config.detailPath(row));
    else open(isEditable(row) && config.api.update && !deniedTip('update', row) ? 'edit' : 'view', config.toForm ? config.toForm(row) : { ...row });
  };

  // On a form with steps, open the first step that shows one of these errors (keys such as edges[2].calleeAgentId
  // belong to the field edges; a custom field claims more keys with errorKeys).
  const showErrorStep = (errors) => {
    if (!config.steps || !editing) return;
    const keys = Object.keys(errors || {}).map((k) => k.replace(/[[.].*$/, ''));
    const owners = config.fields(editing.data, { ...ctx, mode: editing.mode, options, reloadOptions }).filter((f) => keys.includes(f.name) || (f.errorKeys || []).some((k) => keys.includes(k)));
    if (owners.length) setStep(Math.min(...owners.map((f) => f.step || 0)));
  };

  const save = async () => {
    setBusy(true);
    setFieldErrors({});
    try {
      const d = editing.data;
      const validation = config.validate ? config.validate(d, t, { ...ctx, options }) : null;
      if (validation && Object.keys(validation).length > 0) {
        setFieldErrors(validation);
        showErrorStep(validation);
        return;
      }
      const body = config.toBody ? config.toBody(d, editing.mode, { ...ctx, options }) : d;
      let result;
      if (editing.mode === 'edit') result = await config.api.update(apiClient, tenantId, d.id, body);
      else result = await config.api.create(apiClient, tenantId, body);
      addToast({ type: 'success', message: t(editing.mode === 'edit' ? 'common.toasts.saved' : 'common.toasts.created') });
      // I-08: values the server stored differently (clamped) stay listed on the page until dismissed.
      setSaveWarnings(fieldWarningsOf(result));
      setEditing(null);
      if (config.afterCreate && editing.mode !== 'edit') config.afterCreate(result, { ...ctx, setExtraModal });
      load(page.pageNumber);
    } catch (e) {
      const perField = withListItemErrors(t, fieldErrorMessages(t, e, config.fieldErrorSpecial ? config.fieldErrorSpecial(t) : undefined)) || (config.errorFields ? config.errorFields(e, t) : null);
      if (perField) {
        setFieldErrors(perField);
        showErrorStep(perField);
      }
      addToast({ type: 'error', message: `${errorMessage(t, e)} ${errorDetail(t, e)}`.trim() });
    } finally {
      setBusy(false);
    }
  };

  // Say what a delete takes with it before the operator confirms (M1-06, M1-21).
  const askDelete = (row) => {
    setDeleteTarget(row);
    setDeletePreview(null);
    if (config.deletePreview) {
      config
        .deletePreview(row, ctx)
        .then((p) => setDeletePreview(p ? { id: row.id, ...p } : null))
        .catch(() => setDeletePreview(null));
    }
  };

  const doDelete = async () => {
    try {
      await config.api.remove(apiClient, tenantId, deleteTarget.id);
      addToast({ type: 'success', message: t('common.toasts.deleted') });
      setDeleteTarget(null);
      load(page.pageNumber);
      loadLookups();
    } catch (e) {
      addToast({ type: 'error', message: errorMessage(t, e) });
      setDeleteTarget(null);
    }
  };

  const doBulkDelete = async () => {
    let failed = 0;
    for (const id of selected) {
      try {
        await config.api.remove(apiClient, tenantId, id);
      } catch {
        failed += 1;
      }
    }
    setBulkOpen(false);
    addToast({ type: failed ? 'warning' : 'success', message: t('common.toasts.bulkDeleted', { count: selected.length - failed, failed }) });
    load(page.pageNumber);
  };

  // What row actions, a custom view (`config.view`), and the intro receive besides ctx.
  function extraCtx() {
    return { ...ctx, lookups, reload: () => load(page.pageNumber), reloadLookups: loadLookups, setExtraModal, setJsonValue };
  }

  const columns = [
    ...config.columns({ ...ctx, lookups }),
    {
      key: 'actions',
      label: t('common.generic.actions'),
      tip: t('tips.table.actionsColumn'),
      headerClass: 'right',
      cellClass: 'actions-cell',
      pinned: true,
      render: (r) => (
        <ActionMenu
          label={r.name || r.email || r.id}
          items={[
            config.view
              ? { label: config.view.label(t), tip: config.view.tip(t), onClick: () => config.view.open(r, extraCtx()) }
              : { label: t('common.actions.view'), tip: t(config.detailPath ? 'tips.actions.openDetail' : 'tips.actions.view'), onClick: () => (config.detailPath ? navigate(config.detailPath(r)) : open('view', config.toForm ? config.toForm(r) : { ...r })) },
            {
              label: t('common.actions.edit'),
              tip: blockedTip('update', r) || t('tips.actions.edit'),
              hidden: !config.api.update || (!isEditable(r) && !lockedTip(r)),
              disabled: !!blockedTip('update', r),
              onClick: () => open('edit', config.toForm ? config.toForm(r) : { ...r })
            },
            {
              label: t('common.actions.duplicate'),
              tip: t('tips.actions.duplicate'),
              hidden: !canManage || config.canDuplicate === false || !config.api.create || !!deniedTip('create', r),
              onClick: () => open('create', config.toDuplicate ? config.toDuplicate(r) : stripForDuplicate(config.toForm ? config.toForm(r) : r, config.duplicateStrip || []))
            },
            ...((config.rowActions && config.rowActions(r, extraCtx())) || []),
            { label: t('common.actions.viewJson'), tip: t('tips.actions.viewJson'), onClick: () => setJsonValue(r) },
            {
              label: t('common.actions.delete'),
              tip: blockedTip('delete', r) || t('tips.actions.delete'),
              danger: !blockedTip('delete', r),
              hidden: !config.api.remove || (!canDelete(r) && !lockedTip(r)),
              disabled: !!blockedTip('delete', r),
              onClick: () => askDelete(r)
            }
          ]}
        />
      )
    }
  ];

  const prefix = `resources.${config.id}`;
  // `config.labels` maps label keys to catalog keys; as a function of the lookups it can change them (UXP2-206).
  const labelKeys = typeof config.labels === 'function' ? config.labels(lookups) : config.labels;
  const recordLabel = (key) => t(labelKeys?.[key] || `${prefix}.${key}`);
  const intro = config.intro ? config.intro({ ...extraCtx(), listInfo, filters, setFilters }) : null;
  const allFields = editing ? config.fields(editing.data, { ...ctx, mode: editing.mode, options, reloadOptions }) : [];
  const steps = config.steps || null;
  const fields = steps ? allFields.filter((f) => (f.step || 0) === step) : allFields;
  const missing = isMissingEndpoint(error);
  const defaultsSet = Object.values(config.defaultFilters || {}).some((v) => v);
  const atDefaults = !debouncedSearch && Object.keys({ ...filters, ...(config.defaultFilters || {}) }).every((k) => (filters[k] || '') === ((config.defaultFilters || {})[k] || ''));
  const listEmpty = !loading && !error && items.length === 0 && !debouncedSearch;
  // An empty list with no filter set, or with only the default filters set while the tenant has no record of this kind at
  // all (anyRecords false), is a real empty state with the first action (UXP1-S007, V008).
  const noData = listEmpty && (Object.values(filters).every((v) => !v) || (atDefaults && defaultsSet && anyRecords === false));

  const filterTip = (f) => (typeof f.tip === 'function' ? f.tip(t) : f.tip) || t(`tips.filters.${f.name}`);
  // Options may depend on the lookups (for example agent IDs with their names).
  const filterOptions = (f) => (typeof f.options === 'function' ? f.options(lookups, filters) : f.options || []);
  const defaults = config.defaultFilters || {};
  const filtersChanged = [...new Set([...Object.keys(filters), ...Object.keys(defaults)])].some((k) => (filters[k] || '') !== (defaults[k] || ''));
  const addDenied = deniedTip('create', null);
  const addTip = addDenied || t(`tips.resources.${config.id}.add`, { defaultValue: t('tips.actions.add') });
  // A denied add stays visible with aria-disabled (not disabled, so its tooltip still shows) and does nothing.
  const openCreate = () => {
    if (!addDenied) open('create', config.blank ? config.blank(ctx) : {});
  };
  const addProps = addDenied ? { 'aria-disabled': 'true', 'data-denied': 'true' } : {};

  // The empty state offers the page's primary action (UXP1-V008): `config.emptyAction(ctx)`, or else a lone primary
  // header button (Send message, File report, Run set), repeated with its own test ID.
  const emptyAction = (() => {
    if (config.emptyAction === false) return null;
    if (typeof config.emptyAction === 'function') return config.emptyAction({ ...extraCtx(), lookups });
    if (!config.headerActions) return null;
    const el = config.headerActions({ ...ctx, lookups, reload: () => load(page.pageNumber), setExtraModal });
    if (!isValidElement(el) || el.type !== 'button' || !/\bbutton-(primary|danger)\b/.test(el.props.className || '')) return null;
    return cloneElement(el, { 'data-testid': `empty-${el.props['data-testid'] || 'action'}` });
  })();
  const showAll = () => setFilters(Object.fromEntries(Object.keys({ ...filters, ...(config.defaultFilters || {}) }).map((k) => [k, ''])));
  const emptyMessage = atDefaults && defaultsSet ? (
    <span className="table-empty-text">
      {t('components.table.noneInDefaultView')}{' '}
      <button type="button" className="button-link" onClick={showAll} data-testid="table-show-all" {...tip(t('tips.table.showAll'))}>
        {t('components.table.showAll')}
      </button>
    </span>
  ) : (
    <span className="table-empty-text">
      {t('components.table.noMatches')}{' '}
      {(search || filtersChanged) && (
        <button
          type="button"
          className="button-link"
          data-testid="table-clear-filters"
          {...tip(t('tips.table.clearFilters'))}
          onClick={() => {
            setSearch('');
            setFilters(config.defaultFilters || {});
          }}
        >
          {t('components.filters.clear')}
        </button>
      )}
    </span>
  );
  const loadError = error && !missing ? (
    <ErrorBanner message={[errorMessage(t, error), error.status ? t('components.table.errorStatus', { status: error.status }) : '', errorDetail(t, error)].filter(Boolean).join(' ')} onRetry={() => load(page.pageNumber)} />
  ) : null;

  const filterSlot = (
    <div className="filter-inline">
      {config.search !== false && (
        <input
          type="search"
          className="filter-search"
          value={search}
          placeholder={config.searchPlaceholder ? config.searchPlaceholder(t) : t('components.filters.searchName')}
          aria-label={config.searchPlaceholder ? config.searchPlaceholder(t) : t('components.filters.searchName')}
          {...tip(config.searchTip ? config.searchTip(t) : t('tips.table.search'))}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}
      {(config.filters || []).map((f) =>
        f.type === 'text' ? (
          <TextFilter key={f.name} filter={f} value={filters[f.name]} t={t} tipText={filterTip(f)} onChange={(v) => setFilters((prev) => ({ ...prev, [f.name]: v }))} />
        ) : f.type === 'datetime' ? (
          <label key={f.name} className="filter-date" {...tip(filterTip(f))}>
            <span>{f.label(t)}</span>
            <input {...tip(filterTip(f))} type="datetime-local" value={toLocalInput(filters[f.name])} onChange={(e) => setFilters((prev) => ({ ...prev, [f.name]: toUtcIso(e.target.value) || '' }))} />
          </label>
        ) : (
        <label key={f.name} className="filter-select" {...tip(filterTip(f))}>
          <span className="sr-only">{f.label(t)}</span>
          <select {...tip(filterTip(f))} aria-label={f.label(t)} value={filters[f.name] || ''} onChange={(e) => setFilters((prev) => ({ ...prev, [f.name]: e.target.value }))}>
            <option value="">{f.label(t)}: {t('common.generic.all')}</option>
            {filterOptions(f).map((o) => (
              <option key={o} value={o}>
                {f.optionLabel ? f.optionLabel(o, t, lookups) : t(`enums.${f.enumGroup || f.name}.${o}`, { defaultValue: o })}
              </option>
            ))}
          </select>
        </label>
        )
      )}
      {(search || filtersChanged) && (
        <button
          type="button"
          className="button-ghost button-sm"
          {...tip(t('tips.table.clearFilters'))}
          onClick={() => {
            setSearch('');
            setFilters(config.defaultFilters || {});
          }}
        >
          {t('components.filters.clear')}
        </button>
      )}
    </div>
  );

  // BH-008: pages with a Build category (agents, deployments, apps) lead with Build > New filtered to that category; the
  // plain create form stays beside it for direct editing.
  const buildButton = (testId) =>
    config.buildCategory ? (
      <button type="button" className="button-primary" onClick={() => navigate(pathFor('buildNew', null, { category: config.buildCategory }))} data-testid={testId} {...tip(t(`tips.build.entry.${config.buildCategory}`))}>
        <BuildIcon size={16} /> {t(`build.entry.${config.buildCategory}`)}
      </button>
    ) : null;

  return (
    <div data-tour={`resource-${config.id}`}>
      <PageHeader
        hubKey={config.hubKey}
        title={recordLabel('title')}
        subtitle={recordLabel('subtitle')}
        actions={
          <>
            {config.headerActions && config.headerActions({ ...ctx, lookups, reload: () => load(page.pageNumber), setExtraModal })}
            {config.api.create && canManage && (
              <button type="button" className={config.buildCategory ? 'button-secondary' : 'button-primary'} onClick={openCreate} data-testid="add-button" {...addProps} {...tip(addTip)}>
                <PlusIcon /> {recordLabel('add')}
              </button>
            )}
            {buildButton('open-build')}
          </>
        }
      />

      <FieldWarnings warnings={saveWarnings} onDismiss={() => setSaveWarnings([])} testId="save-warnings" />

      {config.explainer && <Explainer topic={config.explainer} diagram={config.explainerDiagram ? config.explainerDiagram(ctx) : null} />}
      {intro && <div className="page-intro">{intro}</div>}

      {loadError && items.length > 0 && loadError}

      {missing ? (
        <div className="table-frame">
          <EmptyState title={t('common.states.unavailableTitle')} body={t('common.states.unavailableBody', { resource: t(`${prefix}.title`) })} />
        </div>
      ) : noData ? (
        <div className="table-frame">
          <EmptyState
            title={recordLabel('emptyTitle')}
            body={config.buildCategory ? `${t(`${prefix}.emptyBody`)} ${t('common.states.studioHint')}` : recordLabel('emptyBody')}
            action={
              (config.buildCategory || (config.api.create && canManage) || emptyAction) && (
                <div className="flex gap-sm state-actions">
                  {!(config.api.create && canManage) && emptyAction}
                  {config.api.create && canManage && (
                    <button type="button" className={config.buildCategory ? 'button-secondary' : 'button-primary'} onClick={openCreate} {...addProps} {...tip(addTip)}>
                      <PlusIcon /> {recordLabel('add')}
                    </button>
                  )}
                  {buildButton('empty-open-build')}
                </div>
              )
            }
          />
        </div>
      ) : (
        <TableFrame
          tableId={tableId}
          columns={columns}
          items={displayItems}
          loading={loading}
          emptyMessage={emptyMessage}
          error={items.length === 0 ? loadError : null}
          rowId={(r) => r.id}
          onRowClick={openRow}
          sortKey={sort.key}
          sortDir={sort.dir}
          onSort={(key) => setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))}
          totalRecords={page.totalCount}
          pageNumber={page.pageNumber}
          pageSize={page.pageSize}
          onPageChange={(p) => load(p)}
          onPageSizeChange={(s) => {
            persistPageSize(tableId, s);
            setPage((prev) => ({ ...prev, pageSize: s }));
            load(1, s);
          }}
          onRefresh={() => load(page.pageNumber)}
          autoRefreshSeconds={autoRefreshSeconds}
          onAutoRefreshChange={setAutoRefreshSeconds}
          filterSlot={filterSlot}
          selectable={!!config.api.remove && config.bulkDelete !== false}
          selected={selected}
          onSelectChange={setSelected}
          bulkActions={
            <button type="button" className="button-danger button-sm" onClick={() => setBulkOpen(true)} {...tip(t('tips.table.bulkDelete'))}>
              <TrashIcon size={14} /> {t('components.table.bulkDelete')}
            </button>
          }
        />
      )}

      <Modal
        open={!!editing}
        onClose={() => !busy && setEditing(null)}
        size={config.formSize || 'large'}
        title={editing ? recordLabel(editing.mode === 'create' ? 'create' : editing.mode === 'edit' ? 'edit' : 'view') : ''}
        headerMeta={editing?.data?.id ? <code className="cell-id">{editing.data.id}</code> : null}
        footer={
          editing?.mode === 'view' ? (
            <>
              <button type="button" className="button-secondary" onClick={() => setJsonValue(editing.data)} {...tip(t('tips.actions.viewJson'))}>
                {t('common.actions.viewJson')}
              </button>
              {config.api.update && isEditable(editing.data) && (
                <button
                  type="button"
                  className="button-secondary"
                  onClick={() => !deniedTip('update', editing.data) && setEditing((e) => ({ ...e, mode: 'edit' }))}
                  aria-disabled={deniedTip('update', editing.data) ? 'true' : undefined}
                  data-testid="view-edit-button"
                  {...tip(deniedTip('update', editing.data) || t('tips.actions.switchToEdit'))}
                >
                  {t('common.actions.edit')}
                </button>
              )}
              <button type="button" className="button-primary" onClick={() => setEditing(null)} {...tip(t('tips.modal.close'))}>
                {t('common.actions.close')}
              </button>
            </>
          ) : (
            <>
              <button type="button" className="button-secondary" onClick={() => setEditing(null)} disabled={busy} {...tip(t('tips.modal.cancelForm'))}>
                {t('common.actions.cancel')}
              </button>
              {steps && step > 0 && (
                <button type="button" className="button-secondary" onClick={() => setStep((v) => v - 1)} {...tip(t('tips.modal.back'))}>
                  {t('common.actions.back')}
                </button>
              )}
              {steps && step < steps.length - 1 && (
                <button type="button" className="button-secondary" onClick={() => setStep((v) => v + 1)} {...tip(t('tips.modal.next'))}>
                  {t('common.actions.next')}
                </button>
              )}
              <button type="button" className="button-primary" onClick={save} disabled={busy} data-testid="save-button" {...tip(t(editing?.mode === 'edit' ? 'tips.modal.saveEdit' : 'tips.modal.saveCreate'))}>
                {busy ? t('common.generic.saving') : t('common.actions.save')}
              </button>
            </>
          )
        }
      >
        {editing && (
          <>
            {Object.keys(fieldErrors).length > 0 && <div className="error-banner">{t('common.errors.fixFields')}</div>}
            {editing.mode === 'view' && config.viewExtra && config.viewExtra(editing.data, { ...ctx, lookups, options })}
            {editing.mode !== 'create' && config.formNotice && config.formNotice(editing.data, { ...ctx, options })}
            {steps && (
              <div className="stepper" role="tablist" aria-label={t('components.form.steps')}>
                {steps.map((s, i) => (
                  <button key={s} type="button" role="tab" aria-selected={step === i} className={`stepper-step ${step === i ? 'active' : ''}`} onClick={() => setStep(i)} {...tip(t(`tips.resources.${config.id}.steps.${s}`))}>
                    <span className="stepper-index">{i + 1}</span> {t(`${prefix}.steps.${s}`)}
                  </button>
                ))}
              </div>
            )}
            <FormFields fields={fields} data={editing.data} errors={fieldErrors} disabled={editing.mode === 'view'} onChange={(d) => setEditing((e) => ({ ...e, data: d }))} idPrefix={config.id} />
          </>
        )}
      </Modal>

      <ConfirmModal
        open={!!deleteTarget}
        danger
        title={t(`${prefix}.deleteTitle`)}
        message={deletePreview && deletePreview.id === deleteTarget?.id && deletePreview.message ? deletePreview.message : t('common.confirm.deleteNamed', { name: deleteTarget?.name || deleteTarget?.email || deleteTarget?.id })}
        details={deletePreview && deletePreview.id === deleteTarget?.id ? deletePreview.details : null}
        confirmLabel={t('common.actions.delete')}
        confirmTip={t('tips.confirm.delete')}
        confirmWord={config.deleteConfirmWord || ''}
        onConfirm={doDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <ConfirmModal
        open={bulkOpen}
        danger
        title={t('components.table.bulkDelete')}
        message={t('common.confirm.bulkDelete', { count: selected.length })}
        confirmLabel={t('common.actions.delete')}
        confirmTip={t('tips.confirm.bulkDelete')}
        onConfirm={doBulkDelete}
        onCancel={() => setBulkOpen(false)}
      />
      <JsonViewerModal open={!!jsonValue} value={jsonValue} onClose={() => setJsonValue(null)} />
      {extraModal}
    </div>
  );
}
