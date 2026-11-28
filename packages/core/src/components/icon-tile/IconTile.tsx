import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const iconTileVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center rounded-lg [&_svg]:shrink-0',
  {
    variants: {
      tone: {
        default: 'bg-muted text-muted-foreground',
        primary: 'bg-primary/10 text-primary-ink',
        success: 'bg-success/10 text-success-ink',
        warning: 'bg-warning/10 text-warning-ink',
        info: 'bg-info/10 text-info-ink',
        destructive: 'bg-destructive/10 text-destructive',
      },
      size: {
        sm: 'h-8 w-8 [&_svg]:h-4 [&_svg]:w-4',
        md: 'h-10 w-10 [&_svg]:h-5 [&_svg]:w-5',
        lg: 'h-12 w-12 [&_svg]:h-6 [&_svg]:w-6',
      },
    },
    defaultVariants: {
      tone: 'default',
      size: 'md',
    },
  }
);

export type IconTileProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof iconTileVariants> & {
    /** Optional count or status marker pinned to the tile's top-right corner. */
    badge?: React.ReactNode;
  };

/**
 * Tinted square surface for an icon — feature bullets, status markers and
 * empty-state accents. `badge` renders a small counter or dot over the
 * corner; tone pairs follow the Alert convention (ink text on a tint).
 */
const IconTile = React.forwardRef<HTMLSpanElement, IconTileProps>(
  ({ className, tone, size, badge, children, ...props }, ref) => (
    <span ref={ref} className={cn(iconTileVariants({ tone, size }), className)} {...props}>
      {children}
      {badge !== undefined && badge !== null && (
        <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground">
          {badge}
        </span>
      )}
    </span>
  )
);
IconTile.displayName = 'IconTile';

export { IconTile, iconTileVariants };
