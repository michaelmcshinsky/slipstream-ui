import { AI_COMPONENT_COUNT, COMPONENT_COUNT, CORE_COMPONENT_COUNT } from './component-count';

export type Release = {
  version: string;
  date: string;
  tag: 'current' | 'previous';
  highlights: string[];
};

export const RELEASES = [
  {
<<<<<<< HEAD
<<<<<<< HEAD
    version: '0.23.0',
    date: 'December 17, 2026',
    tag: 'current',
    highlights: [
      'Manifest validation rules: components can declare an optional validationRules array with six generic kinds (accessibleName, nonEmpty, conflict, requiresWhen, minimum, nonEmptyChildren); validate-manifests checks rule shape, and validate_usage parses static JSX literals (strings, numbers, booleans, arrays, object literals) to evaluate rules without component-specific branches. Dynamic expressions stay unknown and are skipped conservatively',
      '21 core and AI manifests declare rules: accessible names and labels for Input, Select, Switch, Progress, Dialog, FormField, ToastProvider, CommandPalette and Attachment; non-empty names for Source, InlineCitation and StreamingIndicator; contradictory state pairs for Message, Reasoning, PromptInput, Confirmation and Select; conditional payloads for completed/failed ToolCall calls, streaming Message content, Reasoning steps and Conversation message lists; minimum counts for Branch and DataTable pageSize; and empty children for Response. Input examples show Label + id and the failed ToolCall example carries the error alert payload',
      'Benchmark: 100% recall, 100% precision, 0 false positives and 100% repair success (70 attempted) across all seven classes on the 100 reviewed static fixtures. Curated fixtures were corrected to real component prop contracts, and public docs state that validation rules evaluate static literals only and do not prove runtime, visual or WCAG correctness',
      'Manifest contract surfaces: the published JSON Schema at /schemas/manifest-v1.json now describes source manifests, registry component payloads and the shared utils item, including validationRules, and pnpm check:schema validates all 153 manifests and 154 payloads plus schema self-checks; Validation rules render on component docs pages, in /llm markdown, llms-full.txt and Copy for AI, with localized headings in all eight catalogs',
      'Versioned packages: core/ai 0.23.0 (minor), mcp-server 0.7.0 (minor), registry 0.3.2 (patch), templates 0.1.6 (patch, dependency), i18n 0.7.2 (patch, localized validation-rule labels); themes 0.21.2 and cli 0.4.1 unchanged',
    ],
  },
  {
    version: '0.22.1',
    date: 'December 17, 2026',
    tag: 'previous',
    highlights: [
      'Manifest example validity: every root-rendering manifest example now passes validate_usage against its own spec. Button\'s icon-only example carries the aria-label its accessibility guidance requires, and AttachmentList\'s props are declared as a secondary export so <Attachment attachment={...} /> no longer reports a false missing required attachments prop',
      'Regression coverage: a new MCP server test validates every manifest example that renders its manifest root, skipping hook-only, secondary-export and placeholder samples by design; registry payloads and LLM docs were regenerated for Button and Attachment',
      'Benchmark rebaseline: regenerating benchmark ground truth for the corrected manifest removed two false missing-required detections, so the mock baseline is 62.9% recall (44 of 70 defects), 100% precision and 0 false positives on valid cases; every public claim surface was updated',
      'Versioned packages: core/ai 0.22.1 (patch), templates 0.1.5 (patch, dependency); themes 0.21.2, i18n 0.7.1, registry 0.3.1, cli 0.4.1 and mcp-server 0.6.4 unchanged',
    ],
  },
  {
    version: '0.22.0',
    date: 'December 16, 2026',
    tag: 'previous',
    highlights: [
      'AvatarGroup (core minor): an overlapping avatar row that collapses overflow into a counted +N bubble; max (default 4) counts the bubble itself and clamps below 1 to a bubble-only group, label (default "Group members") or aria-label names the role=group container, the bubble is aria-hidden and paired with visually hidden "and N more" text, and each Avatar keeps its own image alt and fallback text',
      'AvatarGroup documentation and coverage: manifest with props, examples, anti-patterns, accessibility and composition rules; docs page and live demo at /docs/components/avatar-group with nav and search entries; generated Storybook story; route added to the accessibility audit; seven unit tests including axe and an end-to-end check of the collapsed bubble; component count is now 153 (136 core + 17 AI)',
      'Release tooling: the validation benchmark cases were regenerated for the new manifest; the current mock baseline is 62.9% recall, 100% precision and 0 false positives across 100 cases',
      'Versioned packages: core/ai 0.22.0 (minor), templates 0.1.4 (patch, dependency); themes 0.21.2, i18n 0.7.1, registry 0.3.1, cli 0.4.1 and mcp-server 0.6.4 unchanged',
    ],
  },
  {
    version: '0.21.2',
    date: 'December 15, 2026',
    tag: 'previous',
    highlights: [
      'AI components: CodeBlock announces successful copy in a polite live region so screen-reader users get confirmation without moving focus; InlineCitation tooltips are right-anchored and viewport-capped so they cannot cause horizontal overflow near the end of a line',
      'Package architecture: every public package exposes an explicit exports map including ./package.json; runtime libraries declare sideEffects: false; CLI and MCP server declare Node engine metadata and export maps; the new scripts/check-architecture.ts gate in validate:manifests checks package metadata, export targets, layer boundaries and component barrels',
      'Docs and site experience: the MCP reference includes an agent setup generator for six clients; all eight privacy locales disclose Cloudflare Web Analytics alongside GA4; responsive reflow, copy feedback, consent-button parity and Arabic RTL switching are covered by expanded Playwright e2e and axe audits',
      'Versioned packages: core/ai/themes 0.21.2 (patch); i18n 0.7.1, registry 0.3.1, templates 0.1.3, cli 0.4.1, mcp-server 0.6.4 (patch)',
    ],
  },
  {
    version: '0.21.0',
    date: 'December 11, 2026',
    tag: 'previous',
    highlights: [
      'Motion contract (SLIP-329): createTheme({ motion }) overrides any duration, easing curve or the shared cadence; --motion-beat (500ms) joins the token set and maps to duration-beat in Tailwind 3 and 4; pnpm check:motion fails CI when a looping animation or moving transition lacks a reduced-motion guard, and the nine class lists it found (Button spinner, MetricCard skeleton, AppShell, Accordion, FilterPanel, Switch, Tabs, Reasoning) now collapse under prefers-reduced-motion',
      'Console character theme (SLIP-330): consoleTheme and consoleDarkTheme set sharp corners, compact density, a faster decisive motion set, amber signal color, graphite surfaces and an industrial monospace finish while keeping every component structure and accessibility contract; typography is now a theme token (typography.sans/mono to --font-sans-stack/--font-mono-stack, mapped to font-sans/font-mono), and the live theme switcher applies radius, density, motion and type together',
      'Agent run console demo: /demos/agent-run renders one simulated agent run with a beat-driven trace, a streamed draft, retry and cost metrics, a tool latency table and a token sparkline, scoped to the Console dark theme; reduced-motion visitors start paused, step changes are announced politely, and the route joins the accessibility audit and search index',
      'Versioned packages: core/ai/themes 0.21.0 (minor), templates 0.1.2 (patch, dependency); mcp-server 0.6.2, i18n 0.7.0, cli 0.4.0 and registry 0.3.0 unchanged',
    ],
  },
  {
    version: '0.20.1',
    date: 'December 11, 2026',
    tag: 'previous',
=======
    version: '0.20.1',
    date: 'December 11, 2026',
    tag: 'current',
>>>>>>> release-0.20.1
    highlights: [
      'validate_usage on real files (SLIP-321): ignores JSX in comments, quoted strings and template literals, skips local components and non-Slipstream imports that share a library name, ignores generic type arguments, skips abbreviated ... samples, treats spreads as opaque for required-prop checks, and stops requiring secondary-export props (Sidebar on AppShell, Sources on Source, toast options on ToastProvider)',
      'Manifest completeness (SLIP-323): IconButton now documents the props it inherits from Button (variant, asChild, loading, loadingLabel), and the drift checker resolves Omit<XProps,...> and extends XProps against the other component manifest so inherited props cannot go missing',
      'Versioned packages: core/ai 0.20.1 (patch), mcp-server 0.6.1 (patch), templates 0.1.1 (patch, dependency); i18n 0.7.0, themes 0.10.0, cli 0.4.0 and registry 0.3.0 unchanged',
    ],
  },
  {
<<<<<<< HEAD
    version: '0.20.0',
    date: 'December 10, 2026',
    tag: 'previous',
=======
    version: '0.20.0',
    date: 'December 10, 2026',
    tag: 'current',
>>>>>>> release-0.20.0
=======
    version: '0.20.0',
    date: 'December 10, 2026',
    tag: 'previous',
>>>>>>> release-0.20.1
    highlights: [
      'Application shell and menus (SLIP-076): Topbar composes the five regions of product chrome and wraps search to its own row below sm; UserMenu, NotificationMenu, SavedSearchMenu and InboxMenu build on Menu/Popover with arrow-key navigation, Escape dismissal, focus restore and text-announced unread counts; component count is now 152',
      'Content hub set (SLIP-075): FeaturedPost, PromoCard, TagFilter, AuthorCard, ShareBar and RelatedPosts add hero tiles, tag filters with counts and clear-all, author bylines, tracker-free share rows and a keep-reading section; component count grew from 141 to 147 before the shell set',
      'Localization and RTL (SLIP-087): core adds label overrides for the remaining hardcoded strings and switches the new surfaces to logical spacing/alignment utilities; i18n adds a French catalog with a components.* namespace, formatCurrency/formatPercent, English fallback with a development warning, and locale resolution for fr',
      'Page templates (SLIP-083): the new @slipstream-ui/templates package ships typed PageContent templates for landing, industry, resource, article, directory, profile, pricing, careers, lead form, calculator and dashboard pages, plus validateTemplateContent, buildMetadata, route builders and plain-function CMS adapters for WordPress REST (ACF + Yoast), Sanity, Contentful, Storyblok and Payload',
      'Accessibility: Storybook surfaced five contrast failures (Figure credit, disabled ListItem, PromoCard brand copy, Calendar and MonthSchedule outside days); they now use token pairs that clear WCAG 2.2 AA',
<<<<<<< HEAD
<<<<<<< HEAD
      'Versioned packages: core/ai 0.20.0 (minor), i18n 0.7.0 (minor, complete translations), templates 0.1.0 (first release); themes 0.10.0, cli 0.4.0, registry 0.3.0 and mcp-server 0.6.0 unchanged',
=======
      'Versioned packages: core/ai 0.20.0 (minor), i18n 0.6.0 (minor), templates 0.1.0 (first release); themes 0.10.0, cli 0.4.0, registry 0.3.0 and mcp-server 0.6.0 unchanged',
>>>>>>> release-0.20.0
=======
      'Versioned packages: core/ai 0.20.0 (minor), i18n 0.7.0 (minor, complete translations), templates 0.1.0 (first release); themes 0.10.0, cli 0.4.0, registry 0.3.0 and mcp-server 0.6.0 unchanged',
>>>>>>> release-i18n-0.7.0
    ],
  },
  {
    version: '0.19.0',
    date: 'December 8, 2026',
    tag: 'previous',
    highlights: [
      'Charts package (SLIP-074): four new core components — BarChart, LineChart and AreaChart (dependency-free SVG with token-driven categorical series palette, nice-number axes, null-gap path splitting, loading/empty states and a keyboard-reachable data-table fallback) plus Sparkline (axis-free inline trend with tone colors); component count is now 141',
      'Page-composition layer (SLIP-082): BLOCK_MANIFESTs (19 page-section blocks) and PAGE_RECIPEs (landing, dashboard, directory, content-hub, lead-form, article, pricing, auth) in @slipstream-ui/registry, a structural validatePage for page specs, MCP tools list_blocks/get_page_template/validate_page, and CLI blocks/recipes/validate commands',
      'Versioned packages: core/ai 0.19.0 (minor); registry 0.3.0, mcp-server 0.6.0 and cli 0.4.0 (minor); themes 0.10.0 and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.18.0',
    date: 'December 7, 2026',
    tag: 'previous',
    highlights: [
      'Forms conversion kit (SLIP-077): five new components — FormWizard (multi-step form with mounted step panels preserving values, validateStep gate and visited-step navigation), PhoneInput (country dial-code picker with E.164-ish value contract), CurrencyInput (minor-unit contract with Intl display formatting), FormErrorSummary (focusable role=alert summary linking each error to its field) and ResultPanel (status-toned outcome panel with role=alert/status semantics); component count is now 137',
      'Versioned packages: core/ai 0.18.0 (minor); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.17.0',
    date: 'December 5, 2026',
    tag: 'previous',
    highlights: [
      'Consent package completion (SLIP-079): ConsentProvider shares one useConsent decision via context (useConsentContext), ConsentPreferencesDialog edits per-category toggles through consent.set with required categories locked, and ConsentScript injects scripts only while a category is granted and removes them on withdrawal; useConsent gains version (re-prompt on policy change) and a pluggable ConsentStorage adapter; component count is now 132',
      'Versioned packages: core/ai 0.17.0 (minor); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.16.0',
    date: 'November 28, 2026',
    tag: 'previous',
    highlights: [
      'Marketing blocks III (SLIP-071): four new components — VideoTestimonial (aspect-video frame with native video controls or custom embed, Avatar attribution, quote and transcript slot), AudioEmbed (native audio controls card with title, artwork slot and transcript link), TeamGrid (responsive person cards with Avatar fallback chain, role, bio and SocialLinks; member href links the identity block for router-safe navigation) and PricingTable (tier cards with monthly/annual SegmentedControl toggle, highlight ring, feature markers and linkComponent-aware CTAs); component count is now 129',
      'Versioned packages: core/ai 0.16.0 (minor); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.15.0',
    date: 'November 28, 2026',
    tag: 'previous',
    highlights: [
      'SEO helpers (SLIP-078): router-agnostic utils/seo exports — buildSeoMetadata (title, description, canonical, robots, Open Graph, Twitter), JSON-LD builders for Organization, WebSite, SoftwareApplication, Article, FAQPage and BreadcrumbList, sitemapXml and robotsTxt serializers — plus a JsonLd component that renders schema.org objects as an escape-safe application/ld+json script; new /docs/guides/seo covers Next.js, Inertia and React Router wiring; component count is now 125',
      'Versioned packages: core/ai 0.15.0 (minor); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.14.0',
    date: 'November 28, 2026',
    tag: 'previous',
    highlights: [
      'TimePicker rich mode: format="12h" renders a button trigger ("9:30 PM") opening a Popover of native Hour/Minute/AM-PM selects — input[type=time] cannot show AM/PM portably; new minuteStep, min and max props apply to both formats while value/onValueChange stay "HH:MM"',
      'Versioned packages: core/ai 0.14.0 (minor); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.13.0',
    date: 'November 28, 2026',
    tag: 'previous',
    highlights: [
      'Icons and media package (SLIP-080): six new components — Icon (spacing-scale sizing and semantic tones for consumer SVGs, decorative by default), IconButton (square icon-only Button with a required label mapped to aria-label), IconTile (tinted icon surface with tone pairs and an optional corner badge), SocialLinks (named outbound links with safe external attributes), Figure (semantic figure/figcaption with caption and credit) and Media (aspect-ratio media frame over Image\'s fallback chain with caption/credit); component count is now 124',
      'Compatibility matrix corrected: React 19.x and Next 16.x marked tested to match the actual CI matrix (React 19.3.1, Next 16.4.5, Tailwind v4 via verify:tailwind-v4)',
      'Versioned packages: core/ai 0.13.0 (minor for core, patch for ai); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.12.1',
    date: 'November 28, 2026',
    tag: 'previous',
    highlights: [
      'SiteHeader mega panels: the margin gap between trigger and panel is now a padding bridge, so the pointer can travel into the panel without the menu closing; two-column panels widen to 38rem (capped at the viewport) and clamp inside the viewport on open',
      'Versioned packages: core/ai 0.12.1 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.12.0',
    date: 'November 28, 2026',
    tag: 'previous',
    highlights: [
      'ConsentBanner + useConsent: headless per-purpose consent hook (localStorage, 180-day expiry, cross-tab sync) paired with a styled fixed-bottom banner — replaces hand-rolled cookie banners; component count is now 118',
      'SiteHeader gains a topBar slot: a slim utility strip above the brand row for locale switches, feed links and submit links',
      'LinkLikeProps: every destination-rendering component now accepts linkComponent + linkHrefProp consistently; linkHrefProp added to ArticleCard, DealCard, TombstoneCard, ContactStrip, AnnouncementBar, FeatureGrid, Sidebar and EntityCard',
      'Versioned packages: core/ai 0.12.0 (minor); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.10',
    date: 'November 27, 2026',
    tag: 'previous',
    highlights: [
      'MediaCard: generic media/listing card — CoverImage cover, meta line, status chips, footer slot, optional row layout, and a whole-card href with linkComponent/linkHrefProp for routers',
      'MonthSchedule<T>: month grid that shows dated events inside day cells — generic accessors (getDate/getLabel/getType/getHref), typed legend-driven Badge tones, maxPerDay overflow, mobile agenda below a breakpoint, and controlled or uncontrolled month paging',
      'Versioned packages: core/ai 0.11.10 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.9',
    date: 'November 27, 2026',
    tag: 'previous',
    highlights: [
      'Button gains an `xs` size (h-8 px-2.5 text-xs) for dense toolbars, table rows and compact headers where `sm` is still too tall',
      'DataTable gains `cardLayout`: rows render as definition-list cards below a breakpoint (true = md, or \'sm\'–\'2xl\'), swapping via CSS only so sorting, selection, pagination and row callbacks behave identically',
      'ListToolbar: slim result bar for filtered lists — aria-live result count, page position and "sorted by" note, with slots for a view switch and sort control',
      'SegmentedControl `fullWidth` accepts a breakpoint (\'sm\'–\'2xl\') so the control fills below it and hugs content above; SegmentedOption gains an optional `hint` shown as a muted marker and exposed via aria-description',
      'Versioned packages: core/ai 0.11.9 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.8',
    date: 'November 27, 2026',
    tag: 'previous',
    highlights: [
      'PageHeader gains an `as` prop (\'h1\' | \'h2\', default \'h1\') for section-level and embedded headers; SiteFooter gains a `contact` ReactNode slot under the tagline for address/email/phone blocks',
      'Versioned packages: core/ai 0.11.8 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.7',
    date: 'November 27, 2026',
    tag: 'previous',
    highlights: [
      'SiteHeader gains mobileMenuOpenLabel, mobileMenuCloseLabel and mobileDrawerCloseLabel props so the mobile trigger and drawer close button can be localized; defaults unchanged',
      'Versioned packages: core/ai 0.11.7 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.6',
    date: 'November 27, 2026',
    tag: 'previous',
    highlights: [
      'input[type="search"] resets the WebKit search cancel button in the prebuilt styles.css, so search inputs match other fields on iOS/Safari',
      'Versioned packages: core/ai 0.11.6 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.5',
    date: 'November 27, 2026',
    tag: 'previous',
    highlights: [
      'CoverImage: fixed-aspect media cover that renders the image when present and a deterministic seed-derived token gradient (with optional mark) when the entity has no art; Image gains a sizes prop',
      'EmptyState gains align="start" and tone="panel" for left-aligned tinted empty panels, plus linkComponent/linkHrefProp for client-side routing',
      'SegmentedControl link mode: options accept href to render real links for URL-backed view switches — refresh-safe, no-JS, cacheable; active segment becomes an aria-current="page" marker',
      'StatBand gains variant="panel" — bordered strip of hairline-separated cells for data pages — plus valueClassName for mono/tabular numerals',
      'Versioned packages: core/ai 0.11.5 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.4',
    date: 'November 26, 2026',
    tag: 'previous',
    highlights: [
      'FormLayout columns accepts per-breakpoint counts ({ base: 1, md: 2 }) so consumers no longer undo the default grid with className overrides; new legendClassName/descriptionClassName props for fieldset mode',
      'Versioned packages: core/ai 0.11.4 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.3',
    date: 'November 26, 2026',
    tag: 'previous',
    highlights: [
      'Badge gains quiet status surfaces and a status dot for metadata chips: new outline-success/outline-warning/outline-info/outline-danger variants (tinted border + ink text) and a dot prop that renders a leading dot colored to the variant; works with asChild via Radix Slottable',
      'Versioned packages: core/ai 0.11.3 (patch); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.2',
    date: 'November 26, 2026',
    tag: 'previous',
    highlights: [
      'EntityCard gains cardHref: opt-in stretched-link mode where the name link overlays the whole card — one target, one hover state, one focus ring — with footer actions staying clickable above the overlay',
      'Versioned packages: core 0.11.2 (patch); ai 0.11.0, themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.1',
    date: 'November 26, 2026',
    tag: 'previous',
    highlights: [
      'PageHeader description/subtitle and SectionHeading description accept ReactNode instead of only string, so ledes can contain links and inline markup without consumers re-implementing the heading block',
      'Versioned packages: core 0.11.1 (patch); ai 0.11.0, themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.11.0',
    date: 'November 26, 2026',
    tag: 'previous',
    highlights: [
      'Menu gains first-letter typeahead: typing cycles focus through items matching the pressed character',
      'ProcessSteps adds headingLevel (h2-h4, default h3) so step titles continue the page outline without skipping ranks',
      'LogoCloud adds linkHrefProp (\'href\' | \'to\') for react-router style link components, matching LinkTabs/SiteFooter/Pagination',
      'CodeBlock adds onCopied(code) so consumers can show real copy feedback or analytics after a successful clipboard write',
      'InlineCitation derives its tooltip id from useId(), so citing the same source twice no longer produces duplicate DOM ids',
      'LoadMore uses a typographic ellipsis in the default loadingLabel ("Loading…") for consistency with the rest of the library',
      'Versioned packages: core/ai 0.11.0; themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.10.2',
    date: 'November 25, 2026',
    tag: 'previous',
    highlights: [
      'WCAG AA contrast: text and icon roles on light surfaces use text-primary-ink with bg-primary/10 tints so links, eyebrows, active states and chips clear 4.5:1; the Tailwind v3 preset maps primary.ink',
      'FormField wiring reaches assistive tech: DatePickerPopover forwards aria-describedby and aria-invalid to its trigger',
      'Component fixes: Image restarts its src -> fallbackSrc -> fallback chain when URLs change, FileUpload distinguishes same-named files by File identity, FilterPanel section state no longer collides on duplicate titles, List size="compact" actually reduces density, the Reasoning toggle shows a chevron, and disabled RadioGroupItem labels dim via peer-disabled',
      'Docs accuracy: the Menu JSDoc no longer advertises unimplemented typeahead, and the Source/Sources manifest drops the phantom onSelect prop so registry, LLM docs and MCP responses stop advertising it',
      'Versioned packages: core/ai 0.10.2 (0.10.1 was versioned but never published); themes 0.10.0, cli 0.3.1, registry 0.2.2, mcp-server and i18n 0.5.0 unchanged',
    ],
  },
  {
    version: '0.10.0',
    date: 'November 20, 2026',
    tag: 'previous',
    highlights: [
      'Form-control contrast and overlay polish: createTheme() emits color-scheme so native chrome follows the theme, Checkbox/Radio use the brand accent, RangeSlider gets a visible thumb, and Tooltip gains an inverse variant',
      'New props: Select labelHidden, FilterChips size, density and surface options across Message, Conversation and PromptInput, and StreamingIndicator size/tone/dotCount/showLabel',
      'Visual fixes: Timeline connector rail, Drawer backdrop fade, and Accordion collapse animation',
      'Newsletter subscriptions with daily/weekly digests in the dashboard app',
      'Docs fixes: cookie consent expires after 180 days, runtime fs reads removed for the Cloudflare Worker, .dark restored as the theme source of truth, richer articles index, and a benchmark case-study article',
      'Versioned packages: core/ai/themes 0.10.0, cli 0.3.1; mcp-server and i18n remain 0.5.0, registry 0.2.2',
    ],
  },
  {
    version: '0.9.0',
    date: 'November 17, 2026',
    tag: 'previous',
    highlights: [
      'AI docs reliability: the edge HTML cache stores anonymous pages, the docs route smoke test renders all 135 routes, and every component page now resolves to its registry manifest (CheckboxGroup and Tooltip were repaired)',
      'New MCP tool recommend_components turns a goal into a coherent component set with reasons and docs URLs; the same 14 recipes publish at /registry/recommendations.json',
      'validate_usage now rejects icon-only controls without an accessible name and returns a concrete fix; the 100-case benchmark is re-verified at 62.9% recall, 100% precision and 0 false positives',
      'Image (src -> fallbackSrc -> fallback), nested SiteHeader menus, Popover placement/collision handling, Calendar + DatePickerPopover, and localized labels for Stepper, DataTable and Conversation',
      'Theme contract: primary-ink and success-ink tokens; dark-mode contrast, calendar outside-month text, modal focus restoration and target-size fixes found by the full axe/dark audits',
      'CLI add --dry-run prints every create/overwrite/skip decision and writes nothing',
      'Dependency refresh: Next 16.4.6, hono 4.13.16, @hono/node-server 2.1.6 and glob 14.0.3; check:audit allows only the documented unpatched picomatch advisory',
      'Versioned packages: core/ai/themes 0.9.0, mcp-server 0.5.0, i18n 0.5.0, cli 0.3.0; registry remains 0.2.2',
    ],
  },
  {
    version: '0.8.0',
    date: 'November 12, 2026',
    tag: 'previous',
    highlights: [
      'BottomNav - mobile bottom tab bar for 3-5 primary destinations, with aria-current on the active tab, count badges, disabled tabs, a router linkComponent, 44px minimum targets and safe-area padding',
      'Drawer resizable - left and right drawers get a focusable separator handle: drag it, or use Arrow keys (16px), Shift+Arrow (64px) and Home/End (bounds); minWidth, maxWidth, defaultWidth and onWidthChange persist the width',
      'Migration aliases: PageHeader subtitle, MetricCard title/description, AuthLayout subtitle/logo and Drawer onClose; the canonical prop wins when both forms are passed',
      'Prop gaps closed: EmptyState.action object, Accordion.items, AuthLayout.maxWidth, Badge.size and MetricCard tone/loading (aria-busy skeleton)',
      'Neutral graphite dark palette replaces the navy-tinted surface ladder; light-mode tokens are unchanged',
      '@slipstream-ui/mcp-server 0.4.0: validate_usage v2 adds concrete fix suggestions and whole-tree validation through files[] with per-file results',
      '@slipstream-ui/i18n 0.4.0: nav and marketing message namespaces across ar, en, es, ja, ko, ru and zh, with the locale switcher reading the active label from the catalog',
      'Versioned packages: core/ai/themes 0.8.0, mcp-server 0.4.0, i18n 0.4.0, cli 0.2.3; registry remains 0.2.2',
    ],
  },
  {
    version: '0.7.0',
    date: 'November 10, 2026',
    tag: 'previous',
    highlights: [
      'Marketplace card layer: DealCard, EntityCard (with a ProfileCard alias), TombstoneCard, DocumentCard and LoadMore - 109 components total (92 core + 17 AI)',
      'Deal access is stated with text badges; document downloads stay disabled unless the document is available; unavailable items keep their reason and status; LoadMore announces loading and end-of-list states',
      'WCAG 2.2 fixes found by the dark-mode audit: Separator only exposes aria-orientation when it has the separator role, Tabs only emits aria-controls when the referenced panel is rendered, Timeline muted items keep token colors instead of dimming with opacity',
      'RangeSlider inputs and the DatePicker, DateRangePicker and TimePicker clear buttons now meet the 24px target-size minimum',
      'SelectMenu exposes the select-only combobox role on its trigger and makes the scrollable listbox focusable, so the open state is valid ARIA',
      'Versioned packages: core and ai 0.7.0; themes, cli, registry, mcp-server and i18n are unchanged from the 0.6.x line',
    ],
  },
  {
    version: '0.6.1',
    date: 'November 8, 2026',
    tag: 'previous',
    highlights: [
      '@slipstream-ui/themes accepts Tailwind CSS v4 as a peer alongside v3.4, so apps on Tailwind 4 install without an unmet-peer warning',
      'Dialog and Drawer modal-layer cleanup captures the layer id instead of reading a ref during teardown, removing the React warning and keeping nested-close ordering correct',
      'Verified before publish: typecheck 17/17, lint 10/10, tests 13/13, build 12/12, manifest validation at 104 components, and axe at 26 page runs (13 routes, light and dark)',
    ],
  },
  {
    version: '0.6.0',
    date: 'November 8, 2026',
    tag: 'previous',
    highlights: [
      '104 components (87 core + 17 AI): dashboard filter layer (MultiSelect, FilterPanel, DateRangePicker, AppliedFilters), marketing blocks (Hero, StatBand, CTASection, ComparisonTable, LogoCloud, FeatureGrid, FeatureRow, Testimonial, ProcessSteps, ArticleCard, Newsletter, ContactStrip, AnnouncementBar), plus SegmentedControl, RangeSlider, FilterChips, LinkTabs and ThemeToggle',
      'Server-safe per-file subpath exports (@slipstream-ui/core/card) that preserve each file\'s use client directive, so server components no longer have to pull the client barrel',
      'Prebuilt stylesheets (styles.css, styles-full.css, themes/styles.css) and data-theme="dark" support alongside .dark, for apps that do not run Tailwind themselves',
      'React Hook Form and native change handlers: documented Controller recipe, Select option children, native attribute passthrough on the form controls',
      'Router-agnostic documentHead() helper, AuthLayout split/aside variant, AppShell viewport-height rail, sidebar prefix matching, footer active state',
      'New release gates: registry cache reload, per-file module and subpath verification, packaged-stylesheet smoke test, bundle-size budgets with gzip limits',
      'Versioned packages: core/ai/themes 0.6.0, cli 0.2.2, registry 0.2.2, mcp-server 0.3.1, i18n 0.3.1',
    ],
  },
  {
    version: '0.5.0',
    date: 'November 2026',
    tag: 'previous',
    highlights: [
      'Validation benchmark: 100 cases across 7 defect classes and 4 conditions, with a published baseline of 62.9% structural recall, 100% precision and 0 false positives on valid cases',
      'Tailwind CSS v4: a CSS-first theme contract in @slipstream-ui/themes plus a cross-platform compile fixture that verifies semantic utilities against the real component sources',
      'New @slipstream-ui/i18n 0.2.0: typed English/Arabic/Spanish catalogs, RTL direction, plural selection, Intl number/date formatters and a client-only React entry',
      'AI Chat Starter: streaming, reasoning, tool calls, human approvals, citations, local history and consent-gated analytics, fully localized in en/ar/es',
      'Localized labels for Button, Pagination, DataTable, Dialog, Drawer, Reasoning and ToolCall; no component is forced into a client boundary for i18n',
      'Manifest parity: 8 real TypeScript/manifest drifts fixed; a component coverage gate now verifies tests, examples, accessibility notes and docs for all 80 components',
      'Deterministic registry generation across Windows and Linux (sorted files, LF-normalized embedded content, no commit SHA) plus an LLM documentation audit',
      'MCP registry metadata: server.json, matching mcpName, and @slipstream-ui/mcp-server 0.3.0; registry payloads at 0.2.1',
      'Docs, dashboard and playground locale shells with a shared language switcher; compatibility matrix and Tailwind v4 migration guide',
      'Verified: typecheck 17/17, lint 10/10, tests 13/13, build 12/12, axe 26/26 page runs, and 7 installable package tarballs',
    ],
  },
  {
    version: '0.4.0',
    date: 'November 2026',
    tag: 'previous',
    highlights: [
      '15 new components, a migration-readiness set: AppShell + Sidebar (responsive frame with mobile drawer), SelectMenu (custom listbox with rich options, groups and multi-select), TableCard (list-page table shell), EmptyState, PageHeader, MetricCard, PasswordInput, AuthLayout, FilterBar, DatePicker, TimePicker, Stepper, FileUpload and Timeline',
      'Imperative toasts: toast.success / error / warning / info, toast.dismiss and toast.clear with <Toaster position richColors>. Fire them from event handlers and data layers without a provider; the existing provider + useToast pair is unchanged',
      'Dialog: size presets (sm–2xl), footer and scrollable body, plus composed parts (DialogHeader/Title/Description/Body/Footer) that wire the aria ids automatically',
      'Select: optgroups, placeholder row and native multi-select with a string[] contract; Autocomplete: option objects with descriptions, debounced async loadOptions with stale-response guard, grouped headings, custom rows and a clear button',
      'Pagination: currentPage/totalPages aliases, pageCount derived from total + pageSize, and a "Showing 26–50 of 312 students" summary',
      'asChild on Card, Badge and MenuItem for router links; theming docs gain the z-index ladder (10 docked · 30 sticky · 40 chrome · 50 overlays · 60 toasts)',
      `Docs: 14 new component pages, nav and search index updated; registry + LLM docs regenerate to ${COMPONENT_COUNT} components (${CORE_COMPONENT_COUNT} core / ${AI_COMPONENT_COUNT} AI)`,
    ],
  },
  {
    version: '0.3.0',
    date: 'November 2026',
    tag: 'previous',
    highlights: [
      'New components: Form + FormLayout (validated composition with even tokenized spacing), Drawer (edge sheet with Dialog-grade modal semantics), InputGroup (flush left/right addons behind one outer outline), ButtonGroup (joined segments, single border), CheckboxGroup (multi-select counterpart of RadioGroup), RadioCard (whole clickable sections, native circle hidden, optional square corners)',
      'Optional overlay motion: Dialog animate (fade + zoom backdrop/panel) and Drawer animate (side-aware slide in/out), opt-in, reduced-motion safe, exit window via usePresence with immediate focus restoration',
      'RadioGroup/CheckboxGroup: orientation (vertical/horizontal) and group-level error wired through a single fieldset (role=alert, one legend)',
      'Info color retuned from sky to teal in both themes. Light-mode info now meets WCAG AA against its ink foreground (4.04 → 6.36); token updated across themes, CLI template, and docs',
      'Button success/warning/info semantic variants; Tabs rounded variant; Accordion borderless variant + gap; DataTable loadingRows with density-matched skeleton heights; Confirmation approveVariant/rejectVariant/showActions',
      'Gap props accept tokens or exact pixels across Flex, Grid, Form, FormLayout, and Accordion (shared GapValue)',
      'FormField: trailing slot now sits inline with the control at label-placements left; InputGroup forwards FormField id/aria wiring to the nested field so labels target the editable control',
      'Docs: brand banner in full for navbar/footer, On-This-Page TOC rescans per navigation, GitHub links fixed, Block moved to Layout, search index backfilled (Input/Button/Badge + new components)',
      'Release pipeline: CI and Release workflows moved to Node 22 (Next 16 requires ≥20.9), release workflow gains contents/PR write plus id-token for npm provenance',
    ],
  },
  {
    version: '0.2.0',
    date: 'November 2026',
    tag: 'previous',
    highlights: [
      'Axial-inspired design pivot: dark surface ladder (background < card < popover), crisp navy borders, light-blue primary with WCAG AA contrast in both themes, 6px radii',
      'Fixed invalid percent-hue success/warning/info tokens that silently dropped (status chips render correctly in both themes again)',
      'New components: Fieldset, FormField (label placement + tooltip + trailing slot), Text, Heading, Block, Flex/FlexItem, Grid/GridItem, List/ListItem',
      'DataTable: custom sort icons, sticky header, compact density, zebra rows, loading skeletons, row AND column click callbacks, server-side sort via onSortChange',
      'Search + Autocomplete: full combobox (portalled listbox, keyboard-complete) for constrained picks vs free-form type-ahead',
      'Tabs: underline variant (no strip background), sm/md/lg sizes, real Arrow/Home/End navigation with activation',
      'Dialog showClose, Breadcrumb onItemClick, Pagination showFirst/showLast/custom icons, Accordion custom icon slot + full-width headers, Confirmation color variants, Skeleton sizing props',
      'Tooltip portals with fixed positioning; overflowing a container no longer scrolls or clips the bubble',
      'Docs: browser-support table on every component page, grouped accordion sidebar, full-width shell with centered reading column, nine guides, interactive MCP playground, five live templates',
      'Every code example unified on CodeBlock with an AA-safe surface; per-page SEO metadata across all docs; codebase converted from interface to type',
      'Repo hygiene: kittyclaw references removed, legacy root build cluster (src/stories/storybook/vite/vitest configs) deleted, typecheck covers the build scripts (43 pre-existing errors fixed)',
    ],
  },
  {
    version: '0.1.0',
    date: 'October 2026',
    tag: 'previous',
    highlights: [
      '43 components across @slipstream-ui/core and @slipstream-ui/ai, each shipping a COMPONENT_MANIFEST',
      'Response: streaming-safe GFM markdown renderer with automatic repair of incomplete syntax',
      'CodeBlock: syntax highlighting with copy button (prism-react-renderer), theme-aware light/dark',
      'Confirmation: human-in-the-loop approval gate for agent actions',
      'Branch: message variant navigation; InlineCitation: hover citation chips',
      'Conversation: welcome/empty state, scroll-to-latest pill, transcript download, paginated history with scroll anchoring',
      'PromptInput: compound primitives, drag-and-drop + clipboard-paste attachments with constraints, dictation, status-aware submit control',
      'Message: error/retry card and edit-and-resubmit flow',
      'MCP server: list_components, get_component_manifest, get_usage_examples, validate_usage',
      'shadcn-compatible registry: npx shadcn add https://slipstreamui.com/registry/<id>.json',
      'jest-axe tested components; CI runs lint, typecheck, tests, builds, manifest validation',
      'Semantic status tokens (success, warning, info): components use theme-aware status colors, not hardcoded palette classes',
      'Full dark-mode support: every component re-themes via CSS variables; color-scheme set for native controls',
      'Theme presets (default, violet, zinc), each with paired dark variants',
      'Streaming indicator announces state to screen readers (role="status")',
    ],
  },
  {
    version: '0.1.0-beta',
    date: 'August 2026',
    tag: 'previous',
    highlights: [
      'Initial public beta: 43 components with manifests, MCP server, shadcn-compatible registry',
      'Core primitives: Button, Badge, Input, Select, Avatar, Dialog, Spinner, Toast',
      'AI components: Conversation, PromptInput, Response, Message, MessageActions, ToolCall, Confirmation, Reasoning, ChainThought, Sources, Suggestions, Branch, InlineCitation, StreamingIndicator, AttachmentList, CodeBlock, CommandPalette',
      'createTheme() with CSS variable emission and light/dark presets',
      'CLI: npx slipstream-ui init scaffolds config, theme variables, and component directory',
    ],
  },
];

/** Newest release first; drives the changelog, SEO metadata and the release header. */
export const LATEST_RELEASE = RELEASES[0];

