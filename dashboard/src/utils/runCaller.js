// Who started a run (UXP2-202). Runs Garrison starts on its own name their caller "<kind>:<id or name>": keeper ticks,
// eval cases, shadow judges, trigger fires, escalation answers, and message wakes. Helpers shared by the Runs list and
// the run page, so both show the same readable caller.

/** The caller kinds Garrison writes as a prefix, each followed by ":" and an identifier or a name. */
export const CALLER_KINDS = ['keeper', 'eval', 'shadow', 'trigger', 'escalation', 'message'];

/**
 * A run's caller: { kind, id, raw }. kind is one of CALLER_KINDS, or null for a person, a credential, or an agent (raw
 * is then the name to show). id is the part after the prefix. Null when the run names no caller.
 */
export function callerOf(run) {
  const raw = String(run?.callerName || run?.callerId || '');
  if (!raw) return null;
  const at = raw.indexOf(':');
  if (at > 0) {
    const kind = raw.slice(0, at);
    const id = raw.slice(at + 1);
    if (CALLER_KINDS.includes(kind) && id) return { kind, id, raw };
  }
  return { kind: null, id: null, raw };
}

/** The eval run ID a run's caller names (`eval:evr_...`), or null. */
export function callerEvalRunId(run) {
  const caller = callerOf(run);
  return caller?.kind === 'eval' ? run?.evalRunId || caller.id : null;
}

/** "docs-helper-checks v1" for an eval run, from its set name and version; '' without a name. */
export function evalRunLabel(t, evalRun) {
  if (!evalRun?.setName) return '';
  return evalRun.setVersion ? t('runCaller.setVersion', { name: evalRun.setName, version: evalRun.setVersion }) : evalRun.setName;
}
