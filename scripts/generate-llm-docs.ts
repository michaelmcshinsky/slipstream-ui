#!/usr/bin/env node
/**
 * Generates canonical markdown documentation for AI agents, served statically:
 *
 *   /llms.txt                       - top-level agent index (repo root file,
 *                                     marker blocks refreshed here, served
 *                                     copy written into apps/docs/public/)
 *   /llm/index.md                   - library overview + component index
 *   /llm/components/<id>.md         - full per-component reference from its manifest
 *   /llm/blocks/<id>.md             - per-block reference (slots, a11y, content rules)
 *   /llm/recipes/<id>.md            - per-page-recipe section plan + SEO guidance
 *
 * Component lists inside llms.txt live between `<!-- generated:*:start/end -->`
 * markers and are derived from the manifests, so llms.txt can never drift from
 * the real component count. The release block is generated the same way from
 * release.json + the core package version. Prose outside the markers stays
 * hand-written.
 *
 * Mirrors assistant-ui's `.md` route convention: every page an agent needs is
 * fetchable as clean markdown without scraping HTML.
 *
 * Run: pnpm generate:llm-docs (also runs as part of the docs build).
 */
import fs from 'node:fs';
import path from 'node:path';
import { BLOCKS, type BlockManifest } from '../packages/registry/src/blocks';
import { PAGE_RECIPES, type PageRecipe } from '../packages/registry/src/page-recipes';

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'apps', 'docs', 'public', 'llm');
const LLMS_ROOT_PATH = path.join(ROOT, 'llms.txt');
const LLMS_PUBLIC_PATH = path.join(ROOT, 'apps', 'docs', 'public', 'llms.txt');

/** Release metadata shared by every generated artifact (see release.json). */
const RELEASE = JSON.parse(fs.readFileSync(path.join(ROOT, 'release.json'), 'utf8')) as {
  schemaVersion: number;
  manifestVersion: number;
  registrySchemaVersion: number;
  releaseDate: string;
};
const CORE_VERSION = (
  JSON.parse(fs.readFileSync(path.join(ROOT, 'packages', 'core', 'package.json'), 'utf8')) as {
    version: string;
  }
).version;

/** Loose structural types for the manifest fields this script renders. */
interface ManifestProp {
  name: string;
  type: string;
  defaultValue?: unknown;
  required?: boolean;
  description?: string;
}
interface ManifestExample {
  title: string;
  description?: string;
  code: string;
}
interface ManifestAntiPattern {
  title: string;
  explanation: string;
  example?: string;
}
interface ManifestAccessibility {
  feature: string;
  implementation: string;
}
interface ManifestCompositionRule {
  component: string;
  relationship: string;
  example?: string;
}
interface ManifestValidationRule {
  kind: string;
  message: string;
  fix: string;
}
interface Manifest {
  id: string;
  name: string;
  description: string;
  designIntent: string;
  tier: string;
  package: string;
  importPath: string;
  exportName?: string;
  version?: string;
  props?: ManifestProp[];
  examples?: ManifestExample[];
  antiPatterns?: ManifestAntiPattern[];
  accessibility?: ManifestAccessibility[];
  compositionRules?: ManifestCompositionRule[];
  validationRules?: ManifestValidationRule[];
  relatedComponents?: string[];
}

function loadManifests(): Manifest[] {
  const dirs = [
    path.join(ROOT, 'packages', 'core', 'src', 'manifests'),
    path.join(ROOT, 'packages', 'ai', 'src', 'manifests'),
  ];
  return dirs
    .filter((dir) => fs.existsSync(dir))
    .flatMap((dir) =>
      fs
        .readdirSync(dir)
        .filter((file) => file.endsWith('.json'))
        .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')))
    )
    .sort((a, b) => a.id.localeCompare(b.id));
}

