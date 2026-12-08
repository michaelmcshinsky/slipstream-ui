/**
 * PAGE_RECIPE — ordered page templates that compose BLOCK_MANIFESTs and
 * component manifests into complete pages (landing, dashboard, directory,
 * content hub, lead form, article, pricing, auth).
 *
 * A recipe is a plan, not code: each section names a block or component id
 * plus optional prop guidance. `validate_page` checks a page spec against
 * the recipe (required sections present) and against the block manifests
 * (slots, headings, alt text, SEO).
 *
 * Keep this module dependency-free like blocks.ts.
 */

export type PageRecipeSection = {
  /** Block manifest id (see blocks.ts) or component manifest id. */
  id: string;
  /** Explicit kind; auto-detected against blocks first when omitted. */
  kind?: 'block' | 'component';
  required?: boolean;
  /** Why this section is here / what it must contain. */
  notes?: string;
};

export type PageRecipe = {
  schemaVersion: 1;
  id: string;
  name: string;
  description: string;
  /** Who the page is for and what it must achieve. */
  goal: string;
  sections: PageRecipeSection[];
  /** SEO guidance enforced by validate_page (title/description required). */
  seo: {
    titleGuidance: string;
    descriptionGuidance: string;
  };
  /** Expected heading-level outline, e.g. [1, 2, 2, 3]. */
  headingOutline?: number[];
  notes?: string[];
};

