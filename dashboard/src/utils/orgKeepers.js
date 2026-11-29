// Keepers held by positions in an organization (UX pass 2, UXP2-106 and UXP2-123): which keepers a unit's people
// carry, which keepers a publish would leave outside the organization, and when the canvas should read the keepers
// again. Plain functions, so Node-based tests can import them.

/** Keeper ids a working tree or revision unit carries: its lead's position and each member's. */
export function unitMandateIds(unit) {
  if (!unit) return [];
  const ids = [];
  if (unit.leadMandateId) ids.push(unit.leadMandateId);
  // A lead can also be listed among the members with the same keeper; each keeper counts once.
  for (const m of unit.members || []) if (m?.mandateId && !ids.includes(m.mandateId)) ids.push(m.mandateId);
  for (const p of unit.people || []) if (p?.mandateId && !ids.includes(p.mandateId)) ids.push(p.mandateId);
  return ids;
}

/**
 * The keepers a unit's positions carry, as { id, name, status }, named from `mandates` (list rows); a keeper the list
 * does not hold keeps its id as its name. Works on raw units (leadMandateId, members[].mandateId) and on canvas units
 * (people[].mandateId).
 */
export function unitKeepers(unit, mandates = []) {
  const byId = new Map((mandates || []).map((m) => [m.id, m]));
  return unitMandateIds(unit).map((id) => {
    const m = byId.get(id);
    return { id, name: m?.name || id, status: m?.status || '' };
  });
}

/**
 * Keepers that the live revision attaches to a position and the working tree no longer does, and that are still
 * Active: publishing the working tree leaves them waking outside the organization, with no unit budget, freeze, or
 * chain of command over them (UXP2-123).
 */
export function keepersLeftOutside(liveUnits = [], workingUnits = [], mandates = []) {
  const kept = new Set((workingUnits || []).flatMap(unitMandateIds));
  const byId = new Map((mandates || []).map((m) => [m.id, m]));
  const out = [];
  const seen = new Set();
  for (const u of liveUnits || []) {
    for (const id of unitMandateIds(u)) {
      if (kept.has(id) || seen.has(id)) continue;
      seen.add(id);
      const m = byId.get(id);
      if (m && m.status === 'Active') out.push({ id, name: m.name || id, status: m.status, unit: u.name });
    }
  }
  return out;
}

/** The soonest next wake (epoch milliseconds) among the Active keepers named by `ids`, or null. */
export function soonestWake(mandates = [], ids = []) {
  const wanted = new Set(ids);
  let best = null;
  for (const m of mandates || []) {
    if (!wanted.has(m.id) || m.status !== 'Active' || !m.nextWakeUtc) continue;
    const at = Date.parse(m.nextWakeUtc);
    if (Number.isFinite(at) && (best === null || at < best)) best = at;
  }
  return best;
}

/** How long after a keeper's due wake the canvas reads the keepers again, so the tick has had time to run. */
export const WAKE_REFRESH_DELAY_MS = 5000;

/** The longest the canvas waits between two reads of its keepers while one is attached and active. */
export const WAKE_REFRESH_MAX_MS = 5 * 60 * 1000;

/** How long to wait before reading the keepers again, given the soonest wake and the time now; null when none. */
export function wakeRefreshDelay(soonest, now = Date.now()) {
  if (soonest === null || soonest === undefined) return null;
  const due = soonest - now + WAKE_REFRESH_DELAY_MS;
  return Math.min(WAKE_REFRESH_MAX_MS, Math.max(WAKE_REFRESH_DELAY_MS, due));
}
