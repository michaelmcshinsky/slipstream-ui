# @slipstream-ui/mcp-server

<<<<<<< HEAD
## 0.7.0

### Minor Changes

- [#359](https://github.com/michaelmcshinsky/slipstream-ui/pull/359) [`1de6841`](https://github.com/michaelmcshinsky/slipstream-ui/commit/1de6841d19f33e85b5f55ba5b85809e87bafcc19) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Declare manifest-level validation rules and evaluate them in `validate_usage`:
  
  - Add an optional `validationRules` array to the manifest schema (`accessibleName`, `nonEmpty`, `conflict`, `requiresWhen`, `minimum`, `nonEmptyChildren`) and validate its structure in `validate-manifests`.
  - Teach `validate_usage` to parse static JSX literals (strings, numbers, booleans, arrays, objects) and evaluate the declared rules generically, skipping dynamic expressions conservatively. It now catches missing accessible labels on Input, Select, Switch, Progress and Dialog; empty labels and names; contradictory state pairs on Message, Reasoning, PromptInput, Confirmation and Select multi-value; missing completed/failed tool-call payloads; empty streaming content and conversations; and impossible counts.
  - Add rules to 21 core and AI manifests, update Input examples with accessible labels, and align the failed ToolCall example with the error payload the alert renders.
  - Correct benchmark fixtures to the components' real prop contracts and regenerate ground truth; mock benchmark is 100% recall, 100% precision, 0 false positives, 100% repair success (70 attempted) on the 100 reviewed static fixtures.

## 0.6.4

### Patch Changes

- 94ad985: Standardize published package manifests: explicit export maps including `./package.json`, `sideEffects: false` for runtime libraries, Node engine metadata for the CLI and MCP server, and verified export targets.

## 0.6.3

### Patch Changes

- [#336](https://github.com/michaelmcshinsky/slipstream-ui/pull/336) [`33a294e`](https://github.com/michaelmcshinsky/slipstream-ui/commit/33a294ed5deffab1e1e2cb754839c8c325b6ab92) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - `validate_usage` whole-tree mode now reports a hallucinated component tag when its name is within a small edit distance of a real export, instead of silently skipping it: `<Buton>` comes back as an error whose fix renames it to `<Button>`, and namespace usage gets the same treatment (`<UI.Buton>` → `<UI.Button>`). The issue is reported at file level, counts toward `valid`, and leaves genuinely custom tags and local namespaces alone. The tool description and MCP docs now describe the checks that exist, and `docs/MCP-TRUST.md` documents the remaining limits: only close matches are caught, and there is still no parent/child composition rule.

## 0.6.2

### Patch Changes

- [#324](https://github.com/michaelmcshinsky/slipstream-ui/pull/324) [`efac45b`](https://github.com/michaelmcshinsky/slipstream-ui/commit/efac45bd0c7de5d601de81b42a1f824077f37701) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - `recommend_components` now has a dedicated pricing recipe (`PricingTable`, `ComparisonTable`, FAQ `Accordion`, CTA and footer) instead of folding "pricing" into the generic marketing set, and lexical fallback scores a component-name match above a description mention so exact names rank first.

- [#326](https://github.com/michaelmcshinsky/slipstream-ui/pull/326) [`0236d66`](https://github.com/michaelmcshinsky/slipstream-ui/commit/0236d6603e3d8757534d7fc582b9cba11d0ddea1) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - `validate_usage` whole-tree mode now resolves named import aliases, so `import { Button as PrimaryButton } from '@slipstream-ui/core'` validates `<PrimaryButton>` against the Button manifest instead of skipping it.

- [#327](https://github.com/michaelmcshinsky/slipstream-ui/pull/327) [`f4337d9`](https://github.com/michaelmcshinsky/slipstream-ui/commit/f4337d99f71a2ebfd411522fa29e29f88d12b990) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - `validate_usage` whole-tree mode now resolves namespace imports (`import * as UI from '@slipstream-ui/core'`), so `<UI.Button>` is validated against the Button manifest instead of being skipped.

=======
>>>>>>> release-0.20.1
## 0.6.1

### Patch Changes

- [#321](https://github.com/michaelmcshinsky/slipstream-ui/pull/321) [`048871b`](https://github.com/michaelmcshinsky/slipstream-ui/commit/048871bc9539bfed0c7c70492740cda3ac5bd351) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Make `validate_usage` reliable on real files: ignore JSX in line/block comments, quoted strings and template literals (comment and docs code samples), skip components the file defines locally or imports from a non-Slipstream module, ignore generic type arguments such as `DataTableColumn<Conversation>`, skip abbreviated `...` samples, treat spreads as opaque for required-prop checks, and stop requiring props owned by a secondary export (`Sidebar` on `AppShell`).

## 0.6.0

### Minor Changes

- [#297](https://github.com/michaelmcshinsky/slipstream-ui/pull/297) [`73ab1f8`](https://github.com/michaelmcshinsky/slipstream-ui/commit/73ab1f8cb1466b8138e46b96f48cc1642b650063) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Page-composition layer for the AI-first stack: BLOCK_MANIFESTs (19 page-section blocks with slots, heading levels, content rules and accessibility requirements) and PAGE_RECIPEs (landing, dashboard, directory, content-hub, lead-form, article, pricing, auth) in `@slipstream-ui/registry`, plus a structural `validatePage` that catches unknown blocks/components, invalid slots, missing alt text, multiple h1s, skipped heading levels, missing SEO fields and recipe gaps — each issue with an actionable fix.
  
  MCP server gains `list_blocks`, `get_page_template` and `validate_page` tools; the CLI gains `blocks`, `recipes` and `validate` commands. The docs site publishes the data at `/llm/blocks/*`, `/llm/recipes/*`, `/registry/blocks.json` and `/registry/page-recipes.json`, with new `/docs/blocks` and `/docs/page-recipes` pages and a live landing page generated from the landing recipe.

## 0.5.0

### Minor Changes

- feat(mcp): add recommend_components and unnamed icon-button validation
  
  `recommend_components` turns a goal ("chat UI", "filterable table", "settings
  form", "agent dashboard") into a coherent component set with a reason and docs
  URL for each id. The same 14 recipes publish as
  `/registry/recommendations.json` for agents that do not use MCP.
  
  `validate_usage` now requires an accessible name on `size="icon"` controls
  (`aria-label`, `aria-labelledby`, `title`, nested alt text, text or expression
  children) and returns a concrete fix. Empty labels still fail.

## 0.4.0

### Minor Changes

- [#105](https://github.com/michaelmcshinsky/slipstream-ui/pull/105) [`f4b590b`](https://github.com/michaelmcshinsky/slipstream-ui/commit/f4b590bf06a190446632a82722c1570fa9d27dd0) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - `validate_usage` v2: fix suggestions and whole-tree validation.
  
  - Every issue now carries a `fix` string with the concrete next action: the documented prop a misspelled name probably meant, the nearest allowed enum value, the required props to add, or the element to render when the component is missing.
  - Pass `files: [{ path, code }]` instead of `componentId` + `code` to validate a whole tree in one call. Each Slipstream component in a file is inferred from its JSX, non-Slipstream tags are reported in `summary.skippedTags` instead of being flagged, and every result is grouped by file path.
  - The single-component response shape is unchanged, so existing callers keep working.

## 0.3.1

### Patch Changes

- [#68](https://github.com/michaelmcshinsky/slipstream-ui/pull/68) [`f134b5b`](https://github.com/michaelmcshinsky/slipstream-ui/commit/f134b5bbd203c62b002b3704e7a48ed50fd39f58) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Fix `validate_usage` so JSX-valued props and nested arrow functions no longer hide later props, and inherited native HTML attributes (`id`, `name`, `aria-*`, `data-*`, event handlers) are not reported as hallucinated props.

## 0.3.0

### Minor Changes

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
