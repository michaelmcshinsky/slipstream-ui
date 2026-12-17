# @slipstream-ui/registry

## 0.3.2

### Patch Changes

- [#359](https://github.com/michaelmcshinsky/slipstream-ui/pull/359) [`1de6841`](https://github.com/michaelmcshinsky/slipstream-ui/commit/1de6841d19f33e85b5f55ba5b85809e87bafcc19) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Declare manifest-level validation rules and evaluate them in `validate_usage`:
  
  - Add an optional `validationRules` array to the manifest schema (`accessibleName`, `nonEmpty`, `conflict`, `requiresWhen`, `minimum`, `nonEmptyChildren`) and validate its structure in `validate-manifests`.
  - Teach `validate_usage` to parse static JSX literals (strings, numbers, booleans, arrays, objects) and evaluate the declared rules generically, skipping dynamic expressions conservatively. It now catches missing accessible labels on Input, Select, Switch, Progress and Dialog; empty labels and names; contradictory state pairs on Message, Reasoning, PromptInput, Confirmation and Select multi-value; missing completed/failed tool-call payloads; empty streaming content and conversations; and impossible counts.
  - Add rules to 21 core and AI manifests, update Input examples with accessible labels, and align the failed ToolCall example with the error payload the alert renders.
  - Correct benchmark fixtures to the components' real prop contracts and regenerate ground truth; mock benchmark is 100% recall, 100% precision, 0 false positives, 100% repair success (70 attempted) on the 100 reviewed static fixtures.

## 0.3.1

### Patch Changes

- 94ad985: Standardize published package manifests: explicit export maps including `./package.json`, `sideEffects: false` for runtime libraries, Node engine metadata for the CLI and MCP server, and verified export targets.

## 0.3.0

### Minor Changes

- [#297](https://github.com/michaelmcshinsky/slipstream-ui/pull/297) [`73ab1f8`](https://github.com/michaelmcshinsky/slipstream-ui/commit/73ab1f8cb1466b8138e46b96f48cc1642b650063) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Page-composition layer for the AI-first stack: BLOCK_MANIFESTs (19 page-section blocks with slots, heading levels, content rules and accessibility requirements) and PAGE_RECIPEs (landing, dashboard, directory, content-hub, lead-form, article, pricing, auth) in `@slipstream-ui/registry`, plus a structural `validatePage` that catches unknown blocks/components, invalid slots, missing alt text, multiple h1s, skipped heading levels, missing SEO fields and recipe gaps — each issue with an actionable fix.
  
  MCP server gains `list_blocks`, `get_page_template` and `validate_page` tools; the CLI gains `blocks`, `recipes` and `validate` commands. The docs site publishes the data at `/llm/blocks/*`, `/llm/recipes/*`, `/registry/blocks.json` and `/registry/page-recipes.json`, with new `/docs/blocks` and `/docs/page-recipes` pages and a live landing page generated from the landing recipe.

## 0.2.2

### Patch Changes

- [#68](https://github.com/michaelmcshinsky/slipstream-ui/pull/68) [`7dca271`](https://github.com/michaelmcshinsky/slipstream-ui/commit/7dca2714066c74e461da4fb04262540f52e6714b) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add `contrast`/`onDark` button variants and link-mode pagination (`pageHrefs`,
  `linkComponent`, `linkHrefProp`) for Server Components. Invalidate the manifest
  registry cache when manifest files change so a running MCP server sees edits
  without a restart.

## 0.2.1

### Patch Changes

- [#66](https://github.com/michaelmcshinsky/slipstream-ui/pull/66) [`09d41c1`](https://github.com/michaelmcshinsky/slipstream-ui/commit/09d41c16a4fc6b1c08abae9bb74267efd34a6876) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add the Tailwind v4 theme contract, manifest metadata for seven AI components,
  enum-value validation and JSX-children handling in `validate_usage`, and MCP
  registry metadata (`server.json` + `mcpName`). Also adds the 100-case
  validation benchmark and the AI Chat Starter.

## 0.2.0

### Minor Changes

- Slipstream 0.2.0 — Axial-inspired dark mode, six new components, and depth across the board.

  **New components:** Fieldset, FormField (label placement, tooltip, trailing slot), Text/Heading/Block typography, Flex/FlexItem + Grid/GridItem layout, List/ListItem, Search, Autocomplete, DataTable (config-driven: custom sort icons, sticky header, density, zebra, loading skeletons, row + column callbacks).

  **Design:** full token pivot on the axial.net language — dark surface ladder (background < card < popover), crisp navy borders, light-blue primary with AA contrast in both themes, 6px radii, fixed the invalid percent-hue success/warning/info tokens.

  **Component APIs:** Tabs variant (underline) + sizes + real arrow-key navigation, Dialog showClose, Breadcrumb onItemClick, Pagination showFirst/showLast/icons, Accordion custom icon + full-width headers, Confirmation color variants, Skeleton sizing props, portalled Tooltip (no more container scroll), Menu/Popover already portalled.

  **Docs:** browser-support tables on every component page, grouped accordion sidebar, full-width shell, nine guides, interactive MCP playground, five live templates, unique per-page SEO metadata, unified CodeBlock across all examples, `type` (not `interface`) codebase-wide.
