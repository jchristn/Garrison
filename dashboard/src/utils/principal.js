// Client-side capabilities derived from the principal. UX only; the server enforces authorization.

export function principalCaps(principal) {
  const isSystemAdmin = !!principal?.isAdmin;
  const isTenantAdmin = !!principal?.isTenantAdmin;
  return {
    isSystemAdmin,
    isTenantAdmin,
    isAdminOfSomething: isSystemAdmin || isTenantAdmin,
    tenantId: principal?.tenantId || null,
    principalName: principal?.principalName || '',
    principalType: principal?.principalType || ''
  };
}

/** i18n key for the principal's role label. */
export function roleKey(principal) {
  if (principal?.isAdmin) return 'roles.systemAdmin';
  if (principal?.isTenantAdmin) return 'roles.tenantAdmin';
  if (principal?.principalType === 'Credential') return 'roles.credential';
  if (principal?.principalType === 'Run') return 'roles.run';
  return 'roles.user';
}

/**
 * The principal's role as shown in the top bar: a system or tenant administrator by that title, a signed-in user by the
 * names of the roles they hold (token details roleNames, for example "Editor"), and otherwise the generic label.
 */
export function roleText(t, principal) {
  // TenantMember is the base role every user of a tenant gets; it names the role only when it is the only one.
  const all = Array.isArray(principal?.roleNames) ? principal.roleNames.filter(Boolean) : [];
  const names = all.length > 1 ? all.filter((n) => n !== 'TenantMember') : all;
  if (!principal?.isAdmin && !principal?.isTenantAdmin && principal?.principalType !== 'Credential' && principal?.principalType !== 'Run' && names.length) return names.join(', ');
  return t(roleKey(principal));
}

/** Whether a principal may see a route with the given requirement. */
export function allowed(requires, principal) {
  const caps = principalCaps(principal);
  if (!requires) return true;
  if (requires === 'systemAdmin') return caps.isSystemAdmin;
  if (requires === 'admin') return caps.isAdminOfSomething;
  return true;
}
