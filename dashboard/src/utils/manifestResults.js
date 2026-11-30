// Reading manifest apply results (LP3.8, BH-008). No imports, so the organization templates (canvas chunk) and the
// studio's apply result (studio chunk) share it without pulling either chunk into the other.

/**
 * The ID of the organization a manifest apply created or updated, from its Organization item, or null. With a name,
 * only that organization's item counts. Build uses it to link an applied draft to the organization's Design tab.
 */
export function appliedOrganizationId(result, name) {
  const item = (result?.items || []).find((i) => i.kind === 'Organization' && (!name || i.name === name));
  return item?.resourceId || null;
}