function propTable(props: ManifestProp[] = []) {
  if (props.length === 0) return '_No public props._\n';
  const rows = props.map((prop) => {
    const required = prop.required ? 'yes' : 'no';
    const def = prop.defaultValue !== undefined ? `\`${prop.defaultValue}\`` : '—';
    return `| ${prop.name} | \`${prop.type}\` | ${def} | ${required} | ${prop.description ?? ''} |`;
  });
  return ['| Prop | Type | Default | Required | Description |', '|---|---|---|---|---|', ...rows].join('\n') + '\n';
}

function examplesSection(examples: ManifestExample[] = []) {
  if (examples.length === 0) return '';
  return (
    '## Examples\n\n' +
    examples
      .map((example) => `### ${example.title}\n\n${example.description ? example.description + '\n\n' : ''}\`\`\`tsx\n${example.code}\n\`\`\``)
      .join('\n\n') +
    '\n'
  );
}

function antiPatternsSection(antiPatterns: ManifestAntiPattern[] = []) {
  if (antiPatterns.length === 0) return '';
  return (
    '## Anti-patterns\n\n' +
    antiPatterns.map((pattern) => `- **${pattern.title}** — ${pattern.explanation}`).join('\n') +
    '\n'
  );
}

function accessibilitySection(requirements: ManifestAccessibility[] = []) {
  if (requirements.length === 0) return '';
  return (
    '## Accessibility\n\n' +
    requirements.map((req) => `- **${req.feature}**: ${req.implementation}`).join('\n') +
    '\n'
  );
}

function validationRulesSection(rules: ManifestValidationRule[] = []) {
  if (rules.length === 0) return '';
  return (
    '## Validation rules\n\n' +
    '`validate_usage` enforces these manifest rules on static JSX literal values; dynamic expressions are skipped.\n\n' +
    rules
      .map((rule) => `- **${rule.kind}**: ${rule.message}${rule.fix ? ` — ${rule.fix}` : ''}`)
      .join('\n') +
    '\n'
  );
}

function compositionSection(rules: ManifestCompositionRule[] = [], related: string[] = []) {
  if (rules.length === 0 && related.length === 0) return '';
  let out = '## Composition\n\n';
  for (const rule of rules) {
    out += `- Compose with **${rule.component}** — ${rule.relationship}\n`;
    if (rule.example) out += `  \n  \`\`\`tsx\n  ${rule.example}\n  \`\`\`\n`;
  }
  if (related.length > 0) out += `- Related: ${related.join(', ')}\n`;
  return out + '\n';
}

/** Manifest id -> docs route id, for the names that differ. */
const DOCS_ROUTE_ID: Record<string, string> = { source: 'sources' };

function blockToMarkdown(block: BlockManifest, manifests: Manifest[]) {
  const componentManifest = manifests.find((manifest) => manifest.id === block.component);
  const exportName = componentManifest?.exportName ?? componentManifest?.name.replace(/\s/g, '');
  const slotRows = block.slots.map((slot) => {
    const required = slot.required ? 'yes' : 'no';
    const alt = slot.altRequired ? ' (alt required)' : '';
    const components = slot.components?.length ? ` — allows: ${slot.components.join(', ')}` : '';
    return `| ${slot.name} | ${slot.kind}${alt} | ${required} | ${slot.description ?? ''}${components} |`;
  });
  return [
    `# ${block.name}`,
    '',
    block.description,
    '',
    `> Block ID: \`${block.id}\``,
    `> Renders: \`${block.component}\`${exportName ? ` as \`<${exportName}>\`` : ''}`,
    `> Category: ${block.category}`,
    block.headingLevel ? `> Heading level: h${block.headingLevel}` : '> Heading level: none (no page-level heading)',
    '',
    '## Slots',
    '',
    slotRows.length
      ? ['| Slot | Kind | Required | Description |', '|---|---|---|---|', ...slotRows].join('\n')
      : '_No content slots._',
    '',
    block.contentRules?.length ? '## Content rules\n\n' + block.contentRules.map((rule) => `- ${rule}`).join('\n') + '\n' : '',
    block.responsive ? `## Responsive\n\n${block.responsive}\n` : '',
    block.accessibility.length
      ? '## Accessibility\n\n' + block.accessibility.map((req) => `- **${req.feature}**: ${req.requirement}`).join('\n') + '\n'
      : '',
    block.example ? `## Example\n\n\`\`\`tsx\n${block.example}\n\`\`\`\n` : '',
  ].join('\n');
}

