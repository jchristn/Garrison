// The agent wizard (Agents > Agents > Agent wizard) on the stateful studio mock (studioFlowMocks.js): the Agents page
// opens it; the goal creates a draft; model access adds a credential inline and sets up the wizard's architect with
// the guided prompt and that credential; the architect builds a two-agent app over two turns; review validates; one
// click approves and applies the draft and binds the credential to each agent's dev deployment; and the new entry
// agent answers in dev. Also: the studio tab is gone from Agents, and a draft that could not be applied offers to send
// the problem back to the architect.

import { test, expect } from '@playwright/test';
import { installMocks, studioRun } from './mocks.js';
import { installStudioFlow, FLOW_DRAFT_ID } from './studioFlowMocks.js';

const json = (status, body) => ({ status, contentType: 'application/json', body: JSON.stringify(body) });
const PLANNER = { id: 'agt_0011', tenantId: 'default', name: 'planner', active: true, isProtected: false };
const WRITER = { id: 'agt_0012', tenantId: 'default', name: 'writer', active: true, isProtected: false };
const PROFILE = { id: 'hp_0001', tenantId: null, name: 'builtin/claude-code', harnessType: 'ClaudeCode', active: true, runtimeConfiguration: { model: 'opus', credentialSecretId: 'sec_saved' } };

async function login(page) {
  await page.goto('/');
  await page.locator('#tenantId').fill('default');
  await page.locator('#email').fill('admin@garrison');
  await page.locator('#password').fill('password');
  await page.getByTestId('login-submit').click();
  await expect(page.locator('.dashboard')).toBeVisible();
}

/** The flow mock's tenant has no agents, so the setup wizard opens on its own; close it. */
async function skipSetup(page) {
  await page.getByRole('button', { name: 'Skip setup' }).click();
  await expect(page.locator('.modal')).toHaveCount(0);
}

/** Profiles, secrets, the applied agents by name, their dev deployments, and the entry agent's test conversation. */
async function installWizardRoutes(page, profile = PROFILE) {
  const wizard = { secrets: [], secretBodies: [], deploymentUpdates: [], testInvokes: [] };
  const page1 = (rows) => json(200, { objects: rows, totalRecords: rows.length, skip: 0, maxResults: 1000, endOfResults: true });
  await page.route(/\/tenants\/[^/]+\/harness-profiles(\?.*)?$/, (route) => (route.request().method() === 'GET' ? route.fulfill(page1([profile])) : route.fallback()));
  await page.route(/\/tenants\/[^/]+\/harness-profiles\/hp_0001$/, (route) => route.fulfill(json(200, profile)));
  await page.route(/\/tenants\/[^/]+\/secrets(\?.*)?$/, (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON();
      wizard.secretBodies.push(body);
      const created = { id: 'sec_0100', tenantId: 'default', name: body.name, kind: body.kind, active: true, status: 'Ok' };
      wizard.secrets.push(created);
      return route.fulfill(json(201, created));
    }
    return route.fulfill(page1(wizard.secrets));
  });
  await page.route(/\/tenants\/[^/]+\/agents\/(planner|writer|agt_0011|agt_0012)$/, (route) => {
    const key = route.request().url().split('/').pop();
    return route.fulfill(json(200, key === 'planner' || key === 'agt_0011' ? PLANNER : WRITER));
  });
  await page.route(/\/tenants\/[^/]+\/deployments\/dep_(planner|writer)_dev$/, (route) => {
    const id = route.request().url().split('/').pop();
    const agent = id.includes('planner') ? PLANNER : WRITER;
    if (route.request().method() === 'PUT') {
      const body = route.request().postDataJSON();
      wizard.deploymentUpdates.push(body);
      return route.fulfill(json(200, body));
    }
    return route.fulfill(json(200, { id, tenantId: 'default', name: `${agent.name}-dev`, agentId: agent.id, harnessProfileId: 'hp_0001', environment: 'dev', active: true, resourceBindings: [] }));
  });
  await page.route(/\/agents\/agt_0011\/invoke(\?.*)?$/, (route) => {
    wizard.testInvokes.push(route.request().postDataJSON());
    return route.fulfill(json(200, studioRun('run_try_1', { kind: 'Invoke', agentId: PLANNER.id, conversationId: 'cnv_try', inputText: wizard.testInvokes[0].input })));
  });
  const done = () => studioRun('run_try_1', { kind: 'Invoke', agentId: PLANNER.id, status: 'Succeeded', outcome: 'Succeeded', conversationId: 'cnv_try', inputText: 'Plan a page about tides.', resultText: 'Here is an outline about tides.' });
  await page.route(/\/runs\/run_try_1$/, (route) => route.fulfill(json(200, done())));
  await page.route(/\/conversations\/cnv_try\/runs(\?.*)?$/, (route) => route.fulfill(json(200, { objects: wizard.testInvokes.length ? [done()] : [], totalRecords: wizard.testInvokes.length })));
  return wizard;
}

