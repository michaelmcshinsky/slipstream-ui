/**
 * BLOCK_MANIFEST — the sibling schema to COMPONENT_MANIFEST.
 *
 * A component manifest describes one export's props. A block manifest
 * describes a page-level section: which component renders it, which content
 * slots it exposes, what heading level its title produces, and the content,
 * responsive and accessibility rules a composed page must satisfy. Blocks
 * are what PAGE_RECIPEs compose and what `validate_page` checks against.
 *
 * Keep this module dependency-free: docs generators import it directly.
 */

export type BlockSlotKind = 'text' | 'image' | 'link' | 'list' | 'component' | 'richtext';

export type BlockSlot = {
  /** Prop/slot name used in a page spec (matches the component prop where one exists). */
  name: string;
  kind: BlockSlotKind;
  required?: boolean;
  description?: string;
  /** For kind 'component': component manifest ids allowed in this slot. */
  components?: string[];
  /** For kind 'image': the slot value must carry a non-empty `alt`. */
  altRequired?: boolean;
};

export type BlockAccessibility = {
  feature: string;
  requirement: string;
};

export type BlockManifest = {
  /** Sibling-schema version. Bump only on breaking shape changes. */
  schemaVersion: 1;
  id: string;
  name: string;
  description: string;
  /** Component manifest id this block renders through. */
  component: string;
  /** Component ids commonly composed inside the block's slots. */
  composes?: string[];
  category: 'chrome' | 'marketing' | 'app' | 'content';
  slots: BlockSlot[];
  /**
   * Heading level the block's primary title renders at. Absent when the
   * block exposes no page-level heading (validate_page derives the outline
   * from these declarations).
   */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  contentRules?: string[];
  responsive?: string;
  accessibility: BlockAccessibility[];
  example?: string;
};

const text = (name: string, required = false, description?: string): BlockSlot => ({
  name,
  kind: 'text',
  required: required || undefined,
  description,
});
const image = (name: string, altRequired = true, description?: string): BlockSlot => ({
  name,
  kind: 'image',
  altRequired: altRequired || undefined,
  description,
});
const list = (name: string, required = false, description?: string): BlockSlot => ({
  name,
  kind: 'list',
  required: required || undefined,
  description,
});
const componentSlot = (
  name: string,
  components: string[],
  required = false,
  description?: string
): BlockSlot => ({
  name,
  kind: 'component',
  components,
  required: required || undefined,
  description,
});

