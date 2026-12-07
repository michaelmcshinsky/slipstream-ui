'use client';

import { AnnouncementBar, Link, Newsletter, SiteFooter, SiteHeader } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Standard footer"
        preview={
          <div className="w-full overflow-hidden rounded-xl border border-border">
            <SiteFooter
              brand={<span className="text-base font-bold">Example</span>}
              tagline="Ship UI your AI understands."
              columns={[
                { title: 'Product', links: [{ label: 'Docs', href: '/docs' }, { label: 'Components', href: '/docs/components' }, { label: 'Templates', href: '/docs/templates' }] },
                { title: 'Resources', links: [{ label: 'Changelog', href: '/changelog' }, { label: 'GitHub', href: 'https://example.com', external: true }] },
                { title: 'Legal', links: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }, { label: 'Contact', href: '/contact' }] },
              ]}
              activeHref="/docs/components"
              legal={
                <span className="flex flex-wrap items-center gap-3">
                  <span>© 2026 Example</span>
                  <Link href="/privacy" variant="muted" className="text-xs">
                    Privacy
                  </Link>
                </span>
              }
            />
          </div>
        }
        code={`<SiteFooter
  brand={<strong>Example</strong>}
  tagline="Ship UI your AI understands."
  columns={[
    { title: 'Product', links: [{ label: 'Docs', href: '/docs' }] },
    { title: 'Legal', links: [{ label: 'Privacy', href: '/privacy' }] },
  ]}
  legal={<span>© 2026 Example</span>}
/>`}
        usage={`// Keep each destination in exactly one column; use legal for the bottom row.`}
        types={`type SiteFooterProps = {
  brand?: React.ReactNode;
  tagline?: string;
  contact?: React.ReactNode;
  socialLinks?: { href: string; label: string; icon?: ReactNode }[];
  columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[];
  newsletter?: React.ReactNode;
  legal?: React.ReactNode;
  linkComponent?: React.ElementType;
  linkHrefProp?: 'href' | 'to';
  activeHref?: string;
  match?: 'prefix' | 'exact';
};`}
      />
      <DemoCard
        title="Full marketing shell"
        preview={
          <div className="w-full overflow-hidden rounded-xl border border-border">
            <AnnouncementBar message="New: the consent package is out" href="/changelog" actionLabel="See what's new" tone="brand" />
            <SiteHeader
              brand={<span className="text-base font-bold">Example</span>}
              items={[
                { href: '/docs', label: 'Docs' },
                { href: '/pricing', label: 'Pricing' },
                { href: '/changelog', label: 'Changelog' },
              ]}
            />
            <SiteFooter
              brand={<span className="text-base font-bold">Example</span>}
              tagline="Ship UI your AI understands."
              contact={<span>hello@example.com</span>}
              socialLinks={[
                { href: 'https://github.com/example', label: 'GitHub' },
                { href: 'https://x.com/example', label: 'X' },
              ]}
              columns={[
                { title: 'Product', links: [{ label: 'Docs', href: '/docs' }, { label: 'Components', href: '/docs/components' }] },
                { title: 'Resources', links: [{ label: 'Changelog', href: '/changelog' }, { label: 'Articles', href: '/articles' }] },
                { title: 'Company', links: [{ label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }] },
                { title: 'Compare', links: [{ label: 'vs Radix', href: '/compare/radix' }, { label: 'vs shadcn', href: '/compare/shadcn' }] },
                { title: 'Legal', links: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }] },
              ]}
              newsletter={<Newsletter title="Stay in the loop" description="Product updates, no noise." onSubmit={() => undefined} />}
              legal={<span>© 2026 Example</span>}
            />
          </div>
        }
        code={`<AnnouncementBar message="New: the consent package is out" href="/changelog" actionLabel="See what's new" tone="brand" />
<SiteHeader brand={<strong>Example</strong>} items={navItems} />
<SiteFooter
  brand={<strong>Example</strong>}
  tagline="Ship UI your AI understands."
  contact={<a href="mailto:hello@example.com">hello@example.com</a>}
  socialLinks={[{ href: 'https://github.com/example', label: 'GitHub' }]}
  columns={footerColumns}
  newsletter={<Newsletter title="Stay in the loop" onSubmit={subscribe} />}
  legal={<span>© 2026 Example</span>}
/>`}
        usage={`// Five link columns plus the brand cell fill a 6-track grid.
// With a sticky AnnouncementBar, offset the header: className="top-9".`}
      />
    </>
  );
}