test.beforeEach(async ({ page }) => {
  page.on('dialog', (dialog) => {
    throw new Error(`Native dialog used: ${dialog.message()}`);
  });
  await installMocks(page);
});

test('the Build tabs stay consistent before and after opening all drafts through the wizard (BH-001, BH-008)', async ({ page }, testInfo) => {
  await login(page);
  await page.goto('/dashboard/agents');
  await expect(page.getByRole('tab', { name: 'Agents', exact: true })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Agent Studio', exact: true })).toHaveCount(0);
  // The Agents page leads with Build > New on the agent cards, whose first card is the agent wizard.
  await page.getByTestId('open-build').click();
  await expect(page).toHaveURL('/dashboard/build?category=agent');
  await expect(page.getByRole('tab', { name: 'Drafts', exact: true })).toBeVisible();
  const buildTabs = await page.getByRole('tab').allTextContents();
  expect(buildTabs).toEqual(['New', 'Drafts']);
  await expect(page.getByTestId('build-preview')).toHaveAttribute('data-template', 'architect');
  await page.getByTestId('build-use').click();
  await expect(page).toHaveURL(/\/dashboard\/agent-wizard\/new$/);
  await expect(page.getByTestId('wizard-back-to-build')).toHaveAttribute('href', '/dashboard/build?category=agent');
  await expect(page.getByTestId('wizard-panel-goal')).toBeVisible();
  await expect(page.getByTestId('wizard-step-access')).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByTestId('wizard-resume')).toBeVisible();
  const cards = page.locator('.wizard-draft-card');
  await expect(cards.first()).toBeVisible();
  await expect(cards.first().locator('time')).toContainText('Updated');
  await expect(cards.first()).toContainText('Continue');
  await page.getByTestId('wizard-resume').screenshot({ path: testInfo.outputPath('draft-picker-desktop.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(cards.first()).toBeVisible();
  await expect(page.locator('.dashboard-sidebar')).not.toBeInViewport();
  await page.screenshot({ path: testInfo.outputPath('draft-picker-mobile-page.png') });
  expect(await cards.first().evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.getByTestId('wizard-resume').screenshot({ path: testInfo.outputPath('draft-picker-mobile.png') });
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.getByTestId('wizard-all-drafts').click();
  await expect(page).toHaveURL('/dashboard/build?tab=studio');
  await expect(page.getByRole('tab', { name: 'Drafts', exact: true })).toHaveAttribute('aria-selected', 'true');
  expect(await page.getByRole('tab').allTextContents()).toEqual(buildTabs);
  for (const name of buildTabs) {
    await page.getByRole('tab', { name, exact: true }).click();
    await expect(page.getByRole('tab', { name, exact: true })).toHaveAttribute('aria-selected', 'true');
    expect(await page.getByRole('tab').allTextContents()).toEqual(buildTabs);
  }
  await page.screenshot({ path: testInfo.outputPath('build-consistent-tabs.png') });
});

test('end to end: goal, credential, architect, design, review, approve with dev deployments, and a first conversation', async ({ page }, testInfo) => {
  const flow = await installStudioFlow(page);
  const wizard = await installWizardRoutes(page, { ...PROFILE, id: 'hp_saved' });
  await login(page);
  await skipSetup(page);
  await page.goto('/dashboard/agent-wizard/new');

  // 1. Goal: creates the draft and moves to model access.
  await page.locator('#wizard-title').fill('Docs app');
  await page.locator('#wizard-goal').fill('Plan and write short documents.');
  await page.getByTestId('wizard-next').click();
  await expect(page).toHaveURL(new RegExp(`/dashboard/agent-wizard/${FLOW_DRAFT_ID}\\?step=access$`));

  // 2. Choose a saved connection; the endpoint and credentials are not copied into this wizard.
  await expect(page.locator('#wizard-runtime')).toHaveValue('hp_saved');
  await expect(page.locator('#wizard-model')).toHaveCount(0);
  await page.getByTestId('wizard-next').click();
  await expect(page).toHaveURL(/step=design$/);
  expect(flow.architectBodies).toHaveLength(1);
  expect(flow.architectBodies[0]).toMatchObject({ harnessProfileId: 'hp_saved', architectPromptTemplateId: 'builtin/agent-architect-guided' });
  expect(flow.architectBodies[0].credentialSecretId).toBeUndefined();

  // Back must reach each preceding step, and completed steps must open directly without redirect loops.
  await page.getByTestId('wizard-back').click();
  await expect(page.getByTestId('wizard-panel-access')).toBeVisible();
  await page.getByTestId('wizard-back').click();
  await expect(page.getByTestId('wizard-panel-goal')).toBeVisible();
  await expect(page.locator('#wizard-goal')).toHaveValue('Plan and write short documents.');
  await page.getByTestId('wizard-step-design').click();
  await expect(page.getByTestId('wizard-panel-design')).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId('wizard-panel-goal')).toBeVisible();
  await page.goForward();
  await expect(page.getByTestId('wizard-panel-design')).toBeVisible();

  // 3. Design: the composer starts with the goal; two turns build the agents and the app.
  await expect(page.getByTestId('studio-architect')).toHaveCount(0);
  await expect(page.getByTestId('studio-chat-message')).toHaveValue(/Plan and write short documents\./);
  await expect(page.getByTestId('wizard-contents')).toHaveCount(0);
  const emptyChat = await page.getByTestId('studio-chat').boundingBox();
  const designPanel = await page.getByTestId('wizard-panel-design').boundingBox();
  expect(emptyChat.width).toBeGreaterThan(designPanel.width - 40);
  expect((await page.getByTestId('studio-chat-message').boundingBox()).height).toBeGreaterThan(100);
  await expect(page.getByTestId('wizard-panel-design')).not.toContainText('Continues the conversation');
  const intro = page.locator('.wizard-intro p');
  expect(await intro.evaluate((el) => el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight))).toBeLessThan(1.5);
  await page.screenshot({ path: testInfo.outputPath('wizard-design-empty.png') });
  expect((await page.getByTestId('studio-chat-turns').boundingBox()).height).toBeGreaterThan(200);
  const desktopViewport = page.viewportSize();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.dashboard-sidebar')).not.toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  expect((await page.getByTestId('studio-chat-message').boundingBox()).height).toBeGreaterThan(100);
  await page.screenshot({ path: testInfo.outputPath('wizard-design-mobile.png'), fullPage: true });
  await page.setViewportSize(desktopViewport);
  await page.getByTestId('studio-chat-send').click();
  await expect(page.getByTestId('studio-chat-answer').first()).toContainText('I added a planner and a writer');
  await expect(page.getByTestId('wizard-contents')).toContainText('planner');
  await page.screenshot({ path: testInfo.outputPath('wizard-design-populated.png') });
  expect(flow.invokes[0]).toMatchObject({ deploymentId: 'dep_arch', startConversation: true, studioDraftId: FLOW_DRAFT_ID });
  // Only the conversation scrolls: a long transcript scrolls inside itself and never the page. Send sits to the right
  // of the message box, keeping its normal height when the box is resized.
  await page.getByTestId('studio-chat-turns').evaluate((el) => {
    const filler = document.createElement('div');
    filler.style.height = '3000px';
    filler.style.flexShrink = '0';
    el.appendChild(filler);
  });
  const scroll = await page.evaluate(() => {
    const outer = document.querySelector('.dashboard-content');
    const inner = document.querySelector('[data-testid="studio-chat-turns"]');
    return { outer: outer.scrollHeight - outer.clientHeight, inner: inner.scrollHeight - inner.clientHeight };
  });
  expect(scroll.outer).toBeLessThanOrEqual(1);
  expect(scroll.inner).toBeGreaterThan(1000);
  await page.getByTestId('studio-chat-turns').evaluate((el) => el.lastElementChild.remove());
  const box = await page.getByTestId('studio-chat-message').boundingBox();
  const send = await page.getByTestId('studio-chat-send').boundingBox();
  expect(send.x).toBeGreaterThan(box.x + box.width - 1);
  expect(Math.abs(send.y + send.height - box.y - box.height)).toBeLessThanOrEqual(1);
  await page.getByTestId('studio-chat-message').evaluate((el) => { el.style.height = `${el.getBoundingClientRect().height + 60}px`; });
  const resized = await page.getByTestId('studio-chat-message').boundingBox();
  const unchangedSend = await page.getByTestId('studio-chat-send').boundingBox();
  expect(resized.height).toBeGreaterThan(box.height + 50);
  expect(unchangedSend.height).toBeCloseTo(send.height, 1);
  await page.getByTestId('studio-chat-message').evaluate((el) => { el.style.height = ''; });

  await page.getByTestId('studio-chat-message').fill('Now put them in an app called docs.');
  await page.getByTestId('studio-chat-send').click();
  await expect(page.getByTestId('studio-chat-answer').nth(1)).toContainText('I added the docs app');
  await page.getByTestId('wizard-next').click();

  // 4. Review: valid, so approval opens.
  await expect(page.getByTestId('wizard-valid')).toBeVisible();
  await expect(page.getByTestId('wizard-review').locator('tbody tr')).toHaveCount(7);
  await page.getByTestId('wizard-next').click();

  // 5. Approve: request apply, allow, apply, and bind the credential to both dev deployments.
  await page.getByTestId('wizard-approve-button').click();
  await expect(page.getByTestId('wizard-approved')).toContainText('Approved and published');
  expect(flow.applyRequests).toEqual([{ version: 3 }]);
  expect(flow.decisions[0]).toMatchObject({ decision: 'Allow' });
  expect(wizard.deploymentUpdates).toHaveLength(2);
  expect(wizard.deploymentUpdates.every((d) => d.harnessProfileId === 'hp_saved' && d.model == null && !d.inferenceEndpoint && !d.resourceBindings.some((b) => b.alias === 'credential'))).toBe(true);
  await expect(page.getByTestId('wizard-approved').locator('tbody tr')).toHaveCount(2);
  await page.getByTestId('wizard-next').click();

  // 6. Try it: the app's entry agent answers on its dev deployment.
  await expect(page.getByTestId('wizard-panel-test')).toContainText('Talking to planner.');
  await page.getByTestId('wizard-test-message').fill('Plan a page about tides.');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('wizard-test-turns')).toContainText('Here is an outline about tides.');
  expect(wizard.testInvokes[0]).toMatchObject({ input: 'Plan a page about tides.', deploymentId: 'dep_planner_dev', startConversation: true });
  await expect(page.getByTestId('wizard-open-agent')).toHaveAttribute('href', '/dashboard/agents/agt_0011');

  // Every step stays reachable afterwards, and Advanced opens the studio workspace.
  await expect(page.getByTestId('wizard-step-goal')).not.toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByTestId('wizard-advanced')).toHaveAttribute('href', `/dashboard/studio/${FLOW_DRAFT_ID}`);
  for (const previous of ['approve', 'review', 'design', 'access', 'goal']) {
    await page.getByTestId('wizard-back').click();
    await expect(page.getByTestId(`wizard-panel-${previous}`)).toBeVisible();
  }
  for (const completed of ['test', 'goal', 'approve', 'access', 'review', 'design', 'goal']) {
    await page.getByTestId(`wizard-step-${completed}`).click();
    await expect(page.getByTestId(`wizard-panel-${completed}`)).toBeVisible();
  }
  await page.reload();
  await expect(page.getByTestId('wizard-panel-goal')).toBeVisible();

});

