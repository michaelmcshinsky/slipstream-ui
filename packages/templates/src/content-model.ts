import type { PageContent, PageSection, TemplateId } from './types';

export type PageMetadata = {
  title: string;
  description: string;
  alternates?: { canonical: string };
  openGraph: { title: string; description: string; url?: string; images?: string[] };
  twitter: { card: 'summary_large_image'; title: string; description: string; images?: string[] };
};

/**
 * Router-agnostic metadata for Next `generateMetadata`, React Router head
 * managers or Inertia. The renderer never injects head tags itself.
 */
export function buildMetadata(content: Pick<PageContent, 'seo'>): PageMetadata {
  const { title, description, canonical, image } = content.seo;
  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title,
      description,
      ...(canonical ? { url: canonical } : {}),
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

type SectionKind = PageSection['kind'];

export type TemplateRequirement = {
  /** Human-readable purpose of the template. */
  description: string;
  /** Section kinds every page of this template must include. */
  required: SectionKind[];
  /** Section kinds the template supports but does not require. */
  optional: SectionKind[];
};

/**
 * Required/optional section contract per template. Generated docs and the
 * `validateTemplateContent` guard both read this map, so the page docs and
 * the runtime check cannot drift.
 */
export const TEMPLATE_REQUIREMENTS: Record<TemplateId, TemplateRequirement> = {
  landing: {
    description: 'First-touch marketing page with one conversion goal.',
    required: ['hero', 'cta'],
    optional: ['features', 'stats', 'testimonial', 'pricing', 'newsletter', 'faq', 'cards'],
  },
  'industry-hub': {
    description: 'Vertical landing page for one sector with proof and a directory entry point.',
    required: ['page-header', 'features'],
    optional: ['stats', 'testimonial', 'cards', 'cta', 'contact'],
  },
  'resource-hub': {
    description: 'Index of guides, reports or documents for a topic or audience.',
    required: ['page-header', 'cards'],
    optional: ['features', 'newsletter', 'cta', 'stats'],
  },
  article: {
    description: 'Long-form article with one h1 and a prose body.',
    required: ['page-header', 'prose'],
    optional: ['testimonial', 'cards', 'newsletter', 'cta'],
  },
  directory: {
    description: 'Searchable listing of entities or resources.',
    required: ['page-header', 'cards'],
    optional: ['stats', 'cta', 'newsletter', 'contact'],
  },
  profile: {
    description: 'Entity or person profile with narrative, proof and contact paths.',
    required: ['page-header', 'prose'],
    optional: ['stats', 'cards', 'contact', 'cta'],
  },
  trends: {
    description: 'Authenticated dashboard for metrics, charts and a data table.',
    required: ['dashboard'],
    optional: ['page-header'],
  },
  'lead-form': {
    description: 'Single-goal conversion page with one form.',
    required: ['hero', 'form'],
    optional: ['features', 'testimonial', 'contact', 'faq'],
  },
  calculator: {
    description: 'Interactive estimator with typed inputs and a currency result.',
    required: ['page-header', 'calculator'],
    optional: ['prose', 'faq', 'cta', 'contact'],
  },
  pricing: {
    description: 'Plan comparison with tiers, FAQ and a closing CTA.',
    required: ['hero', 'pricing', 'cta'],
    optional: ['faq', 'testimonial', 'stats', 'contact'],
  },
  careers: {
    description: 'Hiring page with culture proof, roles and an application path.',
    required: ['page-header', 'cards'],
    optional: ['features', 'testimonial', 'stats', 'cta', 'contact'],
  },
};

export type TemplateValidation = {
  valid: boolean;
  missing: SectionKind[];
  unsupported: SectionKind[];
};

/**
 * Structural check that a content object matches its template contract.
 * Page visual rendering does not call this; it exists for CMS pipelines,
 * tests and editorial previews that want to fail before publishing.
 */
export function validateTemplateContent(content: PageContent): TemplateValidation {
  const requirement = TEMPLATE_REQUIREMENTS[content.template];
  const kinds = new Set(content.sections.map((section) => section.kind));
  const missing = requirement.required.filter((kind) => !kinds.has(kind));
  const allowed = new Set<SectionKind>([...requirement.required, ...requirement.optional]);
  const unsupported = [...kinds].filter((kind) => !allowed.has(kind));
  return { valid: missing.length === 0 && unsupported.length === 0, missing, unsupported };
}
