/**
 * Accessibility Conformance Report data (VPAT 2.5, WCAG edition).
 *
 * One entry per WCAG 2.2 Level A and AA success criterion. The table is data,
 * not prose, so tests can prove coverage (55 criteria: 31 A + 24 AA) and every
 * row carries at least one evidence link.
 *
 * Conformance levels follow VPAT language. "Supports" here means automated
 * evidence plus code review; manual screen-reader testing is still pending, so
 * criteria that depend on assistive-technology behaviour are reported as
 * "Partially Supports" (see LIMITATIONS).
 */

export type Conformance =
  | 'supports'
  | 'partially-supports'
  | 'does-not-support'
  | 'not-applicable';

export type Criterion = {
  /** WCAG success criterion number, e.g. "1.4.3". */
  id: string;
  title: string;
  level: 'A' | 'AA';
  conformance: Conformance;
  remarks: string;
  evidence: { label: string; href: string }[];
};

const REPO = 'https://github.com/michaelmcshinsky/slipstream-ui/blob/main';

const EVIDENCE = {
  storybook: { label: 'Storybook catalog (axe, 224 stories)', href: '/storybook' },
  axeReport: { label: 'Committed axe report', href: `${REPO}/reports/storybook-a11y.md` },
  scorecard: { label: 'Component scorecard', href: '/accessibility/scorecard' },
  docsAudit: { label: 'Docs axe audit script', href: `${REPO}/apps/docs/scripts/audit-a11y.ts` },
  componentTests: { label: 'Component test suites', href: `${REPO}/packages/core/src/components` },
  aiTests: { label: 'AI component test suites', href: `${REPO}/packages/ai/src/components` },
  manifests: { label: 'Component manifests (accessibility notes)', href: `${REPO}/packages/core/src/manifests` },
  tokens: { label: 'Theme tokens', href: `${REPO}/packages/themes/src` },
  rtl: { label: 'RTL render test', href: `${REPO}/packages/core/src/test/rtl-render.test.tsx` },
  a11yGuide: { label: 'Accessibility guide', href: '/docs/guides/accessibility-ai' },
} as const;

const NOT_APPLICABLE_MEDIA =
  'The library ships media containers (AudioEmbed, VideoTestimonial) but no media content, captions or descriptions; the consumer supplies those.';

