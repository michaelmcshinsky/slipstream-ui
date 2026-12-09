import type * as React from 'react';

/** A destination rendered through a plain anchor by default. */
export type LinkContent = {
  label: string;
  href: string;
  /** Opens in a new tab with rel="noreferrer noopener". */
  external?: boolean;
};

export type ImageContent = {
  src: string;
  /** Required. Use "" only when the image is decorative. */
  alt: string;
};

export type SeoContent = {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
};

export type NavItemContent = LinkContent & {
  /** Optional description used by grouped navigation. */
  description?: string;
};

export type FooterColumnContent = {
  title: string;
  links: LinkContent[];
};

export type PageChrome = {
  brand: {
    label: string;
    href: string;
  };
  nav: NavItemContent[];
  actions?: LinkContent[];
  footer: {
    tagline?: string;
    columns: FooterColumnContent[];
    legal?: string;
    social?: LinkContent[];
  };
};

export type TemplateId =
  | 'landing'
  | 'industry-hub'
  | 'resource-hub'
  | 'article'
  | 'directory'
  | 'profile'
  | 'trends'
  | 'lead-form'
  | 'calculator'
  | 'pricing'
  | 'careers';

export type HeroSection = {
  kind: 'hero';
  title: string;
  eyebrow?: string;
  description?: string;
  actions?: LinkContent[];
  media?: ImageContent;
  align?: 'left' | 'center';
  variant?: 'split' | 'centered' | 'stacked';
  level?: 1 | 2;
};

export type PageHeaderSection = {
  kind: 'page-header';
  title: string;
  eyebrow?: string;
  description?: string;
  breadcrumbs?: LinkContent[];
  actions?: LinkContent[];
  size?: 'sm' | 'md' | 'lg' | 'hero';
  align?: 'left' | 'center';
};

export type FeatureItemContent = {
  title: string;
  description?: string;
  href?: string;
  actionLabel?: string;
};

export type FeaturesSection = {
  kind: 'features';
  title?: string;
  description?: string;
  columns?: 2 | 3 | 4;
  items: FeatureItemContent[];
  tone?: 'default' | 'muted';
};

export type StatItemContent = {
  value: string;
  label: string;
  hint?: string;
};

export type StatsSection = {
  kind: 'stats';
  title?: string;
  items: StatItemContent[];
  columns?: 2 | 3 | 4;
};

export type ArticleCardContent = {
  title: string;
  href: string;
  description?: string;
  eyebrow?: string;
  meta?: string;
  media?: ImageContent;
};

export type EntityCardContent = {
  name: string;
  entityType: string;
  href: string;
  location?: string;
  description?: string;
  tags?: string[];
  stats?: { label: string; value: string }[];
};

export type TeamMemberContent = {
  name: string;
  role?: string;
  bio?: string;
  href?: string;
  avatarSrc?: string;
};

export type DocumentCardContent = {
  name: string;
  fileType: string;
  size?: string;
  updatedAt?: string;
  status?: 'available' | 'restricted' | 'pending';
};

export type ArticleCardsSection = {
  kind: 'cards';
  variant: 'article';
  title: string;
  description?: string;
  items: ArticleCardContent[];
  columns?: 2 | 3 | 4;
};

export type EntityCardsSection = {
  kind: 'cards';
  variant: 'entity';
  title: string;
  description?: string;
  items: EntityCardContent[];
  columns?: 2 | 3;
};

export type TeamCardsSection = {
  kind: 'cards';
  variant: 'team';
  title: string;
  description?: string;
  items: TeamMemberContent[];
  columns?: 2 | 3 | 4;
};

export type DocumentCardsSection = {
  kind: 'cards';
  variant: 'document';
  title: string;
  description?: string;
  items: DocumentCardContent[];
  columns?: 2 | 3;
};

export type CardsSection =
  | ArticleCardsSection
  | EntityCardsSection
  | TeamCardsSection
  | DocumentCardsSection;

export type ProseBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'quote'; text: string; cite?: string };

export type ProseSection = {
  kind: 'prose';
  title?: string;
  blocks: ProseBlock[];
  width?: 'sm' | 'md';
};

export type TestimonialSection = {
  kind: 'testimonial';
  quote: string;
  name: string;
  role?: string;
  company?: string;
  variant?: 'card' | 'plain';
};

export type PricingTierContent = {
  name: string;
  description?: string;
  monthlyPrice?: string;
  annualPrice?: string;
  priceSuffix?: string;
  features: string[];
  highlight?: boolean;
  highlightLabel?: string;
  cta?: LinkContent;
};

