// Organization templates (LP3.8): a new organization from Blank or one of the examples under examples/autonomous. The
// examples apply the example manifests through the existing manifest apply route (as the setup wizard applies its
// sample), so the result is the same as following the example's README. Plain functions so Node tests import them.

import { parseAllDocuments } from 'yaml';
import {
  CONTENT_MARKETING_MANIFEST,
  CUSTOMER_SUPPORT_MANIFEST,
  DATA_QUALITY_MANIFEST,
  FINANCE_OPERATIONS_MANIFEST,
  GERBIL_MANIFEST,
  PRODUCT_DEVELOPMENT_MANIFEST,
  RELEASE_ENGINEERING_MANIFEST,
  SECURITY_OPERATIONS_MANIFEST,
  SITE_RELIABILITY_MANIFEST,
  SOFTWARE_BUILDER_MANIFEST,
  SOFTWARE_STEWARD_MANIFEST
} from './orgTemplateManifests';

/**
 * The gerbil example has a keeper but no organization, so its template adds a one-unit organization led by the
 * gerbil agent with its keeper attached. Everything else comes from examples/autonomous/gerbil.
 */
export const GERBIL_ORGANIZATION = [
  'apiVersion: garrison/v1',
  'kind: Organization',
  'metadata:',
  '  name: gerbil-org',
  'spec:',
  '  description: One keeper that watches a status page (examples/autonomous/gerbil)',
  '  mission: Keep the status page healthy and tell a person when it is not.',
  '  units:',
  '    - name: watch',
  '      lead: gerbil',
  '      leadTitle: Status keeper',
  '      leadMandate: gerbil-keeper',
  ''
].join('\n');

/**
 * The templates in the order the picker shows them. `manifest` is null for Blank, which creates an empty organization
 * with the organization route instead. `organization` is the name of the organization the manifest creates.
 */
export const ORG_TEMPLATES = [
  { id: 'blank', manifest: null, organization: null },
  { id: 'gerbil', manifest: `${GERBIL_MANIFEST}---\n${GERBIL_ORGANIZATION}`, organization: 'gerbil-org' },
  { id: 'siteReliability', manifest: SITE_RELIABILITY_MANIFEST, organization: 'site-reliability-org' },
  { id: 'productDevelopment', manifest: PRODUCT_DEVELOPMENT_MANIFEST, organization: 'product-development-org' },
  { id: 'customerSupport', manifest: CUSTOMER_SUPPORT_MANIFEST, organization: 'customer-support-org' },
  { id: 'securityOperations', manifest: SECURITY_OPERATIONS_MANIFEST, organization: 'security-operations-org' },
  { id: 'releaseEngineering', manifest: RELEASE_ENGINEERING_MANIFEST, organization: 'release-engineering-org' },
  { id: 'dataQuality', manifest: DATA_QUALITY_MANIFEST, organization: 'data-quality-org' },
  { id: 'contentMarketing', manifest: CONTENT_MARKETING_MANIFEST, organization: 'content-marketing-org' },
  { id: 'financeOperations', manifest: FINANCE_OPERATIONS_MANIFEST, organization: 'finance-operations-org' },
  { id: 'softwareSteward', manifest: SOFTWARE_STEWARD_MANIFEST, organization: 'software-steward-org' },
  { id: 'softwareBuilder', manifest: SOFTWARE_BUILDER_MANIFEST, organization: 'software-builder-org' }
];

/** One template by ID, or null. */
export function orgTemplate(id) {
  return ORG_TEMPLATES.find((x) => x.id === id) || null;
}

/** What a template's manifest holds, as [{ kind, name }] in document order (comments and blank documents skipped). */
export function templateContents(manifest) {
  if (!manifest) return [];
  const out = [];
  for (const doc of parseAllDocuments(manifest)) {
    const value = doc.toJS() || {};
    if (value.kind && value.metadata?.name) out.push({ kind: String(value.kind), name: String(value.metadata.name) });
  }
  return out;
}

/** The ID of the organization an apply result created or updated, from its Organization item, or null. */
export function appliedOrganizationId(result, name) {
  const item = (result?.items || []).find((i) => i.kind === 'Organization' && (!name || i.name === name));
  return item?.resourceId || null;
}
