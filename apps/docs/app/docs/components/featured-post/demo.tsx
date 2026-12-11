'use client';

import { FeaturedPost, Section } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Lead story"
        preview={
          <Section padding="lg" className="rounded-lg">
            <FeaturedPost
              href="/blog/state-of-design-systems"
              eyebrow="Essay"
              title="The state of design systems"
              description="How teams keep one source of truth from tokens to documentation."
              meta="8 min read"
              media={<div className="h-full w-full bg-gradient-to-br from-primary/25 to-primary/5" />}
            />
          </Section>
        }
        code={`<FeaturedPost
  href="/blog/state-of-design-systems"
  eyebrow="Essay"
  title="The state of design systems"
  description="How teams keep one source of truth from tokens to documentation."
  meta="8 min read"
  media={<Image src="/cover.jpg" alt="" width={640} height={360} className="object-cover" />}
/>`}
        usage={`// The whole card is one link — keep actions outside it.
// media is a slot: next/image, a plain img or an illustration.
// level defaults to 2; use level={3} under an existing h2 section.`}
        types={`type FeaturedPostProps = {
  title: string;
  href: string;
  eyebrow?: string;
  description?: string;
  media?: React.ReactNode;
  meta?: React.ReactNode;
  level?: 2 | 3;
  linkComponent?: React.ElementType;
  linkHrefProp?: 'href' | 'to';
};`}
      />
      <DemoCard
        title="Without media"
        preview={
          <div className="w-full max-w-2xl">
            <FeaturedPost
              level={3}
              href="/guides/checkout"
              eyebrow="Guide"
              title="Designing checkout flows that convert"
              description="Field notes from fifty onboarding teardowns."
              meta="12 min read"
            />
          </div>
        }
        code={`<FeaturedPost
  level={3}
  href="/guides/checkout"
  eyebrow="Guide"
  title="Designing checkout flows that convert"
  description="Field notes from fifty onboarding teardowns."
  meta="12 min read"
/>`}
        usage={`// Media is optional — the copy column fills the card.
// Use level={3} when the page already has an h2 above this block.`}
      />
    </>
  );
}
