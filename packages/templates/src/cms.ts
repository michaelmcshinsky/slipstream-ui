import type {
  CardsSection,
  CtaSection,
  DashboardSection,
  FeaturesSection,
  FormSection,
  HeroSection,
  LinkContent,
  NewsletterSection,
  PageChrome,
  PageContent,
  PageHeaderSection,
  PageSection,
  PricingSection,
  ProseBlock,
  StatsSection,
  TemplateId,
  TestimonialSection,
  ContactSection,
  CalculatorSection,
  ChartSection,
  DataTableSection,
} from './types';

export class CmsMappingError extends Error {
  readonly path: string;

  constructor(path: string, message: string) {
    super(`${path}: ${message}`);
    this.name = 'CmsMappingError';
    this.path = path;
  }
}

type RecordValue = Record<string, unknown>;

function isRecord(value: unknown): value is RecordValue {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function record(value: unknown, path: string): RecordValue {
  if (!isRecord(value)) throw new CmsMappingError(path, 'expected an object');
  return value;
}

function str(value: unknown, path: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new CmsMappingError(path, 'expected a non-empty string');
  }
  return value.trim();
}

function optStr(value: unknown, path: string): string | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value !== 'string') throw new CmsMappingError(path, 'expected a string');
  return value;
}

function arr(value: unknown, path: string): unknown[] {
  if (!Array.isArray(value)) throw new CmsMappingError(path, 'expected an array');
  return value;
}

function template(value: unknown, path: string, fallback: TemplateId): TemplateId {
  if (value === undefined || value === null || value === '') return fallback;
  const id = str(value, path);
  const ids: TemplateId[] = [
    'landing',
    'industry-hub',
    'resource-hub',
    'article',
    'directory',
    'profile',
    'trends',
    'lead-form',
    'calculator',
    'pricing',
    'careers',
  ];
  if (!ids.includes(id as TemplateId)) {
    throw new CmsMappingError(path, `unknown template "${id}"`);
  }
  return id as TemplateId;
}

function link(value: unknown, path: string): LinkContent {
  const raw = record(value, path);
  return {
    label: str(raw.label ?? raw.title ?? raw.name, `${path}.label`),
    href: str(raw.href ?? raw.url ?? raw.link, `${path}.href`),
    ...(raw.external === true ? { external: true } : {}),
  };
}

function links(value: unknown, path: string): LinkContent[] {
  return arr(value, path).map((entry, index) => link(entry, `${path}[${index}]`));
}

function image(value: unknown, path: string): { src: string; alt: string } {
  const raw = record(value, path);
  return {
    src: str(raw.src ?? raw.url, `${path}.src`),
    alt: optStr(raw.alt, `${path}.alt`) ?? '',
  };
}

function chrome(value: unknown, path: string): PageChrome | undefined {
  if (value === undefined || value === null) return undefined;
  const raw = record(value, path);
  const brand = record(raw.brand, `${path}.brand`);
  const footer = record(raw.footer, `${path}.footer`);
  return {
    brand: {
      label: str(brand.label, `${path}.brand.label`),
      href: str(brand.href, `${path}.brand.href`),
    },
    nav: arr(raw.nav, `${path}.nav`).map((entry, index) => {
      const item = record(entry, `${path}.nav[${index}]`);
      return {
        label: str(item.label, `${path}.nav[${index}].label`),
        href: str(item.href, `${path}.nav[${index}].href`),
        ...(optStr(item.description, `${path}.nav[${index}].description`)
          ? { description: optStr(item.description, `${path}.nav[${index}].description`) }
          : {}),
      };
    }),
    ...(raw.actions !== undefined ? { actions: links(raw.actions, `${path}.actions`) } : {}),
    footer: {
      ...(optStr(footer.tagline, `${path}.footer.tagline`)
        ? { tagline: optStr(footer.tagline, `${path}.footer.tagline`) }
        : {}),
      columns: arr(footer.columns, `${path}.footer.columns`).map((entry, index) => {
        const column = record(entry, `${path}.footer.columns[${index}]`);
        return {
          title: str(column.title, `${path}.footer.columns[${index}].title`),
          links: links(column.links, `${path}.footer.columns[${index}].links`),
        };
      }),
      ...(optStr(footer.legal, `${path}.footer.legal`)
        ? { legal: optStr(footer.legal, `${path}.footer.legal`) }
        : {}),
      ...(footer.social !== undefined
        ? { social: links(footer.social, `${path}.footer.social`) }
        : {}),
    },
  };
}

