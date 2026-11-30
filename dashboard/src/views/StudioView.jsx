import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ActionMenu from '../components/ActionMenu';
import TableFrame from '../components/TableFrame';
import ConfirmModal from '../components/ConfirmModal';
import { LoadingState, EmptyState, ErrorBanner } from '../components/States';
import { Badge } from '../components/StatusBadge';
import { BuildIcon, PlusIcon, RefreshIcon, TrashIcon } from '../components/Icons';
import { tip } from '../components/Tooltip';
import StudioNewDraftModal from '../components/studio/StudioNewDraftModal';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import useDebounce from '../hooks/useDebounce';
import useCallerPermissions from '../hooks/useCallerPermissions';
import usePageSizePref from '../hooks/usePageSizePref';
import { pathFor } from '../config/navConfig';
import { errorMessage } from '../utils/errors';
import { enumLabel } from '../utils/enums';
import { enumTip } from '../utils/tips';
import { formatDateTime, formatNumber, formatRelativeTime } from '../i18n/formatters';
import { DRAFT_STATUSES, draftStatusTone, filterDrafts, studioPermissions } from '../utils/studio';

/**
 * Build > Drafts (AD7.10, BH-001): the studio drafts of the tenant, or only the caller's own (the default), with the title
 * search (sent to the server), status chips (applied in the browser, since the server has no status filter), a new
 * draft (empty or from an existing app), and discard. A draft opens its workspace at /dashboard/studio/{id}. Actions the
 * caller lacks the permission for stay visible but disabled, with the missing permission in the tooltip.
 */
