import * as React from 'react';
import { cn } from '../../utils/cn';

export type ResultPanelStatus = 'success' | 'error' | 'pending' | 'info';

export type ResultPanelProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Outcome being announced; drives role (alert vs status) and tone. */
  status: ResultPanelStatus;
  /** Headline, e.g. "Application submitted". */
  title: React.ReactNode;
  /** Supporting detail under the title. */
  children?: React.ReactNode;
  /** Next actions — buttons or links. */
  actions?: React.ReactNode;
};

const statusStyles: Record<ResultPanelStatus, string> = {
  success: 'border-success/50 bg-success/10 text-success-ink',
  error: 'border-destructive/50 bg-destructive/10 text-destructive',
  pending: 'border-info/50 bg-info/10 text-info-ink',
  info: 'border-info/50 bg-info/10 text-info-ink',
};

const statusRoles: Record<ResultPanelStatus, 'alert' | 'status'> = {
  success: 'status',
  error: 'alert',
  pending: 'status',
  info: 'status',
};

/**
 * End-of-flow result panel for wizards, payments and applications: a
 * status-toned card announcing success/error/pending/info through
 * `role="alert"` (error) or `role="status"` (everything else), with slots
 * for detail copy and next actions. Compose with Button for the actions.
 */
export const ResultPanel = React.forwardRef<HTMLDivElement, ResultPanelProps>(
  function ResultPanel({ status, title, children, actions, className, ...props }, ref) {
    return (
      <div
        ref={ref}
        role={statusRoles[status]}
        aria-live={statusRoles[status] === 'status' ? 'polite' : undefined}
        className={cn(
          'flex flex-col gap-3 rounded-lg border px-5 py-4 text-sm',
          statusStyles[status],
          className
        )}
        {...props}
      >
        <p className="font-medium">{title}</p>
        {children && <div className="text-sm opacity-90">{children}</div>}
        {actions && <div className="flex flex-wrap gap-2 pt-1">{actions}</div>}
      </div>
    );
  }
);
