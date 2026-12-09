import * as React from 'react';
import { cn } from '../../utils/cn';

export type TopbarProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Slot before the breadcrumbs: a menu button, logo or back link. */
  leading?: React.ReactNode;
  /** Breadcrumb trail or page context. */
  breadcrumbs?: React.ReactNode;
  /** Search field or command trigger. Wraps to its own row below `sm`. */
  search?: React.ReactNode;
  /** Action buttons shown before the user slot. */
  actions?: React.ReactNode;
  /** User menu or avatar at the trailing edge. */
  user?: React.ReactNode;
  /** Show the bottom border. Default true. */
  bordered?: boolean;
  /** Stick to the top of the scroll container. Default false. */
  sticky?: boolean;
  /** Accessible name for the toolbar group. Default 'Application toolbar'. */
  label?: string;
};

/**
 * Horizontal application bar for product chrome: leading control,
 * breadcrumbs, search, actions and a user menu. A layout shell only - it owns
 * spacing and responsive wrapping, not routing or state. Pair with AppShell's
 * `header` slot, or use it standalone inside a page.
 */
export function Topbar({
  leading,
  breadcrumbs,
  search,
  actions,
  user,
  bordered = true,
  sticky = false,
  label = 'Application toolbar',
  className,
  children,
  ...props
}: TopbarProps) {
  const trailing = actions || user || children;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'flex w-full flex-wrap items-center gap-3 bg-background/80 px-4 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        bordered && 'border-b border-border',
        sticky && 'sticky top-0 z-30',
        className
      )}
      {...props}
    >
      {leading && <div className="flex shrink-0 items-center">{leading}</div>}
      {breadcrumbs && (
        <div className="hidden min-w-0 items-center md:flex">{breadcrumbs}</div>
      )}
      {search && (
        <div className="order-last w-full min-w-0 sm:order-none sm:flex-1">{search}</div>
      )}
      {trailing && (
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {actions}
          {children}
          {user}
        </div>
      )}
    </div>
  );
}
