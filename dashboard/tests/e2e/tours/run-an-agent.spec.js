// The Run an agent tour (LP4.7, LP4.10) against mocked APIs: start it, walk every step to Done with each step's target
// visible, and check it is listed as finished.
// Not run by default (targeted-test rule). Run it with: npx playwright test tests/e2e/tours/run-an-agent.spec.js

import { test, expect } from '@playwright/test';
import { installMocks } from '../mocks.js';
import { expectFinished, login, refuseDialogs, walkTour } from './tourHelpers.js';

test.beforeEach(async ({ page }) => {
  refuseDialogs(page);
  await installMocks(page);
});

test('walks the Run an agent tour to the end on a populated tenant', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await login(page);
  await page.goto('/dashboard/invoke');
  await page.getByTestId('hub-tour').click();
  await walkTour(page, 'run-an-agent');
  // UXP2-017: the tour ends on the run's trail, not beside the Trail tab with the transcript open.
  await expect(page.locator('[data-tour="run-tab-trail"]')).toHaveAttribute('aria-selected', 'true');
  await expect(page).toHaveURL(/[?&]tab=trail/);
  await expect(page.getByTestId('tour-sample')).toHaveCount(0);
  await expectFinished(page, 'run-an-agent');
});

// UXP2-124: a tour left part way (the page reloaded, as when a tab closes) is offered again on the next visit, and
// Resume opens it at the step it was on.
test('offers to resume the Run an agent tour after a reload and resumes at the same step', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await login(page);
  await page.goto('/dashboard/invoke');
  await page.getByTestId('hub-tour').click();
  const card = page.getByTestId('tour-card');
  await expect(card).toHaveAttribute('data-tour-step', 'connections', { timeout: 10000 });
  await page.getByTestId('tour-next').click();
  await expect(card).toHaveAttribute('data-tour-step', 'agents', { timeout: 10000 });
  await page.getByTestId('tour-next').click();
  await expect(card).toHaveAttribute('data-tour-step', 'deployments', { timeout: 10000 });
  await page.reload();
  await expect(page.getByTestId('tour-resume')).toBeVisible();
  await expect(page.getByTestId('tour-resume')).toContainText('step 3 of 6');
  await page.getByTestId('tour-resume-continue').click();
  await expect(card).toHaveAttribute('data-tour-step', 'deployments', { timeout: 10000 });
  await page.getByTestId('tour-skip').click();
  await page.reload();
  await expect(page.locator('.dashboard')).toBeVisible();
  await expect(page.getByTestId('tour-resume')).toHaveCount(0);
});