export type PricingSection = {
  kind: 'pricing';
  title: string;
  description?: string;
  tiers: PricingTierContent[];
  billing?: 'auto' | 'monthly' | 'annual';
};

export type FaqSection = {
  kind: 'faq';
  title?: string;
  description?: string;
  items: { id?: string; question: string; answer: string }[];
};

export type CtaSection = {
  kind: 'cta';
  title: string;
  eyebrow?: string;
  description?: string;
  actions: LinkContent[];
  tone?: 'default' | 'muted' | 'brand' | 'inverse';
};

export type NewsletterSection = {
  kind: 'newsletter';
  title: string;
  description?: string;
  placeholder?: string;
  buttonLabel?: string;
  successMessage?: string;
  errorMessage?: string;
  layout?: 'inline' | 'stacked';
};

export type ContactSection = {
  kind: 'contact';
  title?: string;
  items: { label: string; value: string; href?: string }[];
  columns?: 2 | 3;
};

export type FormFieldContent = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'url' | 'textarea';
  required?: boolean;
  placeholder?: string;
  hint?: string;
  half?: boolean;
};

export type FormSection = {
  kind: 'form';
  title?: string;
  description?: string;
  submitLabel: string;
  fields: FormFieldContent[];
  action?: string;
  method?: 'get' | 'post';
  successNote?: string;
};

export type CalculatorInputContent = {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  /** Amount added to the estimate per unit of this input. */
  unitAmount: number;
  format?: 'number' | 'currency' | 'percent';
};

export type CalculatorFormula =
  | { kind: 'sum' }
  | {
      kind: 'annual-labor-cost';
      /** Input id that supplies the number of people. */
      peopleInput: string;
      /** Input id that supplies hours per person per week. */
      hoursInput: string;
      /** Input id that supplies the loaded hourly cost. */
      costInput: string;
      /** Default 52. */
      weeksPerYear?: number;
    };

export type CalculatorSection = {
  kind: 'calculator';
  title: string;
  description?: string;
  inputs: CalculatorInputContent[];
  currency: string;
  locale?: string;
  resultLabel: string;
  resultDescription?: string;
  assumptions?: string[];
  /** Defaults to a plain weighted sum of `value * unitAmount`. */
  formula?: CalculatorFormula;
};

export type ChartSeriesContent = {
  key: string;
  label: string;
};

export type ChartSection = {
  kind: 'chart';
  type: 'line' | 'bar';
  title: string;
  description?: string;
  xKey: string;
  data: Record<string, string | number | null>[];
  series: ChartSeriesContent[];
  format?: 'number' | 'currency' | 'percent';
  currency?: string;
  locale?: string;
};

export type DataTableSection = {
  kind: 'table';
  caption: string;
  columns: { key: string; label: string; align?: 'left' | 'center' | 'right' }[];
  rows: Record<string, string | number>[];
  emptyMessage?: string;
};

export type DashboardSection = {
  kind: 'dashboard';
  sidebarLabel?: string;
  nav: { label: string; href: string; active?: boolean; badge?: string }[];
  title: string;
  description?: string;
  actions?: LinkContent[];
  metrics: {
    label: string;
    value: string | number;
    delta?: string;
    trend?: 'up' | 'down' | 'flat';
    tone?: 'default' | 'success' | 'warning' | 'destructive';
  }[];
  chart?: ChartSection;
  table?: DataTableSection;
};

export type PageSection =
  | HeroSection
  | PageHeaderSection
  | FeaturesSection
  | StatsSection
  | CardsSection
  | ProseSection
  | TestimonialSection
  | PricingSection
  | FaqSection
  | CtaSection
  | NewsletterSection
  | ContactSection
  | FormSection
  | CalculatorSection
  | ChartSection
  | DataTableSection
  | DashboardSection;

export type PageContent<T extends TemplateId = TemplateId> = {
  template: T;
  seo: SeoContent;
  /** Marketing/auth chrome. Omit for app pages that own their shell. */
  chrome?: PageChrome;
  sections: PageSection[];
};

export type TemplateContent<T extends TemplateId> = PageContent<T>;

/** Props shared by every named template renderer. */
export type TemplateProps<T extends TemplateId> = {
  content: TemplateContent<T>;
  className?: string;
  /** Optional router link element for in-content links. */
  linkComponent?: React.ElementType;
  /** Destination prop on linkComponent. */
  linkHrefProp?: 'href' | 'to';
  /** Called by the newsletter section with the submitted email. */
  onSubscribe?: (email: string) => void | Promise<void>;
};
