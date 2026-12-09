'use client';

import * as React from 'react';
import { cn } from '@slipstream-ui/core';
import { ChromeFooter, ChromeHeader, renderSection, type RenderContext } from './renderers';
import type { TemplateId, TemplateProps } from './types';

function PageTemplate<T extends TemplateId>({
  content,
  className,
  linkComponent,
  linkHrefProp,
  onSubscribe,
}: TemplateProps<T>) {
  const context: RenderContext = { linkComponent, linkHrefProp, onSubscribe };
  const ownsShell = content.sections.some((section) => section.kind === 'dashboard');
  const body = content.sections.map((section, index) => (
    <React.Fragment key={`${section.kind}-${index}`}>
      {renderSection(section, context)}
    </React.Fragment>
  ));

  return (
    <div className={cn('min-h-screen bg-background text-foreground', className)}>
      {content.chrome && !ownsShell && <ChromeHeader chrome={content.chrome} context={context} />}
      {ownsShell ? body : <main id="main">{body}</main>}
      {content.chrome && !ownsShell && <ChromeFooter chrome={content.chrome} context={context} />}
    </div>
  );
}

export function TemplateSections<T extends TemplateId>({
  content,
  linkComponent,
  linkHrefProp,
  onSubscribe,
}: TemplateProps<T>) {
  const context: RenderContext = { linkComponent, linkHrefProp, onSubscribe };
  return (
    <>
      {content.sections.map((section, index) => (
        <React.Fragment key={`${section.kind}-${index}`}>
          {renderSection(section, context)}
        </React.Fragment>
      ))}
    </>
  );
}

export function LandingTemplate(props: TemplateProps<'landing'>) {
  return <PageTemplate {...props} />;
}

export function IndustryHubTemplate(props: TemplateProps<'industry-hub'>) {
  return <PageTemplate {...props} />;
}

export function ResourceHubTemplate(props: TemplateProps<'resource-hub'>) {
  return <PageTemplate {...props} />;
}

export function ArticleTemplate(props: TemplateProps<'article'>) {
  return <PageTemplate {...props} />;
}

export function DirectoryTemplate(props: TemplateProps<'directory'>) {
  return <PageTemplate {...props} />;
}

export function ProfileTemplate(props: TemplateProps<'profile'>) {
  return <PageTemplate {...props} />;
}

export function TrendsTemplate(props: TemplateProps<'trends'>) {
  return <PageTemplate {...props} />;
}

export function LeadFormTemplate(props: TemplateProps<'lead-form'>) {
  return <PageTemplate {...props} />;
}

export function CalculatorTemplate(props: TemplateProps<'calculator'>) {
  return <PageTemplate {...props} />;
}

export function PricingTemplate(props: TemplateProps<'pricing'>) {
  return <PageTemplate {...props} />;
}

export function CareersTemplate(props: TemplateProps<'careers'>) {
  return <PageTemplate {...props} />;
}

export const TEMPLATE_COMPONENTS = {
  landing: LandingTemplate,
  'industry-hub': IndustryHubTemplate,
  'resource-hub': ResourceHubTemplate,
  article: ArticleTemplate,
  directory: DirectoryTemplate,
  profile: ProfileTemplate,
  trends: TrendsTemplate,
  'lead-form': LeadFormTemplate,
  calculator: CalculatorTemplate,
  pricing: PricingTemplate,
  careers: CareersTemplate,
} as const;