function recipeToMarkdown(recipe: PageRecipe) {
  const rows = recipe.sections.map((section, index) => {
    const kind = section.kind ?? 'auto';
    const required = section.required ? 'yes' : 'no';
    return `| ${index + 1} | \`${section.id}\` | ${kind} | ${required} | ${section.notes ?? '—'} |`;
  });
  return [
    `# ${recipe.name}`,
    '',
    recipe.description,
    '',
    `> Recipe ID: \`${recipe.id}\``,
    `> Goal: ${recipe.goal}`,
    '',
    '## Sections',
    '',
    ['| # | Section | Kind | Required | Notes |', '|---|---|---|---|---|', ...rows].join('\n'),
    '',
    '## SEO',
    '',
    `- Title: ${recipe.seo.titleGuidance}`,
    `- Description: ${recipe.seo.descriptionGuidance}`,
    recipe.headingOutline?.length ? `- Heading outline: h${recipe.headingOutline.join(' → h')}` : '',
    recipe.notes?.length ? '\n## Notes\n\n' + recipe.notes.map((note) => `- ${note}`).join('\n') + '\n' : '',
    'Validate a page spec against this recipe with the `validate_page` MCP tool or `slipstream-ui validate <file>`.',
    '',
  ].join('\n');
}

function componentToMarkdown(manifest: Manifest) {
  const sections = [
    `# ${manifest.name}`,
    '',
    manifest.description,
    '',
    `> Component ID: \`${manifest.id}\``,
    `> Import: \`import { ${manifest.exportName ?? manifest.name.replace(/\s/g, '')} } from '${manifest.importPath}'\``,
    `> Docs: https://slipstreamui.com/docs/components/${DOCS_ROUTE_ID[manifest.id] ?? manifest.id}`,
    `> Registry: https://slipstreamui.com/registry/${manifest.id}.json`,
    `> Tier: ${manifest.tier} · Package: ${manifest.package}@${manifest.version ?? CORE_VERSION}`,
    `> Manifest schema: v${RELEASE.schemaVersion} · manifest: v${RELEASE.manifestVersion}`,
    '',
    '## Design intent',
    '',
    manifest.designIntent,
    '',
    '## Props',
    '',
    propTable(manifest.props),
    examplesSection(manifest.examples),
    antiPatternsSection(manifest.antiPatterns),
    accessibilitySection(manifest.accessibility),
  ];
  const rulesSection = validationRulesSection(manifest.validationRules);
  if (rulesSection) sections.push(rulesSection);
  sections.push(compositionSection(manifest.compositionRules, manifest.relatedComponents));
  return sections.join('\n');
}

/**
 * Replace a marker-delimited block in llms.txt content.
 * Fails loudly if markers are missing so a renamed/removed block can never
 * silently ship a stale component list.
 */
function replaceMarkerBlock(content: string, marker: string, replacement: string) {
  const start = `<!-- generated:${marker}:start -->`;
  const end = `<!-- generated:${marker}:end -->`;
  const startIndex = content.indexOf(start);
  const endIndex = content.indexOf(end);
  if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
    throw new Error(
      `llms.txt is missing the "${marker}" generated block markers. ` +
        `Expected:\n  ${start}\n  ${end}`
    );
  }
  return content.slice(0, startIndex + start.length) + replacement + content.slice(endIndex);
}

