'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Popover, PopoverContent, PopoverTrigger } from '../popover/Popover';

export type NotificationItem = {
  /** Stable identity for lists and mark-as-read handlers. */
  id: string;
  /** Primary line. */
  title: string;
  /** Secondary line. */
  description?: string;
  /** Preformatted timestamp ("2m", "Yesterday"). */
  time?: string;
  /** Destination URL; renders the row as a link. */
  href?: string;
  /** Unread rows get a dot and an announced suffix. */
  unread?: boolean;
  /** Selection handler for rows without a href. */
  onSelect?: () => void;
};

export type NotificationMenuProps = {
  /** Notifications in display order. */
  notifications: NotificationItem[];
  /** Unread count override; defaults to the number of unread items. */
  unreadCount?: number;
  /** Renders a "mark all read" action when provided. */
  onMarkAllRead?: () => void;
  /** Called with the item id when a row is selected. */
  onOpenItem?: (id: string) => void;
  /** Shown when there are no notifications. Default 'No notifications'. */
  emptyLabel?: string;
  /** Accessible name for the trigger. Default 'Notifications'. */
  label?: string;
  /** Panel heading. Default 'Notifications'. */
  title?: string;
  /** Mark-all action label. Default 'Mark all read'. */
  markAllLabel?: string;
  /** Called when the panel opens or closes, e.g. to mark notifications read on open. */
  onOpenChange?: (open: boolean) => void;
  /** Router link element for rows with an href (Next Link, react-router Link). */
  linkComponent?: React.ElementType;
  /** Prop name used to pass the destination to linkComponent. Default 'href'. */
  linkHrefProp?: 'href' | 'to';
  className?: string;
};

function BellIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </svg>
  );
}

/**
 * Bell trigger with an unread badge and a notification panel. The unread count
 * is part of the trigger's accessible name, and unread rows carry a textual
 * marker, so the state is never conveyed by colour alone. Selection closes the
 * panel; navigation is left to the consumer.
 */
export function NotificationMenu({
  notifications,
  unreadCount,
  onMarkAllRead,
  onOpenItem,
  emptyLabel = 'No notifications',
  label = 'Notifications',
  title = 'Notifications',
  markAllLabel = 'Mark all read',
  onOpenChange,
  linkComponent,
  linkHrefProp = 'href',
  className,
}: NotificationMenuProps) {
  const [open, setOpen] = React.useState(false);
  const Link = linkComponent ?? 'a';
  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };
  const unread = Math.max(
    0,
    unreadCount ?? notifications.filter((item) => item.unread).length
  );

  const select = (item: NotificationItem) => {
    item.onSelect?.();
    onOpenItem?.(item.id);
    handleOpenChange(false);
  };

  const rowClass =
    'flex w-full items-start gap-2 px-3 py-2.5 text-left transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring';

  return (
    <Popover open={open} onOpenChange={handleOpenChange} className={className}>
      <PopoverTrigger
        aria-label={unread > 0 ? `${label} (${unread} unread)` : label}
        className="relative h-10 w-10 rounded-full border-0 bg-transparent p-0 hover:bg-muted"
      >
        <BellIcon />
        {unread > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-none text-destructive-foreground"
          >
            {unread > 99 ? '99+' : unread}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-2rem)] p-0">
        <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2">
          <h2 className="text-sm font-semibold">{title}</h2>
          {unread > 0 && onMarkAllRead && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="rounded text-xs font-medium text-primary-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {markAllLabel}
            </button>
          )}
        </div>
        {notifications.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="max-h-80 overflow-y-auto">
            {notifications.map((item) => {
              const content = (
                <>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                      item.unread ? 'bg-primary' : 'bg-transparent'
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium">
                        {item.unread && <span className="sr-only">Unread </span>}
                        {item.title}
                      </span>
                      {item.time && (
                        <span className="shrink-0 text-xs text-muted-foreground">{item.time}</span>
                      )}
                    </span>
                    {item.description && (
                      <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">
                        {item.description}
                      </span>
                    )}
                  </span>
                </>
              );

              return (
                <li key={item.id} className="border-b border-border last:border-b-0">
                  {item.href ? (
                    <Link
                      {...(linkHrefProp === 'to' ? { to: item.href } : { href: item.href })}
                      onClick={() => select(item)}
                      className={rowClass}
                    >
                      {content}
                    </Link>
                  ) : (
                    <button type="button" onClick={() => select(item)} className={rowClass}>
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}
