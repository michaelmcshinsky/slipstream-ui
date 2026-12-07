import * as React from 'react';
import { cn } from '../../utils/cn';
import { linkDestination, type LinkLikeProps } from '../../utils/link';
import { SocialLinks, type SocialLink } from '../social-links/SocialLinks';

export type SiteFooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type SiteFooterColumn = {
  title: string;
  links: SiteFooterLink[];
};

export type SiteFooterProps = React.HTMLAttributes<HTMLElement> & LinkLikeProps & {
  /** Brand slot (logo/lockup). */
  brand?: React.ReactNode;
  /** Short line under the brand. */
  tagline?: string;
  /** Contact block under the tagline (address, email, phone). */
  contact?: React.ReactNode;
  /** Social/profile links rendered under the contact block. */
  socialLinks?: SocialLink[];
  columns: SiteFooterColumn[];
  /**
   * Capture slot (typically `<Newsletter />`) rendered as a full-width band
   * between the link grid and the legal bar.
   */
  newsletter?: React.ReactNode;
  /** Bottom bar (copyright, legal, status links). */
  legal?: React.ReactNode;
  /** Current route, used to mark the matching link with aria-current="page". */
  activeHref?: string;
  /** Prefix matching highlights /docs when on /docs/installation (default). */
  match?: 'prefix' | 'exact';
};

function isActive(itemHref: string, activeHref: string | undefined, match: 'prefix' | 'exact'): boolean {
  if (!activeHref) return false;
  if (itemHref === activeHref) return true;
  if (match === 'exact') return false;
  return activeHref.startsWith(itemHref.endsWith('/') ? itemHref : `${itemHref}/`);
}

/**
 * Marketing footer: brand + tagline column, link columns, and a legal bar.
 * Router-agnostic through `linkComponent` + `linkHrefProp`; external links
 * get safe rel, and the current route is marked with aria-current.
 */
export function SiteFooter({
  brand,
  tagline,
  contact,
  socialLinks,
  columns,
  newsletter,
  legal,
  linkComponent,
  linkHrefProp = 'href',
  activeHref,
  match = 'prefix',
  className,
  ...props
}: SiteFooterProps) {
  const Link = linkComponent ?? 'a';
  const destination = (href: string) => linkDestination(href, linkHrefProp);

  /*
   * The brand cell plus the link columns share one grid. Up to three link
   * columns keep the historical 4-track layout; wider footers get the tracks
   * they need (5 or 6) instead of wrapping a lone column onto a second row.
   * The class must stay a literal for Tailwind's purge scan.
   */
  const lgColumns =
    columns.length <= 3 ? 'lg:grid-cols-4' : columns.length === 4 ? 'lg:grid-cols-5' : 'lg:grid-cols-6';

  return (
    <footer className={cn('border-t border-border bg-muted/30', className)} {...props}>
      <div className={cn('mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6', lgColumns)}>
        <div className="min-w-0">
          {brand}
          {tagline && <p className="mt-3 max-w-56 text-sm text-muted-foreground">{tagline}</p>}
          {contact && <div className="mt-3 max-w-56 text-sm text-muted-foreground">{contact}</div>}
          {socialLinks && socialLinks.length > 0 && (
            <SocialLinks links={socialLinks} className="mt-4" />
          )}
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {column.title}
            </h2>
            <ul className="m-0 list-none space-y-2 p-0 text-sm">
              {column.links.map((link) => {
                const active = isActive(link.href, activeHref, match);
                return (
                  <li key={`${column.title}-${link.href}-${link.label}`}>
                    <Link
                      {...destination(link.href)}
                      aria-current={active ? 'page' : undefined}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={cn(
                        'transition-colors hover:text-foreground',
                        active ? 'font-medium text-foreground' : 'text-muted-foreground'
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      {newsletter && (
        <div className="border-t border-border">
          <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">{newsletter}</div>
        </div>
      )}
      {legal && (
        <div className="border-t border-border">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:px-6">
            {legal}
          </div>
        </div>
      )}
    </footer>
  );
}
