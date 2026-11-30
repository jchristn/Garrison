// Build (BH-001 to BH-010) against mocks (tests/e2e/buildMocks.js): the sidebar hub and the old Studio URL, the gallery
// with a template's network diagram drawn by graph-preview, a seeded draft that opens on its Diagram tab, the side
// summary, list view, and keyboard, the entry points from Agents and Organizations, and a 48-agent diagram that stays
// readable. Screenshots of the gallery and the Diagram tab, light and dark at 1280 pixels, go to
// artifacts/build-hub/ at the repository root.

import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { installMocks } from './mocks.js';
import { bigGraph, graphFromManifest, installBuildMocks } from './buildMocks.js';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'artifacts', 'build-hub');
const json = (status, body) => ({ status, contentType: 'application/json', body: JSON.stringify(body) });

async function login(page) {
  await page.goto('/');
  await page.locator('#tenantId').fill('default');
  await page.locator('#email').fill('admin@garrison');
  await page.locator('#password').fill('password');
  await page.getByTestId('login-submit').click();
  await expect(page.locator('.dashboard')).toBeVisible();
}

const theme = (page, value) => page.evaluate((v) => document.documentElement.setAttribute('data-theme', v), value);
const noPageScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

/** Cards of the diagram that overlap one another on screen, as "a|b" pairs. */
const overlappingCards = (page, testId) =>
  page.evaluate((id) => {
    const cards = [...document.querySelectorAll(`[data-testid="${id}"] .react-flow__node.network-flow-card`)].map((n) => ({ id: n.getAttribute('data-id'), r: n.getBoundingClientRect() }));
    const out = [];
    for (let i = 0; i < cards.length; i += 1)
      for (let j = i + 1; j < cards.length; j += 1) {
        const a = cards[i].r;
        const b = cards[j].r;
        if (a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5) out.push(`${cards[i].id}|${cards[j].id}`);
      }
    return out;
  }, testId);

test.beforeEach(async ({ page }) => {
  page.on('dialog', (dialog) => {
    throw new Error(`Native dialog used: ${dialog.message()}`);
  });
  await installMocks(page);
});

