'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { linkDestination, type LinkLikeProps } from '../../utils/link';
import { Badge } from '../badge/Badge';
import { Button } from '../button/Button';
import { SegmentedControl } from '../segmented-control/SegmentedControl';

export type PricingFeature = {
  /** Feature label shown in the tier's list. */
  label: string;
  /** When false the feature renders muted with a "not included" marker. */
  included?: boolean;
};

export type PricingTier = {
  /** Tier name, e.g. "Pro". */
  name: string;
  /** Short descriptor under the name. */
  description?: string;
  /**
   * Display price strings — the consumer owns currency formatting and i18n.
   * Provide `monthlyPrice` and/or `annualPrice`; the billing toggle appears
   * automatically when both exist on any tier.
   */
  monthlyPrice?: string;
  annualPrice?: string;
  /** Unit suffix after the price, e.g. "/mo" or "/seat/mo". */
  priceSuffix?: string;
  /** Feature list. Strings are shorthand for `{ label }`. */
  features: Array<string | PricingFeature>;
  /** Emphasizes the tier: primary ring + "Most popular" badge. */
  highlight?: boolean;
  /** Badge text when `highlight` is set (default "Most popular"). */
  highlightLabel?: string;
  /** CTA destination. Omit for tiers without a self-serve action. */
  ctaHref?: string;
  ctaLabel?: string;
};

export type PricingTableProps = React.HTMLAttributes<HTMLDivElement> &
  LinkLikeProps & {
    tiers: PricingTier[];
    /**
     * Billing toggle. 'auto' (default) shows the toggle when any tier has both
     * prices; 'monthly'/'annual' force one period and hide the toggle.
     */
    billing?: 'auto' | 'monthly' | 'annual';
    /** Accessible name for the billing toggle (default "Billing period"). */
    billingLabel?: string;
    /** Monthly option label (default "Monthly"). */
    monthlyLabel?: string;
    /** Annual option label (default "Annual"). */
    annualLabel?: string;
    /** Default highlight badge text when a tier does not override it (default "Most popular"). */
    popularLabel?: string;
  };

const featureMarker = (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    className="mt-0.5 h-4 w-4 shrink-0 text-success"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 8.5l3.2 3L13 4.5" />
  </svg>
);

const excludedMarker = (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M4 8h8" />
  </svg>
);

/**
 * Pricing cards with an optional monthly/annual toggle. Tiers stack to a
 * single column on narrow screens (320px-safe) and spread across columns on
 * `md` and up. The highlighted tier gets the primary ring and a badge.
 */
export function PricingTable({
  className,
  tiers,
  billing = 'auto',
  billingLabel = 'Billing period',
  monthlyLabel = 'Monthly',
  annualLabel = 'Annual',
  popularLabel = 'Most popular',
  linkComponent,
  linkHrefProp = 'href',
  ...props
}: PricingTableProps) {
  const [period, setPeriod] = React.useState<'monthly' | 'annual'>('monthly');
  const LinkEl = linkComponent ?? 'a';

  const hasBoth = tiers.some((tier) => tier.monthlyPrice && tier.annualPrice);
  const showToggle = billing === 'auto' ? hasBoth : false;
  const effectivePeriod = billing === 'monthly' || billing === 'annual' ? billing : period;

  const priceFor = (tier: PricingTier): string | undefined => {
    if (effectivePeriod === 'annual') return tier.annualPrice ?? tier.monthlyPrice;
    return tier.monthlyPrice ?? tier.annualPrice;
  };

  return (
    <div className={cn('w-full', className)} {...props}>
      {showToggle && (
        <div className="mb-6 flex justify-center">
          <SegmentedControl
            aria-label={billingLabel}
            options={[
              { value: 'monthly', label: monthlyLabel },
              { value: 'annual', label: annualLabel },
            ]}
            value={period}
            onValueChange={(value) => setPeriod(value as 'monthly' | 'annual')}
            size="md"
          />
        </div>
      )}
      <div
        className={cn(
          'grid grid-cols-1 gap-4',
          tiers.length >= 2 && 'md:grid-cols-2',
          tiers.length >= 3 && 'xl:grid-cols-3'
        )}
      >
        {tiers.map((tier) => {
          const price = priceFor(tier);
          return (
            <div
              key={tier.name}
              className={cn(
                'relative flex h-full flex-col rounded-xl border bg-card p-6 shadow-sm',
                tier.highlight ? 'border-primary ring-2 ring-primary/30' : 'border-border'
              )}
            >
              {tier.highlight && (
                <Badge variant="default" size="sm" className="absolute -top-2.5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2">
                  {tier.highlightLabel ?? popularLabel}
                </Badge>
              )}
              <h3 className="text-base font-semibold">{tier.name}</h3>
              {tier.description && (
                <p className="mt-1 text-sm text-muted-foreground">{tier.description}</p>
              )}
              {price !== undefined && (
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold tracking-tight">{price}</span>
                  {tier.priceSuffix && (
                    <span className="text-sm text-muted-foreground">{tier.priceSuffix}</span>
                  )}
                </p>
              )}
              {tier.features.length > 0 && (
                <ul className="mt-5 flex-1 space-y-2.5">
                  {tier.features.map((feature) => {
                    const { label, included = true } =
                      typeof feature === 'string' ? { label: feature } : feature;
                    return (
                      <li
                        key={label}
                        className={cn(
                          'flex items-start gap-2 text-sm',
                          included ? 'text-foreground' : 'text-muted-foreground'
                        )}
                      >
                        {included ? featureMarker : excludedMarker}
                        <span>{label}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
              {tier.ctaHref && tier.ctaLabel && (
                <Button
                  asChild
                  variant={tier.highlight ? 'default' : 'outline'}
                  className="mt-6 w-full"
                >
                  <LinkEl {...linkDestination(tier.ctaHref, linkHrefProp)}>
                    {tier.ctaLabel}
                  </LinkEl>
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
