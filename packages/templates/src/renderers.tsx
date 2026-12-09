'use client';

import * as React from 'react';
import {
  Accordion,
  AppShell,
  ArticleCard,
  BarChart,
  Breadcrumb,
  Button,
  CTASection,
  ContactStrip,
  DataTable,
  DocumentCard,
  EntityCard,
  FeatureGrid,
  Form,
  FormField,
  Hero,
  Input,
  LineChart,
  MetricCard,
  Newsletter,
  PageHeader,
  PricingTable,
  Prose,
  Section,
  SectionHeading,
  Sidebar,
  SiteFooter,
  SiteHeader,
  StatBand,
  TeamGrid,
  Testimonial,
  Textarea,
} from '@slipstream-ui/core';
import type {
  CardsSection,
  CtaSection,
  DashboardSection,
  FaqSection,
  FeaturesSection,
  FormSection,
  HeroSection,
  LinkContent,
  NewsletterSection,
  PageChrome,
  PageHeaderSection,
  PageSection,
  PricingSection,
  ProseSection,
  StatsSection,
  TestimonialSection,
  ContactSection,
  ChartSection,
  DataTableSection,
} from './types';
import { CalculatorBlock } from './calculator';

export type RenderContext = {
  linkComponent?: React.ElementType;
  linkHrefProp?: 'href' | 'to';
  onSubscribe?: (email: string) => void | Promise<void>;
};

function linkProps(href: string, prop: 'href' | 'to' = 'href') {
  return prop === 'to' ? { to: href } : { href };
}

function ContentLink({
  link,
  context,
  className,
}: {
  link: LinkContent;
  context: RenderContext;
  className?: string;
}) {
  const Link = context.linkComponent ?? 'a';
  const external = link.external && !context.linkComponent;
  return (
    <Link
      {...linkProps(link.href, context.linkHrefProp)}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      className={className}
    >
      {link.label}
    </Link>
  );
}

function ActionLinks({ links, context }: { links: LinkContent[]; context: RenderContext }) {
  return (
    <>
      {links.map((link, index) => (
        <Button key={`${link.href}-${link.label}`} asChild variant={index === 0 ? 'default' : 'outline'}>
          <ContentLink link={link} context={context} />
        </Button>
      ))}
    </>
  );
}

export function ChromeHeader({
  chrome,
  context,
}: {
  chrome: PageChrome;
  context: RenderContext;
}) {
  return (
    <SiteHeader
      brand={<span className="text-lg font-semibold">{chrome.brand.label}</span>}
      brandHref={chrome.brand.href}
      brandLabel={chrome.brand.label}
      items={chrome.nav.map((item) => ({
        label: item.label,
        href: item.href,
        ...(item.description ? { description: item.description } : {}),
      }))}
      actions={
        chrome.actions?.length ? <ActionLinks links={chrome.actions} context={context} /> : undefined
      }
      linkComponent={context.linkComponent}
      linkHrefProp={context.linkHrefProp}
    />
  );
}

export function ChromeFooter({
  chrome,
  context,
}: {
  chrome: PageChrome;
  context: RenderContext;
}) {
  return (
    <SiteFooter
      brand={<span className="text-base font-semibold">{chrome.brand.label}</span>}
      tagline={chrome.footer.tagline}
      columns={chrome.footer.columns.map((column) => ({
        title: column.title,
        links: column.links.map((link) => ({
          label: link.label,
          href: link.href,
          external: link.external,
        })),
      }))}
      socialLinks={chrome.footer.social?.map((link) => ({
        href: link.href,
        label: link.label,
      }))}
      legal={chrome.footer.legal ? <p>{chrome.footer.legal}</p> : undefined}
      linkComponent={context.linkComponent}
      linkHrefProp={context.linkHrefProp}
    />
  );
}

function HeroBlock({ section, context }: { section: HeroSection; context: RenderContext }) {
  return (
    <Section padding="xl" tone="default">
      <Hero
        title={section.title}
        level={section.level ?? 1}
        eyebrow={section.eyebrow}
        description={section.description}
        align={section.align}
        variant={section.variant}
        actions={section.actions?.length ? <ActionLinks links={section.actions} context={context} /> : undefined}
        media={
          section.media ? (
            <img
              src={section.media.src}
              alt={section.media.alt}
              className="h-auto w-full rounded-xl border border-border object-cover"
            />
          ) : undefined
        }
      />
    </Section>
  );
}