/** Provider section names that do not match the library's kind names. */
const SECTION_ALIASES: Record<string, PageSection['kind']> = {
  feature_grid: 'features',
  featureGrid: 'features',
  pageHeader: 'page-header',
  page_header: 'page-header',
  faq: 'faq',
  cta: 'cta',
  call_to_action: 'cta',
  signup: 'newsletter',
  sign_up: 'newsletter',
  lead_form: 'form',
  leadForm: 'form',
  metric_row: 'stats',
  statBand: 'stats',
  quote: 'testimonial',
  rich_text: 'prose',
  richText: 'prose',
  pricing_table: 'pricing',
  pricingTable: 'pricing',
  contact_strip: 'contact',
  entity_grid: 'cards',
  article_grid: 'cards',
};

function sectionKind(entry: RecordValue): PageSection['kind'] {
  const candidate = entry.kind ?? entry._type ?? entry.component ?? entry.blockType ?? entry.type;
  const name = typeof candidate === 'string' ? candidate : '';
  return (SECTION_ALIASES[name] ?? name) as PageSection['kind'];
}

function mapSection(entry: unknown, path: string): PageSection {
  const raw = record(entry, path);
  const kind = sectionKind(raw);
  switch (kind) {
    case 'hero':
      return {
        kind,
        title: str(raw.title, `${path}.title`),
        ...(optStr(raw.eyebrow, `${path}.eyebrow`) ? { eyebrow: optStr(raw.eyebrow, `${path}.eyebrow`) } : {}),
        ...(optStr(raw.description, `${path}.description`)
          ? { description: optStr(raw.description, `${path}.description`) }
          : {}),
        ...(raw.actions !== undefined ? { actions: links(raw.actions, `${path}.actions`) } : {}),
        ...(raw.media !== undefined ? { media: image(raw.media, `${path}.media`) } : {}),
        ...(raw.align === 'center' ? { align: 'center' as const } : {}),
        ...(raw.variant ? { variant: raw.variant as HeroSection['variant'] } : {}),
        ...(raw.level === 2 ? { level: 2 as const } : {}),
      };
    case 'page-header':
      return {
        kind,
        title: str(raw.title, `${path}.title`),
        ...(optStr(raw.eyebrow, `${path}.eyebrow`) ? { eyebrow: optStr(raw.eyebrow, `${path}.eyebrow`) } : {}),
        ...(optStr(raw.description, `${path}.description`)
          ? { description: optStr(raw.description, `${path}.description`) }
          : {}),
        ...(raw.breadcrumbs !== undefined
          ? { breadcrumbs: links(raw.breadcrumbs, `${path}.breadcrumbs`) }
          : {}),
        ...(raw.actions !== undefined ? { actions: links(raw.actions, `${path}.actions`) } : {}),
        ...(raw.size ? { size: raw.size as PageHeaderSection['size'] } : {}),
        ...(raw.align === 'center' ? { align: 'center' as const } : {}),
      };
    case 'features':
      return {
        kind,
        ...(optStr(raw.title, `${path}.title`) ? { title: optStr(raw.title, `${path}.title`) } : {}),
        ...(optStr(raw.description, `${path}.description`)
          ? { description: optStr(raw.description, `${path}.description`) }
          : {}),
        ...(raw.columns ? { columns: raw.columns as FeaturesSection['columns'] } : {}),
        ...(raw.tone === 'muted' ? { tone: 'muted' as const } : {}),
        items: arr(raw.items ?? raw.features, `${path}.items`).map((item, index) => {
          const feature = record(item, `${path}.items[${index}]`);
          return {
            title: str(feature.title, `${path}.items[${index}].title`),
            ...(optStr(feature.description, `${path}.items[${index}].description`)
              ? { description: optStr(feature.description, `${path}.items[${index}].description`) }
              : {}),
            ...(optStr(feature.href, `${path}.items[${index}].href`)
              ? { href: optStr(feature.href, `${path}.items[${index}].href`) }
              : {}),
            ...(optStr(feature.actionLabel, `${path}.items[${index}].actionLabel`)
              ? { actionLabel: optStr(feature.actionLabel, `${path}.items[${index}].actionLabel`) }
              : {}),
          };
        }),
      };
    case 'stats':
      return {
        kind,
        ...(optStr(raw.title, `${path}.title`) ? { title: optStr(raw.title, `${path}.title`) } : {}),
        ...(raw.columns ? { columns: raw.columns as StatsSection['columns'] } : {}),
        items: arr(raw.items, `${path}.items`).map((item, index) => {
          const stat = record(item, `${path}.items[${index}]`);
          return {
            value: str(stat.value, `${path}.items[${index}].value`),
            label: str(stat.label, `${path}.items[${index}].label`),
            ...(optStr(stat.hint, `${path}.items[${index}].hint`)
              ? { hint: optStr(stat.hint, `${path}.items[${index}].hint`) }
              : {}),
          };
        }),
      };
    case 'cards':
      return mapCards(raw, path);
    case 'prose':
      return {
        kind,
        ...(optStr(raw.title, `${path}.title`) ? { title: optStr(raw.title, `${path}.title`) } : {}),
        ...(raw.width === 'sm' ? { width: 'sm' as const } : {}),
        blocks: mapProseBlocks(raw.blocks ?? raw.body, `${path}.blocks`),
      };
    case 'testimonial':
      return {
        kind,
        quote: str(raw.quote, `${path}.quote`),
        name: str(raw.name ?? raw.author, `${path}.name`),
        ...(optStr(raw.role, `${path}.role`) ? { role: optStr(raw.role, `${path}.role`) } : {}),
        ...(optStr(raw.company, `${path}.company`) ? { company: optStr(raw.company, `${path}.company`) } : {}),
        ...(raw.variant ? { variant: raw.variant as TestimonialSection['variant'] } : {}),
      };
    case 'pricing':
      return {
        kind,
        title: str(raw.title, `${path}.title`),
        ...(optStr(raw.description, `${path}.description`)
          ? { description: optStr(raw.description, `${path}.description`) }
          : {}),
        ...(raw.billing ? { billing: raw.billing as PricingSection['billing'] } : {}),
        tiers: arr(raw.tiers, `${path}.tiers`).map((item, index) => {
          const tier = record(item, `${path}.tiers[${index}]`);
          const features = arr(tier.features, `${path}.tiers[${index}].features`).map((feature, featureIndex) =>
            str(feature, `${path}.tiers[${index}].features[${featureIndex}]`)
          );
          return {
            name: str(tier.name, `${path}.tiers[${index}].name`),
            ...(optStr(tier.description, `${path}.tiers[${index}].description`)
              ? { description: optStr(tier.description, `${path}.tiers[${index}].description`) }
              : {}),
            ...(optStr(tier.monthlyPrice, `${path}.tiers[${index}].monthlyPrice`)
              ? { monthlyPrice: optStr(tier.monthlyPrice, `${path}.tiers[${index}].monthlyPrice`) }
              : {}),
            ...(optStr(tier.annualPrice, `${path}.tiers[${index}].annualPrice`)
              ? { annualPrice: optStr(tier.annualPrice, `${path}.tiers[${index}].annualPrice`) }
              : {}),
            ...(optStr(tier.priceSuffix, `${path}.tiers[${index}].priceSuffix`)
              ? { priceSuffix: optStr(tier.priceSuffix, `${path}.tiers[${index}].priceSuffix`) }
              : {}),
            features,
            ...(tier.highlight === true ? { highlight: true } : {}),
            ...(tier.cta !== undefined ? { cta: link(tier.cta, `${path}.tiers[${index}].cta`) } : {}),
          };
        }),
      };
    case 'faq':
      return {
        kind,
        ...(optStr(raw.title, `${path}.title`) ? { title: optStr(raw.title, `${path}.title`) } : {}),
        ...(optStr(raw.description, `${path}.description`)
          ? { description: optStr(raw.description, `${path}.description`) }
          : {}),
        items: arr(raw.items, `${path}.items`).map((item, index) => {
          const faq = record(item, `${path}.items[${index}]`);
          return {
            question: str(faq.question ?? faq.title, `${path}.items[${index}].question`),
            answer: str(faq.answer ?? faq.content, `${path}.items[${index}].answer`),
            ...(optStr(faq.id, `${path}.items[${index}].id`)
              ? { id: optStr(faq.id, `${path}.items[${index}].id`) }
              : {}),
          };
        }),
      };
    case 'cta':
      return {
        kind,
        title: str(raw.title, `${path}.title`),
        ...(optStr(raw.eyebrow, `${path}.eyebrow`) ? { eyebrow: optStr(raw.eyebrow, `${path}.eyebrow`) } : {}),
        ...(optStr(raw.description, `${path}.description`)
          ? { description: optStr(raw.description, `${path}.description`) }
          : {}),
        actions: links(raw.actions, `${path}.actions`),
        ...(raw.tone ? { tone: raw.tone as CtaSection['tone'] } : {}),
      };
    case 'newsletter':
      return {
        kind,
        title: str(raw.title, `${path}.title`),
        ...(optStr(raw.description, `${path}.description`)
          ? { description: optStr(raw.description, `${path}.description`) }
          : {}),
        ...(optStr(raw.placeholder, `${path}.placeholder`)
          ? { placeholder: optStr(raw.placeholder, `${path}.placeholder`) }
          : {}),
        ...(optStr(raw.buttonLabel, `${path}.buttonLabel`)
          ? { buttonLabel: optStr(raw.buttonLabel, `${path}.buttonLabel`) }
          : {}),
        ...(raw.layout ? { layout: raw.layout as NewsletterSection['layout'] } : {}),
      };
    case 'contact':
      return {
        kind,
        ...(optStr(raw.title, `${path}.title`) ? { title: optStr(raw.title, `${path}.title`) } : {}),
        ...(raw.columns ? { columns: raw.columns as ContactSection['columns'] } : {}),
        items: arr(raw.items, `${path}.items`).map((item, index) => {
          const contact = record(item, `${path}.items[${index}]`);
          return {
            label: str(contact.label, `${path}.items[${index}].label`),
            value: str(contact.value, `${path}.items[${index}].value`),
            ...(optStr(contact.href, `${path}.items[${index}].href`)
              ? { href: optStr(contact.href, `${path}.items[${index}].href`) }
              : {}),
          };
        }),
      };
    case 'form':
      return mapForm(raw, path);
    case 'calculator':
      return mapCalculator(raw, path);
    case 'chart':
      return mapChart(raw, path);
    case 'table':
      return mapTable(raw, path);
    case 'dashboard':
      return mapDashboard(raw, path);
    default:
      throw new CmsMappingError(path, `unsupported section kind "${String(kind)}"`);
  }
}

