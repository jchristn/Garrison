import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { tip } from './Tooltip.jsx';
import { BackIcon, DownloadIcon, PencilIcon } from './Icons.jsx';
import Markdown from './Markdown.jsx';
import { formatBytes } from '../i18n/formatters.js';
import { errorText } from '../utils/errors.js';
import { PREVIEW_MAX_BYTES, blobBytes, canEdit, decodeText, extensionOf, imageType, prettyJson, previewKind } from '../utils/filePreview.js';

// One file of the conversation shown in the files panel, so it can be reviewed without downloading it: Markdown
// rendered, JSON indented, other text as it is, images as images. Files the browser cannot show here (PDF, Office
// documents, archives) and files over 5 MiB are offered as a download. The view reloads when the agent writes a new
// version. Links in a Markdown file to other files of the conversation open them here.
//
// Text files (Markdown, JSON, and other known text formats) can be edited in place in a monospace editor. The editor
// loads the exact version shown, saves with that version as the base, and answers a 409 FileChanged with a choice:
// save anyway or discard. Editing is paused while the agent works (busy), because the run copies the file space in when
// it starts and back when it ends. onDirty(bool) tells the parent when there are unsaved changes.
export default function FileViewer({ client, conversationId, file, path, filePaths, onOpen, onBack, onDownload, busy = false, onDirty }) {
  const { t } = useTranslation();
  const [state, setState] = useState({ loading: true, error: null, kind: null, text: null, imageUrl: null });
  const [editor, setEditor] = useState(null);
  const [saved, setSaved] = useState(null);
  const area = useRef(null);
  const version = file ? file.currentVersion : null;
  const size = file ? Number(file.sizeBytes) || 0 : 0;
  const kind = previewKind(path);
  const tooLarge = size > PREVIEW_MAX_BYTES;
  const editable = !!file && canEdit(file, path);
  const dirty = !!editor && !editor.loading && editor.text !== editor.original;

  useEffect(() => {
    if (kind === 'binary' || tooLarge) {
      setState({ loading: false, error: null, kind: 'none', text: null, imageUrl: null });
      return undefined;
    }
    let cancelled = false;
    let imageUrl = null;
    setState((s) => ({ ...s, loading: true, error: null }));
    client
      .readFileBlob(conversationId, path)
      .then(async (blob) => {
        if (cancelled) return;
        if (kind === 'image') {
          const typed = blob.type && blob.type.startsWith('image/') ? blob : new Blob([blob], { type: imageType(path) || 'application/octet-stream' });
          imageUrl = URL.createObjectURL(typed);
          setState({ loading: false, error: null, kind: 'image', text: null, imageUrl });
          return;
        }
        const text = decodeText(await blobBytes(blob));
        if (cancelled) return;
        if (text === null) setState({ loading: false, error: null, kind: 'none', text: null, imageUrl: null });
        else if (kind === 'markdown') setState({ loading: false, error: null, kind: 'markdown', text, imageUrl: null });
        else if (kind === 'json') setState({ loading: false, error: null, kind: 'text', text: prettyJson(text, path), imageUrl: null });
        else setState({ loading: false, error: null, kind: 'text', text, imageUrl: null });
      })
      .catch((err) => {
        if (!cancelled) setState({ loading: false, error: err, kind: null, text: null, imageUrl: null });
      });
    return () => {
      cancelled = true;
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [client, conversationId, path, version, kind, tooLarge]);

  useEffect(() => {
    if (onDirty) onDirty(dirty);
  }, [dirty, onDirty]);
  useEffect(() => () => onDirty && onDirty(false), [onDirty]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  useEffect(() => {
    if (!saved) return undefined;
    const timer = setTimeout(() => setSaved(null), 4000);
    return () => clearTimeout(timer);
  }, [saved]);

  // Load the exact version shown, so the save's base matches the text being edited.
  const startEdit = useCallback(async () => {
    if (!file) return;
    const base = file.currentVersion;
    setSaved(null);
    setEditor({ loading: true, base, original: '', text: '', mode: 'write', saving: false, error: null, conflict: null });
    try {
      const text = decodeText(await client.readFile(conversationId, path, base));
      if (text === null) throw Object.assign(new Error('not text'), { code: 'NotEditable' });
      setEditor({ loading: false, base, original: text, text, mode: 'write', saving: false, error: null, conflict: null });
      requestAnimationFrame(() => area.current && area.current.focus());
    } catch (err) {
      setEditor({ loading: false, base, original: '', text: '', mode: 'write', saving: false, error: { kind: 'load', err }, conflict: null, failed: true });
    }
  }, [client, conversationId, path, file]);

  const stopEdit = useCallback(
    (force) => {
      if (!force && dirty && !window.confirm(t('editor.discardConfirm', { path }))) return;
      setEditor(null);
    },
    [dirty, path, t]
  );

  const save = useCallback(
    async (overwrite) => {
      if (!editor || editor.loading || editor.saving || editor.failed) return;
      setEditor((e) => ({ ...e, saving: true, error: null }));
      try {
        const result = await client.writeFile(conversationId, path, editor.text, { baseVersion: overwrite ? null : editor.base });
        setEditor(null);
        setSaved(result && result.version ? result.version : (editor.base || 0) + 1);
      } catch (err) {
        if (err && err.code === 'FileChanged') setEditor((e) => ({ ...e, saving: false, conflict: true }));
        else setEditor((e) => ({ ...e, saving: false, error: { kind: 'save', err } }));
      }
    },
    [client, conversationId, path, editor]
  );

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (!busy) save(false);
    } else if (e.key === 'Escape' && !dirty) {
      e.preventDefault();
      stopEdit(true);
    }
  };

  const back = () => {
    if (editor && dirty && !window.confirm(t('editor.discardConfirm', { path }))) return;
    onBack();
  };

  const editing = !!editor;
  const isMarkdown = kind === 'markdown';
  const ext = extensionOf(path);
  let jsonInvalid = false;
  if (editing && !editor.loading && ext === 'json' && editor.text.trim()) {
    try {
      JSON.parse(editor.text);
    } catch {
      jsonInvalid = true;
    }
  }
  const lineCount = editing && !editor.loading ? editor.text.split('\n').length : 0;
  const errorMessage = (e) => {
    if (!e) return null;
    if (e.err && e.err.code === 'ConversationBusy') return t('editor.busy');
    if (e.err && (e.err.code === 'NotEditable' || /NotEditable/.test(String(e.err.body || '')))) return t('editor.notEditable');
    return `${e.kind === 'load' ? t('editor.loadFailed') : t('editor.saveFailed')} ${errorText(t, e.err)}`;
  };

  return (
    <section className={`file-viewer${editing ? ' is-editing' : ''}`} aria-label={path} data-testid="file-viewer" data-path={path}>
      <div className="file-viewer-header">
        <button type="button" className="icon-button small" onClick={back} aria-label={t('files.back')} {...tip(t('tips.backToFiles'))} data-testid="file-viewer-back">
          <BackIcon />
        </button>
        <div className="file-info">
          <span className="file-path">{path}</span>
          {file ? (
            <span className="file-meta">
              <span>{t('files.version', { number: file.currentVersion })}</span>
              <span>{formatBytes(size)}</span>
              {editing && !editor.loading ? <span className={dirty ? 'editor-dirty' : undefined}>{dirty ? t('editor.unsaved') : t('editor.noChanges')}</span> : null}
            </span>
          ) : null}
        </div>
        {editing ? (
          <div className="editor-actions">
            <button type="button" className="button ghost small" onClick={() => stopEdit(false)} disabled={editor.saving} {...tip(t('tips.cancelEdit'))} data-testid="file-editor-cancel">
              {t('editor.cancel')}
            </button>
            <button type="button" className="button primary small" onClick={() => save(false)} disabled={editor.loading || editor.saving || editor.failed || busy || !dirty} {...tip(busy ? t('tips.editBusy') : t('tips.saveFile'))} data-testid="file-editor-save">
              {editor.saving ? t('editor.saving') : t('editor.save')}
            </button>
          </div>
        ) : (
          <>
            {editable ? (
              <button type="button" className="icon-button small" onClick={startEdit} disabled={busy || state.loading} aria-label={`${t('editor.edit')}: ${path}`} {...tip(busy ? t('tips.editBusy') : t('tips.editFile'))} data-testid="file-viewer-edit">
                <PencilIcon />
              </button>
            ) : null}
            <button type="button" className="icon-button small" onClick={() => onDownload(path)} aria-label={`${t('files.download')}: ${path}`} {...tip(t('tips.download'))} data-testid="file-viewer-download">
              <DownloadIcon />
            </button>
          </>
        )}
      </div>
      {saved ? (
        <p className="notice notice-info small" role="status" data-testid="file-editor-saved">
          {t('editor.saved', { number: saved })}
        </p>
      ) : null}
      {editing ? (
        <div className="file-editor" data-testid="file-editor">
          {editor.loading ? <div className="spinner" role="status" aria-label={t('common.loading')} /> : null}
          {busy && !editor.loading ? (
            <p className="notice notice-warning small" role="status" data-testid="file-editor-busy">
              {t('editor.busy')}
            </p>
          ) : null}
          {editor.error ? (
            <p className="notice notice-error small" role="alert" data-testid="file-editor-error">
              {errorMessage(editor.error)}
            </p>
          ) : null}
          {editor.conflict ? (
            <div className="notice notice-warning small editor-conflict" role="alert" data-testid="file-editor-conflict">
              <span>{t('editor.conflict', { number: file ? file.currentVersion : '?' })}</span>
              <span className="editor-conflict-actions">
                <button type="button" className="button secondary small" onClick={() => save(true)} disabled={editor.saving || busy} {...tip(t('tips.overwrite'))} data-testid="file-editor-overwrite">
                  {t('editor.overwrite')}
                </button>
                <button type="button" className="button ghost small" onClick={() => stopEdit(true)} {...tip(t('tips.discardEdit'))} data-testid="file-editor-discard">
                  {t('editor.discard')}
                </button>
              </span>
            </div>
          ) : null}
          {!editor.loading && !editor.failed ? (
            <>
              {isMarkdown ? (
                <div className="editor-tabs" role="tablist" aria-label={path}>
                  <button type="button" role="tab" aria-selected={editor.mode === 'write'} className={editor.mode === 'write' ? 'active' : undefined} onClick={() => setEditor((e) => ({ ...e, mode: 'write' }))} {...tip(t('tips.writeMode'))} data-testid="file-editor-write">
                    {t('editor.write')}
                  </button>
                  <button type="button" role="tab" aria-selected={editor.mode === 'preview'} className={editor.mode === 'preview' ? 'active' : undefined} onClick={() => setEditor((e) => ({ ...e, mode: 'preview' }))} {...tip(t('tips.previewMode'))} data-testid="file-editor-preview">
                    {t('editor.preview')}
                  </button>
                </div>
              ) : null}
              {editor.mode === 'preview' && isMarkdown ? (
                <div className="file-viewer-markdown editor-preview" data-testid="file-editor-preview-body">
                  <Markdown text={editor.text} filePaths={filePaths} onFile={null} />
                </div>
              ) : (
                <textarea
                  ref={area}
                  className="editor-text"
                  value={editor.text}
                  onChange={(e) => {
                    const text = e.target.value;
                    setEditor((s) => ({ ...s, text }));
                  }}
                  onKeyDown={onKeyDown}
                  spellCheck={isMarkdown || ext === 'txt'}
                  wrap="soft"
                  aria-label={t('editor.label', { path })}
                  readOnly={editor.saving}
                  data-testid="file-editor-text"
                />
              )}
              <div className="editor-status">
                <span>{t('editor.lines', { count: lineCount })}</span>
                {jsonInvalid ? (
                  <span className="editor-warning" data-testid="file-editor-invalid-json">
                    {t('editor.invalidJson')}
                  </span>
                ) : null}
                <span className="editor-shortcut">{t('editor.shortcut')}</span>
              </div>
            </>
          ) : null}
        </div>
      ) : (
        <div className="file-viewer-body">
          {state.loading ? <div className="spinner" role="status" aria-label={t('common.loading')} /> : null}
          {state.error ? (
            <p className="notice notice-error" role="alert">
              {t('files.viewError')} {errorText(t, state.error)}
            </p>
          ) : null}
          {!state.loading && state.kind === 'none' ? (
            <p className="empty-text" data-testid="file-viewer-unavailable">
              {tooLarge ? t('files.previewTooLarge', { size: formatBytes(size) }) : t('files.previewUnavailable')}
            </p>
          ) : null}
          {!state.loading && state.kind === 'markdown' ? (
            <div className="file-viewer-markdown" data-testid="file-viewer-markdown">
              <Markdown text={state.text} filePaths={filePaths} onFile={onOpen} />
            </div>
          ) : null}
          {!state.loading && state.kind === 'text' ? (
            <pre className="file-viewer-text" data-testid="file-viewer-text">
              {state.text}
            </pre>
          ) : null}
          {!state.loading && state.kind === 'image' ? <img className="file-viewer-image" src={state.imageUrl} alt={path} data-testid="file-viewer-image" /> : null}
        </div>
      )}
    </section>
  );
}
