// The Build gallery (BH-003): every way to start something, as cards in three categories. A card either seeds a
// studio draft from a manifest (the team and organization templates), starts an empty draft (Blank agent, Blank
// organization), or opens the guided agent wizard. Nothing applies directly: the draft gets the same diff,
// validation, playground, and approval as any other (BH-002). Plain functions (no JSX) so tests import them.

import { ORG_TEMPLATES, templateContents } from './orgTemplates';
import {
  DOC_CONVERTER_DROPPED,
  DOC_CONVERTER_MANIFEST,
  FAN_OUT_DROPPED,
  FAN_OUT_MANIFEST,
  MULTI_AGENT_DROPPED,
  MULTI_AGENT_MANIFEST,
  RESEARCH_OVERVIEW_DROPPED,
  RESEARCH_OVERVIEW_MANIFEST,
  SUPPORT_TRIAGE_DROPPED,
  SUPPORT_TRIAGE_MANIFEST
} from './teamTemplateManifests';

/** Gallery categories, in the order the gallery shows them. */
export const BUILD_CATEGORIES = ['agent', 'team', 'organization'];

/** The URL parameter that filters the gallery to one category (`/dashboard/build?category=organization`). */
export const CATEGORY_PARAM = 'category';

/** The URL parameter that selects one card (`/dashboard/build?template=siteReliability`). */
export const TEMPLATE_PARAM = 'template';

/** Order of kinds in a card's "what it contains" line: the shape first, then what runs it. */
export const CONTENT_KIND_ORDER = ['Organization', 'AgenticApp', 'Pipeline', 'Agent', 'Mandate', 'Deployment', 'Trigger', 'PromptTemplate', 'HarnessProfile', 'McpServer', 'WorkspaceTemplate', 'AgentAsset', 'NotificationEndpoint'];

/**
 * Worker tools a template's runs need, by template ID: the doc-converter calls pandoc and LibreOffice, so its runs
 * wait with blockedReason NoToolWorker until a worker reports both (examples/agentic-apps/README.md).
 */
const NEEDS_TOOLS = { researchOverview: ['pandoc', 'soffice'], docConverter: ['pandoc', 'soffice'] };

const secretNames = (dropped) => dropped.filter((d) => d.startsWith('Secret/')).map((d) => d.slice('Secret/'.length));

const team = (id, manifest, dropped) => ({ id, category: 'team', action: 'manifest', manifest, secrets: secretNames(dropped), tools: NEEDS_TOOLS[id] || [] });

/**
 * Every card. `action` is 'wizard' (open the agent wizard), 'blank' (an empty draft), 'blankOrganization' (a draft
 * holding one empty organization the person names), or 'manifest' (a draft seeded with `manifest`). `secrets` are the
 * secrets the template's deployments name but the template leaves out; `tools` are worker tools its runs need;
 * `organization` is the name of the organization an organization template creates, for the link after apply. Labels
 * come from i18n: build.templates.<id> for agent and team cards, components.orgDesigner.templates.<id> for the
 * organization cards.
 */
export const BUILD_TEMPLATES = [
  { id: 'architect', category: 'agent', action: 'wizard', manifest: null, secrets: [], tools: [] },
  { id: 'blankAgent', category: 'agent', action: 'blank', manifest: null, secrets: [], tools: [] },
  team('researchOverview', RESEARCH_OVERVIEW_MANIFEST, RESEARCH_OVERVIEW_DROPPED),
  team('supportTriage', SUPPORT_TRIAGE_MANIFEST, SUPPORT_TRIAGE_DROPPED),
  team('docConverter', DOC_CONVERTER_MANIFEST, DOC_CONVERTER_DROPPED),
  team('multiAgent', MULTI_AGENT_MANIFEST, MULTI_AGENT_DROPPED),
  team('fanOut', FAN_OUT_MANIFEST, FAN_OUT_DROPPED),
  ...ORG_TEMPLATES.map((x) =>
    x.manifest
      ? { id: x.id, category: 'organization', action: 'manifest', manifest: x.manifest, organization: x.organization, secrets: [], tools: [] }
      : { id: 'blankOrganization', category: 'organization', action: 'blankOrganization', manifest: null, secrets: [], tools: [] }
  )
];

/** One card by ID, or null. */
export function buildTemplate(id) {
  return BUILD_TEMPLATES.find((x) => x.id === id) || null;
}

/** The cards of one category, or every card for an unknown or empty category. */
export function templatesIn(category) {
  return BUILD_CATEGORIES.includes(category) ? BUILD_TEMPLATES.filter((x) => x.category === category) : BUILD_TEMPLATES;
}

/** The category a URL asks for, or null (all). */
export function categoryFrom(value) {
  return BUILD_CATEGORIES.includes(value) ? value : null;
}

/** The i18n key prefix of a card's name and body. */
export function templateTextKey(template) {
  return template.category === 'organization' && template.action === 'manifest' ? `components.orgDesigner.templates.${template.id}` : `build.templates.${template.id}`;
}

/** What a manifest holds, counted by kind, as [{ kind, count }] in CONTENT_KIND_ORDER (unknown kinds last). */
export function contentCounts(manifest) {
  const counts = new Map();
  for (const item of templateContents(manifest)) counts.set(item.kind, (counts.get(item.kind) || 0) + 1);
  const rank = (kind) => {
    const i = CONTENT_KIND_ORDER.indexOf(kind);
    return i < 0 ? CONTENT_KIND_ORDER.length : i;
  };
  return [...counts.entries()].map(([kind, count]) => ({ kind, count })).sort((a, b) => rank(a.kind) - rank(b.kind) || a.kind.localeCompare(b.kind));
}

/** True when a template's manifest holds a keeper (Mandate), whose ticks start once the draft applies. */
export function startsKeepers(template) {
  return contentCounts(template?.manifest).some((c) => c.kind === 'Mandate');
}

/** A lower-case record name from free text: letters, digits, and dashes, at most 64 characters. */
export function recordName(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64)
    .replace(/-+$/g, '');
}

/** The one-document manifest of a blank organization: its name and, when given, its description. No units yet. */
export function blankOrganizationManifest(name, description) {
  const lines = ['apiVersion: garrison/v1', 'kind: Organization', 'metadata:', `  name: ${recordName(name)}`];
  const text = String(description || '').trim();
  lines.push('spec:');
  if (text) lines.push(`  description: ${JSON.stringify(text)}`);
  lines.push('  units: []');
  return `${lines.join('\n')}\n`;
}

/**
 * The body of POST /studio/drafts for a card: the draft title, plus the seed manifest for a manifest or blank
 * organization card. Null for the wizard card, which creates its draft itself.
 */
export function draftBody(template, { title, organizationName, organizationDescription } = {}) {
  if (!template || template.action === 'wizard') return null;
  const body = {};
  const trimmed = String(title || '').trim();
  if (trimmed) body.title = trimmed;
  if (template.action === 'manifest') body.manifest = template.manifest;
  if (template.action === 'blankOrganization') body.manifest = blankOrganizationManifest(organizationName, organizationDescription);
  return body;
}
