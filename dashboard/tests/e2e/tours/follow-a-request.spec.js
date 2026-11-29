// The Follow a request tour (LP4.7, LP4.10) against mocked APIs: start it, walk every step to Done with each step's target
// visible, and check it is listed as finished. The trail route answers with the LP1.5 fixture.
// Not run by default (targeted-test rule). Run it with: npx playwright test tests/e2e/tours/follow-a-request.spec.js

import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { installMocks, run } from '../mocks.js';
import { expectFinished, login, refuseDialogs, walkTour } from './tourHelpers.js';

test.beforeEach(async ({ page }) => {
  refuseDialogs(page);
  await installMocks(page);
  // The trail of whichever run the tour opens: the LP1.5 fixture, with its focus run renamed to that run, so the
  // drawer step (?step=<run>) has a step to open.
  const here = path.dirname(fileURLToPath(import.meta.url));
  const fixture = fs.readFileSync(path.resolve(here, '../../../src/tests/fixtures/runTrail.json'), 'utf8');
  await page.route(/\/v1\.0\/api\/tenants\/[^/]+\/runs\/([^/]+)\/trail(\?.*)?$/, (route) => {
    const id = /\/runs\/([^/]+)\/trail/.exec(new URL(route.request().url()).pathname)[1];
    return route.fulfill({ status: 200, contentType: 'application/json', body: fixture.split('"run_b2"').join(JSON.stringify(id)) });
  });
  // The tour opens the newest run that is a hop of a longer request (UXP1-S010), so the newest run here was woken by a
  // message from another run; without one the tour offers the example instead.
  await page.route(/\/v1\.0\/api\/tenants\/[^/]+\/runs(\?.*)?$/, (route) => {
    if (route.request().method() !== 'GET') return route.fallback();
    const url = new URL(route.request().url());
    const pageSize = Number(url.searchParams.get('pageSize') || 25);
    const objects = [];
    for (let i = 1; i <= Math.min(6, pageSize); i++) objects.push(run(i));
    objects[0] = { ...objects[0], kind: 'Message', depth: 1, parentRunId: 'run_0002', rootRunId: 'run_0002' };
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ pageNumber: 1, pageSize, totalCount: 6, totalPages: 1, objects }) });
  });
});

test('walks the Follow a request tour to the end on a populated tenant', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await login(page);
  await page.goto('/dashboard/runs');
  await page.getByTestId('hub-tour').click();
  await walkTour(page, 'follow-a-request');
  await expect(page.getByTestId('tour-sample')).toHaveCount(0);
  await expectFinished(page, 'follow-a-request');
});
