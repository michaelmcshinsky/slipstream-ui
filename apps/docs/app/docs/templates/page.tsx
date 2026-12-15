import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CodeBlock } from '@slipstream-ui/ai';
import { StreamingChatDemo } from '@/components/streaming-chat-demo';
import { AgentDashboardDemo } from '@/components/agent-dashboard-demo';
import { RagCitationsDemo } from '@/components/rag-citations-demo';
import { MultiThreadDemo } from '@/components/multi-thread-demo';
import { SettingsFormDemo } from '@/components/settings-form-demo';

import { withSeo } from '@/lib/seo';
import { templates } from '@/lib/templates';

export const metadata: Metadata = withSeo('/docs/templates', {
  title: 'Templates',
  description:
    'Complete, copy-paste Slipstream UI patterns: streaming chat, agent dashboard with human-in-the-loop tool calls, grounded RAG citations, multi-thread conversations, and validated settings forms.',
});

/** Live previews keyed by template index; templates without one show code only. */
const DEMOS: Record<number, ReactNode> = {
  0: <StreamingChatDemo />,
  1: <AgentDashboardDemo />,
  2: <RagCitationsDemo />,
  3: <SettingsFormDemo />,
  4: <MultiThreadDemo />,
};


export default function TemplatesPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Templates</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Complete, copy-paste patterns built entirely from Slipstream UI components. Each one is
        stateless: you own the data flow and transport. For full-page compositions see the{' '}
        <Link href="/docs/templates/pages" className="font-medium text-primary underline underline-offset-2">
          typed page templates
        </Link>{' '}
        or the{' '}
        <Link href="/docs/page-recipes" className="font-medium text-primary underline underline-offset-2">
          page recipes
        </Link>{' '}
        - including a live{' '}
        <Link href="/docs/templates/landing" className="font-medium text-primary underline underline-offset-2">
          landing page
        </Link>{' '}
        generated from the landing recipe.
      </p>

      <div className="space-y-12">
        {templates.map((template, index) => (
          <section key={template.id} id={template.id} className="scroll-mt-24">
            <h2 className="text-2xl font-semibold mb-2">{template.name}</h2>
            <p className="text-muted-foreground mb-3">{template.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {template.features.map((feature) => (
                <span
                  key={feature}
                  className="text-xs px-2 py-0.5 rounded-full border border-border bg-muted text-muted-foreground"
                >
                  {feature}
                </span>
              ))}
            </div>
            {DEMOS[index] && (
              <div className="mb-4">
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Live demo: try it
                </p>
                {DEMOS[index]}
              </div>
            )}
              <CodeBlock language="tsx" code={template.code} />
          </section>
        ))}
      </div>
    </div>
  );
}