function PageHeaderBlock({ section }: { section: PageHeaderSection }) {
  return (
    <Section padding="lg" tone="muted">
      <PageHeader
        title={section.title}
        eyebrow={section.eyebrow}
        description={section.description}
        size={section.size}
        align={section.align}
        breadcrumbs={
          section.breadcrumbs ? (
            <Breadcrumb
              items={[
                ...section.breadcrumbs.map((item) => ({ label: item.label, href: item.href })),
                { label: section.title },
              ]}
            />
          ) : undefined
        }
      />
    </Section>
  );
}

function FeaturesBlock({ section }: { section: FeaturesSection }) {
  return (
    <Section padding="lg" tone={section.tone === 'muted' ? 'muted' : 'default'}>
      {section.title && (
        <SectionHeading title={section.title} description={section.description} align="center" />
      )}
      <FeatureGrid
        features={section.items.map((item) => ({
          title: item.title,
          description: item.description,
          href: item.href,
          actionLabel: item.actionLabel,
        }))}
        columns={section.columns ?? 3}
        className={section.title ? 'mt-10' : undefined}
      />
    </Section>
  );
}

function StatsBlock({ section }: { section: StatsSection }) {
  return (
    <Section padding="md">
      {section.title && <SectionHeading title={section.title} align="center" />}
      <StatBand
        items={section.items.map((item) => ({
          value: item.value,
          label: item.label,
          hint: item.hint,
        }))}
        columns={section.columns ?? 3}
        className={section.title ? 'mt-8' : undefined}
      />
    </Section>
  );
}

function CardsBlock({ section, context }: { section: CardsSection; context: RenderContext }) {
  const grid =
    section.columns === 4
      ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-4'
      : section.columns === 2
        ? 'grid gap-6 sm:grid-cols-2'
        : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <Section padding="lg">
      <SectionHeading title={section.title} description={section.description} align="center" />
      <div className={`${grid} mt-10`}>
        {section.variant === 'article' &&
          section.items.map((item) => (
            <ArticleCard
              key={item.href}
              title={item.title}
              href={item.href}
              description={item.description}
              eyebrow={item.eyebrow}
              meta={item.meta}
              linkComponent={context.linkComponent}
              linkHrefProp={context.linkHrefProp}
              media={
                item.media ? (
                  <img src={item.media.src} alt={item.media.alt} className="h-full w-full object-cover" />
                ) : undefined
              }
            />
          ))}
        {section.variant === 'entity' &&
          section.items.map((item) => (
            <EntityCard
              key={item.href}
              name={item.name}
              entityType={item.entityType}
              href={item.href}
              location={item.location}
              description={item.description}
              tags={item.tags}
              stats={item.stats}
              linkComponent={context.linkComponent}
              linkHrefProp={context.linkHrefProp}
            />
          ))}
        {section.variant === 'team' && (
          <div className="sm:col-span-2 lg:col-span-3">
            <TeamGrid
              members={section.items.map((item) => ({
                name: item.name,
                role: item.role,
                bio: item.bio,
                href: item.href,
                avatarSrc: item.avatarSrc,
              }))}
              columns={section.columns === 4 ? 4 : section.columns === 2 ? 2 : 3}
              linkComponent={context.linkComponent}
              linkHrefProp={context.linkHrefProp}
            />
          </div>
        )}
        {section.variant === 'document' &&
          section.items.map((item) => (
            <DocumentCard
              key={`${item.name}-${item.fileType}`}
              name={item.name}
              fileType={item.fileType}
              size={item.size}
              updatedAt={item.updatedAt}
              status={item.status}
            />
          ))}
      </div>
    </Section>
  );
}

