// UX pass 2, remaining gaps (LP6.5): why a queued urgent message waits (UXP2-111), the permission that would show a
// hidden trail step (UXP2-120), the sample keeper that reports Quiet on the fake harness (UXP2-013), the built-in
// connections in the setup wizard (UXP2-005), the Connection hint, the tour's run, and the role chip.

import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import i18n from '../i18n';
import { TRANSLATIONS } from '../i18n/resources';
import { MESSAGE_WAIT_REASONS, MessageWaitBadge, messageWaitText } from '../components/MessageBadges';
import { redactedNeeds, redactedResource } from '../components/trail/trailParts';
import { keeperDeployment, quietTickInvoke } from '../components/SetupWizard';
import { HarnessRuntimeSummary } from '../components/HarnessRuntimeFields';
import { pickPersonRun, rememberWizardRun, resolveTourRecords } from '../utils/tours';
import { roleText } from '../utils/principal';
import { unitKeepers } from '../utils/orgKeepers';
import { ToastProvider, useToast } from '../context/ToastContext';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const t = (k, o) => i18n.t(k, o);
let root = null;
let host = null;

beforeAll(async () => {
  await i18n.changeLanguage('en');
});

afterEach(() => {
  if (root) act(() => root.unmount());
  host?.remove();
  root = null;
  host = null;
});

function render(node) {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root.render(<MemoryRouter>{node}</MemoryRouter>));
  return host;
}

describe('message wait reasons (UXP2-111)', () => {
  it('says why a queued urgent message waits, in words, for every reason the server records', () => {
    for (const reason of MESSAGE_WAIT_REASONS) {
      const text = messageWaitText(t, reason);
      expect(text).toMatch(/did not wake the recipient/);
      expect(text).not.toContain('messages.wait');
    }
    expect(messageWaitText(t, 'WakeLimit')).toContain('Messaging.UrgentWakesPerHour');
    expect(messageWaitText(t, 'SomethingNew')).toContain('SomethingNew');
  });

  it('shows a badge only on a queued message with a reason', () => {
    const el = render(<MessageWaitBadge t={t} message={{ status: 'Queued', waitReason: 'KillSwitch' }} />);
    expect(el.textContent).toBe('Waiting: Kill switch');
    act(() => root.render(<MemoryRouter><MessageWaitBadge t={t} message={{ status: 'Delivered', waitReason: 'KillSwitch' }} /></MemoryRouter>));
    expect(el.textContent).toBe('');
  });

  it('has the reasons in every locale', () => {
    for (const [locale, catalog] of Object.entries(TRANSLATIONS)) {
      for (const reason of MESSAGE_WAIT_REASONS) {
        expect(catalog.messages?.wait?.reasons?.[reason], `${locale} ${reason}`).toBeTruthy();
        expect(catalog.messages?.wait?.labels?.[reason], `${locale} ${reason} label`).toBeTruthy();
      }
    }
  });
});

describe('hidden trail steps (UXP2-120)', () => {
  it('names the permission that would show each kind of step', () => {
    expect(redactedResource('Message')).toBe('AgentMessage');
    expect(redactedResource('KeeperTick')).toBe('Mandate');
    expect(redactedResource('Run')).toBe('Run');
    expect(redactedResource(undefined)).toBe('Run');
    expect(redactedNeeds(t, 'Message')).toBe('To see it, you need Read on Agent message. An administrator can give it to you with a role.');
  });
});

describe('the sample keeper reports Quiet (UXP2-013)', () => {
  it('builds the fake harness call for garrison_keeper_complete_tick', () => {
    const spec = quietTickInvoke('Nothing to do, "really".');
    expect(spec.startsWith('garrison,garrison_keeper_complete_tick,')).toBe(true);
    expect(JSON.parse(spec.slice('garrison,garrison_keeper_complete_tick,'.length))).toEqual({ outcome: 'Quiet', summary: 'Nothing to do, "really".' });
  });

  it('creates a weight 0 deployment on builtin/fake with mcpInvoke, or reuses one', async () => {
    const api = {
      listBuiltInHarnessProfiles: vi.fn(async () => [{ id: 'hp_fake', name: 'builtin/fake' }, { id: 'hp_cc', name: 'builtin/claude-code' }]),
      createDeployment: vi.fn(async (tenantId, body) => ({ id: 'dpl_new', ...body }))
    };
    const agent = { id: 'agt_1', name: 'echo-agent' };
    const made = await keeperDeployment(api, 'default', agent, [{ id: 'dpl_default', name: 'echo-agent-default', agentId: 'agt_1' }], 'Quiet.');
    expect(made.id).toBe('dpl_new');
    const body = api.createDeployment.mock.calls[0][1];
    expect(body).toMatchObject({ name: 'echo-agent-keeper', agentId: 'agt_1', harnessProfileId: 'hp_fake', weight: 0, active: true });
    expect(body.parameters).toEqual([{ name: 'mcpInvoke', value: quietTickInvoke('Quiet.') }]);

    const reused = await keeperDeployment(api, 'default', agent, [{ id: 'dpl_keep', name: 'echo-agent-keeper', agentId: 'agt_1' }], 'Quiet.');
    expect(reused.id).toBe('dpl_keep');
    expect(api.createDeployment).toHaveBeenCalledTimes(1);
  });

  it('falls back to the default deployment when builtin/fake is not offered', async () => {
    const api = { listBuiltInHarnessProfiles: vi.fn(async () => { throw new Error('403'); }), createDeployment: vi.fn() };
    const used = await keeperDeployment(api, 'default', { id: 'agt_1', name: 'echo-agent' }, [{ id: 'dpl_default', name: 'echo-agent-default', agentId: 'agt_1' }], 'Quiet.');
    expect(used.id).toBe('dpl_default');
    expect(api.createDeployment).not.toHaveBeenCalled();
  });
});

