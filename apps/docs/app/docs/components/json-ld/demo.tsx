'use client';

import { JsonLd, faqJsonLd, serializeJsonLd } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const site = { name: 'Acme Docs', url: 'https://docs.acme.dev' };

const faq = faqJsonLd({
  site,
  items: [
    { question: 'Is Slipstream UI free?', answer: 'Yes — MIT licensed.' },
    { question: 'Does it work with Tailwind v4?', answer: 'The theme contract supports both v3.4 and v4.' },
  ],
});

export default function Demo() {
  return (
    <>
      {/* Renders the real script tag; crawlers see it, visitors don't. */}
      <JsonLd data={faq} />
      <DemoCard
        title="FAQPage JSON-LD"
        code={`import { JsonLd, faqJsonLd } from '@slipstream-ui/core';

const site = { name: 'Acme Docs', url: 'https://docs.acme.dev' };

<JsonLd
  data={faqJsonLd({
    site,
    items: [
      { question: 'Is it free?', answer: 'Yes, MIT licensed.' },
    ],
  })}
/>`}
        preview={
          <pre
            tabIndex={0}
            className="max-h-64 overflow-auto rounded-lg bg-muted p-4 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            {serializeJsonLd(faq)}
          </pre>
        }
      />
    </>
  );
}
