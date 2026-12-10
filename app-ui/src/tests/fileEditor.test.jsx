import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import i18n from '../i18n';
import FileViewer from '../components/FileViewer.jsx';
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

function conflictError() {
  return Object.assign(new Error('changed'), { status: 409, code: 'FileChanged' });
}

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
const q = (id) => host.querySelector(`[data-testid="${id}"]`);

async function render(client, props = {}) {
  const file = { path: 'notes/plan.md', currentVersion: 2, sizeBytes: 40 };
  await act(async () => {
    root.render(<FileViewer client={client} conversationId="cnv_1" path={file.path} file={file} filePaths={[file.path]} onOpen={() => {}} onBack={() => {}} onDownload={() => {}} {...props} />);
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

  it('edits the version shown and saves with it as the base', async () => {
    const client = fakeClient('# Plan\n');
    const dirty = vi.fn();
    await render(client, { onDirty: dirty });
    expect(q('file-viewer-markdown').textContent).toContain('Plan');
    await act(async () => q('file-viewer-edit').click());
    await flush();
    expect(client.readFile).toHaveBeenCalledWith('cnv_1', 'notes/plan.md', 2);
    const area = q('file-editor-text');
    expect(area.value).toBe('# Plan\n');
    expect(q('file-editor-save').disabled).toBe(true);
    await act(async () => type(area, '# Plan\n\nStep one.\n'));
    expect(q('file-editor-save').disabled).toBe(false);
    expect(dirty).toHaveBeenLastCalledWith(true);
    await act(async () => q('file-editor-preview').click());
    expect(q('file-editor-preview-body').textContent).toContain('Step one.');
    await act(async () => q('file-editor-save').click());
    await flush();
    expect(client.writeFile).toHaveBeenCalledWith('cnv_1', 'notes/plan.md', '# Plan\n\nStep one.\n', { baseVersion: 2 });
    expect(q('file-editor')).toBeNull();
    expect(q('file-editor-saved').textContent).toContain('3');
    expect(dirty).toHaveBeenLastCalledWith(false);
  });

  it('saves with Ctrl+S and shows a conflict with a choice', async () => {
    let calls = 0;
    const client = fakeClient('one', async (_id, path, _content, options) => {
      calls += 1;
      if (calls === 1) throw conflictError();
      return { path, version: 5, conflict: false, baseVersion: options.baseVersion };
    });
    await render(client);
    await act(async () => q('file-viewer-edit').click());
    await flush();
    const area = q('file-editor-text');
    await act(async () => type(area, 'two'));
    await act(async () => area.dispatchEvent(new KeyboardEvent('keydown', { key: 's', ctrlKey: true, bubbles: true })));
    await flush();
    expect(q('file-editor-conflict')).not.toBeNull();
    expect(q('file-editor-text').value).toBe('two');
    await act(async () => q('file-editor-overwrite').click());
    await flush();
    expect(client.writeFile).toHaveBeenLastCalledWith('cnv_1', 'notes/plan.md', 'two', { baseVersion: null });
    expect(q('file-editor')).toBeNull();
  });

  it('pauses editing while the agent works and has no edit button for Word', async () => {
    await render(fakeClient('text'), { busy: true });
    expect(q('file-viewer-edit').disabled).toBe(true);
    const word = { path: 'report.docx', currentVersion: 1, sizeBytes: 10 };
    await act(async () => {
      root.render(<FileViewer client={fakeClient('x')} conversationId="cnv_1" path={word.path} file={word} filePaths={[]} onOpen={() => {}} onBack={() => {}} onDownload={() => {}} />);
    });
    await flush();
    expect(q('file-viewer-edit')).toBeNull();
  });

  it('warns about invalid JSON but still lets it be saved', async () => {
    const client = fakeClient('{"a": 1}');
    const file = { path: 'data.json', currentVersion: 1, sizeBytes: 8 };
    await act(async () => {
      root.render(<FileViewer client={client} conversationId="cnv_1" path={file.path} file={file} filePaths={[]} onOpen={() => {}} onBack={() => {}} onDownload={() => {}} />);
    });
    await flush();
    await act(async () => q('file-viewer-edit').click());
    await flush();
    expect(q('file-editor-text').value).toBe('{"a": 1}');
    await act(async () => type(q('file-editor-text'), '{"a": '));
    expect(q('file-editor-invalid-json')).not.toBeNull();
    expect(q('file-editor-save').disabled).toBe(false);
  });
});