export const PAGE_RECIPES: PageRecipe[] = [
  {
    schemaVersion: 1,
    id: 'landing',
    name: 'Landing page',
    description:
      'Marketing landing page: hero with a single h1, trust signals, feature proof, social proof, pricing teaser, one CTA band and a capture footer.',
    goal: 'Convert a first-time visitor into a signup or demo request.',
    sections: [
      { id: 'site-header', kind: 'block', required: true },
      { id: 'hero', kind: 'block', required: true, notes: 'The hero title is the page\'s only h1.' },
      { id: 'logo-cloud', kind: 'block', notes: 'Optional on early products; skip rather than fabricate logos.' },
      { id: 'feature-grid', kind: 'block', required: true, notes: 'Pair with a section-heading block.' },
      { id: 'stat-band', kind: 'block', notes: 'Only with real numbers.' },
      { id: 'section-heading', kind: 'block', notes: 'Optional h2 introducing the feature grid.' },
      { id: 'testimonial', kind: 'block', notes: 'Repeat 1-3x or use a carousel; real quotes only.' },
      { id: 'pricing-table', kind: 'block', notes: 'Optional teaser; full pricing lives on /pricing.' },
      { id: 'cta-section', kind: 'block', required: true },
      { id: 'newsletter', kind: 'block', notes: 'Optional capture alternative to the CTA.' },
      { id: 'site-footer', kind: 'block', required: true },
    ],
    seo: {
      titleGuidance: 'Primary keyword + brand, under 60 chars.',
      descriptionGuidance: 'Value proposition + CTA, 120-160 chars.',
    },
    headingOutline: [1, 2, 2, 2, 2, 2],
    notes: [
      'Exactly one h1 — the hero title.',
      'Every section after the hero opens at h2.',
    ],
  },
  {
    schemaVersion: 1,
    id: 'dashboard',
    name: 'Dashboard',
    description:
      'Authenticated app home inside an app shell: page header with actions, KPI row, primary data table and supporting panels.',
    goal: 'Give a returning user an at-a-glance operational overview.',
    sections: [
      { id: 'app-shell', kind: 'block', required: true, notes: 'Wraps the whole page; sidebar + header live inside it.' },
      { id: 'page-header', kind: 'block', required: true, notes: 'Owns the single h1 and page-level actions.' },
      { id: 'metric-card', kind: 'component', required: true, notes: 'Repeat 3-4x in a grid row.' },
      { id: 'filter-bar', kind: 'component', notes: 'When the table below is filterable.' },
      { id: 'data-table', kind: 'component', required: true },
    ],
    seo: {
      titleGuidance: 'App pages still need a title ("Dashboard — AppName"); description can be short.',
      descriptionGuidance: 'One line describing the workspace.',
    },
    headingOutline: [1, 2],
    notes: [
      'No marketing chrome (site-header/site-footer/newsletter) inside app pages.',
      'The app-shell provides landmarks; do not add a second nav landmark.',
    ],
  },
  {
    schemaVersion: 1,
    id: 'directory',
    name: 'Directory / listing',
    description:
      'Searchable index of items (companies, events, resources): header, filterable results grid or table, pagination and footer.',
    goal: 'Help visitors find and compare a specific item quickly.',
    sections: [
      { id: 'site-header', kind: 'block', required: true },
      { id: 'page-header', kind: 'block', required: true, notes: 'h1 names the directory; description sets expectations.' },
      { id: 'filter-bar', kind: 'component', notes: 'Search + facet filters bound to URL params.' },
      { id: 'section-heading', kind: 'block', notes: 'Optional h2 labeling the results region.' },
      { id: 'article-card', kind: 'block', notes: 'Repeat per result in a grid, or use data-table for dense data.' },
      { id: 'pagination', kind: 'component', notes: 'When results exceed one page.' },
      { id: 'empty-state', kind: 'component', notes: 'Required zero-result state with a reset action.' },
      { id: 'site-footer', kind: 'block', required: true },
    ],
    seo: {
      titleGuidance: 'Directory name + location/niche if relevant.',
      descriptionGuidance: 'What is listed and how to filter it.',
    },
    headingOutline: [1, 2, 3],
    notes: [
      'Result cards render at h3 under the page h1 — keep that level.',
      'Filters must work without JavaScript (GET form) or degrade gracefully.',
    ],
  },
  {
    schemaVersion: 1,
    id: 'content-hub',
    name: 'Content hub',
    description:
      'Index of articles/resources: header, featured or recent content grid, topic navigation and newsletter capture.',
    goal: 'Surface the best content and convert readers into subscribers.',
    sections: [
      { id: 'site-header', kind: 'block', required: true },
      { id: 'page-header', kind: 'block', required: true },
      { id: 'section-heading', kind: 'block', notes: 'Optional h2 above the latest grid.' },
      { id: 'article-card', kind: 'block', required: true, notes: 'Grid of latest/featured pieces; repeat per article.' },
      { id: 'link-tabs', kind: 'component', notes: 'Optional topic filter as real links.' },
      { id: 'newsletter', kind: 'block', notes: 'Capture band before the footer.' },
      { id: 'site-footer', kind: 'block', required: true },
    ],
    seo: {
      titleGuidance: 'Hub name ("Blog", "Resources", "Guides").',
      descriptionGuidance: 'What the hub covers and update cadence.',
    },
    headingOutline: [1, 2, 3],
    notes: ['Card titles summarize destinations; metadata shows date/reading time.'],
  },
  {
    schemaVersion: 1,
    id: 'lead-form',
    name: 'Lead form / contact',
    description:
      'Single-goal conversion page: headline, one focused form with inline validation, trust copy and a quiet footer.',
    goal: 'Collect one specific piece of information (demo request, contact, quote).',
    sections: [
      { id: 'site-header', kind: 'block', required: true },
      { id: 'hero', kind: 'block', required: true, notes: 'The hero title is the page\'s h1.' },
      { id: 'form', kind: 'component', required: true, notes: 'Wrap fields in FormLayout/FormField; include form-error-summary.' },
      { id: 'input', kind: 'component', notes: 'Repeat per field; every input needs a label.' },
      { id: 'button', kind: 'component', required: true, notes: 'Single submit with loading state.' },
      { id: 'contact-strip', kind: 'component', notes: 'Optional alternate contact paths.' },
      { id: 'site-footer', kind: 'block', required: true },
    ],
    seo: {
      titleGuidance: 'The ask ("Request a demo", "Contact sales").',
      descriptionGuidance: 'What happens after submitting and response time.',
    },
    headingOutline: [1, 2],
    notes: [
      'One form per page; do not split the goal across tabs.',
      'Errors surface in a focusable summary linked to fields.',
    ],
  },
  {
    schemaVersion: 1,
    id: 'article',
    name: 'Article / long-form',
    description:
      'Readable long-form page: title block, prose body, related content and newsletter capture.',
    goal: 'Deliver one piece of content clearly and route readers onward.',
    sections: [
      { id: 'site-header', kind: 'block', required: true },
      { id: 'page-header', kind: 'block', required: true, notes: 'Article title is the h1; meta (date/author) goes in description or a meta slot.' },
      { id: 'prose', kind: 'block', required: true, notes: 'Body owns h2/h3 outline; no skipped levels.' },
      { id: 'section-heading', kind: 'block', notes: 'Optional h2 labeling the related-reading grid.' },
      { id: 'article-card', kind: 'block', notes: 'Related-reading cards at the end.' },
      { id: 'newsletter', kind: 'block', notes: 'Optional subscribe band.' },
      { id: 'site-footer', kind: 'block', required: true },
    ],
    seo: {
      titleGuidance: 'Article title, under 60 chars.',
      descriptionGuidance: 'Article summary, 120-160 chars — this is the meta description.',
    },
    headingOutline: [1, 2, 3],
    notes: [
      'Prose owns the h2/h3 outline; the page supplies exactly one h1.',
      'Every content image needs alt text.',
    ],
  },
  {
    schemaVersion: 1,
    id: 'pricing',
    name: 'Pricing',
    description:
      'Plan comparison page: hero, tier table, feature-by-plan matrix, FAQ and a closing CTA.',
    goal: 'Let a visitor pick a plan and start a trial or talk to sales.',
    sections: [
      { id: 'site-header', kind: 'block', required: true },
      { id: 'hero', kind: 'block', required: true, notes: 'h1 states the pricing promise; level stays 1.' },
      { id: 'pricing-table', kind: 'block', required: true },
      { id: 'comparison-table', kind: 'block', notes: 'Deep feature matrix when tiers need it.' },
      { id: 'section-heading', kind: 'block', notes: 'Optional h2 labeling the FAQ.' },
      { id: 'accordion', kind: 'component', notes: 'FAQ section; each question is a labelled disclosure.' },
      { id: 'cta-section', kind: 'block', required: true, notes: 'Final conversion band ("questions? talk to sales").' },
      { id: 'site-footer', kind: 'block', required: true },
    ],
    seo: {
      titleGuidance: '"Pricing" + brand; include "plans" or "cost" if natural.',
      descriptionGuidance: 'Plan range + who it is for.',
    },
    headingOutline: [1, 2, 2, 2],
    notes: [
      'Prices must be real and current; billing toggle defaults to monthly.',
      'At most one highlighted tier.',
    ],
  },
  {
    schemaVersion: 1,
    id: 'auth',
    name: 'Auth (sign in / sign up)',
    description:
      'Single-purpose authentication page: brand, one form card, helper links and legal footer.',
    goal: 'Let a user authenticate with minimal distraction.',
    sections: [
      { id: 'auth-layout', kind: 'block', required: true, notes: 'Owns the surface; centered or split variant.' },
      { id: 'form', kind: 'component', required: true, notes: 'Fields inside FormLayout; label every input.' },
      { id: 'input', kind: 'component', notes: 'Email/password fields with autocomplete attributes.' },
      { id: 'password-input', kind: 'component', notes: 'For password fields.' },
      { id: 'button', kind: 'component', required: true, notes: 'Submit with loading state.' },
      { id: 'form-error-summary', kind: 'component', notes: 'On failed submit, focusable role=alert summary.' },
      { id: 'link', kind: 'component', notes: 'Mode-switch and recovery links (forgot password, sign up).' },
    ],
    seo: {
      titleGuidance: '"Sign in" or "Create account" + brand.',
      descriptionGuidance: 'Short; auth pages are usually noindex — set robots accordingly.',
    },
    headingOutline: [1, 2],
    notes: [
      'One auth surface per page; no marketing nav or footer chrome.',
      'Autofocus the first field; errors announced via the summary.',
    ],
  },
];

const recipeById = new Map(PAGE_RECIPES.map((recipe) => [recipe.id, recipe]));

export function getPageRecipe(id: string): PageRecipe | undefined {
  return recipeById.get(id);
}

export function listPageRecipes(): PageRecipe[] {
  return PAGE_RECIPES;
}