test('Build is first under Operate, and the old Studio URL opens Build > Drafts', async ({ page }) => {
  await login(page);
  const items = await page.locator('.sidebar-nav [data-nav]').evaluateAll((els) => els.map((el) => el.getAttribute('data-nav')));
  expect(items.slice(0, 3)).toEqual(['home', 'build', 'invoke']);
  await page.goto('/dashboard/studio');
  await expect(page).toHaveURL('/dashboard/build?tab=studio');
  await expect(page.getByRole('tab', { name: 'Drafts', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('studio-view')).toBeVisible();
  await page.getByTestId('studio-from-template').click();
  await expect(page).toHaveURL('/dashboard/build');
  await expect(page.getByRole('tab', { name: 'New', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('.sidebar-nav [data-nav="build"]')).toHaveClass(/active/);
});

test('previews a template as a network diagram, then seeds a draft that opens on its Diagram tab', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const state = await installBuildMocks(page);
  await login(page);
  await page.goto('/dashboard/build?category=organization&template=siteReliability');
  const preview = page.getByTestId('build-preview');
  await expect(preview).toHaveAttribute('data-template', 'siteReliability');
  const diagram = page.getByTestId('build-preview-diagram');
  await expect(diagram.locator('.react-flow__node[data-id="Organization/site-reliability-org"]')).toBeVisible();
  await expect(diagram.locator('.react-flow__node.network-flow-card')).toHaveCount(10);
  await expect(diagram.locator('[data-network-node="Agent/reliability-lead"]')).toHaveClass(/is-lead/);
  await expect(page.getByTestId('build-preview-diagram-legend')).toContainText('Unit lead');
  await expect(page.getByTestId('build-preview-diagram-legend')).toContainText('Peer line');
  expect(state.previews).toHaveLength(1);
  expect(state.created).toHaveLength(0);
  expect(await overlappingCards(page, 'build-preview-diagram')).toEqual([]);
  expect(await noPageScroll(page)).toBe(true);
  for (const value of ['light', 'dark']) {
    await theme(page, value);
    await page.waitForTimeout(150);
    await page.screenshot({ path: join(SHOTS, `gallery-organization-${value}.png`) });
  }
  await theme(page, 'light');

  // A team template, with its fan-out call labelled and the tools note.
  await page.getByTestId('build-filter-team').click();
  await page.getByTestId('build-card-researchOverview').click();
  await expect(page.getByTestId('build-note-tools')).toContainText('pandoc');
  await expect(diagram.locator('.react-flow__edge-text')).toContainText(['fan-out']);
  await expect(diagram.locator('[data-network-node="Agent/research-orchestrator"]')).toHaveClass(/is-entry/);
  for (const value of ['light', 'dark']) {
    await theme(page, value);
    await page.waitForTimeout(150);
    await page.screenshot({ path: join(SHOTS, `gallery-team-${value}.png`) });
  }
  await theme(page, 'light');

  // Use it: the seeded draft opens on its Diagram tab with the same picture.
  await page.getByTestId('build-filter-organization').click();
  await page.getByTestId('build-card-siteReliability').click();
  await page.getByTestId('build-use').click();
  await expect(page).toHaveURL(/\/dashboard\/studio\/drf_0200$/);
  expect(state.created[0].manifest).toContain('kind: Organization');
  expect(state.created[0].title).toBe('Site reliability');
  await expect(page.getByRole('tab', { name: 'Diagram', exact: true })).toHaveAttribute('aria-selected', 'true');
  const network = page.getByTestId('studio-network');
  await expect(network.locator('.react-flow__node[data-id="OrgUnit/site-reliability-org/latency"]')).toBeVisible();
  await expect(page.getByTestId('studio-back-to-build')).toHaveAttribute('href', '/dashboard/build?tab=studio');

  // A click opens the side summary; Escape closes it; the list view carries the same chart.
  await network.locator('.react-flow__node[data-id="Agent/latency-keeper"]').click();
  const summary = page.getByTestId('studio-network-summary');
  await expect(summary).toContainText('latency-keeper');
  await expect(summary.locator('[data-row="units"]')).toContainText('latency (lead)');
  await expect(summary.locator('[data-row="keepers"]')).toContainText('latency-watch');
  for (const value of ['light', 'dark']) {
    await theme(page, value);
    await page.waitForTimeout(150);
    await page.screenshot({ path: join(SHOTS, `draft-diagram-${value}.png`) });
  }
  await theme(page, 'light');
  await page.keyboard.press('Escape');
  await expect(summary).toHaveCount(0);
  await page.getByTestId('studio-network-toggle').click();
  await expect(page.getByTestId('studio-network-list').locator('[data-list-unit="OrgUnit/site-reliability-org/reliability"]')).toContainText('Lead: reliability-lead');
  await page.getByTestId('studio-network-toggle').click();

  // The editable canvas is still one tab away, renamed.
  await page.getByRole('tab', { name: 'Edit canvas', exact: true }).click();
  await expect(page).toHaveURL(/tab=graph$/);
});

test('opens a node summary from the keyboard', async ({ page }) => {
  await installBuildMocks(page);
  await login(page);
  await page.goto('/dashboard/build?template=supportTriage');
  const diagram = page.getByTestId('build-preview-diagram');
  const entry = diagram.locator('.react-flow__node[data-id="Agent/triage-desk"]');
  await expect(entry).toBeVisible();
  await entry.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('build-preview-diagram-summary')).toHaveAttribute('data-selected', 'Agent/triage-desk');
  await expect(page.getByTestId('build-preview-diagram-summary').locator('[data-row="apps"]')).toContainText('support-triage (entry)');
});

test('Agents, Apps, and Organizations lead into Build on their category', async ({ page }) => {
  await installBuildMocks(page);
  await login(page);
  await page.goto('/dashboard/agents');
  await expect(page.getByTestId('open-build')).toHaveClass(/button-primary/);
  await expect(page.getByTestId('add-button')).toHaveClass(/button-secondary/);
  await page.getByTestId('open-build').click();
  await expect(page).toHaveURL('/dashboard/build?category=agent');
  await page.goto('/dashboard/agents?tab=apps');
  await page.getByTestId('open-build').click();
  await expect(page).toHaveURL('/dashboard/build?category=team');
  await expect(page.locator('.build-category')).toHaveCount(1);
  await page.goto('/dashboard/autonomy?tab=organizations');
  await page.getByTestId('org-open-templates').click();
  await expect(page).toHaveURL('/dashboard/build?category=organization');
  await expect(page.getByTestId('build-card-softwareBuilder')).toBeVisible();
});

test('a 48-agent draft stays readable: no overlapping cards at the fitted zoom, in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const graph = bigGraph();
  await page.route(/\/studio\/drafts\/drf_0400(\/graph|\/diff)?$/, (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path.endsWith('/graph')) return route.fulfill(json(200, graph));
    if (path.endsWith('/diff')) return route.fulfill(json(200, { draftId: 'drf_0400', version: 1, valid: true, items: [] }));
    return route.fulfill(json(200, { id: 'drf_0400', tenantId: 'default', title: 'Platform', status: 'Open', version: 1, ownerName: 'admin', items: [{ kind: 'Organization', name: 'platform-org', operation: 'Upsert' }], layout: [] }));
  });
  await login(page);
  await page.goto('/dashboard/studio/drf_0400');
  const network = page.getByTestId('studio-network');
  await expect(network.locator('.react-flow__node.network-flow-card')).toHaveCount(graph.nodes.filter((n) => n.kind === 'Agent' || n.kind === 'Keeper' || n.kind === 'Pipeline').length);
  expect(await overlappingCards(page, 'studio-network')).toEqual([]);
  // Card names stay at least 8 pixels tall at the fitted zoom.
  const nameHeight = await network.locator('.network-card-name').first().evaluate((el) => el.getBoundingClientRect().height);
  expect(nameHeight).toBeGreaterThanOrEqual(8);
  for (const value of ['light', 'dark']) {
    await theme(page, value);
    await page.waitForTimeout(150);
    await page.screenshot({ path: join(SHOTS, `draft-diagram-48-agents-${value}.png`) });
  }
  expect(graphFromManifest('').nodes).toEqual([]);
});
