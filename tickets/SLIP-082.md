---
id: SLIP-082
title: "Block manifests, page recipes and validate_page for the AI-first layer"
epic: 7
priority: P0
estimate_hours: 24
milestone: "M7 Axial adoption"
labels: ["epic:adoption", "type:feature", "p0"]
depends_on: ["SLIP-070", "SLIP-081"]
---

**Context.** Manifests stop at the component boundary. Agents can validate props
but not page composition, heading order, alt text or required SEO fields. This
is the library's main differentiator and the largest remaining adoption gap.

**Status: Done.** Shipped in PR #297 — BLOCK_MANIFEST (19 blocks) and
PAGE_RECIPE (8 recipes) in `@slipstream-ui/registry`, the structural
`validatePage` validator, MCP tools `list_blocks`/`get_page_template`/
`validate_page`, CLI commands `blocks`/`recipes`/`validate`, static artifacts
(`/registry/blocks.json`, `/registry/page-recipes.json`, `/llm/blocks/*`,
`/llm/recipes/*`, llms.txt markers) and docs pages (`/docs/blocks`,
`/docs/page-recipes`, live `/docs/templates/landing` in the audit routes).

**Scope.**
- `BLOCK_MANIFEST` schema with slots, content rules, responsive behavior and
  accessibility requirements.
- `PAGE_RECIPE` schema: landing, dashboard, directory, content hub, lead form,
  article, pricing and auth.
- MCP tools: `list_blocks`, `get_page_template`, `validate_page`.
- CLI surface for the same checks.
- Canonical markdown routes for blocks and page recipes.

**Acceptance criteria**
- [x] Every block and page recipe has a machine-readable manifest.
- [x] `validate_page` catches: multiple h1s, skipped heading levels, missing alt
      text, missing SEO title/description, invalid block slots and unknown blocks.
- [x] Validation returns actionable fixes, not only errors.
- [x] Recipes compose only exported components and blocks.
- [x] MCP tool schemas and manifests stay in sync in CI.
- [x] `llms.txt` and `/llm` include blocks and recipes.
- [x] A page generated from a recipe passes the docs build and axe.

**Technical notes**
- Keep `COMPONENT_MANIFEST` unchanged; add a sibling schema.
- Page validation should be structural, not a full HTML parser initially.
- Do not require an LLM to validate.