function mapCards(raw: RecordValue, path: string): CardsSection {
  const variant = str(raw.variant, `${path}.variant`);
  const title = str(raw.title, `${path}.title`);
  const description = optStr(raw.description, `${path}.description`);
  const columns = raw.columns === 2 || raw.columns === 3 || raw.columns === 4 ? raw.columns : undefined;
  const narrowColumns = columns === 2 ? 2 : columns === 4 ? 3 : columns;
  const base = {
    kind: 'cards' as const,
    title,
    ...(description ? { description } : {}),
  };
  const items = arr(raw.items, `${path}.items`);

  if (variant === 'article') {
    return {
      ...base,
      variant,
      ...(columns ? { columns } : {}),
      items: items.map((item, index) => {
        const card = record(item, `${path}.items[${index}]`);
        return {
          title: str(card.title, `${path}.items[${index}].title`),
          href: str(card.href, `${path}.items[${index}].href`),
          ...(optStr(card.description, `${path}.items[${index}].description`)
            ? { description: optStr(card.description, `${path}.items[${index}].description`) }
            : {}),
          ...(optStr(card.eyebrow, `${path}.items[${index}].eyebrow`)
            ? { eyebrow: optStr(card.eyebrow, `${path}.items[${index}].eyebrow`) }
            : {}),
          ...(optStr(card.meta, `${path}.items[${index}].meta`)
            ? { meta: optStr(card.meta, `${path}.items[${index}].meta`) }
            : {}),
          ...(card.media !== undefined ? { media: image(card.media, `${path}.items[${index}].media`) } : {}),
        };
      }),
    };
  }
  if (variant === 'entity') {
    return {
      ...base,
      variant,
      ...(narrowColumns ? { columns: narrowColumns } : {}),
      items: items.map((item, index) => {
        const card = record(item, `${path}.items[${index}]`);
        return {
          name: str(card.name, `${path}.items[${index}].name`),
          entityType: str(card.entityType, `${path}.items[${index}].entityType`),
          href: str(card.href, `${path}.items[${index}].href`),
          ...(optStr(card.location, `${path}.items[${index}].location`)
            ? { location: optStr(card.location, `${path}.items[${index}].location`) }
            : {}),
          ...(optStr(card.description, `${path}.items[${index}].description`)
            ? { description: optStr(card.description, `${path}.items[${index}].description`) }
            : {}),
          ...(card.tags !== undefined
            ? {
                tags: arr(card.tags, `${path}.items[${index}].tags`).map((tag, tagIndex) =>
                  str(tag, `${path}.items[${index}].tags[${tagIndex}]`)
                ),
              }
            : {}),
        };
      }),
    };
  }
  if (variant === 'team') {
    return {
      ...base,
      variant,
      ...(columns ? { columns } : {}),
      items: items.map((item, index) => {
        const member = record(item, `${path}.items[${index}]`);
        return {
          name: str(member.name, `${path}.items[${index}].name`),
          ...(optStr(member.role, `${path}.items[${index}].role`)
            ? { role: optStr(member.role, `${path}.items[${index}].role`) }
            : {}),
          ...(optStr(member.bio, `${path}.items[${index}].bio`)
            ? { bio: optStr(member.bio, `${path}.items[${index}].bio`) }
            : {}),
          ...(optStr(member.href, `${path}.items[${index}].href`)
            ? { href: optStr(member.href, `${path}.items[${index}].href`) }
            : {}),
          ...(optStr(member.avatarSrc, `${path}.items[${index}].avatarSrc`)
            ? { avatarSrc: optStr(member.avatarSrc, `${path}.items[${index}].avatarSrc`) }
            : {}),
        };
      }),
    };
  }
  if (variant === 'document') {
    return {
      ...base,
      variant,
      ...(narrowColumns ? { columns: narrowColumns } : {}),
      items: items.map((item, index) => {
        const document = record(item, `${path}.items[${index}]`);
        return {
          name: str(document.name, `${path}.items[${index}].name`),
          fileType: str(document.fileType, `${path}.items[${index}].fileType`),
          ...(optStr(document.size, `${path}.items[${index}].size`)
            ? { size: optStr(document.size, `${path}.items[${index}].size`) }
            : {}),
          ...(optStr(document.updatedAt, `${path}.items[${index}].updatedAt`)
            ? { updatedAt: optStr(document.updatedAt, `${path}.items[${index}].updatedAt`) }
            : {}),
          ...(document.status
            ? { status: document.status as 'available' | 'restricted' | 'pending' }
            : {}),
        };
      }),
    };
  }
  throw new CmsMappingError(`${path}.variant`, `unknown cards variant "${variant}"`);
}