function ProseBlock({ section }: { section: ProseSection }) {
  return (
    <Section padding="lg" width={section.width === 'sm' ? 'sm' : 'md'}>
      {section.title && <SectionHeading title={section.title} level={2} />}
      <Prose className={section.title ? 'mt-6' : undefined}>
        {section.blocks.map((block, index) => {
          if (block.type === 'heading') {
            return block.level === 3 ? (
              <h3 key={index}>{block.text}</h3>
            ) : (
              <h2 key={index}>{block.text}</h2>
            );
          }
          if (block.type === 'paragraph') return <p key={index}>{block.text}</p>;
          if (block.type === 'quote') {
            return (
              <blockquote key={index}>
                <p>{block.text}</p>
                {block.cite && <footer>{block.cite}</footer>}
              </blockquote>
            );
          }
          const List = block.ordered ? 'ol' : 'ul';
          return (
            <List key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </List>
          );
        })}
      </Prose>
    </Section>
  );
}

function TestimonialBlock({ section }: { section: TestimonialSection }) {
  return (
    <Section padding="lg" tone="muted">
      <div className="mx-auto max-w-3xl">
        <Testimonial
          quote={section.quote}
          name={section.name}
          role={section.role}
          company={section.company}
          variant={section.variant}
        />
      </div>
    </Section>
  );
}

function PricingBlock({ section }: { section: PricingSection }) {
  return (
    <Section padding="lg">
      <SectionHeading title={section.title} description={section.description} align="center" />
      <PricingTable
        tiers={section.tiers.map((tier) => ({
          name: tier.name,
          description: tier.description,
          monthlyPrice: tier.monthlyPrice,
          annualPrice: tier.annualPrice,
          priceSuffix: tier.priceSuffix,
          features: tier.features,
          highlight: tier.highlight,
          highlightLabel: tier.highlightLabel,
          ctaHref: tier.cta?.href,
          ctaLabel: tier.cta?.label,
        }))}
        billing={section.billing}
        className="mt-10"
      />
    </Section>
  );
}

function FaqBlock({ section }: { section: FaqSection }) {
  return (
    <Section padding="lg" width="md">
      {section.title && <SectionHeading title={section.title} description={section.description} />}
      <div className={section.title ? 'mt-8' : undefined}>
        <Accordion
          items={section.items.map((item, index) => ({
            id: item.id ?? `faq-${index}`,
            title: item.question,
            content: <p>{item.answer}</p>,
          }))}
        />
      </div>
    </Section>
  );
}

function CtaBlock({ section, context }: { section: CtaSection; context: RenderContext }) {
  return (
    <CTASection
      title={section.title}
      eyebrow={section.eyebrow}
      description={section.description}
      tone={section.tone}
      actions={<ActionLinks links={section.actions} context={context} />}
    />
  );
}

function NewsletterBlock({ section, context }: { section: NewsletterSection; context: RenderContext }) {
  return (
    <Section padding="none" tone="muted">
      <Newsletter
        title={section.title}
        description={section.description}
        placeholder={section.placeholder}
        buttonLabel={section.buttonLabel}
        successMessage={section.successMessage}
        errorMessage={section.errorMessage}
        layout={section.layout}
        onSubmit={context.onSubscribe}
      />
    </Section>
  );
}

function ContactBlock({ section }: { section: ContactSection }) {
  return (
    <Section padding="lg">
      {section.title && <SectionHeading title={section.title} />}
      <ContactStrip
        items={section.items.map((item) => ({
          label: item.label,
          value: item.value,
          href: item.href,
        }))}
        columns={section.columns}
        className={section.title ? 'mt-8' : undefined}
      />
    </Section>
  );
}

