---
"@slipstream-ui/registry": minor
"@slipstream-ui/mcp-server": minor
"@slipstream-ui/cli": minor
---

Page-composition layer for the AI-first stack: BLOCK_MANIFESTs (19 page-section blocks with slots, heading levels, content rules and accessibility requirements) and PAGE_RECIPEs (landing, dashboard, directory, content-hub, lead-form, article, pricing, auth) in `@slipstream-ui/registry`, plus a structural `validatePage` that catches unknown blocks/components, invalid slots, missing alt text, multiple h1s, skipped heading levels, missing SEO fields and recipe gaps — each issue with an actionable fix.

MCP server gains `list_blocks`, `get_page_template` and `validate_page` tools; the CLI gains `blocks`, `recipes` and `validate` commands. The docs site publishes the data at `/llm/blocks/*`, `/llm/recipes/*`, `/registry/blocks.json` and `/registry/page-recipes.json`, with new `/docs/blocks` and `/docs/page-recipes` pages and a live landing page generated from the landing recipe.
