// The Activity panel: the overview ring and connection map, the turn picker, swimlanes, and the step rail, drawn from
// a realistic research turn (web, shell, a delegated agent, MCP, files, a failure, and a warning).
import { test, expect } from '@playwright/test';
import { openAnonymously, resetMock, send } from './helpers.js';
import { RESEARCH_STEPS } from './activityFixture.js';

test('draws what the agent did and opens a step from its bar', async ({ page, request }) => {
  await page.setViewportSize({ width: 1400, height: 900 });
  await resetMock(request, { app: { showOperatorDetail: true }, scenario: { chunkMs: 30, holdMs: 30, steps: RESEARCH_STEPS } });
  await openAnonymously(page);
  await send(page, 'Research semantic routing');
  await expect(page.getByTestId('turn').first()).toHaveAttribute('data-phase', 'done');
  await send(page, 'Tighten the draft');
  await expect(page.getByTestId('turn').nth(1)).toHaveAttribute('data-phase', 'done');
  await page.getByTestId('toggle-activity').click();

  const panel = page.getByTestId('activity-panel');
  await expect(panel.locator('.act-ring')).toBeVisible();
  await expect(panel.locator('.act-stats dd')).toHaveText(['2', '22', /s$/, /s$/]);
  const map = panel.locator('.act-map');
  await expect(map).toHaveAttribute('aria-label', /arxiv\.org \(2\)/);
  await expect(map).toHaveAttribute('aria-label', /citation-checker \(2\)/);
  await expect(panel.locator('.act-failed-note')).toHaveText('Failed steps: 2');

  const tiles = page.getByTestId('activity-turn');
  await expect(tiles).toHaveCount(2);
  await expect(tiles.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.locator('.act-lane.cat-web, .act-lane.cat-shell, .act-lane.cat-file, .act-lane.cat-agent, .act-lane.cat-mcp')).toHaveCount(5);

  const steps = page.getByTestId('activity-panel-step');
  await expect(steps).toHaveCount(11);
  await expect(steps.filter({ hasText: 'FAILED' })).toHaveCount(1);
  await panel.locator('.act-lane.cat-agent .act-lane-bar').click();
  const agent = steps.filter({ hasText: 'citation-checker' });
  await expect(agent.locator('details')).toHaveAttribute('open', '');
  await expect(agent).toContainText('Verify these two citations');
  await expect(agent).toContainText('Both citations verified.');

  // The turn chart fits the panel: no sideways scrolling.
  const chart = panel.locator('.act-turn-cols');
  expect(await chart.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await expect(panel.locator('.act-turn-nav-label')).toContainText('Turn 2 of 2');
  await page.getByTestId('activity-turn-previous').click();
  await expect(tiles.nth(0)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('activity-turn-view')).toContainText('Research semantic routing');
  await expect(page.getByTestId('activity-turn-previous')).toBeDisabled();
  await tiles.nth(1).click();
  await expect(panel.locator('.act-turn-nav-label')).toContainText('Turn 2 of 2');
});
