// A realistic research turn for the Activity panel: thinking, web searches and fetches, shell commands, a delegated
// agent, MCP calls, file writes, a failure, and a warning, with timestamps in seconds from the start of the turn.
const call = (at, id, toolName, input) => ({ at, eventType: 'ToolCall', toolCallId: id, toolName, text: typeof input === 'string' ? input : JSON.stringify(input) });
const result = (at, id, toolName, output, success = true) => ({ at, eventType: 'ToolResult', toolCallId: id, toolName, text: typeof output === 'string' ? output : JSON.stringify(output), success });

export const RESEARCH_STEPS = [
  { at: 1, eventType: 'Thinking', text: 'Plan: survey semantic routing approaches, collect sources, then draft the summary in files/.' },
  call(3, 'w1', 'web_search', { query: 'semantic routing LLM agents 2026' }),
  result(6, 'w1', 'web_search', 'Found 8 results: arxiv.org/abs/2604.01234, docs.typesafe.ai/routing, ...'),
  call(7, 'f1', 'WebFetch', { url: 'https://arxiv.org/abs/2604.01234', prompt: 'Summarize the method' }),
  result(15, 'f1', 'WebFetch', 'The paper proposes embedding-based route selection with a fallback classifier...'),
  call(16, 'f2', 'WebFetch', { url: 'https://docs.typesafe.ai/routing/overview', prompt: 'Key concepts' }),
  result(19, 'f2', 'WebFetch', 'Routes are declared as typed choices...'),
  { at: 21, eventType: 'Thinking', text: 'Two solid sources. Check the local notes before writing.' },
  call(22, 's1', 'exec_command', { cmd: "/bin/sh -lc 'ls -la files/ && cat files/notes.md'" }),
  result(23, 's1', 'exec_command', 'total 8\n-rw-r--r-- notes.md\n# Notes\n- prior art: intent classifiers'),
  call(25, 'a1', 'mcp__garrison__garrison_invoke_agent', { agent: 'citation-checker', input: 'Verify these two citations' }),
  result(41, 'a1', 'mcp__garrison__garrison_invoke_agent', 'Both citations verified.'),
  call(42, 'g1', 'mcp__github__search_code', { q: 'semantic router language:python' }),
  result(44, 'g1', 'mcp__github__search_code', { total_count: 112 }),
  call(45, 'w2', 'web_search', { query: 'aurelio semantic-router benchmarks' }),
  call(48, 'f3', 'WebFetch', { url: 'https://github.com/aurelio-labs/semantic-router', prompt: 'Benchmarks' }),
  result(53, 'f3', 'WebFetch', 'HTTP 429 Too Many Requests', false),
  { at: 54, eventType: 'Warning', text: 'github.com rate limited the fetch; continuing without benchmarks.' },
  call(56, 'e1', 'apply_patch', { path: 'files/semantic-routing-draft.md' }),
  result(58, 'e1', 'apply_patch', 'Success. Updated files/semantic-routing-draft.md'),
  call(59, 's2', 'exec_command', { cmd: "/bin/sh -lc 'wc -w files/semantic-routing-draft.md'" }),
  result(60, 's2', 'exec_command', '1840 files/semantic-routing-draft.md'),
  call(61, 'm1', 'mcp__garrison__garrison_files_write', { path: 'sources.md', content: '- arxiv 2604.01234' }),
  result(62, 'm1', 'mcp__garrison__garrison_files_write', { version: 1 })
];
