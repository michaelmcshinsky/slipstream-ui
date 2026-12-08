import {
  getPageRecipe,
  getBlock,
  listPageRecipes,
  loadRegistry,
} from '../registry';
import type { McpTool } from './types';

function exportNameOf(manifest: { name: string; exportName?: string }): string {
  return manifest.exportName ?? manifest.name.replace(/\s/g, '');
}

type ExportLookup = Map<string, string>;

function buildExportLookup(): ExportLookup {
  return new Map(
    loadRegistry().map((manifest) => [manifest.id, exportNameOf(manifest)])
  );
}

/** Resolve a recipe section to the JSX tag that renders it. */
function resolveTag(
  section: { id: string; kind?: 'block' | 'component' },
  exports: ExportLookup
): { tag: string; via: 'block' | 'component'; known: boolean } {
  const block = getBlock(section.id);
  if (block) {
    const tag = exports.get(block.component);
    return { tag: tag ?? block.component, via: 'block', known: Boolean(tag) };
  }
  const tag = exports.get(section.id);
  return { tag: tag ?? section.id, via: 'component', known: Boolean(tag) };
}

export const getPageTemplateTool: McpTool = {
  definition: {
    name: 'get_page_template',
    description:
      'Get a Slipstream UI page recipe (landing, dashboard, directory, content-hub, lead-form, article, pricing, auth) as an ordered section plan plus a JSX skeleton. Omit recipe to list all available recipes.',
    inputSchema: {
      type: 'object',
      properties: {
        recipe: {
          type: 'string',
          description: 'Recipe id such as "landing" or "pricing". Omit to list all recipes.',
        },
      },
    },
  },
  handler: async (args) => {
    const recipeId = typeof args?.recipe === 'string' ? args.recipe : undefined;

    if (!recipeId) {
      const recipes = listPageRecipes().map(({ id, name, description, goal }) => ({
        id,
        name,
        description,
        goal,
      }));
      return { content: [{ type: 'text', text: JSON.stringify(recipes, null, 2) }] };
    }

    const recipe = getPageRecipe(recipeId);
    if (!recipe) {
      const ids = listPageRecipes().map((entry) => entry.id);
      throw new Error(`Unknown page recipe "${recipeId}". Known recipes: ${ids.join(', ')}`);
    }

    const exports = buildExportLookup();
    const sections = recipe.sections.map((section) => ({
      ...section,
      resolved: resolveTag(section, exports),
    }));

    const skeleton = sections
      .map((section) => {
        const marker = section.required ? '' : ' // optional';
        return `  <${section.resolved.tag} />${marker}`;
      })
      .join('\n');

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              recipe,
              sections,
              skeleton: `// ${recipe.name} — ${recipe.description}\n${skeleton}`,
            },
            null,
            2
          ),
        },
      ],
    };
  },
};
