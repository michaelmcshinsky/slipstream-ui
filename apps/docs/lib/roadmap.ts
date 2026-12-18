import { AI_COMPONENT_COUNT, COMPONENT_COUNT, CORE_COMPONENT_COUNT } from './component-count';

export type RoadmapState = 'shipped' | 'next' | 'planned';

export type RoadmapEntry = {
  version: string;
  window: string;
  focus: string;
  items: string[];
  state: RoadmapState;
};

/**
 * Public roadmap. The newest shipped entry must name the current package
 * version - a test enforces it so a release cannot ship without updating the
 * page (the changelog and llms.txt are generated, this page is hand-written).
 */
export const ROADMAP: RoadmapEntry[] = [
  {
    version: '0.4.x',
    window: 'Shipped',
    state: 'shipped',
    focus: 'Complete surface: migration-readiness round one',
    items: [
      `${COMPONENT_COUNT} components at release, each with a COMPONENT_MANIFEST, tests and docs`,
      'Forms: Form, FormLayout, InputGroup, ButtonGroup, CheckboxGroup, RadioCard, Select optgroups/multi, async Autocomplete',
      'Overlays: Drawer with motion + custom widths, Dialog size presets and composed parts, imperative toasts (toast.* + <Toaster>)',
      'App patterns: AppShell/Sidebar, EmptyState, PageHeader, MetricCard, PasswordInput, AuthLayout, FilterBar, DatePicker/TimePicker, Stepper, FileUpload, Timeline',
      'Data: DataTable depth, TableCard, Pagination aliases + item summary, canonical z-index ladder',
      'Docs site launch checklist: per-route metadata, 1200×630 OG, favicon set + manifest, robots/sitemap, legal pages, consent-gated analytics, sticky mobile CTA',
    ],
  },
  {
    version: '0.5.0',
    window: 'Shipped · November 2026',
    state: 'shipped',
    focus: 'Migration-readiness round two: parity with shadcn/MUI-era apps',
    items: [
      `${COMPONENT_COUNT} components (${CORE_COMPONENT_COUNT} core + ${AI_COMPONENT_COUNT} AI)`,
      'Badge success/warning/info/primary/danger; Button primary/danger aliases + loading',
      'Link primitive with variants, asChild router support and safe external handling',
      'Sidebar nested groups + collapsible icon rail; AppShell mobile breakpoint',
      'DataTable row selection (indeterminate select-all, bulk actions) and server pagination (manualPagination/total/pageCount)',
      'Controlled Search, invalid-control styling, Select onValueChange, Switch form submission, Breadcrumb linkComponent',
      'Marketing/content chrome: SiteHeader, SiteFooter, Prose, TableOfContents + useScrollSpy, ConfirmDialog, SectionHeading',
      'Async CommandPalette (loadCommands/renderCommand)',
    ],
  },
  {
    version: '0.6.x',
    window: 'Shipped · November 2026',
    state: 'shipped',
    focus: 'Integration hardening: the filter, marketing and consumer-parity round',
    items: [
      `${COMPONENT_COUNT} components (${CORE_COMPONENT_COUNT} core + ${AI_COMPONENT_COUNT} AI), all with manifests, tests, examples and docs`,
      'Dashboard filter layer: MultiSelect, FilterPanel, DateRangePicker, AppliedFilters, SegmentedControl, RangeSlider, FilterChips, FilterBar wiring',
      'Marketing and content blocks: Hero, StatBand, CTASection, ComparisonTable, LogoCloud, FeatureGrid, FeatureRow, Testimonial, ProcessSteps, ArticleCard, Newsletter, ContactStrip, AnnouncementBar',
      'Server-safe per-file subpath exports (core/card) that preserve each file use client directive, alongside the client barrel',
      'Prebuilt stylesheets: styles.css, styles-full.css and themes/styles.css, with data-theme="dark" support next to .dark',
      'React Hook Form and native change handlers: documented Controller recipe, Select children, native attribute passthrough',
      'Router-agnostic documentHead() helper, AuthLayout split/aside variant, PageHeader, AppShell viewport rail and sidebar prefix matching',
      'Release gates: registry reload verification, module/subpath verification, packaged-stylesheet smoke test, bundle-size budgets, axe audit at 26 page runs',
      '0.6.1: Tailwind v4 accepted as a peer next to v3.4, and the Dialog/Drawer modal-layer cleanup no longer reads a ref during teardown',
    ],
  },
  {
    version: '0.7.x',
    window: 'Shipped · November 2026',
    state: 'shipped',
    focus: 'Marketplace cards and the WCAG 2.2 dark-mode audit',
    items: [
      'Marketplace card layer: DealCard, EntityCard (ProfileCard alias), TombstoneCard, DocumentCard and LoadMore',
      'Deal access stated with text badges; downloads disabled unless the document is available; unavailable items keep their reason and status; LoadMore announces loading and end-of-list',
      'WCAG 2.2 fixes: Separator aria-orientation only on the separator role, Tabs aria-controls only for a rendered panel, Timeline muted items keep token colors',
      'RangeSlider inputs and DatePicker, DateRangePicker and TimePicker clear buttons meet the 24px target-size minimum',
      'SelectMenu exposes the select-only combobox role on its trigger and makes the scrollable listbox focusable',
    ],
  },
  {
    version: '0.8 - 0.12',
    window: 'Shipped · November 2026',
    state: 'shipped',
    focus: 'Proof, starters and consumer parity',
    items: [
      'Validation benchmark: 100 cases across 7 defect classes and 4 conditions — published baseline of 62.9% structural recall, 100% precision and 0 false positives on valid cases',
      'Tailwind CSS v4 theme contract in @slipstream-ui/themes alongside v3.4, with a cross-platform compile fixture that verifies semantic utilities against real component sources',
      '@slipstream-ui/i18n: typed catalogs (en/fr/ar/es/ko/ja/ru/zh), RTL direction, plural selection and Intl formatters',
      'AI Chat Starter (apps/starters/ai-chat): streaming, reasoning, tool calls, human approvals, citations and local history over one SSE ChatEvent contract, with mock and OpenAI-compatible backends',
      'MCP depth: recommend_components turns a goal into a component set; validate_usage returns fix suggestions and validates whole trees',
      'Rich date selection: Calendar, DatePickerPopover, DateRangePicker and MonthSchedule<T> for events inside month grids',
      'Resizable Drawer (drag handle, min/max width), migration aliases across PageHeader, EmptyState, AuthLayout, Drawer, MetricCard and Accordion',
      'Consumer-parity round: CoverImage, MediaCard, ListToolbar, ConsentBanner + useConsent, unified LinkLikeProps, SiteHeader topBar and mega-panel fixes, and /docs/recipes',
      'Bundle-size and tree-shaking measurements published (docs/bundle-size.md), with CI bundle budgets; compatibility matrix at /docs/compatibility',
    ],
  },
  {
    version: '0.13 – 0.20',
    window: 'Shipped · December 2026',
    state: 'shipped',
    focus: 'Ecosystem, accessibility evidence and production templates',
    items: [
      'Icons and media (0.13): Icon, IconButton, IconTile, SocialLinks, Figure and Media',
      'Charts (0.19): BarChart, LineChart, AreaChart and Sparkline - dependency-free SVG with token series palettes, null-gap paths and a data-table fallback',
      'Page composition (0.19): BLOCK_MANIFESTs, PAGE_RECIPEs, validatePage and the matching MCP tools and CLI commands',
      'Forms and consent: FormWizard, PhoneInput, CurrencyInput, FormErrorSummary, ResultPanel, ConsentProvider, ConsentPreferencesDialog and ConsentScript',
      'Content and commerce: SEO helpers + JsonLd, VideoTestimonial, AudioEmbed, TeamGrid, PricingTable, DealCard, EntityCard, TombstoneCard, DocumentCard, LoadMore, the content hub set and the application shell with its topbar and menus',
      '@slipstream-ui/templates (0.20): typed page templates, validateTemplateContent, route builders and plain-function CMS adapters for WordPress REST, Sanity, Contentful, Storyblok and Payload',
      'Localization (0.20): French catalog, Intl currency/percent formatting, English fallback warnings and logical spacing utilities for RTL',
      'Accessibility evidence (0.20): generated Storybook catalog with per-story axe report and visual regression, a VPAT 2.5 ACR at /accessibility/conformance, the browser support matrix and the 1.0 versioning and support policy',
    ],
  },
  {
<<<<<<< HEAD
    version: '0.21',
    window: 'Shipped — December 2026',
    state: 'shipped',
    focus: 'Motion discipline, a character theme and a live console',
    items: [
      'Motion contract: createTheme({ motion }) overrides durations, easing or the shared cadence; --motion-beat maps to duration-beat, and pnpm check:motion fails CI when an animation lacks a reduced-motion guard',
      'Nine animation class lists gained motion-reduce guards (Button spinner, MetricCard skeleton, AppShell, Accordion, FilterPanel, Switch, Tabs, Reasoning), with tests for the spinner and skeleton',
      'Console character theme: consoleTheme and consoleDarkTheme set sharp corners, compact density, a faster decisive motion set and an industrial monospace finish without forking component markup',
      'Typography as a theme token: typography.sans/mono emit --font-sans-stack/--font-mono-stack, mapped to font-sans/font-mono in Tailwind 3 and 4; the live switcher applies radius, density, motion and type together',
      'Agent run console demo at /demos/agent-run: a beat-driven trace, streamed draft, tool latency table and token sparkline in the Console dark theme, paused by default under reduced motion',
    ],
  },
  {
    version: '0.22',
    window: 'Shipped — December 2026',
    state: 'shipped',
    focus: 'Compact people lists and release hygiene',
    items: [
      'AvatarGroup: overlapping avatars with a counted +N bubble, named role=group with label/aria-label, visually hidden "and N more" count and per-avatar names preserved',
      'AvatarGroup manifest, docs page and demo, nav and search entries, generated Storybook story and a11y audit route; seven unit tests including axe and an e2e check of the collapsed bubble',
      'Component count is now 153 (136 core + 17 AI); registry, graph, LLM docs and compatibility artifacts regenerated',
<<<<<<< HEAD
      '0.22.1 manifest validity: every root-rendering manifest example passes validate_usage (Button icon aria-label, AttachmentList secondary export), guarded by a sweep test; benchmark re-baselined to 62.9% recall, 100% precision and 0 false positives after removing two false detections',
=======
      'Benchmark ground truth regenerated for the new manifest; current mock baseline is 62.9% recall, 100% precision and 0 false positives after Attachment\'s manifest fix removed two false detections',
>>>>>>> fix/manifest-example-validity
    ],
  },
  {
<<<<<<< HEAD
=======
>>>>>>> docs/public-accuracy
=======
    version: '0.23',
    window: 'Shipped - December 2026',
    state: 'shipped',
    focus: 'Manifest-declared state and accessibility validation',
    items: [
      'Manifest validationRules: accessibleName, nonEmpty, conflict, requiresWhen, minimum and nonEmptyChildren rules validated by the manifest schema and evaluated generically by validate_usage for static JSX literals; dynamic expressions are skipped conservatively',
      '21 core and AI manifests declare rules covering accessible labels, empty names and captions, contradictory streaming/loading/confirmation state, tool-call result and error payloads, streaming message content and reasoning steps, conversation streaming ids, impossible counts and empty Response children',
      'Input examples gain visible Label + id wiring and the failed ToolCall example includes the error payload the alert renders; curated benchmark fixtures align with real component prop contracts',
      'Benchmark: 100% recall, 100% precision, 0 false positives and 100% repair success (70 attempted) across all seven classes on the 100 reviewed static fixtures, with static-literal scope stated in the docs',
      'Contract surfaces: published JSON Schema at /schemas/manifest-v1.json with a check:schema gate over 153 manifests and 154 registry payloads; Validation rules rendered on component docs pages, in /llm markdown, llms-full.txt and Copy for AI; localized labels in i18n 0.7.2',
    ],
  },
  {
>>>>>>> feat/validation-rules-surfaces
    version: 'Next',
    window: 'In progress',
    state: 'next',
    focus: 'Ecosystem reach',
    items: [
      'First-class starters for the Vercel AI SDK and LangGraph, both emitting the ChatEvent contract',
      'Multi-thread workspace template and production app shells',
      'Codemods for 1.0 migrations, published with the upgrade guide',
    ],
  },
  {
    version: '1.0',
    window: 'Target: 2027',
    state: 'planned',
    focus: 'Stability promise',
    items: [
      'API freeze: breaking changes only in major versions after 1.0',
      'Semver guarantee for components, props, tokens and manifest schema',
      'Long-term support policy and codemods for majors',
    ],
  },
];;
