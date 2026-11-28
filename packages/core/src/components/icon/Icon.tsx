import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const iconVariants = cva('inline-flex shrink-0 items-center justify-center [&_svg]:shrink-0', {
  variants: {
    size: {
      sm: '[&_svg]:h-3.5 [&_svg]:w-3.5',
      md: '[&_svg]:h-4 [&_svg]:w-4',
      lg: '[&_svg]:h-5 [&_svg]:w-5',
      xl: '[&_svg]:h-6 [&_svg]:w-6',
    },
    tone: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      primary: 'text-primary-ink',
      success: 'text-success-ink',
      warning: 'text-warning-ink',
      info: 'text-info-ink',
      destructive: 'text-destructive',
    },
  },
  defaultVariants: {
    size: 'md',
    tone: 'default',
  },
});

export type IconProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof iconVariants> & {
    /**
     * The SVG to render (any icon component that forwards props to <svg>).
     * Alternatively pass the SVG element as children.
     */
    icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    /** Accessible name when the icon carries meaning on its own. */
    label?: string;
  };

/**
 * Consistent sizing and tinting for consumer-supplied icons. Decorative by
 * default (`aria-hidden`); pass `label` to expose the icon to assistive tech
 * when it carries meaning on its own.
 */
const Icon = React.forwardRef<HTMLSpanElement, IconProps>(
  ({ className, size, tone, icon: IconComponent, label, children, ...props }, ref) => (
    <span
      ref={ref}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(iconVariants({ size, tone }), className)}
      {...props}
    >
      {IconComponent ? <IconComponent aria-hidden="true" focusable="false" /> : children}
    </span>
  )
);
Icon.displayName = 'Icon';

export { Icon, iconVariants };
