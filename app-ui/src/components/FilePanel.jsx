import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { tip } from './Tooltip.jsx';
import { CloseIcon, DownloadIcon, EyeIcon, HistoryIcon, PencilIcon } from './Icons.jsx';
import FileEditorDialog from './FileEditorDialog.jsx';
import FileViewer from './FileViewer.jsx';
import FileVersionsDialog from './FileVersionsDialog.jsx';
import { formatBytes, formatRelativeTime } from '../i18n/formatters.js';
import { downloadFile } from '../utils/download.js';
import { errorText } from '../utils/errors.js';
import { canEdit } from '../utils/filePreview.js';
import { FILE_SORTS, sortFiles } from '../utils/lists.js';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage.js';

// The conversation's file space (AD6.9): every file the agent wrote, live as files change, with view, download, and
// version history, in compact rows sorted by age, size, or name. Files that changed while the panel was open carry a
// "New" badge. View (or a file link in the conversation) shows the file in the panel itself; `viewing` is the path
// shown and `onView(path | null)` changes it. Text files (Markdown, JSON, and other text) have an edit button, in the
// row and in the viewer, that opens the editor dialog; `busy` disables it while the agent works.
export default function FilePanel({ client, conversationId, files, onClose, viewing, onView, busy = false }) {
  const { t } = useTranslation();
  const [versionsOf, setVersionsOf] = useState(null);
  const [editing, setEditing] = useState(null);
  const [saved, setSaved] = useState(null);
  const [downloadError, setDownloadError] = useState(null);
  const [sort, setSort] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.fileSort);
    return FILE_SORTS.includes(saved) ? saved : 'newest';
  });
  const list = files.listing && Array.isArray(files.listing.files) ? files.listing.files.filter((f) => !f.deleted) : [];
  const sorted = sortFiles(list, sort);
  const changeSort = (value) => {
    setSort(value);
    writeStorage(STORAGE_KEYS.fileSort, value);
  };

  const download = async (path, version) => {
    setDownloadError(null);
    try {
      await downloadFile(client, conversationId, path, version);
    } catch (err) {
      setDownloadError(err);
    }
  };

  const listedPaths = list.map((f) => f.path);
  useEffect(() => {
    if (!saved) return undefined;
    const timer = setTimeout(() => setSaved(null), 5000);
    return () => clearTimeout(timer);
  }, [saved]);

  return (
    <aside className="file-panel" aria-labelledby="file-panel-title" data-testid="file-panel">
      <div className="file-panel-header">
        <h2 id="file-panel-title">{t('files.title')}</h2>
        <button type="button" className="icon-button" onClick={onClose} aria-label={t('files.close')} {...tip(t('tips.closeFiles'))}>
          <CloseIcon />
        </button>
      </div>
      {!conversationId ? <p className="empty-text">{t('files.noConversation')}</p> : null}
      {conversationId && viewing ? (
        <FileViewer key={viewing} client={client} conversationId={conversationId} path={viewing} file={list.find((f) => f.path === viewing) || null} filePaths={listedPaths} onOpen={onView} onBack={() => onView(null)} onDownload={(path) => download(path)} onEdit={(path) => setEditing(path)} busy={busy} />
      ) : null}
      {conversationId && !viewing && files.loading ? <div className="spinner" role="status" aria-label={t('common.loading')} /> : null}
      {files.error ? (
        <p className="notice notice-error" role="alert">
          {t('files.loadError')} {errorText(t, files.error)}
        </p>
      ) : null}
      {downloadError ? (
        <p className="notice notice-error" role="alert">
          {t('files.downloadFailed')} {errorText(t, downloadError)}
        </p>
      ) : null}
      {conversationId && !viewing && files.listing ? (
        <div className="file-toolbar">
          <p className="file-summary">{t('files.summary', { count: sorted.length, size: formatBytes(files.listing.totalBytes || 0) })}</p>
          {sorted.length > 1 ? (
            <select className="list-sort" value={sort} onChange={(e) => changeSort(e.target.value)} aria-label={t('files.sort')} data-testid="file-sort" {...tip(t('tips.fileSort'))}>
              {FILE_SORTS.map((s) => (
                <option key={s} value={s}>
                  {t(`files.sorts.${s}`)}
                </option>
              ))}
            </select>
          ) : null}
        </div>
      ) : null}
      {conversationId && !viewing && files.listing && !sorted.length ? <p className="empty-text">{t('files.empty')}</p> : null}
      <ul className="file-list" aria-live="polite" hidden={!!viewing}>
        {sorted.map((f) => (
          <li key={f.path} className="file-item" data-testid="file-item" data-path={f.path}>
            <div className="file-info">
              <span className="file-path">{f.path}</span>
              <span className="file-meta">
                {files.fresh.includes(f.path) ? <span className="badge badge-new">{t('files.newBadge')}</span> : null}
                <span>{t('files.version', { number: f.currentVersion })}</span>
                <span>{formatBytes(f.sizeBytes)}</span>
                <time dateTime={f.lastUpdateUtc}>{t('files.updated', { when: formatRelativeTime(f.lastUpdateUtc) })}</time>
              </span>
            </div>
            <div className="file-actions">
              <button type="button" className="icon-button small" onClick={() => onView(f.path)} aria-label={`${t('files.view')}: ${f.path}`} {...tip(t('tips.view'))} data-testid="file-view">
                <EyeIcon />
              </button>
              {canEdit(f, f.path) ? (
                <button type="button" className="icon-button small" onClick={() => setEditing(f.path)} disabled={busy} aria-label={`${t('editor.edit')}: ${f.path}`} {...tip(busy ? t('tips.editBusy') : t('tips.editFile'))} data-testid="file-edit">
                  <PencilIcon />
                </button>
              ) : null}
              <button type="button" className="icon-button small" onClick={() => setVersionsOf(f)} aria-label={`${t('files.versions')}: ${f.path}`} {...tip(t('tips.versions'))} data-testid="file-versions">
                <HistoryIcon />
              </button>
              <button type="button" className="icon-button small" onClick={() => download(f.path)} aria-label={`${t('files.download')}: ${f.path}`} {...tip(t('tips.download'))} data-testid="file-download">
                <DownloadIcon />
              </button>
            </div>
          </li>
        ))}
      </ul>
      {saved ? (
        <p className="notice notice-info small" role="status" data-testid="file-editor-saved">
          {t('editor.saved', { number: saved.version })} <span className="file-path">{saved.path}</span>
        </p>
      ) : null}
      {editing && list.find((f) => f.path === editing) ? (
        <FileEditorDialog
          client={client}
          conversationId={conversationId}
          file={list.find((f) => f.path === editing)}
          busy={busy}
          filePaths={listedPaths}
          onClose={() => setEditing(null)}
          onSaved={(version) => setSaved({ path: editing, version })}
        />
      ) : null}
      {versionsOf ? <FileVersionsDialog client={client} conversationId={conversationId} file={versionsOf} onDownload={download} onClose={() => setVersionsOf(null)} /> : null}
    </aside>
  );
}
