// Credential grants: the secrets an organization's CEO may hand to the workers it hires. The form maps All secrets to
// ["*"] and back, round-trips a list of names, shows the grants read-only on the organization page, and puts a
// SecretUseDenied refusal on the grants control.
import { describe, it, expect, beforeAll, afterEach } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import i18n from '../i18n';
import FormFields from '../components/FormFields';
import {
  ALL_SECRETS,
  credentialGrantError,
  credentialGrantFields,
  credentialGrantsFromForm,
  credentialGrantsOf,
  credentialGrantsSummary,
  organizationFormToBody,
  organizationSaveFieldErrors,
  organizationToForm,
  statusBody
} from '../utils/organizations';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const t = (key, values) => i18n.t(key, values);

beforeAll(async () => {
  await i18n.changeLanguage('en');
});

let mounted = [];
afterEach(() => {
  for (const { root, container } of mounted) {
    act(() => root.unmount());
    container.remove();
  }
  mounted = [];
});

function render(element) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => root.render(element));
  mounted.push({ root, container });
  return container;
}

describe('credential grants form mapping', () => {
  it('maps ["*"] to All secrets and back', () => {
    const form = organizationToForm({ name: 'steward', credentialGrants: [ALL_SECRETS] });
    expect(form.credentialGrantsAll).toBe(true);
    expect(form.credentialGrants).toEqual([]);
    expect(organizationFormToBody(form).credentialGrants).toEqual(['*']);
  });

  it('round-trips a list of secret names without duplicates or blanks', () => {
    const form = organizationToForm({ name: 'steward', credentialGrants: ['claude-credential', 'repo-token', 'repo-token', ' '] });
    expect(form.credentialGrantsAll).toBe(false);
    expect(form.credentialGrants).toEqual(['claude-credential', 'repo-token']);
    expect(organizationFormToBody(form).credentialGrants).toEqual(['claude-credential', 'repo-token']);
    expect(credentialGrantsFromForm({ credentialGrantsAll: true, credentialGrants: ['x'] })).toEqual(['*']);
  });

  it('treats a missing list as no grants, and keeps grants when only the status changes', () => {
    expect(organizationToForm(null).credentialGrants).toEqual([]);
    expect(organizationFormToBody({ name: 'x' }).credentialGrants).toEqual([]);
    expect(credentialGrantsOf({})).toEqual([]);
    expect(statusBody({ name: 'x', credentialGrants: ['repo-token'] }, 'Retired').credentialGrants).toEqual(['repo-token']);
  });
});

describe('credential grants on the organization page', () => {
  it('reads All secrets with a warning tone, the names, or None', () => {
    expect(credentialGrantsSummary(t, { credentialGrants: ['*'] })).toEqual({ text: 'All secrets', tone: 'warning' });
    expect(credentialGrantsSummary(t, { credentialGrants: ['claude-credential', 'repo-token'] })).toEqual({ text: 'claude-credential, repo-token', tone: 'neutral' });
    expect(credentialGrantsSummary(t, { credentialGrants: [] })).toEqual({ text: 'None', tone: 'muted' });
  });
});

describe('credential grants control', () => {
  it('offers the secrets by name and hides the list while All secrets is on', () => {
    const fields = credentialGrantFields(t, ['repo-token', 'claude-credential'], { credentialGrants: ['gone'] });
    const names = fields.find((f) => f.name === 'credentialGrants');
    expect(names.options).toEqual(['claude-credential', 'gone', 'repo-token']);
    const off = render(<FormFields idPrefix="g" fields={fields} data={{ credentialGrantsAll: false, credentialGrants: [] }} onChange={() => {}} />);
    expect(off.querySelector('[data-field="credentialGrants"], #g-credentialGrants')).not.toBeNull();
    const on = render(<FormFields idPrefix="h" fields={fields} data={{ credentialGrantsAll: true, credentialGrants: [] }} onChange={() => {}} />);
    expect(on.querySelector('#h-credentialGrants')).toBeNull();
    expect(on.querySelector('#h-credentialGrantsAll').checked).toBe(true);
    expect(on.textContent).toContain('All secrets in this tenant');
  });

  it('says there are no secrets yet when the tenant has none', () => {
    const fields = credentialGrantFields(t, [], null);
    expect(fields.find((f) => f.name === 'credentialGrants').hint).toContain('no secrets yet');
  });

  it('puts SecretUseDenied on the grants control', () => {
    const expected = t('organizations.credentialGrants.errors.SecretUseDenied');
    expect(credentialGrantError(t, { fieldCodes: { credentialGrants: 'SecretUseDenied' } })).toBe(expected);
    expect(credentialGrantError(t, { code: 'ValidationFailed', body: { errorField: 'credentialGrants', errorCode: 'SecretUseDenied' } })).toBe(expected);
    expect(organizationSaveFieldErrors(t, { fieldCodes: { credentialGrants: 'SecretUseDenied' } })).toEqual({ credentialGrants: expected });
    expect(organizationSaveFieldErrors(t, { code: 'NameConflict' })).toBeNull();
    const shown = render(<FormFields idPrefix="e" fields={credentialGrantFields(t, ['repo-token'], null)} data={{ credentialGrantsAll: false, credentialGrants: ['repo-token'] }} errors={{ credentialGrants: expected }} onChange={() => {}} />);
    expect(shown.querySelector('.field-error').textContent).toBe(expected);
  });
});