test('a draft that could not be applied says why and sends the problem back to the architect', async ({ page }) => {
  const flow = await installStudioFlow(page);
  await installWizardRoutes(page);
  await page.route(/\/approvals\/apr_draft_0100\/decide$/, (route) =>
    route.fulfill(json(409, { error: 'Conflict', code: 'DraftInvalid', message: 'Applying the draft failed, and nothing was changed: Deployment planner-dev: Artifact globs require an artifact store.' }))
  );
  await login(page);
  await skipSetup(page);
  await page.goto('/dashboard/agent-wizard/new');
  await page.locator('#wizard-title').fill('Docs app');
  await page.locator('#wizard-goal').fill('Plan and write short documents.');
  await page.getByTestId('wizard-next').click();
  await page.getByTestId('wizard-next').click();
  await page.getByTestId('studio-chat-send').click();
  await expect(page.getByTestId('wizard-contents')).toContainText('planner');
  await page.getByTestId('wizard-next').click();
  await expect(page.getByTestId('wizard-valid')).toBeVisible();
  await page.getByTestId('wizard-next').click();
  await page.getByTestId('wizard-approve-button').click();
  await expect(page.getByTestId('wizard-approve-error')).toContainText('Artifact globs require an artifact store.');
  await expect(page.getByTestId('wizard-approve-error')).not.toContainText('someone else');
  expect(flow.decisions).toEqual([]);
  await page.getByTestId('wizard-ask-fix').click();
  await expect(page).toHaveURL(/step=design$/);
  await expect(page.getByTestId('studio-chat-message')).toHaveValue(/Artifact globs require an artifact store\./);
});


