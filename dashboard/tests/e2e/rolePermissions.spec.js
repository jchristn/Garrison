import { test, expect } from '@playwright/test';
import { installMocks } from './mocks.js';

// UXP2-118: a custom role's permissions are listed, added, and removed in the dashboard through /role-permissions.

const json = (status, body) => ({ status, contentType: 'application/json', body: JSON.stringify(body) });

const PERMISSIONS = [
  { id: 'perm_read', tenantId: 'default', name: 'read-runs', permissionType: 'Permit', resourceTypes: ['Run'], operationTypes: ['Read'], active: true, isBuiltIn: false },
  { id: 'perm_agents', tenantId: 'default', name: 'read-agents', permissionType: 'Permit', resourceTypes: ['Agent'], operationTypes: ['Read'], active: true, isBuiltIn: false }
];

async function openRoles(page, maps) {
  await installMocks(page);
  await page.route(/\/tenants\/[^/]+\/permissions(\?.*)?$/, (route) => (route.request().method() === 'GET' ? route.fulfill(json(200, { objects: PERMISSIONS, totalRecords: PERMISSIONS.length, endOfResults: true })) : route.fallback()));
  await page.route(/\/tenants\/[^/]+\/role-permissions(\?.*)?$/, (route) => {
    const req = route.request();
    if (req.method() === 'GET') return route.fulfill(json(200, { objects: maps, totalRecords: maps.length, endOfResults: true }));
    if (req.method() === 'POST') {
      const body = req.postDataJSON();
      const map = { id: `rpm_${body.permissionId}`, tenantId: 'default', roleId: body.roleId, permissionId: body.permissionId, active: true, isProtected: false };
      maps.push(map);
      return route.fulfill(json(201, map));
    }
    return route.fallback();
  });
  await page.route(/\/tenants\/[^/]+\/role-permissions\/[^/?]+$/, (route) => {
    if (route.request().method() !== 'DELETE') return route.fallback();
    const id = route.request().url().split('/').pop();
    maps.splice(maps.findIndex((m) => m.id === id), 1);
    return route.fulfill({ status: 204, body: '' });
  });
  await page.goto('/');
  await page.locator('#tenantId').fill('default');
  await page.locator('#email').fill('admin@garrison');
  await page.locator('#password').fill('password');
  await page.getByTestId('login-submit').click();
  await expect(page.locator('.dashboard')).toBeVisible();
  await page.goto('/dashboard/access?tab=roles');
}

test('a custom role lists its permissions and takes one more from the Permissions row action', async ({ page }) => {
  const maps = [{ id: 'rpm_perm_read', tenantId: 'default', roleId: 'role_0003', permissionId: 'perm_read', active: true, isProtected: false }];
  await openRoles(page, maps);
  await page.locator('.data-table tbody tr').filter({ has: page.getByText('role-3', { exact: true }) }).locator('.action-menu-trigger').click();
  await page.getByRole('menuitem', { name: 'Permissions' }).click();
  const panel = page.getByTestId('role-permissions');
  await expect(panel.getByTestId('role-permissions-table')).toContainText('read-runs');
  const request = page.waitForRequest((r) => r.method() === 'POST' && /\/role-permissions$/.test(r.url()));
  await panel.getByTestId('role-permission-choice').selectOption('perm_agents');
  await panel.getByTestId('role-permission-add').click();
  expect((await request).postDataJSON()).toEqual({ roleId: 'role_0003', permissionId: 'perm_agents' });
  await expect(panel.getByTestId('role-permissions-table')).toContainText('read-agents');
  const removal = page.waitForRequest((r) => r.method() === 'DELETE' && /\/role-permissions\/rpm_perm_read$/.test(r.url()));
  await panel.locator('tr', { hasText: 'read-runs' }).getByTestId('role-permission-remove').click();
  await removal;
  await expect(panel.getByTestId('role-permissions-table')).not.toContainText('read-runs');
});

test('a built-in role lists its permissions read only', async ({ page }) => {
  const maps = [{ id: 'rpm_builtin', tenantId: 'default', roleId: 'role_0001', permissionId: 'perm_read', active: true, isProtected: true }];
  await openRoles(page, maps);
  await page.locator('.data-table tbody tr').filter({ has: page.getByText('role-1', { exact: true }) }).locator('.action-menu-trigger').click();
  await page.getByRole('menuitem', { name: 'Permissions' }).click();
  const panel = page.getByTestId('role-permissions');
  await expect(panel.getByTestId('role-permissions-table')).toContainText('read-runs');
  await expect(panel.getByTestId('role-permission-add')).toHaveCount(0);
  await expect(panel).toContainText('Clone the role to change them');
});
