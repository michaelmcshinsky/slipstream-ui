import * as React from 'react';
import { cn } from '../../utils/cn';
import { Badge, type BadgeProps } from '../badge/Badge';
import { CoverImage, type CoverImageProps } from '../cover-image/CoverImage';
import { linkDestination, type LinkLikeProps } from '../../utils/link';

export type MediaCardChip = {
  /** Chip content - text, an icon plus text, or a small score. */
  label: React.ReactNode;
  /** Badge variant; quiet outline tones fit status metadata best. */
  variant?: BadgeProps['variant'];
  /** Leading status dot. */
  dot?: boolean;
};

export type MediaCardProps = Omit<React.HTMLAttributes<HTMLElement>, 'title'> & LinkLikeProps & {
  /** Card title. */
  title: string;
  /** Supporting copy under the title. */
  description?: React.ReactNode;
  /** Destination URL; the whole card becomes one link when set. */
  href?: string;
  /**
   * Stretched-link destination: the title becomes the link and its overlay
   * covers the card, so `overlay` controls stay clickable. Use this instead of
   * `href` when the cover hosts interactive elements.
   */
  cardHref?: string;
  /** Cover art rendered through CoverImage (seeded gradient fallback included). */
  cover?: Omit<CoverImageProps, 'className'>;
  /** Replaces `cover` when the default CoverImage cannot express the surface (custom art, badges or controls baked into the cover). */
  coverSlot?: React.ReactNode;
  /** Absolutely positioned layer over the cover for a date badge or favourite/compare controls. Pair with `cardHref` so the controls stay clickable. */
  overlay?: React.ReactNode;
  /** Leading column beside the cover in `layout="row"` (date tile, avatar, status rail). */
  leading?: React.ReactNode;
  /** Extra attributes for the card link (`rel="sponsored"`, target, data-*). Ignored when the card is not a link. */
  linkProps?: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>;
  /** Metadata line under the description (date, location, deadline). */
  meta?: React.ReactNode;
  /** Status/category chips rendered as Badges. */
  chips?: MediaCardChip[];
  /** Bottom slot for a details affordance or secondary text. Non-interactive when the card is a link. */
  footer?: React.ReactNode;
  /** 'vertical' stacks cover over content; 'row' puts a fixed-width cover beside it. */
  layout?: 'vertical' | 'row';
};

/**
 * Media card for event, article and listing grids: CoverImage on top (or
 * beside in `layout="row"`), title, description, metadata line, status chips
 * and an optional footer. With `href` the entire card is a single link —
 * one target, one hover state, one focus ring — so keep `footer` free of
 * nested interactive elements.
 */
export const MediaCard = React.forwardRef<HTMLElement, MediaCardProps>(function MediaCard(
  {
    title,
    description,
    href,
    cardHref,
    cover,
    coverSlot,
    overlay,
    leading,
    linkProps,
    meta,
    chips,
    footer,
    layout = 'vertical',
    linkComponent,
    linkHrefProp = 'href',
    className,
    ...props
  },
  ref
) {
  const Link = linkComponent ?? 'a';
  const stretched = Boolean(cardHref);
  const destination = href && !stretched ? linkDestination(href, linkHrefProp) : undefined;
  const stretchedDestination = cardHref ? linkDestination(cardHref, linkHrefProp) : undefined;
  const row = layout === 'row';

  const body = (
    <>
      {row && leading && <div className="flex shrink-0 items-stretch">{leading}</div>}
      {(cover || coverSlot) && (
        <div className={cn('relative', row ? 'w-36 shrink-0 sm:w-44' : 'w-full')}>
          {coverSlot ? (
            <div className={cn('relative h-full', !row && 'border-b border-border')}>{coverSlot}</div>
          ) : cover ? (
            <CoverImage
              {...cover}
              className={cn('h-full', !row && 'rounded-none border-b border-border')}
            />
          ) : null}
          {overlay && (
            <div
              className={cn(
                'pointer-events-none absolute inset-0',
                stretched && 'z-10 [&_a]:pointer-events-auto [&_button]:pointer-events-auto'
              )}
            >
              {overlay}
            </div>
          )}
        </div>
      )}
      <div className={cn('flex min-w-0 flex-1 flex-col gap-2', row ? 'p-4' : 'p-5')}>
        {chips && chips.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {chips.map((chip, index) => (
              <Badge
                key={typeof chip.label === 'string' ? chip.label : index}
                variant={chip.variant ?? 'outline'}
                size="sm"
                dot={chip.dot}
              >
                {chip.label}
              </Badge>
            ))}
          </div>
        )}
        <h3 className="font-semibold tracking-tight transition-colors group-hover:text-primary-ink">
          {stretched && stretchedDestination ? (
            <Link
              {...linkProps}
              {...stretchedDestination}
              className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        {description && (
          <div className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{description}</div>
        )}
        {meta && <div className="text-xs text-muted-foreground">{meta}</div>}
        {footer && (
          <div className={cn('mt-auto pt-2 text-xs text-muted-foreground', stretched && 'relative z-10')}>
            {footer}
          </div>
        )}
      </div>
    </>
  );

  const cardClass = cn(
    'group flex h-full overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-colors hover:border-primary/40',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    row ? 'flex-row' : 'flex-col',
    stretched && 'relative isolate',
    className
  );

  return (
    <article ref={ref as never} className="h-full" {...props}>
      {href && destination ? (
        <Link {...linkProps} {...destination} className={cardClass}>
          {body}
        </Link>
      ) : (
        <div className={cardClass}>{body}</div>
      )}
    </article>
  );
});

MediaCard.displayName = 'MediaCard';