test('Model access selects only a connection and automatically reuses its existing design assistant', async ({ page }, testInfo) => {
  const flow = await installStudioFlow(page);
  await installWizardRoutes(page, { ...PROFILE, name: 'Ollama Cloud', harnessType: 'ProviderApi', runtimeConfiguration: { model: 'cloud-model', inferenceEndpoint: { protocol: 'Ollama', baseUrl: 'https://ollama.com', authenticationType: 'BearerToken', credentials: [{ name: '', location: 'Header', secretId: 'sec_saved' }] } } });
  await page.route(/\/studio\/architects(\?.*)?$/, (route) => route.request().method() === 'GET' ? route.fulfill(json(200, { objects: [{ id: 'dep_arch', name: 'Ollama architect', harnessProfileId: 'hp_0001', active: true }], endOfResults: true })) : route.fallback());
  await login(page);
  await skipSetup(page);
  await page.goto('/dashboard/agent-wizard/new');
  await page.locator('#wizard-title').fill('Reuse Ollama');
  await page.locator('#wizard-goal').fill('Use my saved Ollama architect.');
  await page.getByTestId('wizard-next').click();
  await expect(page.locator('#wizard-runtime')).toHaveValue('hp_0001');
  await expect(page.locator('#wizard-runtime option')).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'Manage connections', exact: true })).toHaveCount(1);
  await expect(page.getByRole('combobox', { name: 'Select a connection', exact: true })).toBeVisible();
  await expect(page.locator('#wizard-runtime')).not.toContainText('Ollama architect');
  await expect(page.getByText('https://ollama.com', { exact: false })).toBeVisible();
  await expect(page.locator('#wizard-inference-base-url')).toHaveCount(0);
  await expect(page.locator('#wizard-secret-value')).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath('wizard-connection-only.png'), fullPage: true });
  await page.getByTestId('wizard-next').click();
  await expect(page.getByTestId('wizard-panel-design')).toBeVisible();
  expect(flow.architectBodies).toHaveLength(0);
});