function mapProseBlocks(value: unknown, path: string): ProseBlock[] {
  return arr(value, path).map((entry, index) => {
    if (typeof entry === 'string') return { type: 'paragraph' as const, text: entry };
    const raw = record(entry, `${path}[${index}]`);
    const type = raw.type;
    if (type === 'heading') {
      return {
        type: 'heading' as const,
        level: raw.level === 3 ? (3 as const) : (2 as const),
        text: str(raw.text, `${path}[${index}].text`),
      };
    }
    if (type === 'list') {
      const items = arr(raw.items, `${path}[${index}].items`).map((item, itemIndex) =>
        str(item, `${path}[${index}].items[${itemIndex}]`)
      );
      return { type: 'list' as const, ordered: raw.ordered === true || undefined, items };
    }
    if (type === 'quote') {
      return {
        type: 'quote' as const,
        text: str(raw.text, `${path}[${index}].text`),
        ...(optStr(raw.cite, `${path}[${index}].cite`)
          ? { cite: optStr(raw.cite, `${path}[${index}].cite`) }
          : {}),
      };
    }
    return {
      type: 'paragraph' as const,
      text: str(raw.text ?? raw.value, `${path}[${index}].text`),
    };
  });
}

function mapForm(raw: RecordValue, path: string): FormSection {
  return {
    kind: 'form',
    ...(optStr(raw.title, `${path}.title`) ? { title: optStr(raw.title, `${path}.title`) } : {}),
    ...(optStr(raw.description, `${path}.description`)
      ? { description: optStr(raw.description, `${path}.description`) }
      : {}),
    submitLabel: str(raw.submitLabel ?? raw.submit, `${path}.submitLabel`),
    ...(optStr(raw.action, `${path}.action`) ? { action: optStr(raw.action, `${path}.action`) } : {}),
    ...(raw.method === 'get' || raw.method === 'post' ? { method: raw.method } : {}),
    fields: arr(raw.fields, `${path}.fields`).map((entry, index) => {
      const field = record(entry, `${path}.fields[${index}]`);
      const type = str(field.type ?? 'text', `${path}.fields[${index}].type`);
      const allowed = ['text', 'email', 'tel', 'url', 'textarea'];
      if (!allowed.includes(type)) {
        throw new CmsMappingError(`${path}.fields[${index}].type`, `unknown field type "${type}"`);
      }
      return {
        name: str(field.name, `${path}.fields[${index}].name`),
        label: str(field.label, `${path}.fields[${index}].label`),
        type: type as FormSection['fields'][number]['type'],
        ...(field.required === true ? { required: true } : {}),
        ...(optStr(field.placeholder, `${path}.fields[${index}].placeholder`)
          ? { placeholder: optStr(field.placeholder, `${path}.fields[${index}].placeholder`) }
          : {}),
        ...(optStr(field.hint, `${path}.fields[${index}].hint`)
          ? { hint: optStr(field.hint, `${path}.fields[${index}].hint`) }
          : {}),
      };
    }),
  };
}