export const BLOCKS: BlockManifest[] = [
  {
    schemaVersion: 1,
    id: 'site-header',
    name: 'Site header',
    description:
      'Sticky marketing header with brand, primary nav (flat or grouped mega-menu), utility strip and actions; collapses to a grouped drawer on small screens.',
    component: 'site-header',
    category: 'chrome',
    slots: [
      text('brand', true, 'Brand slot (logo/lockup), wrapped in a link to brandHref.'),
      list('items', true, 'Primary navigation items; {label, href} or grouped {label, columns}.'),
      componentSlot('actions', ['button', 'icon-button', 'theme-toggle'], false, 'Right-aligned actions.'),
      componentSlot('topBar', [], false, 'Slim utility strip above the brand row.'),
    ],
    contentRules: [
      'Every nav item needs a visible label; grouped items expose aria-expanded/aria-controls.',
      'Keep top-level items to 3-7; move the rest into grouped columns.',
    ],
    responsive: 'Desktop nav hides below the md breakpoint into an accessible drawer.',
    accessibility: [
      { feature: 'Landmark', requirement: 'Renders a banner/header landmark with labelled navigation.' },
      { feature: 'Keyboard', requirement: 'Mega menus open on focus/Enter, close on Escape and outside click.' },
      { feature: 'Active state', requirement: 'Current route marked with aria-current="page" via activeHref.' },
    ],
    example: '<SiteHeader brand={<Logo />} items={navItems} actions={<Button>Sign in</Button>} linkComponent={Link} />',
  },
  {
    schemaVersion: 1,
    id: 'site-footer',
    name: 'Site footer',
    description:
      'Marketing footer with brand/contact column, link columns, optional social links and newsletter band, and a legal bar.',
    component: 'site-footer',
    composes: ['social-links', 'newsletter'],
    category: 'chrome',
    slots: [
      text('brand', false, 'Brand slot (logo/lockup).'),
      text('tagline', false, 'Short line under the brand.'),
      componentSlot('contact', [], false, 'Contact block under the tagline.'),
      list('columns', true, 'Link columns: [{title, links: [{label, href}]}].'),
      componentSlot('newsletter', ['newsletter'], false, 'Capture band between grid and legal bar.'),
      componentSlot('legal', [], false, 'Bottom bar: copyright, legal, status links.'),
    ],
    contentRules: [
      'Include a legal bar with copyright and privacy/terms links on public pages.',
      'Keep column titles short (1-3 words) and links descriptive.',
    ],
    responsive: 'Grid stacks to 1-2 columns on small screens; newsletter and legal bars go full width.',
    accessibility: [
      { feature: 'Landmark', requirement: 'Renders a contentinfo landmark.' },
      { feature: 'Links', requirement: 'External links get target=_blank + rel=noopener noreferrer.' },
    ],
    example: '<SiteFooter brand={<Logo />} columns={footerColumns} legal={<Copyright />} linkComponent={Link} />',
  },
  {
    schemaVersion: 1,
    id: 'app-shell',
    name: 'App shell',
    description:
      'Application frame with sectioned sidebar, sticky header and scrolling main; the sidebar becomes a drawer on small screens. Wraps entire authenticated/app pages.',
    component: 'app-shell',
    category: 'app',
    slots: [
      componentSlot('sidebar', [], true, 'Sidebar content (nav sections).'),
      componentSlot('header', [], true, 'Header content.'),
      list('sections', true, 'Sidebar nav sections.'),
      componentSlot('footer', [], false, 'Optional sidebar footer.'),
      { name: 'children', kind: 'richtext', required: true, description: 'Page content rendered in the scrolling main region.' },
    ],
    responsive: 'Sidebar collapses to a left drawer below the mobile breakpoint.',
    accessibility: [
      { feature: 'Landmarks', requirement: 'Provides complementary navigation and main landmarks.' },
      { feature: 'Keyboard', requirement: 'Drawer is keyboard operable with focus management.' },
    ],
    example: '<AppShell sidebar={<Sidebar />} header={<TopBar />} sections={sections}>...</AppShell>',
  },
  {
    schemaVersion: 1,
    id: 'page-header',
    name: 'Page header',
    description:
      'Standard page heading: optional breadcrumbs, level-1 title, description, right-aligned actions and a sub-row slot.',
    component: 'page-header',
    category: 'app',
    slots: [
      text('title', true, 'Page title — the page\'s single h1.'),
      text('description', false, 'Supporting line under the title.'),
      text('subtitle', false, 'Secondary line.'),
      componentSlot('breadcrumbs', ['breadcrumb'], false, 'Breadcrumb trail above the title.'),
      componentSlot('actions', ['button', 'button-group'], false, 'Right-aligned actions.'),
    ],
    headingLevel: 1,
    contentRules: ['Exactly one page-header (or other h1 block) per page.'],
    responsive: 'Actions wrap below the title on narrow screens.',
    accessibility: [
      { feature: 'Heading', requirement: 'Title renders as the page\'s h1 (as="h1" default for level 1).' },
      { feature: 'Breadcrumbs', requirement: 'Breadcrumb trail exposes aria-label="Breadcrumb".' },
    ],
    example: '<PageHeader title="Invoices" description="All billing documents" actions={<Button>New invoice</Button>} />',
  },
  {
    schemaVersion: 1,
    id: 'section-heading',
    name: 'Section heading',
    description:
      'Section heading block: eyebrow, title (level 2-4), description and actions, with left/center alignment and three sizes.',
    component: 'section-heading',
    category: 'content',
    slots: [
      text('title', true, 'Section title.'),
      text('description', false, 'Supporting copy.'),
      text('eyebrow', false, 'Small label above the title.'),
      componentSlot('actions', ['link', 'button'], false, 'Optional action beside the heading.'),
    ],
    headingLevel: 2,
    contentRules: ['Use level 2 for top-level page sections; descend only through real nesting.'],
    responsive: 'Centers or left-aligns responsively; actions move under the title on small screens.',
    accessibility: [
      { feature: 'Heading order', requirement: 'level prop controls the rendered h2-h4; keep document order monotonic.' },
    ],
    example: '<SectionHeading eyebrow="Features" title="Everything you need" description="One line of context" />',
  },
  {
    schemaVersion: 1,
    id: 'hero',
    name: 'Hero',
    description:
      'Responsive marketing hero with badge, eyebrow, headline, copy, actions and an optional media slot.',
    component: 'hero',
    composes: ['button', 'badge', 'image'],
    category: 'marketing',
    slots: [
      text('title', true, 'Headline — typically the page\'s h1 on landing pages.'),
      text('description', false, 'Supporting copy under the headline.'),
      text('eyebrow', false, 'Small label above the title.'),
      componentSlot('badge', ['badge'], false, 'Badge beside the eyebrow/title.'),
      componentSlot('actions', ['button', 'button-group', 'link'], false, 'Primary/secondary CTAs.'),
      image('media', true, 'Hero image/illustration; reserves its aspect ratio.'),
    ],
    headingLevel: 1,
    contentRules: [
      'On landing pages the hero title is the single h1; set level={2} when a page-header already owns the h1.',
      'One primary action max; secondary actions stay visually quieter.',
    ],
    responsive: 'Media stacks below copy on small screens; size="lg" is for top-of-page heroes only.',
    accessibility: [
      { feature: 'Heading', requirement: 'level prop picks h1 vs h2; never two h1s on a page.' },
      { feature: 'Alt text', requirement: 'media requires meaningful alt or alt="" for decorative art.' },
      { feature: 'Contrast', requirement: 'Text-over-media variants must keep 4.5:1 contrast.' },
    ],
    example: '<Hero title="Ship faster" description="..." actions={<Button>Start free</Button>} media={{ src: "/hero.png", alt: "Dashboard preview" }} />',
  },
  {
    schemaVersion: 1,
    id: 'logo-cloud',
    name: 'Logo cloud',
    description:
      'Trust strip for member, customer or partner logos with captions, columns and optional links.',
    component: 'logo-cloud',
    category: 'marketing',
    slots: [
      list('items', true, 'Logos: [{src|logo, alt, href?, caption?}].'),
      text('caption', false, 'Caption above the strip.'),
    ],
    contentRules: ['4-8 logos read best; every logo needs alt text naming the organization.'],
    responsive: 'Columns collapse to a wrapped row on small screens.',
    accessibility: [
      { feature: 'Alt text', requirement: 'Each logo image carries alt text; linked logos keep the link name.' },
      { feature: 'Decorative option', requirement: 'Mark purely decorative repeats alt="" and aria-hidden.' },
    ],
    example: '<LogoCloud items={customers} caption="Trusted by" columns={6} />',
  },
  {
    schemaVersion: 1,
    id: 'feature-grid',
    name: 'Feature grid',
    description:
      'Grid of feature or benefit cards with an icon, title, copy and optional link.',
    component: 'feature-grid',
    composes: ['icon-tile', 'link'],
    category: 'marketing',
    slots: [
      list('features', true, 'Cards: [{icon, title, description, href?}].'),
    ],
    contentRules: [
      '3-6 cards per grid; each card title is a short noun phrase.',
      'Pair with a section-heading block for the section title.',
    ],
    responsive: 'Columns collapse 3→2→1 across breakpoints.',
    accessibility: [
      { feature: 'Headings', requirement: 'Card titles are not page headings; do not fake outline levels.' },
      { feature: 'Links', requirement: 'Card links have descriptive text, not "learn more" alone.' },
    ],
    example: '<SectionHeading title="Features" /><FeatureGrid features={features} columns={3} />',
  },
  {
    schemaVersion: 1,
    id: 'feature-row',
    name: 'Feature row',
    description:
      'Alternating media and copy row for mid-page feature sections.',
    component: 'feature-row',
    composes: ['image', 'button'],
    category: 'marketing',
    slots: [
      text('title', true, 'Feature title — renders at headingLevel (default h2).'),
      text('description', false, 'Feature copy.'),
      text('eyebrow', false, 'Small label above the title.'),
      componentSlot('actions', ['button', 'link'], false, 'Optional CTA.'),
      image('media', true, 'Feature visual; alternates sides via mediaPosition.'),
    ],
    headingLevel: 2,
    contentRules: ['Use 1-3 rows per page; each row should add a distinct benefit.'],
    responsive: 'Media and copy stack on small screens; mediaPosition alternates for rhythm.',
    accessibility: [
      { feature: 'Alt text', requirement: 'media requires alt text describing the visual.' },
      { feature: 'Heading order', requirement: 'Keep level monotonic with the page outline.' },
    ],
    example: '<FeatureRow title="Realtime sync" description="..." media={{ src: "/sync.png", alt: "Sync diagram" }} actions={<Link href="/docs">Docs</Link>} />',
  },
  {
    schemaVersion: 1,
    id: 'stat-band',
    name: 'Stat band',
    description:
      'Semantic description list of headline stats with labels, optional hints and column presets.',
    component: 'stat-band',
    category: 'marketing',
    slots: [
      list('items', true, 'Stats: [{value, label, hint?}].'),
    ],
    contentRules: [
      'Use real, current numbers only — never placeholder stats.',
      '3-4 stats read best; values should be short ("10k+", "99.9%").',
    ],
    responsive: 'Columns collapse to a stacked list on small screens.',
    accessibility: [
      { feature: 'Semantics', requirement: 'Renders a description list so value/label pairs stay associated.' },
    ],
    example: '<StatBand items={[{ value: "10k+", label: "Teams" }, { value: "99.9%", label: "Uptime" }]} columns={4} />',
  },
  {
    schemaVersion: 1,
    id: 'testimonial',
    name: 'Testimonial',
    description:
      'Semantic written testimonial with quote, person, role, company, avatar and logo slots.',
    component: 'testimonial',
    category: 'marketing',
    slots: [
      text('quote', true, 'The testimonial quote.'),
      text('name', true, 'Person name.'),
      text('role', false, 'Role/title.'),
      text('company', false, 'Company or product.'),
      image('avatar', false, 'Headshot; alt should name the person.'),
      image('logo', false, 'Company logo; alt names the company.'),
    ],
    contentRules: [
      'Use real quotes with permission; never fabricate testimonials.',
      'Attribute every quote to a real person and company.',
    ],
    responsive: 'Card variant stacks avatar above quote on small screens.',
    accessibility: [
      { feature: 'Semantics', requirement: 'Quote uses blockquote/figure semantics with visible attribution.' },
      { feature: 'Alt text', requirement: 'avatar alt names the person; logo alt names the company.' },
    ],
    example: '<Testimonial quote="It cut our setup time in half." name="Ada Lovelace" role="CTO" company="Analytical Engines" />',
  },
  {
    schemaVersion: 1,
    id: 'process-steps',
    name: 'Process steps',
    description:
      'Ordered process cards with derived step numbers or custom icons.',
    component: 'process-steps',
    category: 'marketing',
    slots: [
      list('steps', true, 'Steps: [{title, description, icon?}].'),
    ],
    headingLevel: 2,
    contentRules: ['3-5 steps; each step is one action the user takes.'],
    responsive: 'Columns collapse to a vertical timeline on small screens.',
    accessibility: [
      { feature: 'Order', requirement: 'Renders an ordered structure; step numbers are derived, not decorative.' },
      { feature: 'Headings', requirement: 'headingLevel prop sets the section heading level.' },
    ],
    example: '<ProcessSteps steps={[{ title: "Connect", description: "Link your data" }, { title: "Configure", description: "Pick a template" }]} />',
  },
  {
    schemaVersion: 1,
    id: 'pricing-table',
    name: 'Pricing table',
    description:
      'Pricing tier cards with monthly/annual toggle, highlight badge and feature lists.',
    component: 'pricing-table',
    category: 'marketing',
    slots: [
      list('tiers', true, 'Tiers: [{name, price, period?, features[], cta, highlighted?}].'),
      text('billingLabel', false, 'Label for the billing toggle.'),
    ],
    contentRules: [
      '3-4 tiers max; mark at most one tier highlighted.',
      'Every tier needs a CTA with a real destination.',
    ],
    responsive: 'Tiers stack vertically on small screens; toggle stays reachable.',
    accessibility: [
      { feature: 'Toggle', requirement: 'Billing toggle exposes pressed state and keyboard control.' },
      { feature: 'Prices', requirement: 'Price changes announce via aria-live or visible period text.' },
    ],
    example: '<PricingTable tiers={tiers} billing="monthly" billingLabel="Monthly" linkComponent={Link} />',
  },
  {
    schemaVersion: 1,
    id: 'comparison-table',
    name: 'Comparison table',
    description:
      'Marketing comparison table with check/dash boolean cells, a highlighted column and responsive overflow.',
    component: 'comparison-table',
    category: 'marketing',
    slots: [
      list('columns', true, 'Compared plans/options.'),
      list('rows', true, 'Feature rows: [{label, values: boolean[]|string[] }].'),
      text('caption', false, 'Accessible table caption.'),
      text('featureLabel', false, 'Label for the feature column.'),
    ],
    contentRules: [
      'Keep rows scannable (under ~12); group long comparisons.',
      'Always provide a caption describing what is compared.',
    ],
    responsive: 'Scrolls horizontally on small screens with the feature column pinned.',
    accessibility: [
      { feature: 'Table semantics', requirement: 'Real table markup with caption and column headers.' },
      { feature: 'Boolean cells', requirement: 'Check/dash cells carry sr-only yes/no text.' },
    ],
    example: '<ComparisonTable columns={["Free","Pro"]} rows={rows} caption="Plan comparison" />',
  },
  {
    schemaVersion: 1,
    id: 'cta-section',
    name: 'CTA section',
    description:
      'Full-width conversion band with eyebrow, headline, supporting copy and actions.',
    component: 'cta-section',
    composes: ['button'],
    category: 'marketing',
    slots: [
      text('title', true, 'Call-to-action headline — renders at h2.'),
      text('description', false, 'Supporting copy.'),
      text('eyebrow', false, 'Small label above the title.'),
      componentSlot('actions', ['button', 'button-group'], false, 'CTA buttons.'),
    ],
    headingLevel: 2,
    contentRules: ['One CTA section per page; repeat the primary conversion goal.'],
    responsive: 'Stacks copy above actions on small screens.',
    accessibility: [
      { feature: 'Heading', requirement: 'Title renders as h2 within the page outline.' },
      { feature: 'Contrast', requirement: 'tone="inverse"/"brand" variants keep button contrast.' },
    ],
    example: '<CtaSection eyebrow="Get started" title="Start free today" actions={<Button size="lg">Sign up</Button>} />',
  },
  {
    schemaVersion: 1,
    id: 'newsletter',
    name: 'Newsletter',
    description:
      'Email capture block with inline or stacked layout, pending state, success and failure feedback.',
    component: 'newsletter',
    category: 'marketing',
    slots: [
      text('title', true, 'Capture headline — renders at level (default h2).'),
      text('description', false, 'What subscribers get.'),
      text('placeholder', false, 'Input placeholder (default "you@example.com").'),
      text('buttonLabel', false, 'Submit label (default "Subscribe").'),
      componentSlot('consent', [], false, 'Consent checkbox/link slot.'),
    ],
    headingLevel: 2,
    contentRules: [
      'Say what the subscriber receives and how often.',
      'Provide a consent slot where privacy rules require it.',
    ],
    responsive: 'layout="stacked" on narrow contexts; inline keeps input+button on one row.',
    accessibility: [
      { feature: 'Form', requirement: 'Input has a visible or aria label; errors use role=alert.' },
      { feature: 'Feedback', requirement: 'Success/failure messages are announced, not just visual.' },
    ],
    example: '<Newsletter title="Release notes" description="One email per release." onSubmit={subscribe} />',
  },
  {
    schemaVersion: 1,
    id: 'prose',
    name: 'Prose',
    description:
      'Self-contained long-form typography for rendered markdown/MDX: headings, links, lists, code, tables, quotes and figures.',
    component: 'prose',
    category: 'content',
    slots: [
      { name: 'content', kind: 'richtext', required: true, description: 'Rendered markdown/MDX body.' },
    ],
    contentRules: [
      'Article bodies own their h2/h3 outline; the page supplies exactly one h1 above.',
      'Images inside prose need alt text; decorative images use alt="".',
    ],
    responsive: 'Measure capped for readability; tables scroll on small screens.',
    accessibility: [
      { feature: 'Headings', requirement: 'Markdown heading levels must not skip (h2→h4 without h3).' },
      { feature: 'Alt text', requirement: 'Every content image carries alt text.' },
      { feature: 'Links', requirement: 'Link text is descriptive; no bare "click here".' },
    ],
    example: '<Prose>{markdownContent}</Prose>',
  },
  {
    schemaVersion: 1,
    id: 'article-card',
    name: 'Article card',
    description:
      'Linked article or resource card with media, eyebrow, title, summary and metadata.',
    component: 'article-card',
    category: 'content',
    slots: [
      text('title', true, 'Card title.'),
      text('description', false, 'Summary excerpt.'),
      text('href', true, 'Destination.'),
      text('eyebrow', false, 'Category/kicker label.'),
      image('media', true, 'Cover image; alt describes the article.'),
      text('meta', false, 'Date/reading-time metadata.'),
    ],
    headingLevel: 3,
    contentRules: ['Card titles summarize the destination; avoid clickbait.'],
    responsive: 'Cards stack in a responsive grid.',
    accessibility: [
      { feature: 'Link name', requirement: 'Whole card links; accessible name includes the title.' },
      { feature: 'Alt text', requirement: 'media alt describes the article topic, not "image".' },
    ],
    example: '<ArticleCard title="Getting started" href="/docs/start" media={{ src: "/cover.png", alt: "Getting started guide" }} />',
  },
  {
    schemaVersion: 1,
    id: 'auth-layout',
    name: 'Auth layout',
    description:
      'Authentication surface with a centered card or a split form/aside layout, plus brand, title, footer and size presets.',
    component: 'auth-layout',
    category: 'app',
    slots: [
      text('title', true, 'Screen title (sign in / sign up).'),
      text('description', false, 'Supporting line.'),
      componentSlot('brand', [], false, 'Logo/wordmark slot.'),
      componentSlot('logo', [], false, 'Logo variant.'),
      componentSlot('footer', [], false, 'Footer links under the card.'),
      componentSlot('aside', [], false, 'Split-layout aside content.'),
      { name: 'children', kind: 'richtext', required: true, description: 'The auth form (FormLayout + fields).' },
    ],
    contentRules: [
      'One auth surface per page; do not stack multiple forms.',
      'Forms inside need labelled fields and an error summary (form-error-summary).',
    ],
    responsive: 'variant="split" collapses to centered card on small screens.',
    accessibility: [
      { feature: 'Landmark', requirement: 'Main landmark wraps the form; heading order stays h1→h2.' },
      { feature: 'Labels', requirement: 'Every field has a visible label; errors are announced.' },
    ],
    example: '<AuthLayout title="Sign in" brand={<Logo />} footer={<LegalLinks />}>...</AuthLayout>',
  },
];

const blockById = new Map(BLOCKS.map((block) => [block.id, block]));

export function getBlock(id: string): BlockManifest | undefined {
  return blockById.get(id);
}

export function listBlocks(): BlockManifest[] {
  return BLOCKS;
}
