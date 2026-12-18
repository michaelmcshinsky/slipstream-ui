# Slipstream UI — LLM Documentation Index

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
> Version: 0.22.0 (2026-12-16) · manifest schema v1 · manifest v1
=======
> Version: 0.21.2 (2026-12-15) · manifest schema v1 · manifest v1
>>>>>>> feat/avatar-group-v2
=======
> Version: 0.22.1 (2026-12-17) · manifest schema v1 · manifest v1
>>>>>>> feat/manifest-validation-rules
=======
> Version: 0.23.0 (2026-12-17) · manifest schema v1 · manifest v1
>>>>>>> feat/validation-rules-surfaces
> 153 components: 136 in `@slipstream-ui/core` and 17 in `@slipstream-ui/ai`
=======
> Version: 0.20.0 (2026-12-10) · manifest schema v1 · manifest v1
=======
> Version: 0.20.1 (2026-12-11) · manifest schema v1 · manifest v1
>>>>>>> release-0.20.1
> 152 components: 135 in `@slipstream-ui/core` and 17 in `@slipstream-ui/ai`
>>>>>>> release-0.20.0
> Canonical docs: https://slipstreamui.com/docs · Registry: https://slipstreamui.com/registry/all.json · MCP: https://slipstreamui.com/docs/mcp
> Relationship graph: https://slipstreamui.com/registry/graph.json
> Recommendation recipes: https://slipstreamui.com/registry/recommendations.json
> Install: `npx @slipstream-ui/cli@latest init`

The AI-first React component library. 153 components, each shipping a
machine-readable COMPONENT_MANIFEST; this directory mirrors those manifests as markdown.

- Library docs: https://slipstreamui.com/docs
- Manifest registry: https://slipstreamui.com/registry/all.json
- Single-file corpus: https://slipstreamui.com/llms-full.txt
- shadcn-compatible install: `npx shadcn@latest add https://slipstreamui.com/registry/<id>.json`
- Changelog: https://slipstreamui.com/changelog

## Core components (@slipstream-ui/core) — 136