function mapCalculator(raw: RecordValue, path: string): CalculatorSection {
  const formula =
    isRecord(raw.formula) && raw.formula.kind === 'annual-labor-cost'
      ? {
          kind: 'annual-labor-cost' as const,
          peopleInput: str(raw.formula.peopleInput, `${path}.formula.peopleInput`),
          hoursInput: str(raw.formula.hoursInput, `${path}.formula.hoursInput`),
          costInput: str(raw.formula.costInput, `${path}.formula.costInput`),
          ...(raw.formula.weeksPerYear !== undefined
            ? { weeksPerYear: Number(raw.formula.weeksPerYear) }
            : {}),
        }
      : undefined;
  return {
    kind: 'calculator',
    title: str(raw.title, `${path}.title`),
    ...(optStr(raw.description, `${path}.description`)
      ? { description: optStr(raw.description, `${path}.description`) }
      : {}),
    currency: str(raw.currency ?? 'USD', `${path}.currency`),
    ...(optStr(raw.locale, `${path}.locale`) ? { locale: optStr(raw.locale, `${path}.locale`) } : {}),
    resultLabel: str(raw.resultLabel, `${path}.resultLabel`),
    ...(optStr(raw.resultDescription, `${path}.resultDescription`)
      ? { resultDescription: optStr(raw.resultDescription, `${path}.resultDescription`) }
      : {}),
    ...(formula ? { formula } : {}),
    inputs: arr(raw.inputs, `${path}.inputs`).map((entry, index) => {
      const input = record(entry, `${path}.inputs[${index}]`);
      return {
        id: str(input.id, `${path}.inputs[${index}].id`),
        label: str(input.label, `${path}.inputs[${index}].label`),
        min: Number(input.min),
        max: Number(input.max),
        step: Number(input.step ?? 1),
        defaultValue: Number(input.defaultValue ?? input.min ?? 0),
        unitAmount: Number(input.unitAmount),
        ...(input.format ? { format: input.format as 'number' | 'currency' | 'percent' } : {}),
      };
    }),
  };
}

