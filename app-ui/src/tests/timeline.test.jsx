import { describe, it, expect, beforeAll, afterEach } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import i18n from '../i18n';
import ActivityPanel from '../components/ActivityPanel.jsx';
import { classifyTool, formatDuration, touched, turnTimeline, unwrapShell } from '../utils/timeline.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const T0 = Date.parse('2026-12-10T21:56:20Z');
const at = (s) => new Date(T0 + s * 1000).toISOString();

const TURN = { runId: 'run_1', turn: 1, message: 'Research Jev\nmore', status: 'Succeeded', createdUtc: at(0), completedUtc: at(100) };
const DETAILS = [
  { sequence: 3, eventType: 'Thinking', text: 'Plan the search', timestampUtc: at(2) },
  { sequence: 4, eventType: 'ToolCall', toolName: 'web_search', toolCallId: 'w1', text: 'https://docs.typesafe.ai/primitives/choice', timestampUtc: at(10) },
  { sequence: 5, eventType: 'ToolCall', toolName: 'shell', toolCallId: 's1', text: '{"command":"/bin/sh -lc \'cat deliverables/a.md\'"}', timestampUtc: at(40) },
  { sequence: 6, eventType: 'ToolResult', toolName: 'shell', toolCallId: 's1', text: '# A', success: true, timestampUtc: at(42) },
  { sequence: 7, eventType: 'ToolCall', toolName: 'mcp__garrison__garrison_invoke_agent', toolCallId: 'a1', text: '{"agent":"research-writer","input":"Write it"}', timestampUtc: at(50) },
  { sequence: 8, eventType: 'ToolResult', toolName: 'mcp__garrison__garrison_invoke_agent', toolCallId: 'a1', text: 'done', success: false, timestampUtc: at(80) },
  { sequence: 9, eventType: 'ToolCall', toolName: 'mcp__github__create_issue', toolCallId: 'g1', text: '{"title":"x"}', timestampUtc: at(85) },
  { sequence: 10, eventType: 'ToolResult', toolName: 'mcp__github__create_issue', toolCallId: 'g1', text: '{"number":7}', timestampUtc: at(86) },
  { sequence: 11, eventType: 'ToolCall', toolName: 'Write', toolCallId: 'f1', text: '{"file_path":"files/report.md","content":"x"}', timestampUtc: at(90) },
  { sequence: 12, eventType: 'ToolResult', toolName: 'Write', toolCallId: 'f1', text: 'ok', timestampUtc: at(91) },
  { sequence: 13, eventType: 'Warning', text: 'Slow tool', timestampUtc: at(95) }
];

