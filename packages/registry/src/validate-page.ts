/**
 * validate_page — structural page validation against BLOCK_MANIFESTs,
 * PAGE_RECIPEs and COMPONENT_MANIFESTs.
 *
 * Input is a page *spec* (JSON), not HTML: an ordered list of sections that
 * each name a block or component plus their props, plus optional SEO fields
 * and a recipe id. The validator is deliberately structural — it does not
 * parse JSX or HTML — so it stays fast, deterministic and LLM-free.
 *
 * Catches: unknown blocks/components/recipes, invalid block slots, missing
 * required slots, missing alt text on image slots, multiple h1s, skipped
 * heading levels, missing SEO title/description, and recipe sections that
 * are absent from the spec. Every issue carries an actionable `fix`.
 */

import { BLOCKS, getBlock, type BlockManifest } from './blocks';
import { PAGE_RECIPES, getPageRecipe, type PageRecipe } from './page-recipes';
import { loadRegistry, type RegistryManifest } from './index';

export type PageSpecSection = {
  /** Block manifest id (e.g. 'hero'). Mutually exclusive with `component`. */
  block?: string;
  /** Component manifest id (e.g. 'data-table'). Mutually exclusive with `block`. */
  component?: string;
  /** Slot/prop values keyed by slot or prop name. */
  props?: Record<string, unknown>;
};

export type PageSpec = {
  /** Page recipe id (e.g. 'landing'); validated when present. */
  recipe?: string;
  seo?: {
    title?: string;
    description?: string;
  };
  /** Ordered page sections. `blocks` is accepted as an alias. */
  sections?: PageSpecSection[];
  blocks?: PageSpecSection[];
};

export type PageIssue = {
  severity: 'error' | 'warning';
  /** Stable machine-readable reason, e.g. 'multiple-h1'. */
  code: string;
  message: string;
  /** Concrete next action an agent can apply without more context. */
  fix?: string;
  /** Section index (0-based) the issue belongs to, when applicable. */
  section?: number;
};

export type PageValidation = {
  valid: boolean;
  recipe?: string;
  summary: {
    sections: number;
    blocks: number;
    components: number;
    errors: number;
    warnings: number;
  };
  issues: PageIssue[];
};

type SectionKind = 'block' | 'component';