function mapChart(raw: RecordValue, path: string): ChartSection {
  const type = raw.type === 'bar' ? 'bar' : 'line';
  return {
    kind: 'chart',
    type,
    title: str(raw.title, `${path}.title`),
    ...(optStr(raw.description, `${path}.description`)
      ? { description: optStr(raw.description, `${path}.description`) }
      : {}),
    xKey: str(raw.xKey, `${path}.xKey`),
    data: arr(raw.data, `${path}.data`).map((entry, index) =>
      record(entry, `${path}.data[${index}]`)
    ) as ChartSection['data'],
    series: arr(raw.series, `${path}.series`).map((entry, index) => {
      const series = record(entry, `${path}.series[${index}]`);
      return {
        key: str(series.key, `${path}.series[${index}].key`),
        label: str(series.label, `${path}.series[${index}].label`),
      };
    }),
    ...(raw.format ? { format: raw.format as 'number' | 'currency' | 'percent' } : {}),
    ...(optStr(raw.currency, `${path}.currency`) ? { currency: optStr(raw.currency, `${path}.currency`) } : {}),
  };
}

function mapTable(raw: RecordValue, path: string): DataTableSection {
  return {
    kind: 'table',
    caption: str(raw.caption, `${path}.caption`),
    columns: arr(raw.columns, `${path}.columns`).map((entry, index) => {
      const column = record(entry, `${path}.columns[${index}]`);
      return {
        key: str(column.key, `${path}.columns[${index}].key`),
        label: str(column.label, `${path}.columns[${index}].label`),
        ...(column.align ? { align: column.align as 'left' | 'center' | 'right' } : {}),
      };
    }),
    rows: arr(raw.rows, `${path}.rows`).map((entry, index) =>
      record(entry, `${path}.rows[${index}]`)
    ) as DataTableSection['rows'],
  };
}

function mapDashboard(raw: RecordValue, path: string): DashboardSection {
  return {
    kind: 'dashboard',
    ...(optStr(raw.sidebarLabel, `${path}.sidebarLabel`)
      ? { sidebarLabel: optStr(raw.sidebarLabel, `${path}.sidebarLabel`) }
      : {}),
    title: str(raw.title, `${path}.title`),
    ...(optStr(raw.description, `${path}.description`)
      ? { description: optStr(raw.description, `${path}.description`) }
      : {}),
    ...(raw.actions !== undefined ? { actions: links(raw.actions, `${path}.actions`) } : {}),
    nav: arr(raw.nav, `${path}.nav`).map((entry, index) => {
      const item = record(entry, `${path}.nav[${index}]`);
      return {
        label: str(item.label, `${path}.nav[${index}].label`),
        href: str(item.href, `${path}.nav[${index}].href`),
        ...(item.active === true ? { active: true } : {}),
        ...(optStr(item.badge, `${path}.nav[${index}].badge`)
          ? { badge: optStr(item.badge, `${path}.nav[${index}].badge`) }
          : {}),
      };
    }),
    metrics: arr(raw.metrics, `${path}.metrics`).map((entry, index) => {
      const metric = record(entry, `${path}.metrics[${index}]`);
      return {
        label: str(metric.label, `${path}.metrics[${index}].label`),
        value: typeof metric.value === 'number' ? metric.value : str(metric.value, `${path}.metrics[${index}].value`),
        ...(optStr(metric.delta, `${path}.metrics[${index}].delta`)
          ? { delta: optStr(metric.delta, `${path}.metrics[${index}].delta`) }
          : {}),
        ...(metric.trend ? { trend: metric.trend as 'up' | 'down' | 'flat' } : {}),
        ...(metric.tone ? { tone: metric.tone as 'default' | 'success' | 'warning' | 'destructive' } : {}),
      };
    }),
    ...(raw.chart !== undefined ? { chart: mapChart(record(raw.chart, `${path}.chart`), `${path}.chart`) } : {}),
    ...(raw.table !== undefined ? { table: mapTable(record(raw.table, `${path}.table`), `${path}.table`) } : {}),
  };
}

