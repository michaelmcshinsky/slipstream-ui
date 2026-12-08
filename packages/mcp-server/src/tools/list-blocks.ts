import { listBlocks } from '../registry';
import type { McpTool } from './types';

export const listBlocksTool: McpTool = {
  definition: {
    name: 'list_blocks',
    description:
      'List available Slipstream UI page blocks — pre-described page sections (hero, pricing-table, testimonial, ...) that compose components into marketing/app pages. Filter by category to find blocks for a page recipe.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['chrome', 'marketing', 'app', 'content'],
          description: 'Restrict results to one block category.',
        },
      },
    },
  },
  handler: async (args) => {
    let blocks = listBlocks().map(({ id, name, description, component, category, headingLevel }) => ({
      id,
      name,
      description,
      component,
      category,
      headingLevel,
    }));
    if (typeof args?.category === 'string') {
      blocks = blocks.filter((block) => block.category === args.category);
    }
    return { content: [{ type: 'text', text: JSON.stringify(blocks, null, 2) }] };
  },
};