type ResolvedSection = {
  index: number;
  kind?: SectionKind;
  id?: string;
  props: Record<string, unknown>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function specSections(spec: PageSpec): PageSpecSection[] {
  return spec.sections ?? spec.blocks ?? [];
}

/** Levenshtein-free suggestion: substring/prefix match, else undefined. */
function suggest(value: string, candidates: string[]): string | undefined {
  const needle = value.toLowerCase();
  return candidates.find(
    (candidate) =>
      candidate.toLowerCase() === needle ||
      candidate.toLowerCase().includes(needle) ||
      needle.includes(candidate.toLowerCase())
  );
}

function altText(value: unknown): string | undefined {
  // Only object values can carry alt; a bare string is a src/url, not alt text.
  if (isRecord(value) && typeof value.alt === 'string') return value.alt;
  return undefined;
}

function validateBlockSection(
  block: BlockManifest,
  props: Record<string, unknown>,
  componentProps: Set<string>,
  index: number,
  issues: PageIssue[]
) {
  const slotByName = new Map(block.slots.map((slot) => [slot.name, slot]));
  // A slot is also satisfied by the underlying component's own prop names so
  // layout options (align, size, columns...) never read as invalid slots.
  const allowed = new Set([...slotByName.keys(), ...componentProps]);

  for (const slot of block.slots) {
    if (!slot.required) continue;
    const value = props[slot.name];
    const present = value !== undefined && !(typeof value === 'string' && value.trim() === '');
    if (!present) {
      issues.push({
        severity: 'error',
        code: 'missing-slot',
        section: index,
        message: `Block "${block.id}" is missing required slot "${slot.name}"${slot.description ? ` (${slot.description})` : ''}.`,
        fix: `Add props.${slot.name} to the "${block.id}" section${slot.kind === 'image' ? ' with src and alt' : ''}.`,
      });
    }
  }

  for (const name of Object.keys(props)) {
    if (allowed.has(name)) continue;
    issues.push({
      severity: 'error',
      code: 'invalid-slot',
      section: index,
      message: `Block "${block.id}" has invalid slot/prop "${name}".`,
      fix: `Remove "${name}" or rename it. Valid slots: ${block.slots.map((s) => s.name).join(', ')}${componentProps.size ? ' (plus the component\'s own props)' : ''}.`,
    });
  }

  for (const slot of block.slots) {
    const value = props[slot.name];
    if (value === undefined) continue;

    if (slot.kind === 'image' && slot.altRequired) {
      const alt = altText(value);
      const hasMedia = typeof value === 'string' ? value.trim() !== '' : isRecord(value) && value.src !== undefined;
      if (hasMedia && (alt === undefined || alt.trim() === '')) {
        issues.push({
          severity: 'error',
          code: 'missing-alt',
          section: index,
          message: `Image slot "${slot.name}" on block "${block.id}" has no alt text.`,
          fix: `Set props.${slot.name}.alt (or alt="" only when the image is decorative).`,
        });
      }
    }

    // List slots whose items carry imagery (e.g. logo-cloud items) get a
    // best-effort alt check: any item with src/media but no alt is flagged.
    if (slot.kind === 'list' && Array.isArray(value)) {
      value.forEach((item, itemIndex) => {
        if (!isRecord(item)) return;
        const hasMedia = typeof item.src === 'string' || typeof item.media === 'string' || isRecord(item.media);
        const itemAlt = altText(item);
        if (hasMedia && (itemAlt === undefined || itemAlt.trim() === '')) {
          issues.push({
            severity: 'warning',
            code: 'possible-missing-alt',
            section: index,
            message: `Item ${itemIndex} in list slot "${slot.name}" on block "${block.id}" carries media but no alt text.`,
            fix: `Add alt="..." to item ${itemIndex} of props.${slot.name}.`,
          });
        }
      });
    }
  }
}

function validateComponentSection(
  manifest: RegistryManifest,
  props: Record<string, unknown>,
  index: number,
  issues: PageIssue[]
) {
  const propNames = new Set((manifest.props ?? []).map((prop) => prop.name));
  const missing = (manifest.props ?? [])
    .filter((prop) => prop.required && prop.name !== 'children')
    .filter((prop) => props[prop.name] === undefined);
  if (missing.length > 0) {
    issues.push({
      severity: 'error',
      code: 'missing-required-prop',
      section: index,
      message: `Component "${manifest.id}" is missing required prop(s): ${missing.map((p) => `"${p.name}"`).join(', ')}.`,
      fix: `Add ${missing.map((p) => `${p.name}${p.type ? ` (${p.type})` : ''}`).join(', ')} to the "${manifest.id}" section.`,
    });
  }
  for (const name of Object.keys(props)) {
    if (propNames.has(name)) continue;
    issues.push({
      severity: 'warning',
      code: 'unknown-component-prop',
      section: index,
      message: `Component "${manifest.id}" prop "${name}" is not in its manifest.`,
      fix: `Verify "${name}" against the ${manifest.id} manifest, or run validate_usage on the generated JSX.`,
    });
  }
}

function validateHeadings(sections: ResolvedSection[], recipe: PageRecipe | undefined, issues: PageIssue[]) {
  const levels = sections
    .filter((section) => section.kind === 'block' && section.id)
    .map((section) => {
      const block = getBlock(section.id as string);
      // Blocks like hero expose a `level` prop that overrides the manifest's
      // declared heading level (e.g. demote h1→h2 under a page-header).
      const override = section.props.level;
      if (typeof override === 'number' && override >= 1 && override <= 6) return override;
      return block?.headingLevel;
    })
    .filter((level): level is NonNullable<typeof level> => level !== undefined);

  const h1Count = levels.filter((level) => level === 1).length;
  if (h1Count > 1) {
    issues.push({
      severity: 'error',
      code: 'multiple-h1',
      message: `Page renders ${h1Count} h1 headings (blocks at heading level 1).`,
      fix: 'Keep exactly one h1: set level={2} on hero/section-heading blocks or drop the extra page-header.',
    });
  } else if (h1Count === 0 && sections.length > 0) {
    issues.push({
      severity: 'warning',
      code: 'missing-h1',
      message: 'No block in this page declares an h1 heading.',
      fix: 'Add a hero or page-header block (or set level={1}) so the page has exactly one h1.',
    });
  }

  for (let index = 1; index < levels.length; index += 1) {
    const prev = levels[index - 1];
    const next = levels[index];
    if (next > prev + 1) {
      issues.push({
        severity: 'error',
        code: 'skipped-heading-level',
        message: `Heading outline skips a level: h${prev} is followed by h${next} with no h${prev + 1} between them.`,
        fix: `Insert a heading at level ${prev + 1} or demote the h${next} block to h${prev + 1}.`,
      });
    }
  }

  if (recipe?.headingOutline && levels.length > 0) {
    const expected = recipe.headingOutline;
    const matches =
      levels.length === expected.length && levels.every((level, index) => level === expected[index]);
    if (!matches) {
      issues.push({
        severity: 'warning',
        code: 'outline-mismatch',
        message: `Heading outline [${levels.join(', ')}] differs from the "${recipe.id}" recipe outline [${expected.join(', ')}].`,
        fix: `Adjust block heading levels to match the recipe, or update the recipe if the page intentionally differs.`,
      });
    }
  }
}

export function validatePage(spec: PageSpec): PageValidation {
  const issues: PageIssue[] = [];
  const rawSections = specSections(spec);
  const componentManifests = new Map(loadRegistry().map((manifest) => [manifest.id, manifest]));
  const componentPropsById = new Map(
    [...componentManifests.values()].map((manifest) => [
      manifest.id,
      new Set((manifest.props ?? []).map((prop) => prop.name)),
    ])
  );

  // --- Recipe -----------------------------------------------------------
  let recipe: PageRecipe | undefined;
  if (spec.recipe !== undefined) {
    recipe = getPageRecipe(spec.recipe);
    if (!recipe) {
      const ids = PAGE_RECIPES.map((entry) => entry.id);
      const suggestion = suggest(spec.recipe, ids);
      issues.push({
        severity: 'error',
        code: 'unknown-recipe',
        message: `Unknown page recipe "${spec.recipe}".`,
        fix: suggestion
          ? `Use recipe "${suggestion}" (known recipes: ${ids.join(', ')}).`
          : `Use one of: ${ids.join(', ')}.`,
      });
    }
  }

  // --- Sections ---------------------------------------------------------
  if (rawSections.length === 0) {
    issues.push({
      severity: 'error',
      code: 'empty-page',
      message: 'Page spec has no sections.',
      fix: `Add sections composing a recipe${recipe ? ` (e.g. "${recipe.id}")` : ''}: [{ block: 'site-header' }, { block: 'hero', props: { title: '...' } }, ...].`,
    });
  }

  const resolved: ResolvedSection[] = [];
  const seenIds = new Set<string>();

  rawSections.forEach((section, index) => {
    const hasBlock = typeof section.block === 'string' && section.block.length > 0;
    const hasComponent = typeof section.component === 'string' && section.component.length > 0;
    const props = isRecord(section.props) ? section.props : {};

    if (hasBlock === hasComponent) {
      issues.push({
        severity: 'error',
        code: 'invalid-section',
        section: index,
        message: `Section ${index} must name exactly one of "block" or "component".`,
        fix: 'Set either block: "<block-id>" or component: "<component-id>" on the section.',
      });
      return;
    }

    if (hasBlock) {
      const id = section.block as string;
      const block = getBlock(id);
      if (!block) {
        const ids = BLOCKS.map((entry) => entry.id);
        const suggestion = suggest(id, ids);
        issues.push({
          severity: 'error',
          code: 'unknown-block',
          section: index,
          message: `Unknown block "${id}".`,
          fix: suggestion
            ? `Use block "${suggestion}" (known blocks: ${ids.join(', ')}).`
            : `Use one of: ${ids.join(', ')}. If you meant a component, set component: "${id}" instead.`,
        });
        return;
      }
      const componentProps = componentPropsById.get(block.component) ?? new Set<string>();
      validateBlockSection(block, props, componentProps, index, issues);
      resolved.push({ index, kind: 'block', id, props });
      seenIds.add(id);
      return;
    }

    const id = section.component as string;
    const manifest = componentManifests.get(id);
    if (!manifest) {
      const ids = [...componentManifests.keys()];
      const suggestion = suggest(id, ids);
      issues.push({
        severity: 'error',
        code: 'unknown-component',
        section: index,
        message: `Unknown component "${id}".`,
        fix: suggestion
          ? `Use component "${suggestion}" or block it via a block manifest (known components: ${ids.length} total).`
          : `Check the id against the component registry (${ids.length} components).`,
      });
      return;
    }
    validateComponentSection(manifest, props, index, issues);
    resolved.push({ index, kind: 'component', id, props });
    seenIds.add(id);
  });

  // --- Recipe coverage ----------------------------------------------------
  if (recipe) {
    const required = recipe.sections.filter((section) => section.required);
    const missing = required.filter((section) => !seenIds.has(section.id));
    if (missing.length > 0) {
      issues.push({
        severity: 'error',
        code: 'missing-section',
        message: `Page spec is missing required "${recipe.id}" recipe section(s): ${missing.map((s) => `"${s.id}"`).join(', ')}.`,
        fix: `Add ${missing.map((s) => `{ ${s.kind === 'component' ? 'component' : 'block'}: '${s.id}' }`).join(', ')} to the sections.`,
      });
    }
    const recipeIds = new Set(recipe.sections.map((section) => section.id));
    for (const id of seenIds) {
      if (!recipeIds.has(id)) {
        issues.push({
          severity: 'warning',
          code: 'unexpected-section',
          message: `Section "${id}" is not part of the "${recipe.id}" recipe.`,
          fix: `Remove it, or pick a recipe that includes "${id}" (recipes: ${PAGE_RECIPES.map((r) => r.id).join(', ')}).`,
        });
      }
    }
  }

  // --- SEO -----------------------------------------------------------------
  const title = spec.seo?.title?.trim();
  const description = spec.seo?.description?.trim();
  if (!title) {
    issues.push({
      severity: 'error',
      code: 'missing-seo-title',
      message: 'Page spec has no SEO title.',
      fix: recipe
        ? `Set seo.title following the "${recipe.id}" recipe: ${recipe.seo.titleGuidance}`
        : 'Set seo.title — every page needs a unique, descriptive title.',
    });
  }
  if (!description) {
    issues.push({
      severity: 'error',
      code: 'missing-seo-description',
      message: 'Page spec has no SEO description.',
      fix: recipe
        ? `Set seo.description following the "${recipe.id}" recipe: ${recipe.seo.descriptionGuidance}`
        : 'Set seo.description — every page needs a meta description (120-160 chars).',
    });
  }

  // --- Headings --------------------------------------------------------------
  validateHeadings(resolved, recipe, issues);

  const errors = issues.filter((issue) => issue.severity === 'error').length;
  const warnings = issues.length - errors;
  return {
    valid: errors === 0,
    recipe: spec.recipe,
    summary: {
      sections: resolved.length,
      blocks: resolved.filter((section) => section.kind === 'block').length,
      components: resolved.filter((section) => section.kind === 'component').length,
      errors,
      warnings,
    },
    issues,
  };
}