describe('timeline', () => {
  it('classifies tools across harnesses and finds what they touched', () => {
    expect(classifyTool('Bash', '{"command":"ls -la"}')).toMatchObject({ category: 'shell', target: 'ls -la' });
    expect(classifyTool('run_shell_command', '{"command":"git status"}')).toMatchObject({ category: 'shell', target: 'git status' });
    expect(classifyTool('WebFetch', '{"url":"https://example.com/a","prompt":"read"}')).toMatchObject({ category: 'web', target: 'https://example.com/a' });
    expect(classifyTool('web_search', 'site:docs.typesafe.ai pricing')).toMatchObject({ category: 'web', target: 'site:docs.typesafe.ai pricing' });
    expect(classifyTool('Edit', '{"file_path":"src/a.js"}')).toMatchObject({ category: 'file', target: 'src/a.js' });
    expect(classifyTool('mcp__garrison__garrison_files_write', '{"path":"notes/a.md"}')).toMatchObject({ category: 'file', target: 'notes/a.md' });
    expect(classifyTool('garrison.garrison_invoke_agent', '{"agent":"writer"}')).toMatchObject({ category: 'agent', agent: 'writer' });
    expect(classifyTool('Task', '{"subagent_type":"explorer","prompt":"x"}')).toMatchObject({ category: 'agent', agent: 'explorer' });
    expect(classifyTool('mcp__github__create_issue', '{}')).toMatchObject({ category: 'mcp', server: 'github' });
    expect(classifyTool('TodoWrite', '{}')).toMatchObject({ category: 'other' });
  });

  it('unwraps shell commands', () => {
    expect(unwrapShell("/bin/sh -lc 'cat a.md'")).toBe('cat a.md');
    expect(unwrapShell('/bin/bash -c "echo hi"')).toBe('echo hi');
    expect(unwrapShell('/bin/sh -lc "mkdir -p d; cat > d/a <<\'EOF\'\nx\nEOF')).toBe("mkdir -p d; cat > d/a <<'EOF'\nx\nEOF");
    expect(unwrapShell('ls')).toBe('ls');
  });

  it('lays a turn out in time', () => {
    const tl = turnTimeline(TURN, DETAILS);
    expect(tl.durationMs).toBe(100000);
    expect(tl.running).toBe(false);
    const tools = tl.steps.filter((s) => s.kind === 'tool');
    expect(tools.map((s) => s.category)).toEqual(['web', 'shell', 'agent', 'mcp', 'file']);
    expect(tools[0]).toMatchObject({ offsetMs: 10000, durationMs: null, status: 'ok' });
    expect(tools[1]).toMatchObject({ offsetMs: 40000, durationMs: 2000, status: 'ok', target: 'cat deliverables/a.md', output: '# A' });
    expect(tools[2]).toMatchObject({ durationMs: 30000, status: 'failed', agent: 'research-writer' });
    expect(tl.toolMs).toBe(34000);
    expect(tl.modelMs).toBe(66000);
    expect(tl.counts).toMatchObject({ web: 1, shell: 1, agent: 1, mcp: 1, file: 1, other: 0 });
    expect(tl.steps[0]).toMatchObject({ kind: 'thinking', offsetMs: 2000 });
    expect(tl.steps[tl.steps.length - 1]).toMatchObject({ kind: 'note', eventType: 'Warning' });
  });

  it('grows a running step with the clock', () => {
    const running = { ...TURN, status: 'Running', completedUtc: null };
    const tl = turnTimeline(running, DETAILS.slice(0, 3), T0 + 60000);
    expect(tl.running).toBe(true);
    expect(tl.durationMs).toBe(60000);
    const shell = tl.steps.find((s) => s.category === 'shell');
    expect(shell).toMatchObject({ status: 'running', durationMs: 20000 });
  });

  it('lists what the conversation touched', () => {
    const seen = touched([turnTimeline(TURN, DETAILS)]);
    expect(seen).toEqual({ hosts: ['docs.typesafe.ai'], servers: ['github'], agents: ['research-writer'], files: ['files/report.md'], commands: 1 });
  });

  it('formats durations', () => {
    expect(formatDuration(850, 'en')).toBe('850 ms');
    expect(formatDuration(4200, 'en')).toBe('4.2 s');
    expect(formatDuration(154000, 'en')).toBe('2 min 34 s');
    expect(formatDuration(3900000, 'en')).toBe('1 h 5 min');
    expect(formatDuration(null, 'en')).toBe('');
  });
});

describe('ActivityPanel', () => {
  let container;
  let root;
  beforeAll(async () => {
    await i18n.changeLanguage('en');
  });
  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it('draws the overview, follows the newest turn, and switches turns', async () => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    const older = { turn: { ...TURN, runId: 'run_0', message: 'Hello' }, details: [], loading: false, error: null };
    const newest = { turn: TURN, details: DETAILS, loading: false, error: null };
    await act(async () => root.render(<ActivityPanel conversationId="cnv_1" entries={[older, newest]} now={T0} agentName="Research Desk" onClose={() => {}} />));
    const stats = [...container.querySelectorAll('.act-stats dd')].map((d) => d.textContent);
    expect(stats).toEqual(['2', '5', '34 s', '3 min 20 s']);
    expect(container.querySelector('.act-ring')).not.toBeNull();
    const map = container.querySelector('.act-map');
    expect(map.getAttribute('aria-label')).toContain('docs.typesafe.ai (1)');
    expect(map.getAttribute('aria-label')).toContain('github (1)');
    expect(map.textContent).toContain('Research Desk');
    const tiles = [...container.querySelectorAll('[data-testid="activity-turn"]')];
    expect(tiles.map((t) => `${t.dataset.runId}:${t.getAttribute('aria-pressed')}`)).toEqual(['run_0:false', 'run_1:true']);
    const lanes = [...container.querySelectorAll('.act-lane')].map((l) => l.className);
    expect(lanes.filter((c) => c.includes('cat-')).length).toBe(5);
    const steps = [...container.querySelectorAll('[data-testid="activity-panel-step"]')];
    expect(steps.map((s) => `${s.dataset.category}:${s.dataset.status}`)).toEqual(['web:ok', 'shell:ok', 'agent:failed', 'mcp:ok', 'file:ok']);
    expect(steps[1].textContent).toContain('cat deliverables/a.md');
    expect(steps[2].textContent).toContain('Asking research-writer');
    // A bar in the timeline opens its step.
    await act(async () => container.querySelectorAll('.act-lane-bar')[1].click());
    expect(steps.filter((s) => s.querySelector('details').open)).toHaveLength(1);
    await act(async () => tiles[0].click());
    expect(container.querySelector('[data-testid="activity-turn-view"]').dataset.runId).toBe('run_0');
    expect(container.textContent).toContain('The agent answered this turn without using any tools.');
  });
});
