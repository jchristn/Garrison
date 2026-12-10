import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import i18n from '../i18n';
import FileEditorDialog from '../components/FileEditorDialog.jsx';
import FilePanel from '../components/FilePanel.jsx';
import { canEdit } from '../utils/filePreview.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const enc = (s) => new TextEncoder().encode(s);

function fakeClient(text, writeImpl) {
  return {
    readFileBlob: vi.fn(async () => new Blob([enc(text)], { type: 'text/markdown' })),
    readFile: vi.fn(async () => enc(text)),
    writeFile: vi.fn(writeImpl || (async (_id, path, _content, options) => ({ requestedPath: path, path, version: (options.baseVersion || 0) + 1, conflict: false })))
  };
}

const conflictError = () => Object.assign(new Error('changed'), { status: 409, code: 'FileChanged' });

let host;
let root;
beforeAll(async () => {
  await i18n.changeLanguage('en');
});
beforeEach(() => {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

const flush = () => act(async () => { await new Promise((r) => setTimeout(r, 0)); });
const q = (id) => document.querySelector(`[data-testid="${id}"]`);
const FILE = { path: 'notes/plan.md', currentVersion: 2, sizeBytes: 40 };

async function renderDialog(client, props = {}) {
  await act(async () => {
    root.render(<FileEditorDialog client={client} conversationId="cnv_1" file={FILE} filePaths={[FILE.path]} onClose={() => {}} {...props} />);
  });
  await flush();
}

function type(el, value) {
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
  setter.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('file editor', () => {
  it('offers editing only for text files', () => {
    expect(canEdit({ sizeBytes: 10 }, 'a/report.md')).toBe(true);
    expect(canEdit({ sizeBytes: 10 }, 'data.json')).toBe(true);
    expect(canEdit({ sizeBytes: 10 }, 'notes.txt')).toBe(true);
    expect(canEdit({ sizeBytes: 10 }, 'report.docx')).toBe(false);
    expect(canEdit({ sizeBytes: 10 }, 'paper.pdf')).toBe(false);
    expect(canEdit({ sizeBytes: 10 }, 'chart.png')).toBe(false);
    expect(canEdit({ sizeBytes: 10 }, 'blob.unknownext')).toBe(false);
    expect(canEdit({ sizeBytes: 6 * 1024 * 1024 }, 'huge.md')).toBe(false);
  });

  it('puts an edit button on text file rows only, and opens the editor dialog', async () => {
    const client = fakeClient('# Plan\n');
    const files = { loading: false, error: null, fresh: [], listing: { totalBytes: 50, files: [FILE, { path: 'report.docx', currentVersion: 1, sizeBytes: 10 }] } };
    await act(async () => root.render(<FilePanel client={client} conversationId="cnv_1" files={files} viewing={null} onView={() => {}} onClose={() => {}} />));
    const rows = [...host.querySelectorAll('[data-testid="file-item"]')];
    const row = (p) => rows.find((r) => r.dataset.path === p);
    expect(row('notes/plan.md').querySelector('[data-testid="file-edit"]')).not.toBeNull();
    expect(row('report.docx').querySelector('[data-testid="file-edit"]')).toBeNull();
    await act(async () => row('notes/plan.md').querySelector('[data-testid="file-edit"]').click());
    await flush();
    const dialog = document.querySelector('[role="dialog"].is-editor');
    expect(dialog).not.toBeNull();
    expect(q('file-editor-text').value).toBe('# Plan\n');
  });

  it('disables the row edit button while the agent works', async () => {
    const files = { loading: false, error: null, fresh: [], listing: { totalBytes: 40, files: [FILE] } };
    await act(async () => root.render(<FilePanel client={fakeClient('x')} conversationId="cnv_1" files={files} viewing={null} onView={() => {}} onClose={() => {}} busy />));
    expect(q('file-edit').disabled).toBe(true);
  });

  it('edits the version listed and saves with it as the base', async () => {
    const client = fakeClient('# Plan\n');
    const saved = vi.fn();
    const closed = vi.fn();
    await renderDialog(client, { onSaved: saved, onClose: closed });
    expect(client.readFile).toHaveBeenCalledWith('cnv_1', 'notes/plan.md', 2);
    expect(q('file-editor-save').disabled).toBe(true);
    await act(async () => type(q('file-editor-text'), '# Plan\n\nStep one.\n'));
    expect(q('file-editor-save').disabled).toBe(false);
    await act(async () => q('file-editor-preview').click());
    expect(q('file-editor-preview-body').textContent).toContain('Step one.');
    expect(q('file-editor-text')).toBeNull();
    await act(async () => q('file-editor-save').click());
    await flush();
    expect(client.writeFile).toHaveBeenCalledWith('cnv_1', 'notes/plan.md', '# Plan\n\nStep one.\n', { baseVersion: 2 });
    expect(saved).toHaveBeenCalledWith(3);
    expect(closed).toHaveBeenCalled();
  });

  it('saves with Ctrl+S and shows a conflict with a choice', async () => {
    let calls = 0;
    const client = fakeClient('one', async (_id, path) => {
      calls += 1;
      if (calls === 1) throw conflictError();
      return { path, version: 5, conflict: false };
    });
    const closed = vi.fn();
    await renderDialog(client, { onClose: closed });
    const area = q('file-editor-text');
    await act(async () => type(area, 'two'));
    await act(async () => area.dispatchEvent(new KeyboardEvent('keydown', { key: 's', ctrlKey: true, bubbles: true })));
    await flush();
    expect(q('file-editor-conflict')).not.toBeNull();
    expect(q('file-editor-text').value).toBe('two');
    await act(async () => q('file-editor-overwrite').click());
    await flush();
    expect(client.writeFile).toHaveBeenLastCalledWith('cnv_1', 'notes/plan.md', 'two', { baseVersion: null });
    expect(closed).toHaveBeenCalled();
  });

  it('asks before closing with unsaved changes', async () => {
    const closed = vi.fn();
    await renderDialog(fakeClient('text'), { onClose: closed });
    await act(async () => type(q('file-editor-text'), 'changed'));
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    await act(async () => q('file-editor-cancel').click());
    expect(confirm).toHaveBeenCalled();
    expect(closed).not.toHaveBeenCalled();
    confirm.mockReturnValue(true);
    await act(async () => q('file-editor-cancel').click());
    expect(closed).toHaveBeenCalled();
    confirm.mockRestore();
  });

  it('warns about invalid JSON but still lets it be saved', async () => {
    const file = { path: 'data.json', currentVersion: 1, sizeBytes: 8 };
    await act(async () => root.render(<FileEditorDialog client={fakeClient('{"a": 1}')} conversationId="cnv_1" file={file} filePaths={[]} onClose={() => {}} />));
    await flush();
    await act(async () => type(q('file-editor-text'), '{"a": '));
    expect(q('file-editor-invalid-json')).not.toBeNull();
    expect(q('file-editor-save').disabled).toBe(false);
  });
});