export const ACR_CRITERIA: Criterion[] = [
  {
    id: '1.1.1',
    title: 'Non-text Content',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Decorative icons are hidden from assistive technology by default; Icon, Image, Avatar and media components require or generate a text alternative. axe reports no image-alt, svg-img-alt or role-img-alt violations across the catalog.',
    evidence: [EVIDENCE.storybook, EVIDENCE.axeReport],
  },
  { id: '1.2.1', title: 'Audio-only and Video-only (Prerecorded)', level: 'A', conformance: 'not-applicable', remarks: NOT_APPLICABLE_MEDIA, evidence: [EVIDENCE.manifests] },
  { id: '1.2.2', title: 'Captions (Prerecorded)', level: 'A', conformance: 'not-applicable', remarks: `${NOT_APPLICABLE_MEDIA} AudioEmbed and VideoTestimonial expose transcript/caption slots for the consumer.`, evidence: [EVIDENCE.manifests] },
  { id: '1.2.3', title: 'Audio Description or Media Alternative (Prerecorded)', level: 'A', conformance: 'not-applicable', remarks: NOT_APPLICABLE_MEDIA, evidence: [EVIDENCE.manifests] },
  { id: '1.2.4', title: 'Captions (Live)', level: 'AA', conformance: 'not-applicable', remarks: NOT_APPLICABLE_MEDIA, evidence: [EVIDENCE.manifests] },
  { id: '1.2.5', title: 'Audio Description (Prerecorded)', level: 'AA', conformance: 'not-applicable', remarks: NOT_APPLICABLE_MEDIA, evidence: [EVIDENCE.manifests] },
  {
    id: '1.3.1',
    title: 'Info and Relationships',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Structure uses native elements: headings, lists, tables with captions and header cells, fieldsets, labels and landmarks. axe checks definition-list, list and table structure rules on every story.',
    evidence: [EVIDENCE.storybook, EVIDENCE.componentTests],
  },
  {
    id: '1.3.2',
    title: 'Meaningful Sequence',
    level: 'A',
    conformance: 'supports',
    remarks:
      'DOM order is the reading order; layouts use CSS ordering only for decoration (for example the scorecard value before its label is visual-only reordering of a dt/dd pair). RTL rendering is covered by a dedicated render test.',
    evidence: [EVIDENCE.rtl, EVIDENCE.componentTests],
  },
  {
    id: '1.3.3',
    title: 'Sensory Characteristics',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Instructions and errors are text; status is never conveyed by colour alone (Badge, Alert and Toast pair colour with text and icons).',
    evidence: [EVIDENCE.manifests, EVIDENCE.componentTests],
  },
  {
    id: '1.3.4',
    title: 'Orientation',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'No component or page locks orientation; layouts reflow between portrait and landscape widths and the docs audit runs at desktop and mobile viewports.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '1.3.5',
    title: 'Identify Input Purpose',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Input, PhoneInput, PasswordInput and Textarea pass autoComplete through, and FormField pairs each control with a label and hint so purpose is programmatic.',
    evidence: [EVIDENCE.componentTests, EVIDENCE.manifests],
  },
  {
    id: '1.4.1',
    title: 'Use of Color',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Links are underlined on hover and focus, active navigation carries aria-current, and semantic status uses text plus icon or shape in addition to colour.',
    evidence: [EVIDENCE.componentTests, EVIDENCE.docsAudit],
  },
  {
    id: '1.4.2',
    title: 'Audio Control',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'No component autoplays audio; AudioEmbed and VideoTestimonial render native controls and never set autoplay.',
    evidence: [EVIDENCE.manifests],
  },
  {
    id: '1.4.3',
    title: 'Contrast (Minimum)',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Token pairs are tuned to 4.5:1 on tinted surfaces and 3:1 for large text. axe runs colour-contrast on 224 stories in light, dark and inverse surfaces and on 102 docs page runs; the five failures the catalog surfaced were fixed.',
    evidence: [EVIDENCE.axeReport, EVIDENCE.tokens],
  },
  {
    id: '1.4.4',
    title: 'Resize Text',
    level: 'AA',
    conformance: 'partially-supports',
    remarks:
      'Type and spacing use rem/em tokens and containers grow with text, but the audit does not yet run a 200% browser-zoom pass over every route; manual zoom review is tracked in the limitations.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '1.4.5',
    title: 'Images of Text',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Interface text is live text; the only image-of-text is the product wordmark, which is a logo (exempt).',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '1.4.10',
    title: 'Reflow',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Layouts reflow to 320 CSS pixels without loss; data tables keep two-dimensional scrolling, which the criterion permits for tabular data.',
    evidence: [EVIDENCE.componentTests, EVIDENCE.docsAudit],
  },
  {
    id: '1.4.11',
    title: 'Non-text Contrast',
    level: 'AA',
    conformance: 'partially-supports',
    remarks:
      'Control borders, focus rings and chart series use token pairs documented at 3:1 or better, but axe cannot measure non-text contrast, so per-state measurement is manual and not yet exhaustive.',
    evidence: [EVIDENCE.tokens, EVIDENCE.manifests],
  },
  {
    id: '1.4.12',
    title: 'Text Spacing',
    level: 'AA',
    conformance: 'partially-supports',
    remarks:
      'Content uses fluid line-height and no fixed-height text containers, but the override test (1.5 line height, 2x paragraph, 0.12em letter, 0.16em word spacing) is not automated yet.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '1.4.13',
    title: 'Content on Hover or Focus',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Tooltip, Popover and Menu content is dismissible with Escape, hoverable (the pointer can move into it) and persistent until dismissed; keyboard and pointer tests cover these paths.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '2.1.1',
    title: 'Keyboard',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Every interactive component is operable by keyboard; tests cover tab order, arrow keys in composite widgets, Enter/Space activation and Escape dismissal.',
    evidence: [EVIDENCE.componentTests, EVIDENCE.aiTests],
  },
  {
    id: '2.1.2',
    title: 'No Keyboard Trap',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Dialog, Drawer, Menu and CommandPalette trap focus only while open and restore it to the trigger on close; Escape always exits.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '2.1.4',
    title: 'Character Key Shortcuts',
    level: 'A',
    conformance: 'supports',
    remarks:
      'No component binds bare character keys globally. Shortcuts in CommandPalette and Search require a modifier or are active only while the widget has focus.',
    evidence: [EVIDENCE.componentTests],
  },
  { id: '2.2.1', title: 'Timing Adjustable', level: 'A', conformance: 'not-applicable', remarks: 'No component sets a time limit.', evidence: [EVIDENCE.manifests] },
  {
    id: '2.2.2',
    title: 'Pause, Stop, Hide',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Animation is opt-in, no content auto-updates, and every animated component respects prefers-reduced-motion; the catalog ships reduced-motion stories for overlays and forms.',
    evidence: [EVIDENCE.storybook, EVIDENCE.componentTests],
  },
  { id: '2.3.1', title: 'Three Flashes or Below Threshold', level: 'A', conformance: 'supports', remarks: 'No flashing or strobing content is shipped.', evidence: [EVIDENCE.manifests] },
  {
    id: '2.4.1',
    title: 'Bypass Blocks',
    level: 'A',
    conformance: 'supports',
    remarks: 'Every docs and marketing page starts with a skip-to-content link and uses header/main/footer landmarks.',
    evidence: [EVIDENCE.docsAudit],
  },
  {
    id: '2.4.2',
    title: 'Page Titled',
    level: 'A',
    conformance: 'supports',
    remarks: 'Each route exports a unique metadata title; the docs audit checks the title is present and non-empty.',
    evidence: [EVIDENCE.docsAudit],
  },
  {
    id: '2.4.3',
    title: 'Focus Order',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Focus order follows DOM order; overlays move focus into the panel, keep it there and restore it on close. Focus order is asserted in component tests.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '2.4.4',
    title: 'Link Purpose (In Context)',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Link text describes its destination; icon-only links carry an accessible name and new-tab links announce that they open a new tab.',
    evidence: [EVIDENCE.componentTests, EVIDENCE.docsAudit],
  },
  {
    id: '2.4.5',
    title: 'Multiple Ways',
    level: 'AA',
    conformance: 'supports',
    remarks: 'The docs site offers sidebar navigation, search, breadcrumbs, pagination and a sitemap.',
    evidence: [EVIDENCE.docsAudit],
  },
  {
    id: '2.4.6',
    title: 'Headings and Labels',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Pages use one h1 and ordered sections; forms label every control. axe checks empty-heading and label rules on every page and story.',
    evidence: [EVIDENCE.storybook, EVIDENCE.docsAudit],
  },
  {
    id: '2.4.7',
    title: 'Focus Visible',
    level: 'AA',
    conformance: 'supports',
    remarks: 'A token-based focus-visible ring is applied to every interactive element; tests assert focus is visible after keyboard interaction.',
    evidence: [EVIDENCE.componentTests, EVIDENCE.tokens],
  },
  {
    id: '2.4.11',
    title: 'Focus Not Obscured (Minimum)',
    level: 'AA',
    conformance: 'partially-supports',
    remarks:
      'Scroll padding keeps anchor targets clear of the sticky header, but a focused element tabbed into view can still sit under the sticky header on long pages; no automated check covers this yet.',
    evidence: [EVIDENCE.docsAudit],
  },
  {
    id: '2.5.1',
    title: 'Pointer Gestures',
    level: 'A',
    conformance: 'supports',
    remarks: 'No multipoint or path-based gesture is required; sliders and carousels also respond to keyboard and single-pointer input.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '2.5.2',
    title: 'Pointer Cancellation',
    level: 'A',
    conformance: 'supports',
    remarks: 'Activation happens on the up-event through native buttons and links; no action fires on pointer-down alone.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '2.5.3',
    title: 'Label in Name',
    level: 'A',
    conformance: 'supports',
    remarks: 'IconButton and other labelled controls put the visible label in the accessible name; tests compare the two.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '2.5.4',
    title: 'Motion Actuation',
    level: 'A',
    conformance: 'supports',
    remarks: 'No functionality depends on device motion or user gestures detected by sensors.',
    evidence: [EVIDENCE.manifests],
  },
  {
    id: '2.5.7',
    title: 'Dragging Movements',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'No interaction requires dragging: RangeSlider and MultiSelect support keyboard and click, FileUpload uses the native picker, and charts are static.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '2.5.8',
    title: 'Target Size (Minimum)',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Interactive targets are at least 24x24 CSS pixels; mobile navigation and overlay controls use 44px targets. Inline text links are covered by the criterion exception.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '3.1.1',
    title: 'Language of Page',
    level: 'A',
    conformance: 'supports',
    remarks: 'The html lang attribute is set per route and updated when the locale cookie switches language; the French E2E test asserts it.',
    evidence: [EVIDENCE.docsAudit],
  },
  {
    id: '3.1.2',
    title: 'Language of Parts',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'A page renders in one locale at a time and sets lang accordingly; code samples and API names stay English inside marked code elements.',
    evidence: [EVIDENCE.docsAudit],
  },
  {
    id: '3.2.1',
    title: 'On Focus',
    level: 'A',
    conformance: 'supports',
    remarks: 'Focus never changes context: no control navigates or submits when it receives focus.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '3.2.2',
    title: 'On Input',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Typing does not submit or navigate. Search and Autocomplete update suggestions in place and require an explicit selection or Enter.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '3.2.3',
    title: 'Consistent Navigation',
    level: 'AA',
    conformance: 'supports',
    remarks: 'The sidebar, header, breadcrumbs and pagination appear in the same relative order on every docs page.',
    evidence: [EVIDENCE.docsAudit],
  },
  {
    id: '3.2.4',
    title: 'Consistent Identification',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Components with the same function use the same icon and label everywhere (search, theme toggle, menu, close).',
    evidence: [EVIDENCE.componentTests],
  },
  { id: '3.2.6', title: 'Consistent Help', level: 'A', conformance: 'not-applicable', remarks: 'The library ships no help mechanism; consumers place their own help links.', evidence: [EVIDENCE.manifests] },
  {
    id: '3.3.1',
    title: 'Error Identification',
    level: 'A',
    conformance: 'supports',
    remarks:
      'FormField renders the error in text, links it with aria-describedby and sets aria-invalid; FormErrorSummary lists every error as a link. Tests cover the wiring.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '3.3.2',
    title: 'Labels or Instructions',
    level: 'A',
    conformance: 'supports',
    remarks: 'Every form control requires a label; hints and required state are rendered as text and programmatically associated.',
    evidence: [EVIDENCE.componentTests, EVIDENCE.manifests],
  },
  {
    id: '3.3.3',
    title: 'Error Suggestion',
    level: 'AA',
    conformance: 'partially-supports',
    remarks:
      'FormField and FormErrorSummary render whatever suggestion the consumer supplies; the library validates structure, not the quality of the suggestion text.',
    evidence: [EVIDENCE.componentTests],
  },
  { id: '3.3.4', title: 'Error Prevention (Legal, Financial, Data)', level: 'AA', conformance: 'not-applicable', remarks: 'The library provides primitives only; it ships no legal, financial or data-submission flow.', evidence: [EVIDENCE.manifests] },
  {
    id: '3.3.7',
    title: 'Redundant Entry',
    level: 'A',
    conformance: 'partially-supports',
    remarks:
      'FormWizard keeps entered values in component state while the user moves between steps; persistence across reloads is the consumer application\'s responsibility.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '3.3.8',
    title: 'Accessible Authentication (Minimum)',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'PasswordInput allows paste and password-manager autofill, shows an optional reveal control and requires no cognitive test. Authentication flows belong to the consumer.',
    evidence: [EVIDENCE.componentTests],
  },
  {
    id: '4.1.2',
    title: 'Name, Role, Value',
    level: 'A',
    conformance: 'partially-supports',
    remarks:
      'Roles, names and states come from native elements and Radix primitives and are asserted in tests; axe finds no aria-* violations. Manual NVDA, JAWS and VoiceOver verification is still pending.',
    evidence: [EVIDENCE.storybook, EVIDENCE.componentTests],
  },
  {
    id: '4.1.3',
    title: 'Status Messages',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Toast and Alert use role=status / role=alert with polite or assertive live regions, and status text is announced without moving focus.',
    evidence: [EVIDENCE.componentTests],
  },
];