test('choosing another connection never reuses a design assistant attached to a different connection', async ({ page }) => {
  const flow = await installStudioFlow(page);
  await installWizardRoutes(page);
  const second = { ...PROFILE, id: 'hp_second', name: 'Ollama local', harnessType: 'ProviderApi', runtimeConfiguration: { model: 'local-model', inferenceEndpoint: { protocol: 'Ollama', baseUrl: 'http://ollama:11434', authenticationType: 'None', credentials: [] } } };
  await page.route(/\/harness-profiles(\?.*)?$/, (route) => route.fulfill(json(200, { objects: [PROFILE, second], endOfResults: true })));
  await page.route(/\/studio\/architects(\?.*)?$/, (route) => route.request().method() === 'GET' ? route.fulfill(json(200, { objects: [{ id: 'dep_old_arch', name: 'Existing design assistant', harnessProfileId: PROFILE.id, active: true }], endOfResults: true })) : route.fallback());
  await login(page);
  await skipSetup(page);
  await page.goto('/dashboard/agent-wizard/new');
  await page.locator('#wizard-title').fill('Choose local Ollama');
  await page.locator('#wizard-goal').fill('Build an agent with my local connection.');
  await page.getByTestId('wizard-next').click();
  await expect(page.locator('#wizard-runtime option')).toHaveCount(2);
  await expect(page.locator('#wizard-runtime')).not.toContainText('Existing design assistant');
  await page.locator('#wizard-runtime').selectOption(second.id);
  await page.getByTestId('wizard-next').click();
  await expect(page.getByTestId('wizard-panel-design')).toBeVisible();
  expect(flow.architectBodies).toHaveLength(1);
  expect(flow.architectBodies[0].harnessProfileId).toBe(second.id);
  expect(flow.architectBodies[0].model).toBeUndefined();
  expect(flow.architectBodies[0].inferenceEndpoint).toBeUndefined();
});
