// The organization designer (LP3.11) against mocked APIs: start from the Blank template, build the site reliability
// shape on the Design tab (a root unit with three units below it, leads placed from the people palette, peer lines,
// and Day budgets), watch the live checks clear, undo and redo a change, and publish. Everything is done from the
// keyboard or the toolbar except one drag, so the keyboard path is covered too. No native dialog is ever used.
// Not run by default (targeted-test rule): npx playwright test tests/e2e/orgDesigner.spec.js

import { test, expect } from '@playwright/test';
import { installMocks, organizationStore } from './mocks.js';

async function login(page) {
  await page.goto('/');
  await page.locator('#tenantId').fill('default');
  await page.locator('#email').fill('admin@garrison');
  await page.locator('#password').fill('password');
  await page.getByTestId('login-submit').click();
  await expect(page.locator('.dashboard')).toBeVisible();
}

/** Every organization call goes to a stateful store. The validate route answers 404, so the client checks run. */
async function useStore(page) {
  const store = organizationStore();
  await page.route(/\/v1\.0\/api\/tenants\/[^/]+\/organizations/, (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.pathname.endsWith('/validate')) return route.fulfill({ status: 404, contentType: 'application/json', body: JSON.stringify({ code: 'RouteNotFound', message: 'Not found.' }) });
    const answer = store.handle(req.method(), url, req.postDataJSON?.() ?? null);
    if (!answer) return route.fallback();
    if (answer.status === 204) return route.fulfill({ status: 204, body: '' });
    return route.fulfill({ status: answer.status, contentType: 'application/json', body: JSON.stringify(answer.body) });
  });
  return store;
}

const node = (page, unit) => page.locator(`.react-flow__node[data-id="${unit}"]`);

/** Wait until the canvas stops moving: it fits itself again, with a short animation, after a unit is added. */
async function settle(page) {
  const transform = () => page.locator('.react-flow__viewport').first().evaluate((el) => el.style.transform);
  let last = await transform();
  await expect
    .poll(async () => {
      const now = await transform();
      const same = now === last;
      last = now;
      return same;
    }, { intervals: [300] })
    .toBe(true);
}

/**
 * The canvas fits the tree only down to a readable zoom (UXP1-V002), so on a 1366 px screen with the side panel open
 * a unit can sit past the edge of the canvas. Before a pointer action, drag the empty canvas until the unit is inside
 * the visible part of the canvas, the way a person pans to it.
 */
async function reveal(page, unit) {
  await settle(page);
  // Scroll the page, not the canvas: React Flow puts its own scroll back, so a node scrolled into view snaps away.
  await page.locator('.studio-canvas-flow').scrollIntoViewIfNeeded();
  const plan = await node(page, unit).evaluate((el) => {
    // The part of the canvas a person can see: the side panel lies over its right edge, and the page may cut it.
    const flow = el.closest('.react-flow');
    const wrap = flow.getBoundingClientRect();
    const view = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
    for (let y = Math.max(wrap.top, 0); y < Math.min(wrap.bottom, window.innerHeight); y += 4) {
      for (let x = Math.max(wrap.left, 0); x < Math.min(wrap.right, window.innerWidth); x += 4) {
        const seen = document.elementFromPoint(x, y);
        if (seen && flow.contains(seen)) {
          view.left = Math.min(view.left, x);
          view.top = Math.min(view.top, y);
          view.right = Math.max(view.right, x);
          view.bottom = Math.max(view.bottom, y);
        }
      }
    }
    const r = el.getBoundingClientRect();
    const pad = 12;
    const dx = r.left < view.left + pad ? view.left + pad - r.left : r.right > view.right - pad ? view.right - pad - r.right : 0;
    const dy = r.top < view.top + pad ? view.top + pad - r.top : r.bottom > view.bottom - pad ? view.bottom - pad - r.bottom : 0;
    if (!dx && !dy) return null;
    for (let y = view.top + pad; y < view.bottom - pad; y += 8) {
      for (let x = view.left + pad; x < view.right - pad; x += 8) {
        const inside = x + dx > view.left && x + dx < view.right && y + dy > view.top && y + dy < view.bottom;
        const hit = document.elementFromPoint(x, y);
        if (inside && hit && hit.classList.contains('react-flow__pane')) return { x, y, dx, dy };
      }
    }
    return { x: -1, y: -1, dx, dy };
  });
  if (plan) {
    expect(plan.x, `an empty spot on the canvas to pan ${unit} into view`).toBeGreaterThanOrEqual(0);
    await page.mouse.move(plan.x, plan.y);
    await page.mouse.down();
    await page.mouse.move(plan.x + plan.dx, plan.y + plan.dy, { steps: 8 });
    await page.mouse.up();
  }
  await expect
    .poll(() => node(page, unit).evaluate((el) => {
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return Boolean(hit && el.contains(hit));
    }))
    .toBe(true);
}

async function addUnit(page, { name, parent }) {
  await page.getByTestId('studio-org-add-unit').fill(name);
  if (parent !== undefined) await page.getByTestId('studio-org-add-parent').selectOption(parent);
  await page.getByTestId('studio-org-add-unit').press('Enter');
  await expect(node(page, name)).toBeVisible();
}

/** Pick an agent in the palette and press L on a unit: the keyboard path to a lead. */
async function placeLead(page, agent, unit) {
  await page.locator(`[data-palette-agent="${agent}"]`).click();
  await node(page, unit).focus();
  await page.keyboard.press('l');
  await expect(node(page, unit)).toContainText(agent);
}

