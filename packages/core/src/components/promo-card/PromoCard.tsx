import * as React from 'react';
import { cn } from '../../utils/cn';

export type PromoCardProps = React.HTMLAttributes<HTMLElement> & {
  /** Promo headline. */
  title: string;
  /** Supporting copy under the headline. */
  description?: string;
  /** Small label above the title (e.g. "Webinar", "Guide"). */
  eyebrow?: string;
  /** CTA buttons or links — typically Button asChild. */
  actions?: React.ReactNode;
  /** Surface tone. Default 'default'. */
  tone?: 'default' | 'muted' | 'brand' | 'inverse';
};

const toneClasses: Record<NonNullable<PromoCardProps['tone']>, string> = {
  default: 'border-border bg-card',
  muted: 'border-border bg-muted/50',
  brand: 'border-transparent bg-primary text-primary-foreground',
  inverse: 'border-transparent bg-foreground text-background',
};

const contentToneClasses: Record<NonNullable<PromoCardProps['tone']>, string> = {
  default: 'text-muted-foreground',
  muted: 'text-muted-foreground',
  brand: 'text-primary-foreground/80',
  inverse: 'text-background/70',
};

const eyebrowToneClasses: Record<NonNullable<PromoCardProps['tone']>, string> = {
  default: 'text-primary-ink',
  muted: 'text-primary-ink',
  brand: 'text-primary-foreground/80',
  inverse: 'text-background/70',
};

/**
 * Compact promotional card for a single call to action — a guide, webinar,
 * report or signup band inside a content hub. Unlike ArticleCard the card is
 * not a link itself; put the destination in `actions`.
 */
export const PromoCard = React.forwardRef<HTMLElement, PromoCardProps>(function PromoCard(
  { title, description, eyebrow, actions, tone = 'default', className, ...props },
  ref
) {
  return (
    <aside
      ref={ref}
      className={cn('rounded-xl border p-6 shadow-sm', toneClasses[tone], className)}
      {...props}
    >
      {eyebrow && (
        <p className={cn('text-xs font-semibold uppercase tracking-widest', eyebrowToneClasses[tone])}>
          {eyebrow}
        </p>
      )}
      <h3 className="mt-1 text-lg font-semibold tracking-tight">{title}</h3>
      {description && (
        <p className={cn('mt-2 text-sm leading-relaxed', contentToneClasses[tone])}>{description}</p>
      )}
      {actions && <div className="mt-4 flex flex-wrap items-center gap-2">{actions}</div>}
    </aside>
  );
});