function mapSections(value: unknown, path: string): PageSection[] {
  return arr(value, path).map((entry, index) => mapSection(entry, `${path}[${index}]`));
}

function plainText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function paragraphsFromHtml(value: string): ProseBlock[] {
  const parts = value
    .split(/<\/p>/i)
    .map((part) => plainText(part))
    .filter(Boolean);
  return parts.length
    ? parts.map((text) => ({ type: 'paragraph' as const, text }))
    : [{ type: 'paragraph' as const, text: plainText(value) }];
}

/** WordPress REST response with ACF flexible content and Yoast SEO fields. */
export type WordPressPage = {
  id?: number;
  slug?: string;
  link?: string;
  title?: { rendered?: string } | string;
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  yoast_head_json?: {
    title?: string;
    description?: string;
    canonical?: string;
    og_image?: { url?: string }[];
  };
  acf?: {
    template?: string;
    chrome?: unknown;
    sections?: unknown[];
  };
};

export function fromWordPress(page: WordPressPage, path = 'wordpress'): PageContent {
  const raw = record(page, path);
  const title = plainText(isRecord(raw.title) ? raw.title.rendered : raw.title);
  const rawContent = isRecord(raw.content) ? raw.content.rendered : '';
  const contentHtml = plainText(rawContent);
  const excerpt = plainText(isRecord(raw.excerpt) ? raw.excerpt.rendered : '');
  const acf = isRecord(raw.acf) ? raw.acf : undefined;
  const yoast = isRecord(raw.yoast_head_json) ? raw.yoast_head_json : undefined;
  const hasSections = acf && Array.isArray(acf.sections) && acf.sections.length > 0;
  const fallbackTemplate: TemplateId = hasSections ? 'landing' : 'article';
  const seo = {
    title: optStr(yoast?.title, `${path}.yoast_head_json.title`) ?? title,
    description:
      optStr(yoast?.description, `${path}.yoast_head_json.description`) ??
      excerpt ??
      plainText(contentHtml).slice(0, 160),
    ...(optStr(yoast?.canonical, `${path}.yoast_head_json.canonical`) ??
    optStr(raw.link, `${path}.link`)
      ? { canonical: optStr(yoast?.canonical, `${path}.yoast_head_json.canonical`) ?? optStr(raw.link, `${path}.link`) }
      : {}),
  };
  const chromeValue = acf?.chrome;
  const sections: PageSection[] = hasSections
    ? mapSections(acf?.sections ?? [], `${path}.acf.sections`)
    : [
        {
          kind: 'page-header',
          title,
          ...(excerpt ? { description: excerpt } : {}),
        },
        { kind: 'prose', blocks: paragraphsFromHtml(typeof rawContent === 'string' ? rawContent : contentHtml) },
      ];
  return {
    template: template(acf?.template, `${path}.acf.template`, fallbackTemplate),
    seo,
    ...(chromeValue !== undefined ? { chrome: chrome(chromeValue, `${path}.acf.chrome`) } : {}),
    sections,
  };
}

/** Sanity document with a page schema and structured section array. */
export type SanityPage = {
  _type?: string;
  title?: string;
  slug?: { current?: string };
  template?: string;
  seo?: { title?: string; description?: string; canonical?: string; image?: { url?: string } };
  chrome?: unknown;
  sections?: unknown[];
  body?: unknown[];
};

export function fromSanity(document: SanityPage, path = 'sanity'): PageContent {
  const raw = record(document, path);
  const title = str(raw.title, `${path}.title`);
  const seo = isRecord(raw.seo) ? raw.seo : {};
  const sections = Array.isArray(raw.sections) && raw.sections.length
    ? mapSections(raw.sections, `${path}.sections`)
    : [
        { kind: 'page-header' as const, title },
        {
          kind: 'prose' as const,
          blocks: ((raw.body as unknown[]) ?? []).flatMap((block, index) => {
            const entry = record(block, `${path}.body[${index}]`);
            if (entry._type !== 'block') return [];
            const children = Array.isArray(entry.children) ? entry.children : [];
            const text = children
              .map((child) => (isRecord(child) ? optStr(child.text, `${path}.body[${index}].text`) ?? '' : ''))
              .join('');
            return text ? [{ type: 'paragraph' as const, text }] : [];
          }),
        },
      ];
  return {
    template: template(raw.template, `${path}.template`, 'article'),
    seo: {
      title: optStr(seo.title, `${path}.seo.title`) ?? title,
      description: optStr(seo.description, `${path}.seo.description`) ?? '',
      ...(optStr(seo.canonical, `${path}.seo.canonical`)
        ? { canonical: optStr(seo.canonical, `${path}.seo.canonical`) }
        : {}),
      ...(isRecord(seo.image) && optStr(seo.image.url, `${path}.seo.image.url`)
        ? { image: optStr(seo.image.url, `${path}.seo.image.url`) }
        : {}),
    },
    ...(raw.chrome !== undefined ? { chrome: chrome(raw.chrome, `${path}.chrome`) } : {}),
    sections,
  };
}