async function connect(page, from, to) {
  await node(page, from).focus();
  await page.keyboard.press('c');
  await page.getByTestId('studio-org-connect-to').selectOption(to);
  await page.getByTestId('studio-org-connect-confirm').click();
  await expect(page.locator(`[data-peer-line="${from}~${to}"], [data-peer-line="${to}~${from}"]`)).toBeVisible();
}

async function setDayBudget(page, unit, amount) {
  await reveal(page, unit);
  await node(page, unit).click();
  await page.getByTestId('org-design-panel').getByRole('tab', { name: 'Budget' }).click();
  await page.getByTestId('org-budget-input-Day').fill(String(amount));
  await page.getByTestId('org-budget-save-Day').click();
  // Clear shows once the unit comes back with its budget, so the save has finished before the next step.
  await expect(page.getByTestId('org-budget-clear-Day')).toBeVisible();
  await expect(page.getByTestId('org-budget-error-Day')).toHaveCount(0);
}

test.beforeEach(async ({ page }) => {
  page.on('dialog', (dialog) => {
    throw new Error(`Native dialog used: ${dialog.message()}`);
  });
  await installMocks(page);
});

test('builds the site reliability shape from Blank on the Design tab', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  const store = await useStore(page);
  await login(page);
  await page.goto('/dashboard/autonomy?tab=organizations');

  // New from template now opens Build > New on the organization cards (BH-008); the plain create form makes the empty
  // organization directly, which opens on Design because it has no units yet.
  await page.getByTestId('org-open-templates').click();
  await expect(page).toHaveURL('/dashboard/build?category=organization');
  await expect(page.getByTestId('build-preview')).toHaveAttribute('data-template', 'blankOrganization');
  await page.goto('/dashboard/autonomy?tab=organizations');
  await page.getByTestId('add-button').click();
  await page.locator('.modal #organizations-name').fill('site-reliability');
  await page.locator('.modal').getByTestId('save-button').click();
  await expect(page).toHaveURL(/\/dashboard\/organizations\/org_\d+$/);
  await expect(page.getByTestId('org-design-empty')).toBeVisible();
  await expect(page.getByTestId('org-designer')).toBeVisible();

  // The root unit, then three units below it.
  await addUnit(page, { name: 'reliability' });
  for (const name of ['uptime', 'latency', 'dependencies']) await addUnit(page, { name, parent: 'reliability' });
  expect(store.orgs[0].units.map((u) => [u.name, u.parentUnitId ? 'child' : 'root'])).toEqual([
    ['reliability', 'root'],
    ['uptime', 'child'],
    ['latency', 'child'],
    ['dependencies', 'child']
  ]);

  // Every unit lacks a lead, which the live checks list as warnings with a link to each unit.
  await expect(page.locator('[data-problem-group="warnings"] [data-problem="UnitWithoutLead"]')).toHaveCount(4);
  await page.locator('[data-problem-unit="latency"] button').click();
  await expect(page.locator('[data-unit-panel="latency"]')).toBeVisible();

  // Leads from the palette: three from the keyboard and one by drag and drop.
  await placeLead(page, 'echo-agent', 'reliability');
  await placeLead(page, 'agent-2', 'uptime');
  await placeLead(page, 'agent-3', 'latency');
  await reveal(page, 'dependencies');
  await page.locator('[data-palette-agent="agent-4"]').dragTo(page.locator('[data-lead-slot="dependencies"]'));
  await expect(node(page, 'dependencies')).toContainText('agent-4');
  await expect(page.getByTestId('org-problems-none')).toBeVisible();

  // Peer lines: latency with dependencies and with uptime.
  await connect(page, 'latency', 'dependencies');
  await connect(page, 'latency', 'uptime');

  // Undo removes the last peer line by sending the opposite change, and Redo puts it back.
  await page.getByTestId('org-undo').click();
  await expect(page.locator('[data-peer-line="latency~uptime"], [data-peer-line="uptime~latency"]')).toHaveCount(0);
  await page.getByTestId('org-redo').click();
  await expect(page.locator('[data-peer-line="latency~uptime"], [data-peer-line="uptime~latency"]')).toHaveCount(1);

  // Day budgets: 10 at the root, 2, 2, and 3 below it. A budget above the root's is refused inline by the server.
  await setDayBudget(page, 'reliability', 10);
  await setDayBudget(page, 'uptime', 2);
  await setDayBudget(page, 'latency', 2);
  await setDayBudget(page, 'dependencies', 3);

  const units = Object.fromEntries(store.orgs[0].units.map((u) => [u.name, u]));
  expect(Object.keys(units)).toEqual(['reliability', 'uptime', 'latency', 'dependencies']);
  expect(units.reliability.leadAgentId).toBe('agt_0001');
  expect(units.dependencies.leadAgentId).toBe('agt_0004');
  expect(units.latency.peerLines.map((p) => p.peerUnitId).sort()).toEqual([units.dependencies.id, units.uptime.id].sort());
  expect(units.dependencies.budgets).toEqual([{ period: 'Day', amountUsd: 3 }]);

  // Publishing still happens from the page header.
  await page.getByTestId('org-publish').click();
  await page.getByTestId('org-publish-note').fill('Site reliability from the designer');
  await page.getByTestId('org-publish-submit').click();
  await expect(page.getByTestId('org-pending')).toHaveCount(0);

  // No sideways page scroll at 1366x768 with the sidebar open.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