function FormBlock({ section }: { section: FormSection }) {
  return (
    <Section padding="lg" width="md">
      {section.title && <SectionHeading title={section.title} description={section.description} />}
      <Form
        action={section.action}
        method={section.method}
        variant="card"
        className={section.title ? 'mt-8' : undefined}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {section.fields.map((field) => (
            <div key={field.name} className={field.half ? undefined : 'sm:col-span-2'}>
              <FormField
                id={`field-${field.name}`}
                label={field.label}
                hint={field.hint}
                required={field.required}
              >
                {field.type === 'textarea' ? (
                  <Textarea
                    id={`field-${field.name}`}
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    rows={4}
                  />
                ) : (
                  <Input
                    id={`field-${field.name}`}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                  />
                )}
              </FormField>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button type="submit">{section.submitLabel}</Button>
          {section.successNote && (
            <p className="text-sm text-muted-foreground">{section.successNote}</p>
          )}
        </div>
      </Form>
    </Section>
  );
}

function ChartBlock({ section }: { section: ChartSection }) {
  const formatter = section.format
    ? (value: number) =>
        new Intl.NumberFormat(section.locale, {
          style: section.format === 'currency' ? 'currency' : section.format === 'percent' ? 'percent' : 'decimal',
          currency: section.format === 'currency' ? (section.currency ?? 'USD') : undefined,
        }).format(value)
    : undefined;
  const Chart = section.type === 'bar' ? BarChart : LineChart;
  return (
    <Chart
      data={section.data}
      series={section.series.map((serie) => ({ key: serie.key, label: serie.label }))}
      xKey={section.xKey}
      title={section.title}
      description={section.description}
      valueFormatter={formatter}
    />
  );
}

function TableBlock({ section }: { section: DataTableSection }) {
  type Row = Record<string, string | number>;
  const columns = section.columns.map((column) => ({
    key: column.key,
    header: column.label,
    align: column.align,
  }));
  return (
    <DataTable<Row>
      columns={columns}
      data={section.rows}
      rowId={(row) => String(row.id ?? section.rows.indexOf(row))}
      caption={section.caption}
      emptyMessage={section.emptyMessage}
    />
  );
}

function DashboardBlock({ section, context }: { section: DashboardSection; context: RenderContext }) {
  return (
    <AppShell
      sidebar={
        <Sidebar
          sections={[
            {
              items: section.nav.map((item) => ({
                href: item.href,
                label: item.label,
                active: item.active,
                badge: item.badge ? <span aria-hidden="true">{item.badge}</span> : undefined,
              })),
            },
          ]}
          label={section.sidebarLabel ?? 'Dashboard'}
          linkComponent={context.linkComponent}
          linkHrefProp={context.linkHrefProp}
        />
      }
      header={<span className="text-sm font-semibold">{section.title}</span>}
    >
      <div className="space-y-8 p-4 sm:p-6">
        <PageHeader
          title={section.title}
          description={section.description}
          actions={
            section.actions?.length ? <ActionLinks links={section.actions} context={context} /> : undefined
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {section.metrics.map((metric) => (
            <MetricCard
              key={`${metric.label}-${String(metric.value)}`}
              label={metric.label}
              value={metric.value}
              delta={metric.delta}
              trend={metric.trend}
              tone={metric.tone}
            />
          ))}
        </div>
        {section.chart && <ChartBlock section={section.chart} />}
        {section.table && <TableBlock section={section.table} />}
      </div>
    </AppShell>
  );
}

export function renderSection(section: PageSection, context: RenderContext): React.ReactNode {
  switch (section.kind) {
    case 'hero':
      return <HeroBlock key="hero" section={section} context={context} />;
    case 'page-header':
      return <PageHeaderBlock key="page-header" section={section} />;
    case 'features':
      return <FeaturesBlock key="features" section={section} />;
    case 'stats':
      return <StatsBlock key="stats" section={section} />;
    case 'cards':
      return <CardsBlock key="cards" section={section} context={context} />;
    case 'prose':
      return <ProseBlock key="prose" section={section} />;
    case 'testimonial':
      return <TestimonialBlock key="testimonial" section={section} />;
    case 'pricing':
      return <PricingBlock key="pricing" section={section} />;
    case 'faq':
      return <FaqBlock key="faq" section={section} />;
    case 'cta':
      return <CtaBlock key="cta" section={section} context={context} />;
    case 'newsletter':
      return <NewsletterBlock key="newsletter" section={section} context={context} />;
    case 'contact':
      return <ContactBlock key="contact" section={section} />;
    case 'form':
      return <FormBlock key="form" section={section} />;
    case 'calculator':
      return <CalculatorBlock key="calculator" section={section} />;
    case 'chart':
      return <ChartBlock key="chart" section={section} />;
    case 'table':
      return <TableBlock key="table" section={section} />;
    case 'dashboard':
      return <DashboardBlock key="dashboard" section={section} context={context} />;
  }
}