/** Contentful entry where each section is wrapped in a `fields` object. */
export type ContentfulPage = {
  fields: {
    title?: string;
    template?: string;
    seo?: { fields?: { title?: string; description?: string; canonical?: string } };
    chrome?: unknown;
    sections?: { fields?: RecordValue }[];
  };
};

export function fromContentful(entry: ContentfulPage, path = 'contentful'): PageContent {
  const fields = record(entry.fields, `${path}.fields`);
  const title = str(fields.title, `${path}.fields.title`);
  const seo = isRecord(fields.seo) && isRecord(fields.seo.fields) ? fields.seo.fields : {};
  const sections = Array.isArray(fields.sections)
    ? fields.sections.map((section, index) => {
        const sectionFields = record(section.fields, `${path}.fields.sections[${index}].fields`);
        return mapSection(
          { ...sectionFields, kind: sectionFields.kind ?? sectionFields.type },
          `${path}.fields.sections[${index}]`
        );
      })
    : [];
  return {
    template: template(fields.template, `${path}.fields.template`, 'article'),
    seo: {
      title: optStr(seo.title, `${path}.fields.seo.title`) ?? title,
      description: optStr(seo.description, `${path}.fields.seo.description`) ?? '',
      ...(optStr(seo.canonical, `${path}.fields.seo.canonical`)
        ? { canonical: optStr(seo.canonical, `${path}.fields.seo.canonical`) }
        : {}),
    },
    ...(fields.chrome !== undefined ? { chrome: chrome(fields.chrome, `${path}.fields.chrome`) } : {}),
    sections,
  };
}

/** Storyblok story with a `page` content type and `body` blocks. */
export type StoryblokStory = {
  story: {
    name?: string;
    slug?: string;
    content?: {
      component?: string;
      template?: string;
      seo?: { title?: string; description?: string; canonical?: string };
      chrome?: unknown;
      body?: unknown[];
    };
  };
};

export function fromStoryblok(story: StoryblokStory, path = 'storyblok'): PageContent {
  const raw = record(story.story, `${path}.story`);
  const content = record(raw.content, `${path}.story.content`);
  const title = str(content.title ?? raw.name, `${path}.story.content.title`);
  const seo = isRecord(content.seo) ? content.seo : {};
  return {
    template: template(content.template, `${path}.story.content.template`, 'article'),
    seo: {
      title: optStr(seo.title, `${path}.story.content.seo.title`) ?? title,
      description: optStr(seo.description, `${path}.story.content.seo.description`) ?? '',
      ...(optStr(seo.canonical, `${path}.story.content.seo.canonical`)
        ? { canonical: optStr(seo.canonical, `${path}.story.content.seo.canonical`) }
        : {}),
    },
    ...(content.chrome !== undefined ? { chrome: chrome(content.chrome, `${path}.story.content.chrome`) } : {}),
    sections: mapSections(content.body ?? [], `${path}.story.content.body`),
  };
}

/** Payload CMS document with a `layout` block array. */
export type PayloadDocument = {
  doc: {
    title?: string;
    template?: string;
    seo?: { title?: string; description?: string; canonical?: string };
    chrome?: unknown;
    layout?: unknown[];
  };
};

export function fromPayload(document: PayloadDocument, path = 'payload'): PageContent {
  const doc = record(document.doc, `${path}.doc`);
  const title = str(doc.title, `${path}.doc.title`);
  const seo = isRecord(doc.seo) ? doc.seo : {};
  return {
    template: template(doc.template, `${path}.doc.template`, 'article'),
    seo: {
      title: optStr(seo.title, `${path}.doc.seo.title`) ?? title,
      description: optStr(seo.description, `${path}.doc.seo.description`) ?? '',
      ...(optStr(seo.canonical, `${path}.doc.seo.canonical`)
        ? { canonical: optStr(seo.canonical, `${path}.doc.seo.canonical`) }
        : {}),
    },
    ...(doc.chrome !== undefined ? { chrome: chrome(doc.chrome, `${path}.doc.chrome`) } : {}),
    sections: mapSections(doc.layout ?? [], `${path}.doc.layout`),
  };
}
