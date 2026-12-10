// The Activity panel's model: what the agent did in each turn, laid out in time. Built from the same detail events as
// the inline activity log (Thinking, ToolCall, ToolResult, Progress, Warning; see turns.js), plus the turn's start and
// end. Every tool step gets a category (web, shell, file, agent, mcp, other), a short target (the URL, command, path,
// agent, or server it touched), its offset from the start of the turn, and its duration when the harness reported
// both the call and its result. Time between steps is the model's own time (reading, thinking, writing).

import { describeTool, toolName } from './activity.js';

/** Step categories, in the order the summary lists them. */
export const CATEGORIES = ['web', 'shell', 'file', 'agent', 'mcp', 'other'];

const SHELL = /^(bash|shell|sh|zsh|exec|exec_command|local_shell|run_shell_command|run_command|command|terminal|powershell)$/i;
const WEB = /(web_?search|web_?fetch|google_web_search|fetch_url|browse|browser|http_request|url_fetch|^fetch$|^search$)/i;
const FILE = /^(read|write|edit|multiedit|multi_edit|glob|grep|ls|list|list_directory|read_file|write_file|read_many_files|replace|apply_patch|filechange|file_change|patch|notebookedit|notebook_edit|view|create|str_replace|str_replace_editor|search_files|find_files)$/i;
const AGENT = /^(task|agent|subagent|dispatch_agent)$/i;
const URL_PATTERN = /\bhttps?:\/\/[^\s"'<>)\]]+/gi;

function parse(text) {
  const s = String(text || '').trim();
  if (!s || (s[0] !== '{' && s[0] !== '[')) return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

function serverOf(name) {
  const raw = String(name || '');
  const mcp = raw.match(/^mcp__([^_]+(?:_[^_]+)*?)__/);
  if (mcp) return mcp[1];
  const dotted = raw.match(/^([A-Za-z0-9_-]+)\./);
  return dotted ? dotted[1] : null;
}

function firstLine(text, max = 140) {
  const line = String(text || '').split('\n').find((l) => l.trim()) || '';
  const trimmed = line.trim();
  return trimmed.length > max ? `${trimmed.slice(0, max - 1)}…` : trimmed;
}

function pick(obj, keys) {
  if (!obj || typeof obj !== 'object') return null;
  for (const k of keys) {
    const v = obj[k];
    if (typeof v === 'string' && v.trim()) return v;
    if (Array.isArray(v) && v.length && v.every((x) => typeof x === 'string')) return v.join(' ');
  }
  return null;
}

/** The host of a URL, without a leading www.; null when it does not parse. */
export function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

/** Every http(s) URL in a text. */
export function urlsIn(text) {
  return String(text || '').match(URL_PATTERN) || [];
}

/**
 * What a tool call is and what it touched: { category, tool, target, server, agent }. The category comes from the
 * tool's name (harnesses name the same tools differently: Bash, shell, run_shell_command), the target from its input.
 */
export function classifyTool(name, input) {
  const tool = toolName(name);
  const server = serverOf(name);
  const args = parse(input);
  const action = describeTool(name, input);
  if (action.kind !== 'tool' || AGENT.test(tool)) {
    const agent = action.kind === 'ask' ? action.agent : action.kind === 'askMany' ? action.agents.join(', ') : pick(args, ['subagent_type', 'agent', 'description']);
    return { category: 'agent', tool, target: agent || null, server, agent: agent || null, action };
  }
  if (server === 'garrison' && /^garrison_files_/.test(tool)) {
    return { category: 'file', tool, target: pick(args, ['path']) || null, server, agent: null, action };
  }
  if (!server && SHELL.test(tool)) {
    const command = pick(args, ['command', 'cmd', 'script']) || (args ? null : input);
    return { category: 'shell', tool, target: command ? firstLine(unwrapShell(command)) : null, server, agent: null, action };
  }
  if (WEB.test(tool)) {
    const url = pick(args, ['url', 'uri', 'href']) || urlsIn(input)[0] || null;
    const query = pick(args, ['query', 'q', 'search_query', 'prompt']);
    return { category: 'web', tool, target: url || (query ? firstLine(query) : args ? null : firstLine(input)), server, agent: null, action };
  }
  if (!server && FILE.test(tool)) {
    const path = pick(args, ['file_path', 'path', 'filePath', 'notebook_path', 'pattern', 'absolute_path']);
    return { category: 'file', tool, target: path ? firstLine(path) : args ? null : firstLine(input), server, agent: null, action };
  }
  if (server) return { category: 'mcp', tool, target: `${server} › ${tool}`, server, agent: null, action };
  return { category: 'other', tool, target: args ? null : firstLine(input) || null, server, agent: null, action };
}

/** A command without the `/bin/sh -lc '...'` wrapper some harnesses put around it. */
export function unwrapShell(command) {
  const text = String(command || '').trim();
  const m = text.match(/^(?:\/(?:usr\/)?bin\/)?(?:ba|z)?sh\s+-l?c\s+([\s\S]+)$/);
  if (!m) return text;
  const inner = m[1].trim();
  const q = inner[0];
  if (q !== '"' && q !== "'") return inner;
  return inner.endsWith(q) && inner.length > 1 ? inner.slice(1, -1) : inner.slice(1);
}

function ms(value) {
  const n = Date.parse(value || '');
  return Number.isFinite(n) ? n : null;
}

/**
 * A turn laid out in time:
 * {
 *   startMs, endMs, durationMs (wall clock, null while unknown),
 *   steps: [{ kind: 'tool', key, category, tool, target, label, input, output, status, offsetMs, durationMs }
 *         | { kind: 'thinking', key, text, offsetMs }
 *         | { kind: 'note', key, eventType, text, offsetMs }],
 *   toolMs (time inside timed tool calls), modelMs (the rest of the wall clock), counts (per category)
 * }
 * offsetMs and durationMs are null when the harness gave no timestamp. A running turn's end is `now`.
 */
export function turnTimeline(turn, details, now = Date.now()) {
  const list = Array.isArray(details) ? details : [];
  const stamps = list.map((d) => ms(d.timestampUtc)).filter((v) => v !== null);
  const created = ms(turn && turn.createdUtc);
  const startMs = stamps.length ? Math.min(...stamps, created ?? Infinity) : created;
  const completed = ms(turn && turn.completedUtc);
  const running = !completed;
  const endMs = completed ?? (running && startMs !== null ? Math.max(now, ...stamps) : stamps.length ? Math.max(...stamps) : null);
  const offset = (v) => (v === null || startMs === null ? null : Math.max(0, v - startMs));

  const steps = [];
  const open = [];
  for (const d of list) {
    const at = ms(d.timestampUtc);
    const last = steps[steps.length - 1];
    if (d.eventType === 'Thinking') {
      if (!d.text) continue;
      if (last && last.kind === 'thinking') last.text += `\n\n${d.text}`;
      else steps.push({ kind: 'thinking', key: `t-${d.sequence}`, text: d.text, offsetMs: offset(at) });
    } else if (d.eventType === 'ToolCall') {
      const info = classifyTool(d.toolName, d.text);
      const step = { kind: 'tool', key: d.toolCallId || `c-${d.sequence}`, callId: d.toolCallId || null, name: d.toolName || '?', ...info, input: d.text || '', output: '', status: 'running', atMs: at, offsetMs: offset(at), durationMs: null };
      steps.push(step);
      open.push(step);
    } else if (d.eventType === 'ToolResult') {
      const match = (d.toolCallId && open.find((s) => s.callId === d.toolCallId)) || [...open].reverse().find((s) => s.name === d.toolName) || null;
      const status = d.success === false ? 'failed' : 'ok';
      if (match) {
        open.splice(open.indexOf(match), 1);
        match.output = d.text || '';
        match.status = status;
        if (match.atMs !== null && at !== null) match.durationMs = Math.max(0, at - match.atMs);
      } else {
        const info = classifyTool(d.toolName, '');
        steps.push({ kind: 'tool', key: d.toolCallId || `r-${d.sequence}`, callId: d.toolCallId || null, name: d.toolName || '?', ...info, input: '', output: d.text || '', status, atMs: at, offsetMs: offset(at), durationMs: null });
      }
    } else if (d.text) {
      steps.push({ kind: 'note', key: `n-${d.sequence}`, eventType: d.eventType, text: d.text, offsetMs: offset(at) });
    }
  }
  // A call the harness reported without a result (some report a finished web search as one event) is done once the
  // turn is; one still open while the turn runs is running, and its bar grows with the clock.
  for (const s of open) {
    if (!running) s.status = 'ok';
    else if (s.atMs !== null) s.durationMs = Math.max(0, now - s.atMs);
  }

  const durationMs = startMs !== null && endMs !== null ? Math.max(0, endMs - startMs) : null;
  let toolMs = 0;
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  for (const s of steps) {
    if (s.kind !== 'tool') continue;
    counts[s.category] += 1;
    if (s.durationMs) toolMs += s.durationMs;
  }
  const modelMs = durationMs === null ? null : Math.max(0, durationMs - toolMs);
  return { startMs, endMs, durationMs, running, steps, toolMs, modelMs, counts };
}

/**
 * Everything the conversation touched, for the summary: { hosts, servers, agents, files, commands } as sorted lists
 * of distinct values (commands is a count). Hosts come from web steps and from URLs in commands.
 */
export function touched(timelines) {
  const hosts = new Set();
  const servers = new Set();
  const agents = new Set();
  const files = new Set();
  let commands = 0;
  for (const tl of timelines) {
    for (const s of tl.steps) {
      if (s.kind !== 'tool') continue;
      if (s.category === 'web' || s.category === 'shell') {
        for (const u of urlsIn(s.input)) {
          const h = hostOf(u);
          if (h) hosts.add(h);
        }
        if (s.category === 'web' && s.target && /^https?:/i.test(s.target)) {
          const h = hostOf(s.target);
          if (h) hosts.add(h);
        }
      }
      if (s.category === 'shell') commands += 1;
      if (s.category === 'mcp' && s.server) servers.add(s.server);
      if (s.category === 'agent' && s.agent) for (const a of s.agent.split(', ')) agents.add(a);
      if (s.category === 'file' && s.target) files.add(s.target);
    }
  }
  const sorted = (set) => [...set].sort((a, b) => a.localeCompare(b));
  return { hosts: sorted(hosts), servers: sorted(servers), agents: sorted(agents), files: sorted(files), commands };
}

/** A duration for people: 850 ms, 4.2 s, 2 min 34 s, 1 h 5 min. */
export function formatDuration(value, lng) {
  if (value === null || value === undefined || !Number.isFinite(value)) return '';
  const num = (n, digits = 0) => new Intl.NumberFormat(lng, { maximumFractionDigits: digits }).format(n);
  if (value < 1000) return `${num(Math.round(value))} ms`;
  if (value < 60000) return `${num(value / 1000, value < 10000 ? 1 : 0)} s`;
  const totalSeconds = Math.round(value / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h) return `${num(h)} h ${num(m)} min`;
  return s ? `${num(m)} min ${num(s)} s` : `${num(m)} min`;
}

/**
 * What the agent connected to, for the connection map: one node per web host, MCP server, and other agent, plus one
 * node for files, one for shell commands, and one for other tools. Each is { key, category, label, count, ms, failed }
 * (count of steps, time inside them, failed steps), most used first.
 */
export function connections(timelines) {
  const nodes = new Map();
  const add = (category, label, step) => {
    const key = `${category}:${label}`;
    const node = nodes.get(key) || { key, category, label, count: 0, ms: 0, failed: 0 };
    node.count += 1;
    node.ms += step.durationMs || 0;
    if (step.status === 'failed') node.failed += 1;
    nodes.set(key, node);
  };
  for (const tl of timelines) {
    for (const s of tl.steps) {
      if (s.kind !== 'tool') continue;
      if (s.category === 'web') {
        const url = s.target && /^https?:/i.test(s.target) ? s.target : urlsIn(s.input)[0];
        add('web', (url && hostOf(url)) || '', s);
      } else if (s.category === 'mcp') add('mcp', s.server || s.tool, s);
      else if (s.category === 'agent') for (const a of String(s.agent || s.tool).split(', ')) add('agent', a, s);
      else add(s.category, s.category, s);
    }
  }
  return [...nodes.values()].sort((a, b) => b.count - a.count || b.ms - a.ms || a.label.localeCompare(b.label));
}

/** Time spent per category across timelines, in ms, plus the model's own time: { web, shell, ..., model }. */
export function timeByCategory(timelines) {
  const out = Object.fromEntries([...CATEGORIES, 'model'].map((c) => [c, 0]));
  for (const tl of timelines) {
    out.model += tl.modelMs || 0;
    for (const s of tl.steps) if (s.kind === 'tool' && s.durationMs) out[s.category] += s.durationMs;
  }
  return out;
}
