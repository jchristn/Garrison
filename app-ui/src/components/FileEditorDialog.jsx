import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from './Modal.jsx';
import { tip } from './Tooltip.jsx';
import Markdown from './Markdown.jsx';
import { formatBytes } from '../i18n/formatters.js';
import { errorText } from '../utils/errors.js';
import { decodeText, extensionOf, previewKind } from '../utils/filePreview.js';

// The text editor for one file of the conversation, in a dialog that takes nearly the whole window. It loads the
// exact version shown in the list, saves with that version as the base, and answers a 409 FileChanged with a choice:
// save anyway or discard. Markdown files can be written, previewed, or both side by side. Saving waits while the agent
// works (busy), because the run copies the file space in when it starts and back when it ends. Closing with unsaved
// changes asks first. onSaved(version) is called after a save, then the dialog closes.
export default function FileEditorDialog({ client, conversationId, file, busy = false, filePaths, onClose, onSaved }) {
  const { t } = useTranslation();
  const path = file.path;
  const isMarkdown = previewKind(path) === 'markdown';
  const ext = extensionOf(path);
  const [editor, setEditor] = useState({ loading: true, base: file.currentVersion, original: '', text: '', saving: false, error: null, conflict: false, failed: false });
  const [mode, setMode] = useState(() => (isMarkdown && typeof window !== 'undefined' && window.innerWidth >= 900 ? 'split' : 'write'));
  const area = useRef(null);
  const dirty = !editor.loading && !editor.failed && editor.text !== editor.original;

  useEffect(() => {
    let cancelled = false;
    const base = file.currentVersion;
    client
      .readFile(conversationId, path, base)
      .then((bytes) => {
        if (cancelled) return;
        const text = decodeText(bytes);
        if (text === null) throw Object.assign(new Error('not text'), { code: 'NotEditable' });
        setEditor({ loading: false, base, original: text, text, saving: false, error: null, conflict: false, failed: false });
        requestAnimationFrame(() => area.current && area.current.focus());
      })
      .catch((err) => {
        if (!cancelled) setEditor((e) => ({ ...e, loading: false, failed: true, error: { kind: 'load', err } }));
      });
    return () => {
      cancelled = true;
    };
    // Load once, at the version the dialog opened on; a newer version arriving later is a conflict, not a reload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client, conversationId, path]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const close = useCallback(() => {
    if (dirty && !window.confirm(t('editor.discardConfirm', { path }))) return;
    onClose();
  }, [dirty, onClose, path, t]);

  const save = useCallback(
    async (overwrite) => {
      if (editor.loading || editor.saving || editor.failed || busy) return;
      setEditor((e) => ({ ...e, saving: true, error: null }));
      try {
        const result = await client.writeFile(conversationId, path, editor.text, { baseVersion: overwrite ? null : editor.base });
        if (onSaved) onSaved(result && result.version ? result.version : (editor.base || 0) + 1);
        onClose();
      } catch (err) {
        if (err && err.code === 'FileChanged') setEditor((e) => ({ ...e, saving: false, conflict: true }));
        else setEditor((e) => ({ ...e, saving: false, error: { kind: 'save', err } }));
      }
    },
    [busy, client, conversationId, editor, onClose, onSaved, path]
  );

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (dirty) save(false);
    }
  };

  let jsonInvalid = false;
  if (!editor.loading && ext === 'json' && editor.text.trim()) {
    try {
      JSON.parse(editor.text);
    } catch {
      jsonInvalid = true;
    }
  }
  const lineCount = editor.loading ? 0 : editor.text.split('\n').length;
  const errorMessage = (e) => {
    if (!e) return null;
    if (e.err && e.err.code === 'ConversationBusy') return t('editor.busy');
    if (e.err && (e.err.code === 'NotEditable' || /NotEditable/.test(String(e.err.body || '')))) return t('editor.notEditable');
    return `${e.kind === 'load' ? t('editor.loadFailed') : t('editor.saveFailed')} ${errorText(t, e.err)}`;
  };
  const showWrite = !isMarkdown || mode !== 'preview';
  const showPreview = isMarkdown && mode !== 'write';

  return (
    <Modal title={path} onClose={close} className="is-editor">
      <div className="editor-dialog" onKeyDown={onKeyDown} data-testid="file-editor">
        <div className="editor-toolbar">
          <span className="file-meta">
            <span>{t('files.version', { number: editor.base })}</span>
            <span>{formatBytes(Number(file.sizeBytes) || 0)}</span>
            {!editor.loading && !editor.failed ? <span className={dirty ? 'editor-dirty' : undefined}>{dirty ? t('editor.unsaved') : t('editor.noChanges')}</span> : null}
          </span>
          {isMarkdown && !editor.failed ? (
            <div className="editor-tabs" role="tablist" aria-label={path}>
              {['write', 'split', 'preview'].map((m) => (
                <button key={m} type="button" role="tab" aria-selected={mode === m} className={`${mode === m ? 'active' : ''}${m === 'split' ? ' editor-tab-split' : ''}`} onClick={() => setMode(m)} {...tip(t(m === 'write' ? 'tips.writeMode' : m === 'split' ? 'tips.splitMode' : 'tips.previewMode'))} data-testid={`file-editor-${m}`}>
                  {t(`editor.${m}`)}
                </button>
              ))}
            </div>
          ) : null}
        </div>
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
            <span>{t('editor.conflict', { number: file.currentVersion })}</span>
            <span className="editor-conflict-actions">
              <button type="button" className="button secondary small" onClick={() => save(true)} disabled={editor.saving || busy} {...tip(t('tips.overwrite'))} data-testid="file-editor-overwrite">
                {t('editor.overwrite')}
              </button>
              <button type="button" className="button ghost small" onClick={onClose} {...tip(t('tips.discardEdit'))} data-testid="file-editor-discard">
                {t('editor.discard')}
              </button>
            </span>
          </div>
        ) : null}
        {editor.loading ? <div className="spinner" role="status" aria-label={t('common.loading')} /> : null}
        {!editor.loading && !editor.failed ? (
          <div className={`editor-panes${showWrite && showPreview ? ' is-split' : ''}`}>
            {showWrite ? (
              <textarea
                ref={area}
                className="editor-text"
                value={editor.text}
                onChange={(e) => {
                  const text = e.target.value;
                  setEditor((s) => ({ ...s, text }));
                }}
                spellCheck={isMarkdown || ext === 'txt'}
                wrap="soft"
                aria-label={t('editor.label', { path })}
                {...tip(t('tips.editorText'))}
                readOnly={editor.saving}
                data-testid="file-editor-text"
              />
            ) : null}
            {showPreview ? (
              <div className="file-viewer-markdown editor-preview" data-testid="file-editor-preview-body">
                <Markdown text={editor.text} filePaths={filePaths} onFile={null} />
              </div>
            ) : null}
          </div>
        ) : null}
        <div className="editor-footer">
          <span className="editor-status">
            {!editor.loading && !editor.failed ? <span>{t('editor.lines', { count: lineCount })}</span> : null}
            {jsonInvalid ? (
              <span className="editor-warning" data-testid="file-editor-invalid-json">
                {t('editor.invalidJson')}
              </span>
            ) : null}
            <span className="editor-shortcut">{t('editor.shortcut')}</span>
          </span>
          <span className="editor-actions">
            <button type="button" className="button ghost" onClick={close} disabled={editor.saving} {...tip(t('tips.cancelEdit'))} data-testid="file-editor-cancel">
              {t('editor.cancel')}
            </button>
            <button type="button" className="button primary" onClick={() => save(false)} disabled={editor.loading || editor.saving || editor.failed || busy || !dirty} {...tip(busy ? t('tips.editBusy') : t('tips.saveFile'))} data-testid="file-editor-save">
              {editor.saving ? t('editor.saving') : t('editor.save')}
            </button>
          </span>
        </div>
      </div>
    </Modal>
  );
}