describe('connection hint', () => {
  it('says to configure a connection only when there is nothing to choose', () => {
    const el = render(<HarnessRuntimeSummary profile={null} showManage={false} hasChoices />);
    expect(el.textContent).toBe('');
    act(() => root.render(<MemoryRouter><HarnessRuntimeSummary profile={null} showManage={false} /></MemoryRouter>));
    expect(el.textContent).toContain('Configure a saved connection first.');
  });
});

describe('the Run an agent tour opens the person run', () => {
  it('prefers the wizard run, then a run a person started, over a newer keeper tick', () => {
    const runs = [{ id: 'run_tick', kind: 'Keeper' }, { id: 'run_msg', kind: 'Message' }, { id: 'run_mine', kind: 'Invoke' }, { id: 'run_old', kind: 'Invoke' }];
    expect(pickPersonRun(runs).id).toBe('run_mine');
    expect(pickPersonRun(runs, 'run_old').id).toBe('run_old');
    expect(pickPersonRun([{ id: 'run_tick', kind: 'Keeper' }]).id).toBe('run_tick');
    expect(pickPersonRun([])).toBe(null);
  });

  it('resolves the run placeholder to the wizard test run', async () => {
    rememberWizardRun('default', 'run_wizard');
    const api = { listRuns: vi.fn(async () => ({ items: [{ id: 'run_tick', kind: 'Keeper' }, { id: 'run_wizard', kind: 'Invoke' }] })) };
    const records = await resolveTourRecords(api, 'default', { steps: [{ route: '/runs/{run}' }] });
    expect(records.run).toBe('run_wizard');
    window.localStorage.removeItem('garrison_wizard_run:default');
  });
});

describe('role chip', () => {
  it('names the roles a user holds, and keeps the administrator titles', () => {
    expect(roleText(t, { principalType: 'User', roleNames: ['Editor'] })).toBe('Editor');
    expect(roleText(t, { principalType: 'User', roleNames: ['Editor', 'SupportViewer'] })).toBe('Editor, SupportViewer');
    expect(roleText(t, { principalType: 'User', roleNames: ['Editor', 'TenantMember'] })).toBe('Editor');
    expect(roleText(t, { principalType: 'User', roleNames: ['TenantMember'] })).toBe('TenantMember');
    expect(roleText(t, { principalType: 'User', roleNames: [] })).toBe(t('roles.user'));
    expect(roleText(t, { principalType: 'User', isAdmin: true, roleNames: ['Editor'] })).toBe(t('roles.systemAdmin'));
    expect(roleText(t, { principalType: 'Credential', roleNames: ['Editor'] })).toBe(t('roles.credential'));
  });
});

describe('Remove unit pauses each keeper once', () => {
  it('counts a lead keeper once when the lead is also listed as a member', () => {
    const unit = { leadMandateId: 'mdt_1', members: [{ agentId: 'agt_lead', mandateId: 'mdt_1' }, { agentId: 'agt_2', mandateId: 'mdt_2' }] };
    expect(unitKeepers(unit, [{ id: 'mdt_1', name: 'uptime-watch', status: 'Active' }]).map((k) => k.id)).toEqual(['mdt_1', 'mdt_2']);
  });

  it('shows an identical toast once while it is on screen', () => {
    let add = null;
    function Probe() {
      add = useToast().addToast;
      return null;
    }
    render(<ToastProvider><Probe /></ToastProvider>);
    act(() => {
      add({ type: 'success', message: 'Paused uptime-watch, the keeper in uptime.' });
      add({ type: 'success', message: 'Paused uptime-watch, the keeper in uptime.' });
      add({ type: 'success', message: 'Something else.' });
    });
    const shown = [...document.querySelectorAll('.toast')].map((n) => n.textContent);
    expect(shown).toEqual(['Paused uptime-watch, the keeper in uptime.', 'Something else.']);
  });
});
