import { validatePage, type PageSpec } from '../registry';
import type { McpTool } from './types';

function readSpec(args: Record<string, unknown> | undefined): PageSpec {
  const spec = args?.spec;
  if (typeof spec === 'object' && spec !== null && !Array.isArray(spec)) {
    return spec as PageSpec;
  }
  // Flattened form: { recipe, seo, sections } at the top level.
  const flat: PageSpec = {};
  if (typeof args?.recipe === 'string') flat.recipe = args.recipe;
  if (typeof args?.seo === 'object' && args.seo !== null) flat.seo = args.seo as PageSpec['seo'];
  if (Array.isArray(args?.sections)) flat.sections = args.sections as PageSpec['sections'];
  if (Array.isArray(args?.blocks)) flat.blocks = args.blocks as PageSpec['blocks'];
  if (Object.keys(flat).length > 0) return flat;
  throw new Error(
    'Provide a page spec: pass "spec" ({ recipe, seo, sections }) or flattened recipe/seo/sections arguments.'
  );
}

export const validatePageTool: McpTool = {
  definition: {
    name: 'validate_page',
    description:
      'Validate a composed page spec against Slipstream UI block manifests, page recipes and component manifests — before generating JSX. Catches unknown blocks/components/recipes, invalid block slots, missing alt text, multiple h1s, skipped heading levels, missing SEO title/description, and recipe sections that are absent. Every issue carries an actionable fix.',
    inputSchema: {
      type: 'object',
      properties: {
        spec: {
          type: 'object',
          description:
            'Page spec: { recipe?: string, seo?: { title?, description? }, sections: [{ block | component, props? }] }. "blocks" is accepted as an alias for "sections".',
        },
        recipe: { type: 'string', description: 'Flattened alternative to spec.recipe.' },
        seo: {
          type: 'object',
          description: 'Flattened alternative to spec.seo: { title, description }.',
        },
        sections: {
          type: 'array',
          description: 'Flattened alternative to spec.sections.',
          items: {
            type: 'object',
            properties: {
              block: { type: 'string', description: 'Block manifest id, e.g. "hero".' },
              component: { type: 'string', description: 'Component manifest id, e.g. "data-table".' },
              props: { type: 'object', description: 'Slot/prop values keyed by slot or prop name.' },
            },
          },
        },
      },
    },
  },
  handler: async (args) => {
    const result = validatePage(readSpec(args));
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      isError: !result.valid,
    };
  },
};