function main() {
  const manifests = loadManifests();
  if (manifests.length === 0) {
    throw new Error('No COMPONENT_MANIFEST files found — refusing to generate empty LLM docs.');
  }

  fs.mkdirSync(path.join(OUT_DIR, 'components'), { recursive: true });
  fs.mkdirSync(path.join(OUT_DIR, 'blocks'), { recursive: true });
  fs.mkdirSync(path.join(OUT_DIR, 'recipes'), { recursive: true });

  for (const manifest of manifests) {
    fs.writeFileSync(
      path.join(OUT_DIR, 'components', `${manifest.id}.md`),
      componentToMarkdown(manifest)
    );
  }

  for (const block of BLOCKS) {
    fs.writeFileSync(
      path.join(OUT_DIR, 'blocks', `${block.id}.md`),
      blockToMarkdown(block, manifests)
    );
  }

  for (const recipe of PAGE_RECIPES) {
    fs.writeFileSync(
      path.join(OUT_DIR, 'recipes', `${recipe.id}.md`),
      recipeToMarkdown(recipe)
    );
  }

  const coreList = manifests.filter((m) => m.package === '@slipstream-ui/core');
  const aiList = manifests.filter((m) => m.package === '@slipstream-ui/ai');
  const listItems = (list: Manifest[]) =>
    list.map((m) => `- [${m.name}](https://slipstreamui.com/llm/components/${m.id}.md) — ${m.description}`).join('\n');
  const blockItems = BLOCKS.map(
    (block) => `- [${block.name}](https://slipstreamui.com/llm/blocks/${block.id}.md) — ${block.description}`
  ).join('\n');
  const recipeItems = PAGE_RECIPES.map(
    (recipe) => `- [${recipe.name}](https://slipstreamui.com/llm/recipes/${recipe.id}.md) — ${recipe.description}`
  ).join('\n');

  /**
   * One release header for every agent-facing artifact. The audit's P0 finding
   * was a site that advertised three versions at once; this block is generated
   * from release.json + the package version and validated by
   * scripts/check-component-counts.ts, so it cannot drift silently.
   */
  const releaseBlock = [
    `> Version: ${CORE_VERSION} (${RELEASE.releaseDate}) · manifest schema v${RELEASE.schemaVersion} · manifest v${RELEASE.manifestVersion}`,
    `> ${manifests.length} components: ${coreList.length} in \`@slipstream-ui/core\` and ${aiList.length} in \`@slipstream-ui/ai\``,
    '> Canonical docs: https://slipstreamui.com/docs · Registry: https://slipstreamui.com/registry/all.json · MCP: https://slipstreamui.com/docs/mcp',
    '> Relationship graph: https://slipstreamui.com/registry/graph.json',
    '> Recommendation recipes: https://slipstreamui.com/registry/recommendations.json',
    '> Install: `npx @slipstream-ui/cli@latest init`',
  ].join('\n');

  const index = `# Slipstream UI — LLM Documentation Index

${releaseBlock}

The AI-first React component library. ${manifests.length} components, each shipping a
machine-readable COMPONENT_MANIFEST; this directory mirrors those manifests as markdown.

- Library docs: https://slipstreamui.com/docs
- Manifest registry: https://slipstreamui.com/registry/all.json
- Single-file corpus: https://slipstreamui.com/llms-full.txt
- shadcn-compatible install: \`npx shadcn@latest add https://slipstreamui.com/registry/<id>.json\`
- Changelog: https://slipstreamui.com/changelog

## Core components (@slipstream-ui/core) — ${coreList.length}

${listItems(coreList)}

## AI components (@slipstream-ui/ai) — ${aiList.length}

${listItems(aiList)}

## Blocks — ${BLOCKS.length}

Page-level sections that compose components. Each block declares its content
slots, heading level, content rules and accessibility requirements — the units
page recipes are built from and \`validate_page\` checks against.

${blockItems}

## Page recipes — ${PAGE_RECIPES.length}

Ordered page templates composing blocks and components into complete pages.

${recipeItems}

## Usage guidance

1. Read the component .md page before generating code — it lists exact prop names,
   required props, anti-patterns, and accessibility requirements.
2. Never invent props not present in the Props table.
3. Components are stateless and uncontrolled unless documented otherwise;
   consumers own conversation/thread state.
`;

  fs.writeFileSync(path.join(OUT_DIR, 'index.md'), index);

  // One-fetch corpus for agents that prefer a single document over crawling
  // every component page. Generated from the same manifests, so it cannot drift.
  const full = [
    index.trim(),
    '',
    '---',
    '',
    ...manifests.map((manifest) => componentToMarkdown(manifest).trim()),
    '',
    '---',
    '',
    '# Blocks',
    '',
    ...BLOCKS.map((block) => blockToMarkdown(block, manifests).trim()),
    '',
    '---',
    '',
    '# Page recipes',
    '',
    ...PAGE_RECIPES.map((recipe) => recipeToMarkdown(recipe).trim()),
  ].join('\n\n---\n\n');
  fs.writeFileSync(path.join(ROOT, 'apps', 'docs', 'public', 'llms-full.txt'), full + '\n');

  // Single source of truth for every human-facing count (homepage stats, OG
  // description, docs intro). Regenerated on each docs build so marketing copy
  // can never disagree with the manifests again.
  const countModule = `// Generated by scripts/generate-llm-docs.ts — do not edit by hand.
export const COMPONENT_COUNT = ${manifests.length};
export const CORE_COMPONENT_COUNT = ${coreList.length};
export const AI_COMPONENT_COUNT = ${aiList.length};
`;
  fs.writeFileSync(path.join(ROOT, 'apps', 'docs', 'lib', 'component-count.ts'), countModule);

  // Refresh llms.txt component blocks from the same manifests, then publish the
  // file to public/ so the site serves it at /llms.txt instead of 404ing.
  if (!fs.existsSync(LLMS_ROOT_PATH)) {
    throw new Error(`llms.txt not found at ${LLMS_ROOT_PATH}`);
  }
  const rootLlms = fs.readFileSync(LLMS_ROOT_PATH, 'utf8');
  const bulletList = (list: Manifest[]) =>
    list.map((m) => `- ${m.name} — ${m.description}`).join('\n');

  const ARTICLES = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'apps', 'docs', 'content', 'articles.json'), 'utf8')
  ) as { slug: string; title: string; description: string }[];

  let updated = replaceMarkerBlock(rootLlms, 'release', `\n${releaseBlock}\n`);
  updated = replaceMarkerBlock(
    updated,
    'articles',
    `\n## Articles\n\n${ARTICLES.map(
      (article) => `- [${article.title}](https://slipstreamui.com/articles/${article.slug}) — ${article.description}`
    ).join('\n')}\n`
  );
  updated = replaceMarkerBlock(
    updated,
    'core',
    `\n## Core components (@slipstream-ui/core) — ${coreList.length}\n\n${bulletList(coreList)}\n`
  );
  updated = replaceMarkerBlock(
    updated,
    'ai',
    `\n## AI components (@slipstream-ui/ai) — ${aiList.length}\n\n${bulletList(aiList)}\n`
  );
  updated = replaceMarkerBlock(
    updated,
    'blocks',
    `\n## Blocks — page sections\n\n${BLOCKS.map(
      (block) => `- ${block.name} — ${block.description}`
    ).join('\n')}\n`
  );
  updated = replaceMarkerBlock(
    updated,
    'recipes',
    `\n## Page recipes\n\n${PAGE_RECIPES.map(
      (recipe) => `- ${recipe.name} — ${recipe.description}`
    ).join('\n')}\n`
  );

  fs.writeFileSync(LLMS_ROOT_PATH, updated);
  fs.mkdirSync(path.dirname(LLMS_PUBLIC_PATH), { recursive: true });
  fs.writeFileSync(LLMS_PUBLIC_PATH, updated);

  // README headline stats — same anti-drift treatment as llms.txt.
  const README_PATH = path.join(ROOT, 'README.md');
  if (fs.existsSync(README_PATH)) {
    const readme = fs.readFileSync(README_PATH, 'utf8');
    const stats = `\n**${manifests.length} components** · ${manifests.length} machine-readable specs · MCP \`validate_usage\` · MIT\n`;
    fs.writeFileSync(README_PATH, replaceMarkerBlock(readme, 'stats', stats));
  }

  console.log(
    `LLM docs generated: ${manifests.length} component pages + index.md + llms.txt ` +
      `(${coreList.length} core / ${aiList.length} ai) -> ${path.relative(ROOT, OUT_DIR)}`
  );
}

main();
