import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const alertVariants = cva(
  'relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7',
  {
    variants: {
      variant: {
        default: 'bg-background text-foreground border-border',
        destructive: 'border-destructive/50 text-destructive bg-destructive/10 [&>svg]:text-destructive',
        /** Alias kept for Bootstrap/shadcn-style codebases. */
        danger: 'border-destructive/50 text-destructive bg-destructive/10 [&>svg]:text-destructive',
        success: 'border-success/50 text-success-ink bg-success/10 [&>svg]:text-success-ink',
        warning: 'border-warning/50 text-warning-ink bg-warning/10 [&>svg]:text-warning-ink',
        info: 'border-info/50 text-info-ink bg-info/10 [&>svg]:text-info-ink',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type AlertProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof alertVariants> & {
    /** Actions rendered on their own row under the message (retry, dismiss, details). */
    actions?: React.ReactNode;
    /** Adds a dismiss button in the top corner when provided. */
    onDismiss?: () => void;
    /** Accessible name for the dismiss button. Default "Dismiss". */
    dismissLabel?: string;
  };

/**
 * Inline alert for status messages and notifications. Supports
 * semantic variants (destructive, success, warning, info) with
 * matching icon colors. Renders role="alert" for screen readers.
 */
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, actions, onDismiss, dismissLabel = 'Dismiss', children, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(alertVariants({ variant }), onDismiss && 'pe-10', className)}
      {...props}
    >
      {children}
      {actions && <div className="mt-2 flex flex-wrap items-center gap-2">{actions}</div>}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="absolute end-2 top-2 rounded p-1 text-current opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-3.5 w-3.5">
            <path d="m4 4 8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </div>
  )
);
Alert.displayName = 'Alert';

export type AlertTitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  /** Element for the title. Default 'h5'; use 'p' when an alert is a callout rather than a document section. */
  as?: 'p' | 'h2' | 'h3' | 'h4' | 'h5';
};

/** Title heading inside an Alert. */
const AlertTitle = React.forwardRef<HTMLHeadingElement, AlertTitleProps>(
  ({ className, as: Title = 'h5', ...props }, ref) => (
    <Title
      ref={ref}
      className={cn('mb-1 font-medium leading-none tracking-tight', className)}
      {...props}
    />
  )
);
AlertTitle.displayName = 'AlertTitle';

export type AlertDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

/** Description text inside an Alert. */
const AlertDescription = React.forwardRef<HTMLParagraphElement, AlertDescriptionProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('text-sm [&_p]:leading-relaxed', className)}
      {...props}
    />
  )
);
AlertDescription.displayName = 'AlertDescription';

export { Alert, AlertTitle, AlertDescription, alertVariants };
