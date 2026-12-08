import * as React from 'react';
import { cn } from '../../utils/cn';
import { linkDestination, type LinkLikeProps } from '../../utils/link';

export type FeaturedPostProps = Omit<React.HTMLAttributes<HTMLElement>, 'title'> &
  LinkLikeProps & {
    /** Post title. */
    title: string;
    /** Destination URL. */
    href: string;
    /** Category, series or content type shown above the title. */
    eyebrow?: string;
    /** Excerpt or summary copy. */
    description?: string;
    /** Cover image, illustration or video poster. */
    media?: React.ReactNode;
    /** Date, read time, author or other metadata. */
    meta?: React.ReactNode;
    /** Heading level for the title. Default 2 for top-of-page features. */
    level?: 2 | 3;
  };

/**
 * Large editorial card for the top story of a content hub. The whole card is
 * one link — do not nest buttons or other links inside it. Media sits beside
 * the copy on wide screens and stacks above it on small screens.
 */
export const FeaturedPost = React.forwardRef<HTMLElement, FeaturedPostProps>(function FeaturedPost(
  {
    title,
    href,
    eyebrow,
    description,
    media,
    meta,
    level = 2,
    linkComponent,
    linkHrefProp = 'href',
    className,
    ...props
  },
  ref
) {
  const Link = linkComponent ?? 'a';
  const Heading = level === 3 ? 'h3' : 'h2';

  return (
    <article ref={ref as never} className={cn('h-full', className)} {...props}>
      <Link
        {...linkDestination(href, linkHrefProp)}
        className={cn(
          'group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-colors hover:border-primary/40 md:flex-row',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
        )}
      >
        {media && (
          <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-muted md:aspect-auto md:w-5/12 [&_img]:h-full [&_img]:w-full [&_img]:object-cover">
            {media}
          </div>
        )}
        <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-ink">{eyebrow}</p>
          )}
          <Heading className="text-2xl font-bold tracking-tight transition-colors group-hover:text-primary-ink md:text-3xl">
            {title}
          </Heading>
          {description && (
            <p className="line-clamp-3 text-base leading-relaxed text-muted-foreground">{description}</p>
          )}
          {meta && <div className="mt-auto pt-2 text-sm text-muted-foreground">{meta}</div>}
        </div>
      </Link>
    </article>
  );
});
