/** Read the full permitted profile catalog so configured connections remain discoverable across pages. */
export async function listRuntimeProfiles(client, tenantId, filters = {}) {
  const items = [];
  let pageNumber = 1;
  for (;;) {
    const page = await client.listHarnessProfiles(tenantId, { ...filters, pageNumber, pageSize: 1000 });
    items.push(...(page.items || []));
    if (page.endOfResults !== false || !page.items?.length) return items;
    pageNumber += 1;
  }
}

/** Configured connections and existing tenant/custom harness records share one registry. Built-ins are creation choices. */
export function isConnection(profile) {
  return Boolean(profile?.runtimeConfiguration) || profile?.isBuiltIn === false;
}

/**
 * What a deployment can run on (UXP2-101): the tenant's configured connections and every active built-in connection.
 * A built-in such as builtin/fake or builtin/claude-code runs with the worker's own tools and logins, so a new tenant can
 * deploy an agent before it configures anything. Configured connections come first, then built-ins by name.
 */
export function deployableConnections(profiles) {
  const active = (profiles || []).filter((p) => p.active !== false && (isConnection(p) || p.isBuiltIn));
  const own = active.filter((p) => !p.isBuiltIn);
  const builtIn = active.filter((p) => p.isBuiltIn).sort((a, b) => String(a.name).localeCompare(String(b.name)));
  return [...own, ...builtIn];
}

/** A connection's name for a pick list: built-ins say so, since their names are reserved recipe names. */
export function connectionLabel(t, profile) {
  if (!profile) return '';
  return profile.isBuiltIn ? t('runtime.builtInOption', { name: profile.name }) : profile.name;
}

/** One creation choice per harness type. New Codex connections prefer its streaming app-server driver. */
export function connectionTemplates(profiles) {
  const choices = new Map();
  for (const profile of profiles) {
    if (!profile.isBuiltIn || profile.active === false) continue;
    const existing = choices.get(profile.harnessType);
    if (!existing || (profile.harnessType === 'Codex' && profile.promptDelivery === 'CodexAppServer')) choices.set(profile.harnessType, profile);
  }
  return [...choices.values()];
}