- [Accordion](https://slipstreamui.com/llm/components/accordion.md) — Collapsible content sections with ARIA accordion semantics and keyboard navigation
- [Alert](https://slipstreamui.com/llm/components/alert.md) — Inline alert for status messages with semantic variants (destructive, success, warning, info)
- [AnnouncementBar](https://slipstreamui.com/llm/components/announcement-bar.md) — Dismissible announcement bar with optional action, tone and sticky positioning.
- [AppShell](https://slipstreamui.com/llm/components/app-shell.md) — Application frame with a sectioned sidebar, sticky header and scrolling main; the sidebar becomes a left Drawer on small screens.
- [AppliedFilters](https://slipstreamui.com/llm/components/applied-filters.md) — Applied-filter summary with a live count, removable chips and an edit action.
- [AreaChart](https://slipstreamui.com/llm/components/area-chart.md) — Accessible SVG area chart with filled series regions, gap handling for missing values, loading/empty states, and a keyboard-reachable data-table fallback.
- [ArticleCard](https://slipstreamui.com/llm/components/article-card.md) — Linked article or resource card with media, eyebrow, title, summary and metadata.
- [AudioEmbed](https://slipstreamui.com/llm/components/audio-embed.md) — Audio player card with native controls, title and transcript slot
- [AuthLayout](https://slipstreamui.com/llm/components/auth-layout.md) — Authentication surface with a centered card or a split form/aside layout, plus brand, title, footer and size presets.
- [AuthorCard](https://slipstreamui.com/llm/components/author-card.md) — Author byline card with avatar, role, bio and social links for article pages.
- [Autocomplete](https://slipstreamui.com/llm/components/autocomplete.md) — Free-text type-ahead input with a portalled listbox: static or async options, grouped headings, descriptions and custom rows.
- [Avatar](https://slipstreamui.com/llm/components/avatar.md) — A user profile image component with fallback support and accessible image loading
- [AvatarGroup](https://slipstreamui.com/llm/components/avatar-group.md) — An overlapping avatar row that collapses the overflow into a counted +N bubble.
- [Badge](https://slipstreamui.com/llm/components/badge.md) — A small status indicator component for displaying tags, counts, or status information
- [BarChart](https://slipstreamui.com/llm/components/bar-chart.md) — Accessible SVG bar chart with categorical or multi-series data, token-driven colors, loading and empty states, and a keyboard-reachable data-table fallback.
- [Block](https://slipstreamui.com/llm/components/block.md) — Semantic container (div by default, swappable element) — the structural counterpart to Text (p).
- [BottomNav](https://slipstreamui.com/llm/components/bottom-nav.md) — Mobile bottom tab bar for the 3-5 primary destinations of an app shell, with an active tab, count badges and safe-area padding.
- [Breadcrumb](https://slipstreamui.com/llm/components/breadcrumb.md) — Navigation breadcrumb trail with links and current-page indicator
- [Button](https://slipstreamui.com/llm/components/button.md) — A clickable button component with variants for different visual styles and sizes
- [ButtonGroup](https://slipstreamui.com/llm/components/button-group.md) — Joins buttons into one segmented control: adjacent borders collapse, middle corners square off, and only the outer corners stay rounded — a single outline around the group.
- [Calendar](https://slipstreamui.com/llm/components/calendar.md) — Month grid with ISO date keys, min/max bounds and full keyboard navigation.
- [Card](https://slipstreamui.com/llm/components/card.md) — A content container with header, body, and footer sections for grouping related information
- [Checkbox](https://slipstreamui.com/llm/components/checkbox.md) — A native checkbox input styled to match the design system, plus CheckboxGroup for grouping related options under an accessible legend
- [ComparisonTable](https://slipstreamui.com/llm/components/comparison-table.md) — Marketing comparison table with check/dash boolean cells, a highlighted column and responsive overflow.
- [ConfirmDialog](https://slipstreamui.com/llm/components/confirm-dialog.md) — Accessible confirmation dialog with async pending state, destructive variant and cancellable actions, built on Dialog.
- [ConsentBanner](https://slipstreamui.com/llm/components/consent-banner.md) — Styled cookie/consent banner: fixed bottom bar with accept, decline and an optional manage-preferences action. Pair it with the headless useConsent hook so the decision persists per-purpose in localStorage.
- [ConsentPreferencesDialog](https://slipstreamui.com/llm/components/consent-preferences-dialog.md) — Granular cookie-preferences dialog: one labelled Switch per category, saved through the nearest ConsentProvider via consent.set. Required categories render checked and disabled. Open it from a footer 'Cookie settings' link or the banner's manage action.
- [ConsentProvider](https://slipstreamui.com/llm/components/consent-provider.md) — React context provider that shares a single useConsent decision across the tree so ConsentBanner, ConsentPreferencesDialog, ConsentScript and consumer code all read the same stored choice. Accepts every useConsent option including version (re-prompt on policy change) and a pluggable storage adapter.
- [ConsentScript](https://slipstreamui.com/llm/components/consent-script.md) — Consent-gated script loader: injects an external <script src> or inline code into document.head only while the given category is granted via ConsentProvider, and removes it again if consent is withdrawn. Renders nothing.
- [ContactStrip](https://slipstreamui.com/llm/components/contact-strip.md) — Compact labelled contact rows with optional icons and links.
- [Container](https://slipstreamui.com/llm/components/container.md) — Centered, width-constrained page container with shared gutters and four width presets.
- [CoverImage](https://slipstreamui.com/llm/components/cover-image.md) — Fixed-aspect media cover that shows the image when present and a deterministic seed-derived token gradient when the entity has no art.
- [CTASection](https://slipstreamui.com/llm/components/cta-section.md) — Full-width conversion band with eyebrow, headline, supporting copy and actions.
- [CurrencyInput](https://slipstreamui.com/llm/components/currency-input.md) — Currency amount input with a minor-unit value contract: value/onValueChange are always integer minor units (1299 = $12.99). Display formats through Intl.NumberFormat on blur; name posts the minor-unit integer for native forms.
- [DataTable](https://slipstreamui.com/llm/components/data-table.md) — Config-driven table: one component plus a columns config that owns shape, sorting, pagination, and row interaction.
- [DatePicker](https://slipstreamui.com/llm/components/date-picker.md) — Native date field with an ISO-string contract, min/max passthrough and an optional clear button.
- [DatePickerPopover](https://slipstreamui.com/llm/components/date-picker-popover.md) — Date field with a Calendar panel, ISO strings, min/max and keyboard selection.
- [DateRangePicker](https://slipstreamui.com/llm/components/date-range-picker.md) — Start/end date range with ISO strings and quick presets.
- [DealCard](https://slipstreamui.com/llm/components/deal-card.md) — Deal opportunity card with sector, status, metrics, NDA/CIM badges and access actions.
- [Dialog](https://slipstreamui.com/llm/components/dialog.md) — Accessible modal dialog with focus trap/restore, backdrop and Escape dismissal, size presets, optional header/footer slots, a scrollable body, and opt-in fade motion.
- [DocumentCard](https://slipstreamui.com/llm/components/document-card.md) — Document row with file metadata, access status and an optional download action.
- [Drawer](https://slipstreamui.com/llm/components/drawer.md) — Edge sheet for secondary flows: slides from any side (sm/md/lg), with Dialog-grade modal semantics (portal, focus trap, Escape, focus restoration).
- [EmptyState](https://slipstreamui.com/llm/components/empty-state.md) — Placeholder for empty collections, zero-result searches and unconfigured features, with title, description and action slots.
- [EntityCard](https://slipstreamui.com/llm/components/entity-card.md) — Firm or member profile card with logo, type, location, stats, tags and actions.
- [FeatureGrid](https://slipstreamui.com/llm/components/feature-grid.md) — Grid of feature or benefit cards with an icon, title, copy and optional link.
- [FeatureRow](https://slipstreamui.com/llm/components/feature-row.md) — Alternating media and copy row for mid-page feature sections.
- [FeaturedPost](https://slipstreamui.com/llm/components/featured-post.md) — Large hero tile for the top article or resource on a hub page.
- [Fieldset](https://slipstreamui.com/llm/components/fieldset.md) — Groups related form controls in a native fieldset with a legend, optional description, and an error slot.
- [Figure](https://slipstreamui.com/llm/components/figure.md) — Semantic figure wrapper with caption and credit line
- [FileUpload](https://slipstreamui.com/llm/components/file-upload.md) — Drag-and-drop file picker with a removable file list and per-file progress bars.
- [FilterBar](https://slipstreamui.com/llm/components/filter-bar.md) — List-page filter strip: search field, filter controls, reset affordance and trailing actions.
- [FilterChips](https://slipstreamui.com/llm/components/filter-chips.md) — Active-filter summary with removable chips and a clear-all action.
- [FilterPanel](https://slipstreamui.com/llm/components/filter-panel.md) — Structured filter panel with collapsible sections and reset/apply actions.
- [Flex / FlexItem](https://slipstreamui.com/llm/components/flex.md) — Typed flexbox container (direction/align/justify/wrap/gap) with FlexItem for per-child grow/shrink/basis controls.
- [Form](https://slipstreamui.com/llm/components/form.md) — Semantic form element with even-spacing layouts: stacked (default), bordered card, or inline row — native submit and validation untouched.
- [FormErrorSummary](https://slipstreamui.com/llm/components/form-error-summary.md) — Focusable error summary for long forms: role=alert panel listing each error as an in-page link to its field, and moves focus to itself on mount so users land on the summary first.
- [FormField](https://slipstreamui.com/llm/components/form-field.md) — Label + control + hint/error in one unit with htmlFor, aria-describedby, and aria-invalid wiring applied automatically.
- [FormLayout](https://slipstreamui.com/llm/components/form-layout.md) — Groups form fields with even, tokenized spacing: vertical stack, horizontal row, or 1-4 column grid, optionally as a semantic fieldset.
- [FormWizard](https://slipstreamui.com/llm/components/form-wizard.md) — Multi-step form container: Stepper progress, per-step content panels that stay mounted so uncontrolled inputs keep their values, Back/Next navigation and an optional validateStep gate. The last step's primary action becomes Finish and fires onComplete.
- [Grid / GridItem](https://slipstreamui.com/llm/components/grid.md) — Typed CSS grid with column counts per breakpoint (literal utilities that survive purging), auto-fit min-column mode, and GridItem spans.
- [Heading](https://slipstreamui.com/llm/components/heading.md) — Semantic heading (h1-h6) with a safe default scale and an optional visual-size override.
- [Hero](https://slipstreamui.com/llm/components/hero.md) — Responsive marketing hero with badge, eyebrow, headline, copy, actions and an optional media slot.
- [Icon](https://slipstreamui.com/llm/components/icon.md) — Consistent sizing and tinting wrapper for consumer-supplied SVG icons
- [IconButton](https://slipstreamui.com/llm/components/icon-button.md) — Square icon-only button built on Button with a required accessible label
- [IconTile](https://slipstreamui.com/llm/components/icon-tile.md) — Tinted square surface for icons with an optional corner badge
- [Image](https://slipstreamui.com/llm/components/image.md) — A resilient image with a two-step fallback chain, intrinsic dimensions, and an LCP priority flag
- [InboxMenu](https://slipstreamui.com/llm/components/inbox-menu.md) — Compact inbox trigger and panel for application chrome, with unread announcements and a full-inbox link.
- [Input](https://slipstreamui.com/llm/components/input.md) — A text input field with support for various input types and standard HTML input attributes
- [InputGroup](https://slipstreamui.com/llm/components/input-group.md) — Composite input shell with flush left/right addons (icons, units, buttons) behind one outer outline; the nested field sheds its own border so the group reads as a single control.
- [JsonLd](https://slipstreamui.com/llm/components/json-ld.md) — Escape-safe JSON-LD script renderer for schema.org structured data
- [Label](https://slipstreamui.com/llm/components/label.md) — An accessible form label that associates with its control
- [LineChart](https://slipstreamui.com/llm/components/line-chart.md) — Accessible SVG line chart for ordered series with multi-series support, gap handling for missing values, loading/empty states, and a keyboard-reachable data-table fallback.
- [Link](https://slipstreamui.com/llm/components/link.md) — Inline link primitive with default/muted/underline/arrow/external variants, asChild router support and safe external handling.
- [LinkTabs](https://slipstreamui.com/llm/components/link-tabs.md) — Route-driven navigation tabs that render real links and mark the current path with aria-current="page".
- [List / ListItem](https://slipstreamui.com/llm/components/list.md) — Semantic list (ul/li) for rows of related items: settings, results, nav — with leading/trailing slots, selection, and pressable rows.
- [ListToolbar](https://slipstreamui.com/llm/components/list-toolbar.md) — Slim result bar for filtered lists: count, page position, sort note, and slots for a view switch and sort control.
- [LoadMore](https://slipstreamui.com/llm/components/load-more.md) — Load-more control with pending and end-of-list states.
- [LogoCloud](https://slipstreamui.com/llm/components/logo-cloud.md) — Trust strip for member, customer or partner logos with captions, columns and optional links.
- [Media](https://slipstreamui.com/llm/components/media.md) — Aspect-ratio media frame with image fallback chain and caption/credit
- [MediaCard](https://slipstreamui.com/llm/components/media-card.md) — Media card for event, article and listing grids: CoverImage cover, title, description, metadata, status chips and a footer, with an optional whole-card link.
- [Menu](https://slipstreamui.com/llm/components/menu.md) — Dropdown menu with keyboard navigation, typeahead, and ARIA menu semantics
- [MetricCard](https://slipstreamui.com/llm/components/metric-card.md) — KPI tile: label, value, directional delta (arrow + color) and supporting hint.
- [MonthSchedule](https://slipstreamui.com/llm/components/month-schedule.md) — Month grid that shows dated events inside each day, with a type legend and a small-screen agenda — the schedule counterpart to Calendar's date picker.
- [MultiSelect](https://slipstreamui.com/llm/components/multi-select.md) — Searchable multi-select filter with visible removable chips and a checkbox panel.
- [Newsletter](https://slipstreamui.com/llm/components/newsletter.md) — Email capture block with inline or stacked layout, pending state, success and failure feedback.
- [NotificationMenu](https://slipstreamui.com/llm/components/notification-menu.md) — Bell trigger with an unread badge and a notification panel that announces unread state as text.
- [PageHeader](https://slipstreamui.com/llm/components/page-header.md) — Standard page heading: optional breadcrumbs, level-1 title, description, right-aligned actions and a sub-row slot.
- [Pagination](https://slipstreamui.com/llm/components/pagination.md) — Numeric pagination with prev/next and boundary jumps; accepts page/pageCount or currentPage/totalPages and derives the count (plus a Showing X-Y of Z summary) from total/pageSize.
- [PasswordInput](https://slipstreamui.com/llm/components/password-input.md) — Password field with an accessible show/hide toggle (aria-pressed), built on Input.
- [PhoneInput](https://slipstreamui.com/llm/components/phone-input.md) — Phone number input with a dial-code picker and an E.164 value contract: value/onValueChange are always '+14155552671'-style strings ('' when empty). National digits are stored raw; per-country formatting stays with the consumer.
- [Popover](https://slipstreamui.com/llm/components/popover.md) — Floating panel anchored to a trigger or a PopoverAnchor, with placement, flip and collision control, closing on outside click and Escape
- [PricingTable](https://slipstreamui.com/llm/components/pricing-table.md) — Pricing tier cards with monthly/annual toggle, highlight badge and feature lists
- [ProcessSteps](https://slipstreamui.com/llm/components/process-steps.md) — Ordered process cards with derived step numbers or custom icons.
- [Progress](https://slipstreamui.com/llm/components/progress.md) — A determinate progress bar with role=progressbar and exact value semantics
- [PromoCard](https://slipstreamui.com/llm/components/promo-card.md) — Compact promotional panel with eyebrow, copy and action slot for hub sidebars and inline promos.
- [Prose](https://slipstreamui.com/llm/components/prose.md) — Self-contained long-form typography for rendered markdown/MDX: headings, links, lists, code, tables, quotes and figures.
- [Radio](https://slipstreamui.com/llm/components/radio.md) — Native radio buttons grouped for mutually exclusive choices, with an accessible fieldset/legend wrapper
- [RangeSlider](https://slipstreamui.com/llm/components/range-slider.md) — Dual-thumb numeric range slider with labeled native inputs and formatted values.
- [RelatedPosts](https://slipstreamui.com/llm/components/related-posts.md) — Keep-reading rail for article and resource pages — a headed grid of ArticleCards sized to the item count, with an empty state.
- [ResultPanel](https://slipstreamui.com/llm/components/result-panel.md) — End-of-flow result panel: status-toned card announcing success/error/pending/info via role=alert (error) or role=status (others), with slots for detail copy and next actions.
- [SavedSearchMenu](https://slipstreamui.com/llm/components/saved-search-menu.md) — Trigger and panel for applying or deleting a member's saved searches without leaving the page.
- [Search](https://slipstreamui.com/llm/components/search.md) — Select-with-search: type to filter a full-width dropdown of options, or arrow through the full set from an empty query.
- [Section](https://slipstreamui.com/llm/components/section.md) — Full-width page section with a surface tone, vertical rhythm and an optional centered container.
- [SectionHeading](https://slipstreamui.com/llm/components/section-heading.md) — Section heading block: eyebrow, title (level 2-4), description and actions, with left/center alignment and three sizes.
- [SegmentedControl](https://slipstreamui.com/llm/components/segmented-control.md) — Single- or multi-select segmented control for view and filter switches.
- [Select](https://slipstreamui.com/llm/components/select.md) — Accessible select built on the native <select> with flat options, optgroups, a placeholder row and native multi-select.
- [SelectMenu](https://slipstreamui.com/llm/components/select-menu.md) — Custom listbox select for rich options: descriptions, icons, groups, multi-select, custom rows and hidden inputs for forms.
- [Separator](https://slipstreamui.com/llm/components/separator.md) — A visual divider between content blocks, decorative or semantic
- [ShareBar](https://slipstreamui.com/llm/components/share-bar.md) — Share row for article and resource pages — copy-link with confirmation, native share sheet and labelled social intent links.
- [SiteFooter](https://slipstreamui.com/llm/components/site-footer.md) — Marketing footer: brand + tagline column, link columns and a legal bar; router-agnostic via linkComponent.
- [SiteHeader](https://slipstreamui.com/llm/components/site-header.md) — Marketing/site header: sticky bar with brand, horizontal navigation with prefix-aware active states, right-aligned actions and a mobile drawer.
- [Skeleton](https://slipstreamui.com/llm/components/skeleton.md) — A loading placeholder that mirrors the shape of upcoming content
- [SocialLinks](https://slipstreamui.com/llm/components/social-links.md) — Accessible row of outbound social and profile links
- [Sparkline](https://slipstreamui.com/llm/components/sparkline.md) — Minimal inline SVG sparkline for dense UIs — axis-free trend at a glance, with optional fill, tone colors, and a data-table fallback.
- [Spinner](https://slipstreamui.com/llm/components/spinner.md) — Indeterminate loading indicator with accessible status semantics.
- [StatBand](https://slipstreamui.com/llm/components/stat-band.md) — Semantic description list of headline stats with labels, optional hints and column presets.
- [Stepper](https://slipstreamui.com/llm/components/stepper.md) — Multi-step flow indicator: ordered list, aria-current step, text state for complete/current/upcoming, horizontal or vertical, numbered or dots.
- [Switch](https://slipstreamui.com/llm/components/switch.md) — A toggle switch for binary settings, with role=switch and aria-checked
- [Table](https://slipstreamui.com/llm/components/table.md) — Semantic data table with headers, body, footer, and accessible caption
- [TableCard](https://slipstreamui.com/llm/components/table-card.md) — Table shell with title/description, header actions, optional toolbar, edge-to-edge body and a footer row.
- [TableOfContents](https://slipstreamui.com/llm/components/table-of-contents.md) — Sticky 'On this page' navigation with real anchor links, nested levels and aria-current, plus a useScrollSpy hook for the active heading.
- [Tabs](https://slipstreamui.com/llm/components/tabs.md) — Tabbed content container with ARIA tablist semantics and keyboard navigation
- [TagFilter](https://slipstreamui.com/llm/components/tag-filter.md) — Selectable tag chips for filtering content-hub lists, with counts, single/multi modes and a clear-all action.
- [TeamGrid](https://slipstreamui.com/llm/components/team-grid.md) — Responsive grid of person cards with avatar, role, bio and social links
- [Testimonial](https://slipstreamui.com/llm/components/testimonial.md) — Semantic written testimonial with quote, person, role, company, avatar and logo slots.
- [Text](https://slipstreamui.com/llm/components/text.md) — Semantic paragraph text with a controlled type scale; renders a real p (or span with inline).
- [Textarea](https://slipstreamui.com/llm/components/textarea.md) — A multi-line text input styled to match Input, wrapping the native textarea
- [ThemeToggle](https://slipstreamui.com/llm/components/theme-toggle.md) — Presentational light/dark toggle with accessible labels and sun/moon state.
- [TimePicker](https://slipstreamui.com/llm/components/time-picker.md) — Time field with an HH:MM contract: a native 24h input or a 12h hour/minute/AM-PM panel, plus minute steps and min/max bounds.
- [Timeline](https://slipstreamui.com/llm/components/timeline.md) — Vertical chronology for experience, activity and audit trails, built on an ordered list.
- [Toast](https://slipstreamui.com/llm/components/toast.md) — Accessible notifications: tree-scoped provider/hook plus an imperative toast() API rendered by <Toaster />.
- [TombstoneCard](https://slipstreamui.com/llm/components/tombstone-card.md) — Placeholder card for archived, closed or unavailable marketplace items.
- [Tooltip](https://slipstreamui.com/llm/components/tooltip.md) — Hover/focus tooltip with aria-describedby association, delay, and Escape dismissal
- [Topbar](https://slipstreamui.com/llm/components/topbar.md) — Horizontal application bar with leading control, breadcrumbs, search, actions and a user slot.
- [UserMenu](https://slipstreamui.com/llm/components/user-menu.md) — Account trigger with avatar, name and a keyboard-accessible menu for profile actions and sign out.
- [VideoTestimonial](https://slipstreamui.com/llm/components/video-testimonial.md) — Video testimonial card with aspect frame, attribution and transcript slot

## AI components (@slipstream-ui/ai) — 17

- [Attachment / AttachmentList](https://slipstreamui.com/llm/components/attachment.md) — File chips for prompts and messages. `Attachment` renders one file; `AttachmentList` renders a wrapping row. Display-only: upload and file-system logic stay in the consumer.
- [Branch](https://slipstreamui.com/llm/components/branch.md) — Variant navigation for branched messages: previous/next arrows with an N/M position indicator.
- [ChainThought](https://slipstreamui.com/llm/components/chain-thought.md) — Displays ordered reasoning steps with status indicators.
- [CodeBlock](https://slipstreamui.com/llm/components/code-block.md) — Syntax-highlighted code block with language label and copy-to-clipboard button.
- [CommandPalette](https://slipstreamui.com/llm/components/command-palette.md) — Cmd+K style command palette with lexical search, sectioned results and full keyboard navigation
- [Confirmation](https://slipstreamui.com/llm/components/confirmation.md) — Human-in-the-loop approval gate for agent actions. Pauses execution until the user approves or rejects.
- [Conversation](https://slipstreamui.com/llm/components/conversation.md) — A container for displaying a list of chat messages with auto-scroll and loading states
- [InlineCitation](https://slipstreamui.com/llm/components/inline-citation.md) — Perplexity-style inline citation chip that reveals the source title and snippet on hover or keyboard focus.
- [Message](https://slipstreamui.com/llm/components/message.md) — A chat message component that displays messages from users, assistants, or system prompts with optional avatars
- [MessageActions](https://slipstreamui.com/llm/components/message-actions.md) — Feedback toolbar for an AI response: copy to clipboard, thumbs up/down rating, and regenerate. Every action is a callback; the component holds no conversation state.
- [PromptInput](https://slipstreamui.com/llm/components/prompt-input.md) — A textarea input for entering chat prompts with auto-resize, keyboard shortcuts, and send button
- [Reasoning](https://slipstreamui.com/llm/components/reasoning.md) — A collapsible component for displaying AI reasoning steps and chain-of-thought processes
- [Response](https://slipstreamui.com/llm/components/response.md) — Streaming-optimized markdown renderer for AI responses with GFM support, streaming-safe repair of incomplete syntax, and highlighted code blocks with copy.
- [Source / Sources](https://slipstreamui.com/llm/components/source.md) — Displays citations and references for an AI response. `Source` renders a single citation; `Sources` renders a numbered list with an overflow count.
- [StreamingIndicator](https://slipstreamui.com/llm/components/streaming-indicator.md) — Shows that an AI response is currently streaming.
- [Suggestions](https://slipstreamui.com/llm/components/suggestions.md) — Displays clickable follow-up prompts for AI interactions.
- [ToolCall](https://slipstreamui.com/llm/components/tool-call.md) — A component for displaying AI tool/function calls with status, arguments, and results

## Blocks — 19

Page-level sections that compose components. Each block declares its content
slots, heading level, content rules and accessibility requirements — the units
page recipes are built from and `validate_page` checks against.

- [Site header](https://slipstreamui.com/llm/blocks/site-header.md) — Sticky marketing header with brand, primary nav (flat or grouped mega-menu), utility strip and actions; collapses to a grouped drawer on small screens.
- [Site footer](https://slipstreamui.com/llm/blocks/site-footer.md) — Marketing footer with brand/contact column, link columns, optional social links and newsletter band, and a legal bar.
- [App shell](https://slipstreamui.com/llm/blocks/app-shell.md) — Application frame with sectioned sidebar, sticky header and scrolling main; the sidebar becomes a drawer on small screens. Wraps entire authenticated/app pages.
- [Page header](https://slipstreamui.com/llm/blocks/page-header.md) — Standard page heading: optional breadcrumbs, level-1 title, description, right-aligned actions and a sub-row slot.
- [Section heading](https://slipstreamui.com/llm/blocks/section-heading.md) — Section heading block: eyebrow, title (level 2-4), description and actions, with left/center alignment and three sizes.
- [Hero](https://slipstreamui.com/llm/blocks/hero.md) — Responsive marketing hero with badge, eyebrow, headline, copy, actions and an optional media slot.
- [Logo cloud](https://slipstreamui.com/llm/blocks/logo-cloud.md) — Trust strip for member, customer or partner logos with captions, columns and optional links.
- [Feature grid](https://slipstreamui.com/llm/blocks/feature-grid.md) — Grid of feature or benefit cards with an icon, title, copy and optional link.
- [Feature row](https://slipstreamui.com/llm/blocks/feature-row.md) — Alternating media and copy row for mid-page feature sections.
- [Stat band](https://slipstreamui.com/llm/blocks/stat-band.md) — Semantic description list of headline stats with labels, optional hints and column presets.
- [Testimonial](https://slipstreamui.com/llm/blocks/testimonial.md) — Semantic written testimonial with quote, person, role, company, avatar and logo slots.
- [Process steps](https://slipstreamui.com/llm/blocks/process-steps.md) — Ordered process cards with derived step numbers or custom icons.
- [Pricing table](https://slipstreamui.com/llm/blocks/pricing-table.md) — Pricing tier cards with monthly/annual toggle, highlight badge and feature lists.
- [Comparison table](https://slipstreamui.com/llm/blocks/comparison-table.md) — Marketing comparison table with check/dash boolean cells, a highlighted column and responsive overflow.
- [CTA section](https://slipstreamui.com/llm/blocks/cta-section.md) — Full-width conversion band with eyebrow, headline, supporting copy and actions.
- [Newsletter](https://slipstreamui.com/llm/blocks/newsletter.md) — Email capture block with inline or stacked layout, pending state, success and failure feedback.
- [Prose](https://slipstreamui.com/llm/blocks/prose.md) — Self-contained long-form typography for rendered markdown/MDX: headings, links, lists, code, tables, quotes and figures.
- [Article card](https://slipstreamui.com/llm/blocks/article-card.md) — Linked article or resource card with media, eyebrow, title, summary and metadata.
- [Auth layout](https://slipstreamui.com/llm/blocks/auth-layout.md) — Authentication surface with a centered card or a split form/aside layout, plus brand, title, footer and size presets.

## Page recipes — 8

Ordered page templates composing blocks and components into complete pages.

- [Landing page](https://slipstreamui.com/llm/recipes/landing.md) — Marketing landing page: hero with a single h1, trust signals, feature proof, social proof, pricing teaser, one CTA band and a capture footer.
- [Dashboard](https://slipstreamui.com/llm/recipes/dashboard.md) — Authenticated app home inside an app shell: page header with actions, KPI row, primary data table and supporting panels.
- [Directory / listing](https://slipstreamui.com/llm/recipes/directory.md) — Searchable index of items (companies, events, resources): header, filterable results grid or table, pagination and footer.
- [Content hub](https://slipstreamui.com/llm/recipes/content-hub.md) — Index of articles/resources: header, featured or recent content grid, topic navigation and newsletter capture.
- [Lead form / contact](https://slipstreamui.com/llm/recipes/lead-form.md) — Single-goal conversion page: headline, one focused form with inline validation, trust copy and a quiet footer.
- [Article / long-form](https://slipstreamui.com/llm/recipes/article.md) — Readable long-form page: title block, prose body, related content and newsletter capture.
- [Pricing](https://slipstreamui.com/llm/recipes/pricing.md) — Plan comparison page: hero, tier table, feature-by-plan matrix, FAQ and a closing CTA.
- [Auth (sign in / sign up)](https://slipstreamui.com/llm/recipes/auth.md) — Single-purpose authentication page: brand, one form card, helper links and legal footer.

## Usage guidance

1. Read the component .md page before generating code — it lists exact prop names,
   required props, anti-patterns, and accessibility requirements.
2. Never invent props not present in the Props table.
3. Components are stateless and uncontrolled unless documented otherwise;
   consumers own conversation/thread state.
