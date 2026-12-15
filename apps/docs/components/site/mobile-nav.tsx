'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@slipstream-ui/i18n/react';
import { NAV_SECTIONS, navSectionLabel, sectionFirstHref, type NavSection } from '@/lib/nav';

function sectionHrefs(section: NavSection): string[] {
  return [
    ...(section.items ?? []).map((item) => item.href),
    ...(section.groups ?? []).flatMap((group) => group.items.map((item) => item.href)),
  ];
}

function hrefMatches(pathname: string, href: string): boolean {
  // Segment-boundary match: '/docs/components/button' must not claim
  // '/docs/components/button-group', and bare '/docs' only matches itself.
  return pathname === href || (href !== '/docs' && pathname.startsWith(`${href}/`));
}

/** Horizontal scrollable section pills shown below lg, where the sidebar hides. */
export function MobileNav() {
  const pathname = usePathname();
  const { t } = useI18n();

  // Only top-level sections on mobile: listing every component pill here
  // overflowed narrow viewports and truncated labels ("COMPON…").
  const sections = NAV_SECTIONS.map((section) => ({
    href: sectionFirstHref(section),
    hrefs: sectionHrefs(section),
    label: navSectionLabel(section, t),
  }));

  // The pills duplicate the docs sidebar, so only show them on docs-scoped
  // routes. Marketing pages get a compact row of the top-level destinations.
  const docsScoped = pathname.startsWith('/docs') || pathname === '/playground';

  if (!docsScoped) {
    // Marketing pages: the desktop nav links are hidden below md, so expose
    // the same top-level destinations as a compact horizontal pill row.
    const marketingLinks = [
      { href: '/docs', label: t('shell.docs') },
      { href: '/docs/components', label: t('shell.components') },
      { href: '/docs/templates', label: t('shell.templates') },
      { href: '/changelog', label: t('shell.changelog') },
    ];
    return (
      <nav
        aria-label={t('site.mobileNavAria')}
        className="sticky top-14 z-30 -mx-4 border-b border-border bg-background px-4 py-2 md:hidden"
      >
        <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {marketingLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-border px-3.5 py-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label={t('site.mobileNavAria')}
      className="sticky top-14 z-30 -mx-4 border-b border-border bg-background px-4 py-2 lg:hidden"
    >
      <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {sections.map((item) => {
          const isActive = item.hrefs.some((href) => hrefMatches(pathname, href));
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full border px-3.5 py-2 text-xs transition-colors ${
                isActive
                  ? 'border-primary/50 bg-primary/10 font-medium text-primary'
                  : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