export const CONFORMANCE_LABEL: Record<Conformance, string> = {
  supports: 'Supports',
  'partially-supports': 'Partially Supports',
  'does-not-support': 'Does Not Support',
  'not-applicable': 'Not Applicable',
};

export const ACR_SUMMARY = {
  total: ACR_CRITERIA.length,
  levelA: ACR_CRITERIA.filter((criterion) => criterion.level === 'A').length,
  levelAA: ACR_CRITERIA.filter((criterion) => criterion.level === 'AA').length,
  supports: ACR_CRITERIA.filter((criterion) => criterion.conformance === 'supports').length,
  partiallySupports: ACR_CRITERIA.filter((criterion) => criterion.conformance === 'partially-supports').length,
  doesNotSupport: ACR_CRITERIA.filter((criterion) => criterion.conformance === 'does-not-support').length,
  notApplicable: ACR_CRITERIA.filter((criterion) => criterion.conformance === 'not-applicable').length,
};

export const ACR_META = {
  standard: 'WCAG 2.2 Level AA (VPAT 2.5, WCAG edition)',
<<<<<<< HEAD
<<<<<<< HEAD
  reportDate: '2026-12-10',
  lastReviewed: '2026-12-10',
  nextReview: '2027-06-10',
=======
  reportDate: '2026-12-09',
  lastReviewed: '2026-12-09',
  nextReview: '2027-06-09',
>>>>>>> feat/accessibility-conformance
=======
  reportDate: '2026-12-09',
  lastReviewed: '2026-12-09',
  nextReview: '2027-06-09',
>>>>>>> feat/storybook-catalog
  owner: 'Michael McShinsky, maintainer',
  contact: '/contact',
  feedback: 'https://github.com/michaelmcshinsky/slipstream-ui/issues',
  methods: [
    'axe-core 4.14 over 224 Storybook stories (WCAG 2.2 A/AA tags) on every pull request, report committed at reports/storybook-a11y.md',
<<<<<<< HEAD
<<<<<<< HEAD
    'axe-core over every docs and marketing route in light and dark mode, plus a French sample, on every pull request',
=======
    'axe-core over 102 docs page runs in light and dark mode on every pull request',
>>>>>>> feat/accessibility-conformance
=======
    'axe-core over 102 docs page runs in light and dark mode on every pull request',
>>>>>>> feat/storybook-catalog
    'jest-axe assertions and interaction tests in every component suite',
    'Code review against the component manifests, which document accessibility requirements per component',
    'Keyboard-only walkthroughs of the docs site and each interactive component',
  ],
  limitations: [
    'No manual screen-reader pass with NVDA, JAWS or VoiceOver has been completed yet; criteria that depend on assistive-technology behaviour are marked Partially Supports.',
    'Automated tools detect a subset of issues. This report is evidence, not a certification.',
    'Text spacing (1.4.12) and 200% zoom (1.4.4) are not automated across every route.',
    'Non-text contrast (1.4.11) is measured per token pair, not per rendered state.',
    'Sticky-header focus overlap (2.4.11) is a known limitation on long pages.',
    'Media captions and descriptions are the consumer application\'s responsibility.',
  ],
};