export default function StudioView() {
  const { t, i18n } = useTranslation();
  const { apiClient } = useAuth();
  const { tenantId } = useApp();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const permissions = useCallerPermissions();
  const denied = studioPermissions(t, permissions);
  const lng = i18n.language;
  const [mine, setMine] = useState(true);
  const [search, setSearch] = useState('');
  const [statuses, setStatuses] = useState(() => new Set());
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(null);
  const [creating, setCreating] = useState(false);
  const [discard, setDiscard] = useState(null);
  const [selected, setSelected] = useState([]);
  const [bulkDrafts, setBulkDrafts] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteFailures, setDeleteFailures] = useState([]);
  const query = useDebounce(search, 300);

  const load = useCallback(() => {
    if (!apiClient) return;
    apiClient
      .listStudioDrafts(tenantId, { mine, search: query.trim() || undefined, pageNumber: 1, pageSize: 1000 })
      .then((r) => {
        setRows(r.items || []);
        setError(null);
      })
      .catch((e) => {
        setRows((current) => current || []);
        setError(e);
      });
  }, [apiClient, tenantId, mine, query]);

  useEffect(load, [load]);

  const shown = useMemo(() => filterDrafts(rows, statuses), [rows, statuses]);
  useEffect(() => {
    setSelected((current) => current.filter((id) => shown.some((draft) => draft.id === id)));
  }, [shown]);
  useEffect(() => { setSelected([]); setBulkDrafts(null); setDeleteFailures([]); }, [tenantId]);
  const [pageSize, setPageSize] = usePageSizePref('studio-drafts');
  const [pageNumber, setPageNumber] = useState(1);
  const pages = Math.max(1, Math.ceil(shown.length / pageSize));
  // A filter or refresh that shortens the list keeps the page in range.
  useEffect(() => {
    if (pageNumber > pages) setPageNumber(pages);
  }, [pageNumber, pages]);
  const currentPage = Math.min(pageNumber, pages);
  const pageDrafts = shown.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const pageIds = pageDrafts.map((draft) => draft.id);
  const allSelected = pageIds.length > 0 && pageIds.every((id) => selected.includes(id));
  const toggleAllOnPage = () => setSelected((current) => (allSelected ? current.filter((id) => !pageIds.includes(id)) : [...new Set([...current, ...pageIds])]));
  const toggleSelected = (id) => setSelected((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  const confirmBulkDelete = async () => {
    if (denied.discard || deleting) return;
    setDeleting(true);
    setDeleteFailures([]);
    const failed = [];
    const deleted = [];
    for (const draft of bulkDrafts) {
      try {
        await apiClient.deleteStudioDraft(tenantId, draft.id);
        deleted.push(draft.id);
      } catch (e) {
        failed.push({ id: draft.id, title: draft.title || draft.id, message: errorMessage(t, e) });
      }
    }
    setRows((current) => current.filter((draft) => !deleted.includes(draft.id)));
    setSelected(failed.map((draft) => draft.id));
    setDeleteFailures(failed);
    setBulkDrafts(null);
    setDeleting(false);
    addToast({ type: failed.length ? 'warning' : 'success', message: t('common.toasts.bulkDeleted', { count: deleted.length, failed: failed.length }) });
    load();
  };
  const toggleStatus = (s) =>
    setStatuses((current) => {
      const next = new Set(current);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });

  const confirmDiscard = async () => {
    const draft = discard;
    try {
      await apiClient.deleteStudioDraft(tenantId, draft.id);
      addToast({ type: 'success', message: t('views.studio.discarded', { title: draft.title || draft.id }) });
      load();
    } catch (e) {
      addToast({ type: 'error', message: errorMessage(t, e) });
    } finally {
      setDiscard(null);
    }
  };

  const openDraft = (draft) => navigate(pathFor('studio', draft.id));
  const when = (v) => (v ? <span {...tip(formatDateTime(v, lng))}>{formatRelativeTime(v, lng)}</span> : '-');
  // BH-001: Build > New is the primary way to start; New draft stays for an empty draft or one from an existing app.
  const galleryButton = (testId) => (
    <button type="button" className="button-primary" onClick={() => navigate(pathFor('buildNew'))} data-testid={testId} {...tip(t('tips.build.drafts.fromTemplate'))}>
      <BuildIcon size={16} /> {t('build.drafts.fromTemplate')}
    </button>
  );
  const newButton = (testId) => (
    <button
      type="button"
      className="button-secondary"
      onClick={() => !denied.create && setCreating(true)}
      aria-disabled={denied.create ? 'true' : undefined}
      data-denied={denied.create ? 'true' : undefined}
      data-testid={testId}
      {...tip(denied.create || t('tips.views.studio.newDraft'))}
    >
      <PlusIcon /> {t('views.studio.newDraft')}
    </button>
  );

  return (
    <div data-testid="studio-view">
      <PageHeader
        title={t('views.studio.title')}
        subtitle={t('views.studio.subtitle')}
        actions={
          <>
            <button type="button" className="button-secondary" onClick={load} {...tip(t('tips.views.studio.refresh'))}>
              <RefreshIcon /> {t('views.studio.refresh')}
            </button>
            {newButton('add-button')}
            {galleryButton('studio-from-template')}
          </>
        }
      />
      <div className="panel studio-list">
        <div className="table-filter-row studio-filters">
          <input
            type="search"
            className="filter-search"
            value={search}
            placeholder={t('views.studio.search')}
            aria-label={t('views.studio.search')}
            onChange={(e) => setSearch(e.target.value)}
            data-testid="studio-search"
            {...tip(t('tips.views.studio.search'))}
          />
          <div className="studio-scope" role="radiogroup" aria-label={t('views.studio.scopeLabel')} {...tip(t('tips.views.studio.scope'))}>
            {['mine', 'all'].map((scope) => (
              <button
                key={scope}
                type="button"
                role="radio"
                aria-checked={(scope === 'mine') === mine}
                className={`button-sm ${(scope === 'mine') === mine ? 'button-primary' : 'button-secondary'}`}
                onClick={() => setMine(scope === 'mine')}
                data-testid={`studio-scope-${scope}`}
                {...tip(t(`tips.views.studio.scopes.${scope}`))}
              >
                {t(`views.studio.scopes.${scope}`)}
              </button>
            ))}
          </div>
          <div className="checkbox-grid studio-status-chips" role="group" aria-label={t('views.studio.statusLabel')}>
            {DRAFT_STATUSES.map((s) => (
              <label key={s} className="checkbox-chip" {...tip(t('tips.views.studio.statusChip', { status: enumLabel(t, 'studioDraftStatus', s) }))}>
                <input type="checkbox" checked={statuses.has(s)} onChange={() => toggleStatus(s)} data-testid={`studio-status-${s}`} {...tip(t('tips.views.studio.statusChip', { status: enumLabel(t, 'studioDraftStatus', s) }))} />
                {enumLabel(t, 'studioDraftStatus', s)}
              </label>
            ))}
          </div>
        </div>
        {selected.length > 0 && (
          <div className="table-filter-row" role="status">
            <span>{t('components.table.selected', { count: selected.length, formattedCount: formatNumber(selected.length, {}, lng) })}</span>
            <button type="button" className="button-danger button-sm" disabled={deleting || !!denied.discard} onClick={() => setBulkDrafts(shown.filter((draft) => selected.includes(draft.id)))} data-testid="studio-delete-multiple" {...tip(denied.discard || t('tips.table.bulkDelete'))}>
              <TrashIcon size={14} /> {t('views.studio.deleteMultiple')}
            </button>
          </div>
        )}
        {deleteFailures.map((draft) => <ErrorBanner key={draft.id} message={`${draft.title}: ${draft.message}`} />)}
        {error && <ErrorBanner message={errorMessage(t, error)} onRetry={load} />}
        {rows === null ? (
          <LoadingState />
        ) : shown.length === 0 ? (
          <EmptyState title={t('views.studio.emptyTitle')} body={rows.length ? t('views.studio.emptyFiltered') : t('views.studio.emptyBody')} action={rows.length ? null : <div className="flex gap-sm state-actions">{newButton('studio-empty-new')}{galleryButton('studio-empty-template')}</div>} />
        ) : (
          <TableFrame
            tableId="studio-drafts"
            testId="studio-drafts"
            items={pageDrafts}
            totalRecords={shown.length}
            pageNumber={currentPage}
            pageSize={pageSize}
            onPageChange={setPageNumber}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPageNumber(1);
            }}
            onRefresh={load}
            rowProps={(d) => ({ 'data-draft': d.id })}
            columns={[
              {
                key: 'select',
                label: (
                  <input type="checkbox" checked={allSelected} ref={(input) => { if (input) input.indeterminate = selected.some((id) => pageIds.includes(id)) && !allSelected; }} disabled={deleting || !!denied.discard} onChange={toggleAllOnPage} aria-label={t('components.table.selectAll')} {...tip(denied.discard || t('tips.table.selectAll'))} />
                ),
                tip: t('tips.table.selectAll'),
                pinned: true,
                headerClass: 'select-cell',
                cellClass: 'select-cell',
                render: (d) => <input type="checkbox" checked={selected.includes(d.id)} disabled={deleting || !!denied.discard} onChange={() => toggleSelected(d.id)} aria-label={`${t('components.table.selectRow')}: ${d.title || d.id}`} {...tip(denied.discard || t('tips.table.selectRow'))} />
              },
              {
                key: 'title',
                label: t('views.studio.columns.title'),
                tip: t('tips.views.studio.columns.title'),
                pinned: true,
                csv: (d) => d.title || '',
                render: (d) => (
                  <a
                    href={pathFor('studio', d.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      openDraft(d);
                    }}
                    {...tip(t('tips.views.studio.openDraft'))}
                  >
                    <strong>{d.title || t('views.studio.untitled')}</strong>
                  </a>
                )
              },
              {
                key: 'status',
                label: t('views.studio.columns.status'),
                tip: t('tips.views.studio.columns.status'),
                render: (d) => (
                  <Badge tone={draftStatusTone(d.status)} tip={enumTip(t, 'studioDraftStatus', d.status || 'Open')}>
                    {enumLabel(t, 'studioDraftStatus', d.status || 'Open')}
                  </Badge>
                )
              },
              { key: 'owner', label: t('views.studio.columns.owner'), tip: t('tips.views.studio.columns.owner'), csv: (d) => d.ownerName || d.ownerUserId || '', render: (d) => d.ownerName || d.ownerUserId || '-' },
              { key: 'targetApp', label: t('views.studio.columns.targetApp'), tip: t('tips.views.studio.columns.targetApp'), render: (d) => d.targetApp || '-' },
              { key: 'items', label: t('views.studio.columns.items'), tip: t('tips.views.studio.columns.items'), headerClass: 'right', cellClass: 'right', csv: (d) => (d.items || []).length, render: (d) => formatNumber((d.items || []).length, {}, lng) },
              { key: 'version', label: t('views.studio.columns.version'), tip: t('tips.views.studio.columns.version'), headerClass: 'right', cellClass: 'right', csv: (d) => d.version ?? 1, render: (d) => formatNumber(d.version ?? 1, {}, lng) },
              { key: 'updated', label: t('views.studio.columns.updated'), tip: t('tips.views.studio.columns.updated'), cellClass: 'nowrap', csv: (d) => d.lastUpdateUtc || '', render: (d) => when(d.lastUpdateUtc) },
              {
                key: 'actions',
                label: t('common.generic.actions'),
                tip: t('tips.table.actionsColumn'),
                headerClass: 'right',
                cellClass: 'actions-cell',
                render: (d) => (
                  <ActionMenu
                    label={d.title || d.id}
                    items={[
                      { label: t('views.studio.open'), tip: t('tips.views.studio.openDraft'), onClick: () => openDraft(d) },
                      {
                        label: t('views.studio.discard'),
                        tip: denied.discard || t(d.status === 'PendingApproval' ? 'tips.views.studio.discardPending' : 'tips.views.studio.discard'),
                        danger: !denied.discard,
                        disabled: !!denied.discard,
                        hidden: d.status === 'Discarded',
                        onClick: () => setDiscard(d)
                      }
                    ]}
                  />
                )
              }
            ]}
          />
        )}
      </div>
      {creating && (
        <StudioNewDraftModal
          onClose={() => setCreating(false)}
          onCreated={(draft) => {
            setCreating(false);
            addToast({ type: 'success', message: t('components.studio.newDraft.created', { title: draft?.title || draft?.id }) });
            if (draft?.id) openDraft(draft);
            else load();
          }}
        />
      )}
      <ConfirmModal
        open={!!bulkDrafts}
        danger
        title={t('views.studio.deleteMultiple')}
        message={t('views.studio.deleteMultipleMessage', { count: bulkDrafts?.length || 0 })}
        details={<ul>{bulkDrafts?.map((draft) => <li key={draft.id}>{draft.title || draft.id}</li>)}</ul>}
        confirmLabel={t('views.studio.deleteMultiple')}
        confirmTip={t('tips.confirm.bulkDelete')}
        onConfirm={confirmBulkDelete}
        onCancel={() => { if (!deleting) setBulkDrafts(null); }}
      />
      <ConfirmModal
        open={!!discard}
        danger
        title={t('views.studio.discardTitle')}
        message={t(discard?.status === 'PendingApproval' ? 'views.studio.discardPendingMessage' : 'views.studio.discardMessage', { title: discard?.title || discard?.id })}
        confirmLabel={t('views.studio.discard')}
        confirmTip={t('tips.views.studio.discard')}
        onConfirm={confirmDiscard}
        onCancel={() => setDiscard(null)}
      />
    </div>
  );
}
