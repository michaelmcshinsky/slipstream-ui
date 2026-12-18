# @slipstream-ui/themes

## 0.21.2

### Patch Changes

- 94ad985: Standardize published package manifests: explicit export maps including `./package.json`, `sideEffects: false` for runtime libraries, Node engine metadata for the CLI and MCP server, and verified export targets.

## 0.21.1

### Patch Changes

- [#333](https://github.com/michaelmcshinsky/slipstream-ui/pull/333) [`ba36787`](https://github.com/michaelmcshinsky/slipstream-ui/commit/ba367876f6139fadb450aecd0c8d7c5ff1c15890) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - `createTheme()` now emits `--primary-hover` (darker on light surfaces, lighter on dark), so the `hover:bg-primary-hover` utility the Tailwind preset already mapped resolves instead of compiling to invalid CSS; the mapping also falls back to `--primary` for hand-built themes. The hand-written token sheets in the docs, app, playground and chat starter were missing `--primary-ink`, `--success-ink` and the whole inverse ramp, which made text like `text-primary-ink` inherit its parent color; they are now complete in both light and dark blocks. A new `pnpm check:theme` gate (part of `validate:manifests`) fails CI when a Tailwind variable has no fallback and no emitted token, or when any token sheet drifts from the theme.

## 0.21.0

### Minor Changes

- [#330](https://github.com/michaelmcshinsky/slipstream-ui/pull/330) [`fdf2c3f`](https://github.com/michaelmcshinsky/slipstream-ui/commit/fdf2c3f4bdd491d04d7e8564df7d6b96375b0a8f) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add a Console character theme: `consoleTheme` and `consoleDarkTheme` set sharp corners, compact density, a faster decisive motion set and an industrial monospace finish while keeping every component's structure, markup and accessibility contract. Typography is now a theme token (`typography.sans` / `typography.mono`, emitted as `--font-sans-stack` / `--font-mono-stack` and mapped to `font-sans` / `font-mono`), so any theme can change its type character without forking components. Console is available in the live theme switcher on the theming page.

- [#329](https://github.com/michaelmcshinsky/slipstream-ui/pull/329) [`297058a`](https://github.com/michaelmcshinsky/slipstream-ui/commit/297058a7d333bc01b9801bd144a1063e5a083b5b) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Motion tokens are now a first-class part of the theme contract. `createTheme({ motion })` overrides individual durations, easing curves or the shared cadence, `--motion-beat` joins the emitted variables for coordinated telemetry, and Tailwind maps it to `duration-beat`. Button's loading spinner and MetricCard's skeleton now collapse under `prefers-reduced-motion`, and the new `check:motion` gate fails CI when an animation ships without a reduced-motion guard.

## 0.10.0

### Minor Changes

- [#146](https://github.com/michaelmcshinsky/slipstream-ui/pull/146) [`ad40d9d`](https://github.com/michaelmcshinsky/slipstream-ui/commit/ad40d9d66d092506d0cf89e9d788f0c272bd885b) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - feat: form-control contrast, overlay polish and density options
  
  Light-mode fixes
  
  - `createTheme()` now records `colorScheme` and `themeToCssVariables()` emits
    `color-scheme`, so native chrome (scrollbars, checkboxes, radios, the date
    picker panel) follows the theme instead of a dark OS preference. The docs
    theme pins `color-scheme: light` on `:root` for the same reason.
  - `Checkbox` and `Radio` set `accent-primary`, so the checked fill is the brand
    colour instead of the UA accent.
  - `RangeSlider` gives the thumb a primary fill with a background-coloured ring
    and a `md` shadow, and the unfilled rail uses `border` instead of `muted`, so
    the control reads on a white page.
  
  New props
  
  - `Tooltip` gains `variant: 'default' | 'inverse'` — the inverse surface is
    navy in light mode and white in dark mode.
  - `Select` gains `labelHidden` for filter bars and toolbars: the label stays the
    accessible name but no longer pushes the control out of alignment.
  - `FilterChips` gains `size: 'sm' | 'md' | 'lg'`.
  - `Message` gains `density` and `surface`; `Conversation` gains `density` and
    `messageSurface`; `PromptInput` gains `density` and `surface`. Together they
    cover tighter chat layouts and borderless or tinted bubbles.
  - `StreamingIndicator` gains `size`, `tone`, `dotCount` and `showLabel`.
  
  Visual fixes
  
  - `Timeline` draws one connector rail per item that starts at the dot's bottom
    edge and runs into the next dot; the flex-column connector left a gap at each
    item boundary.
  - `Drawer` paints the backdrop (`bg-background/80`) and fades it with the panel,
    so page content no longer flashes through during close.
  - `Accordion` keeps the panel mounted through a 300ms grid-row and opacity
    transition, so collapse animates instead of disappearing on the closing
    frame.

## 0.9.0

### Minor Changes

- [#124](https://github.com/michaelmcshinsky/slipstream-ui/pull/124) [`afdab6f`](https://github.com/michaelmcshinsky/slipstream-ui/commit/afdab6f40000cae6e9771185c8cf528cad3fbbf1) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - feat(core): add Image, nested SiteHeader menus, and a primary ink token
  
  `Image` fills the last media gap in the library: `src` → `fallbackSrc` →
  `fallback` node, intrinsic `width`/`height` on every render, `decoding="async"`,
  and `priority` for the single LCP image. It is manifested with the fallback and
  alt-text rules.
  
  `SiteHeader` accepts nested `columns` on an item. Desktop renders a disclosure
  trigger with `aria-expanded`/`aria-controls`, opens on hover or click, stays
  open while tabbing, and closes on Escape or an outside pointer. The mobile
  drawer renders the same groups as native `<details>` disclosures.
  
  `primary-ink` joins the theme contract: a darker primary for text roles on
  light surfaces and `primary/10` tints, and the lightened primary in dark mode.
  `Link`, the Sidebar active item, `PageHeader`/`SectionHeading` eyebrows,
  `ArticleCard`/`CTASection` eyebrows, and the highlighted `ComparisonTable`
  column now use it. `bg-primary` is unchanged for fills.
  
  The dark-mode \destructive\ text token is lightened slightly so it clears 4.5:1 on the popover surface; the previous value missed by 0.002.

- [#110](https://github.com/michaelmcshinsky/slipstream-ui/pull/110) [`ef31109`](https://github.com/michaelmcshinsky/slipstream-ui/commit/ef311099c8603e6e791aa8b13b7c2b8caae33b1e) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - feat(core): Popover placement and a Calendar date grid
  
  `PopoverContent` gained `side`, `align`, `sideOffset`, `alignOffset`,
  `collisionPadding` and `matchTriggerWidth`, plus a `PopoverAnchor` element. The
  panel now flips to the opposite side when the preferred one cannot fit, clamps
  inside the viewport, and repositions on scroll instead of closing.
  
  Note: the old panel right-aligned to the trigger; the default is now
  `align="start"`, which left-aligns. Consumers that relied on the previous
  right edge can pass `align="end"`.
  
  New `Calendar` renders a six-week month grid with ISO `YYYY-MM-DD` values,
  min/max, `isDateDisabled`, locale-aware labels, week start, and keyboard
  navigation (arrows, Home/End, PageUp/PageDown, Enter) with a single roving tab
  stop. `DatePickerPopover` composes `Popover` + `Calendar` for a themed date
  field that still posts an ISO value through a hidden input.

### Patch Changes

- [#121](https://github.com/michaelmcshinsky/slipstream-ui/pull/121) [`f1d340c`](https://github.com/michaelmcshinsky/slipstream-ui/commit/f1d340c960e93c452a59dbe63a53ca35102c4fae) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - fix(a11y): dark-mode contrast and naming findings from the full audit
  
  - Calendar outside-month days move from `text-muted-foreground/50` (2.94:1 on
    the dark background) to `/80` (5.1:1).
  - Dark `destructive` lifts from 64% to 65% lightness: 4.47:1 → 4.64:1 as text
    on the popover surface.
  - The docs search button's accessible name now matches its rendered text, and
    the shortcut hint uses the same string as the label.

- [#110](https://github.com/michaelmcshinsky/slipstream-ui/pull/110) [`ef31109`](https://github.com/michaelmcshinsky/slipstream-ui/commit/ef311099c8603e6e791aa8b13b7c2b8caae33b1e) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - fix(a11y): add a success ink token for text on success tints
  
  `text-success` on `bg-success/10` measured 4.11:1 in light mode, under the
  4.5:1 minimum for small text. `success-ink` joins `warning-ink` and `info-ink`:
  5.6:1 on a 10% tint in light mode and 7.9:1 on the dark card.
  
  The ToolCall `completed` chip, the Confirmation `approved` chip and the Alert
  `success` variant now use `text-success-ink`. A themes test pins both values and
  fails if the plain `success` token ever starts passing on a tint (which would
  mean the token contract changed).

## 0.8.0

### Patch Changes

- [#101](https://github.com/michaelmcshinsky/slipstream-ui/pull/101) [`8a5b115`](https://github.com/michaelmcshinsky/slipstream-ui/commit/8a5b11558942b43708241d7a5a81282586fff1a9) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Neutral graphite dark palette and localized docs navigation.
  
  - `createTheme` dark mode replaces the navy-tinted surface ladder with a
    neutral graphite ladder (`background < card < popover`) and matching
    near-black ink on solid semantic fills. Light mode tokens are unchanged.
  - The `init` command writes the same graphite dark values, so generated
    projects match the shipped theme.
  - `@slipstream-ui/i18n` adds `nav` and marketing message namespaces across
    `ar`, `en`, `es`, `ja`, `ko`, `ru` and `zh`, and the locale switcher now
    reads the active locale label from the message catalog.

## 0.6.1

### Patch Changes

- Fix the modal-layer effect cleanup so it captures the current layer id, and
  allow Tailwind CSS v4 as a peer alongside v3.4 because the package ships the
  v4 theme contract.

## 0.6.0

### Minor Changes

- [#68](https://github.com/michaelmcshinsky/slipstream-ui/pull/68) [`9dfc268`](https://github.com/michaelmcshinsky/slipstream-ui/commit/9dfc2688503324e7f8dda0784643b688d5ce47b9) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add prebuilt stylesheets (`styles.css`, `styles-full.css`, `themes/styles.css`), support `data-theme="dark"` alongside `.dark`, make form controls compatible with native change handlers and react-hook-form, and add `LinkTabs` and `ThemeToggle`.

- [#68](https://github.com/michaelmcshinsky/slipstream-ui/pull/68) [`876be12`](https://github.com/michaelmcshinsky/slipstream-ui/commit/876be124dd63ac553e83465a1130eed3a1c9ba6d) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add a tone-aware marketing and data-filter layer.
  
  - `Container` and `Section` with width, vertical rhythm and `tone` presets.
    `Section` scopes inverse surface tokens so cards, borders and muted text
    stay readable inside a contrasting band.
  - `Hero`, `StatBand`, `CTASection` and `ComparisonTable` marketing blocks.
  - `SegmentedControl`, `RangeSlider` and `FilterChips` for dashboards and
    filter-heavy list pages.
  - Themes gain `inverse`, `inverse-foreground`, `inverse-muted`,
    `inverse-border`, `inverse-card`, `inverse-primary` and related tokens, plus
    matching Tailwind v3 and v4 mappings. Inverse sections keep AA contrast in
    both light and dark mode.

- [#68](https://github.com/michaelmcshinsky/slipstream-ui/pull/68) [`1e8e062`](https://github.com/michaelmcshinsky/slipstream-ui/commit/1e8e062cabae7b0fbe8b9e13de9556ba553e8b38) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add `linkHrefProp` so router-bound components work with react-router's `to`
  prop, `brandLabel` and `mobileActions` on SiteHeader, and `activeHref` /
  `match` on SiteFooter. Fix the mobile menu button icon and expanded state,
  wire the CLI to prebuilt and Tailwind 4 stylesheets (including `src/styles.css`
  targets), and correct the install docs.

- [#68](https://github.com/michaelmcshinsky/slipstream-ui/pull/68) [`876be12`](https://github.com/michaelmcshinsky/slipstream-ui/commit/876be124dd63ac553e83465a1130eed3a1c9ba6d) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add integration escape hatches and fix the registry install path.
  
  - Core: emit per-file ESM/CJS modules and component subpath exports
    (`@slipstream-ui/core/card`) that preserve each file's `use client`
    directive. The root import remains a client bundle for compatibility.
  - SectionHeading, PageHeader: `titleClassName`, `descriptionClassName` and
    `eyebrowClassName` for host display typography.
  - Hero: `titleClassName`, `descriptionClassName`, `eyebrowClassName` and
    `badgeClassName`.
  - SiteHeader: `showMobileTrigger`, `desktopBreakpoint` and `navClassName` so
    hosts can keep their own mobile navigation and header height.
  - TableOfContents: `ariaLabel` and `labelClassName`; active links are
    underlined.
  - Breadcrumb: `truncateCurrent` for long current-page labels.
  - Select: native `<option>` children in addition to `options`/`groups`.
  - CLI `add`: copy the component's relative dependency closure and
    `components/slipstream/utils/`, rewrite support imports, and skip existing
    files unless `--overwrite`.
  - CLI `diff` and `add`: read `componentsDir` from `slipstream.config.json`
    and reject paths outside the project.
  - CLI `diff`: normalize support imports and line endings before comparing, so
    a copied install does not report false drift.
  - Dialog and Drawer: share a modal layer stack for body scroll lock and
    nested Escape handling.
  - CLI `init`: extend an existing CSS-variable theme with only the missing
    Slipstream tokens instead of skipping stylesheet setup.
  - Themes: publish the Tailwind CSS 3 preset at
    `@slipstream-ui/themes/tailwind-preset`.
  - Tailwind 3 preset: map timing keys as `standard`, `in`, and `out` so
    `ease-standard` compiles. The previous `ease-*` keys generated
    `ease-ease-*` and never produced the utility.
  - Registry payloads stamp the package version instead of stale
    per-component versions.
  - Docs: use `npx @slipstream-ui/cli@latest`, and document the new add/init
    behaviour and the Tailwind preset.

### Patch Changes

- [#68](https://github.com/michaelmcshinsky/slipstream-ui/pull/68) [`876be12`](https://github.com/michaelmcshinsky/slipstream-ui/commit/876be124dd63ac553e83465a1130eed3a1c9ba6d) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Integration fixes surfaced by adopting Slipstream in a Next.js App Router site: `Badge` gains `neutral` and `accent` variants and now renders an inline `span`, `Alert` accepts `danger` as an alias of `destructive`, `EmptyState` accepts an `actions` alias and a `titleAs` heading level, `Textarea` stops narrowing native `value`/`onChange` so react-hook-form and other native form libraries type-check, the `add` command resolves peer dependencies from the correct manifest and drops two unused bindings, and the Tailwind v4 docs point at the prebuilt `@slipstream-ui/themes/styles.css` defaults.

## 0.5.0

### Minor Changes

- [#66](https://github.com/michaelmcshinsky/slipstream-ui/pull/66) [`09d41c1`](https://github.com/michaelmcshinsky/slipstream-ui/commit/09d41c16a4fc6b1c08abae9bb74267efd34a6876) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Add the Tailwind v4 theme contract, manifest metadata for seven AI components,
  enum-value validation and JSX-children handling in `validate_usage`, and MCP
  registry metadata (`server.json` + `mcpName`). Also adds the 100-case
  validation benchmark and the AI Chat Starter.

## 0.3.0

### Minor Changes

- [`ed44685`](https://github.com/michaelmcshinsky/slipstream-ui/commit/ed44685ac64fc8656560ffc9af19a64ad9c3bf8b) Thanks [@michaelmcshinsky](https://github.com/michaelmcshinsky)! - Minor release prep: grouping components, overlay motion, and theme polish.

  New components (core):

  - InputGroup + InputGroupAddon — flush left/right addons (ghost/muted
    surfaces) behind one outer border; FormField wiring forwards to the
    nested field; addon padding on both sides so affixes breathe next to
    the input
  - CheckboxGroup + CheckboxGroupItem — multi-select counterpart of
    RadioGroup (shared name, legend, string[] selection)
  - ButtonGroup — joined segments with collapsed borders
  - RadioCard — whole clickable section per option: native circle hidden
    (sr-only), selection via has-[:checked] border+tint, optional rounded
    corners (rounded=false for square tiles)

  New props (core):

  - Dialog/Drawer `animate` — optional fade (dialog) / side-aware slide
    (drawer) in+out via usePresence exit window; reduced motion respected;
    off by default
  - RadioGroup/CheckboxGroup `orientation` (vertical|horizontal) and
    group-level `error` (role=alert inside the single fieldset)
  - Button semantic variants success/warning/info with audited AA
    foregrounds; Tabs rounded variant; Accordion borderless+gap; DataTable
    loadingRows; Confirmation approveVariant/rejectVariant/showActions (ai)
  - GapValue accepts tokens or exact pixels across Flex/Grid/Form/
    FormLayout/Accordion

  Theme:

  - Info color retuned from sky (198) to teal (176) in both modes —
    light-mode info now passes WCAG AA (4.04 → 6.36 against ink);
    updated in docs/app/playground globals, themes create-theme, CLI init
    template, and installation docs

## 0.2.0

### Minor Changes

- Slipstream 0.2.0 — Axial-inspired dark mode, six new components, and depth across the board.

  **New components:** Fieldset, FormField (label placement, tooltip, trailing slot), Text/Heading/Block typography, Flex/FlexItem + Grid/GridItem layout, List/ListItem, Search, Autocomplete, DataTable (config-driven: custom sort icons, sticky header, density, zebra, loading skeletons, row + column callbacks).

  **Design:** full token pivot on the axial.net language — dark surface ladder (background < card < popover), crisp navy borders, light-blue primary with AA contrast in both themes, 6px radii, fixed the invalid percent-hue success/warning/info tokens.

  **Component APIs:** Tabs variant (underline) + sizes + real arrow-key navigation, Dialog showClose, Breadcrumb onItemClick, Pagination showFirst/showLast/icons, Accordion custom icon + full-width headers, Confirmation color variants, Skeleton sizing props, portalled Tooltip (no more container scroll), Menu/Popover already portalled.

  **Docs:** browser-support tables on every component page, grouped accordion sidebar, full-width shell, nine guides, interactive MCP playground, five live templates, unique per-page SEO metadata, unified CodeBlock across all examples, `type` (not `interface`) codebase-wide.
