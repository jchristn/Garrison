// Organization templates (LP3.8, BH-003): the embedded manifests match the examples and each template names what it
// creates. The picker itself is now Build > New's Organization cards (src/tests/buildHub.test.jsx), which seed a studio
// draft instead of applying the manifest directly.
import { describe, it, expect } from 'vitest';
import * as MANIFESTS from '../utils/orgTemplateManifests';
import { ORG_TEMPLATES, appliedOrganizationId, orgTemplate, templateContents } from '../utils/orgTemplates';
import { TEMPLATE_FILES, joined } from '../../scripts/sync-org-templates.mjs';

describe('template manifests', () => {
  it('match the example files (run scripts/sync-org-templates.mjs after changing an example)', () => {
    for (const [name, files] of Object.entries(TEMPLATE_FILES)) expect(MANIFESTS[name], name).toBe(joined(files));
  });

  it('name everything they create, with the organization last', () => {
    expect(ORG_TEMPLATES.map((x) => x.id)).toEqual(['blank', 'gerbil', 'siteReliability', 'productDevelopment', 'customerSupport', 'securityOperations', 'releaseEngineering', 'dataQuality', 'contentMarketing', 'financeOperations', 'softwareSteward', 'softwareBuilder']);
    for (const x of ORG_TEMPLATES.filter((y) => y.manifest)) {
      const orgs = templateContents(x.manifest).filter((c) => c.kind === 'Organization');
      expect(orgs, x.id).toEqual([{ kind: 'Organization', name: x.organization }]);
    }
    const names = ORG_TEMPLATES.filter((y) => y.manifest).flatMap((x) => templateContents(x.manifest).filter((c) => c.kind !== 'HarnessProfile').map((c) => `${c.kind}/${c.name}`));
    expect(new Set(names).size, 'no two templates create the same resource').toBe(names.length);
    expect(templateContents(orgTemplate('gerbil').manifest).map((c) => `${c.kind}/${c.name}`)).toEqual(['PromptTemplate/gerbil-system', 'Agent/gerbil', 'Mandate/gerbil-keeper', 'HarnessProfile/autonomy-script', 'Deployment/gerbil', 'Organization/gerbil-org']);
    const sre = templateContents(orgTemplate('siteReliability').manifest);
    expect(sre.filter((c) => c.kind === 'Organization')).toEqual([{ kind: 'Organization', name: 'site-reliability-org' }]);
    expect(sre.filter((c) => c.kind === 'Mandate').length).toBe(5);
    expect(templateContents(null)).toEqual([]);
    expect(appliedOrganizationId({ items: [{ kind: 'Agent', name: 'gerbil', resourceId: 'agt_1' }, { kind: 'Organization', name: 'gerbil-org', resourceId: 'org_9' }] }, 'gerbil-org')).toBe('org_9');
    expect(appliedOrganizationId({ items: [] }, 'x')).toBeNull();
  });
});
