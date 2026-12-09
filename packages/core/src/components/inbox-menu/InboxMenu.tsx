'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Popover, PopoverContent, PopoverTrigger } from '../popover/Popover';

export type InboxMessage = {
  /** Stable identity for lists and open handlers. */
  id: string;
  /** Sender or channel name. */
  from: string;
  /** Message subject. */
  subject: string;
  /** Optional first line of the message. */
  preview?: string;
  /** Preformatted timestamp ("2m", "Yesterday"). */
  time?: string;
  /** Destination URL; renders the row as a link. */
  href?: string;
  /** Unread rows get a dot and an announced suffix. */
  unread?: boolean;
};

export type InboxMenuProps = {
  /** Messages in display order. */
  messages: InboxMessage[];
  /** Unread count override; defaults to the number of unread messages. */
  unreadCount?: number;
  /** Called with the message id when a row is selected. */
  onOpenMessage?: (id: string) => void;
  /** Shown when there are no messages. Default 'No messages'. */
  emptyLabel?: string;
  /** Accessible name for the trigger. Default 'Inbox'. */
  label?: string;
  /** Panel heading. Default 'Inbox'. */
  title?: string;
  /** Footer link to the full inbox. */
  viewAllHref?: string;
  /** Footer link label. Default 'View all'. */
  viewAllLabel?: string;
  className?: string;
};

function InboxIcon() {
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
      <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

/**
 * Compact inbox trigger and panel for application chrome. Shows unread state as
 * text plus a dot, closes on selection, and can link to the full inbox. The
 * consumer owns message transport and persistence.
 */
export function InboxMenu({
  messages,
  unreadCount,
  onOpenMessage,
  emptyLabel = 'No messages',
  label = 'Inbox',
  title = 'Inbox',
  viewAllHref,
  viewAllLabel = 'View all',
  className,
}: InboxMenuProps) {
  const [open, setOpen] = React.useState(false);
  const unread = Math.max(
    0,
    unreadCount ?? messages.filter((message) => message.unread).length
  );

  const select = (message: InboxMessage) => {
    onOpenMessage?.(message.id);
    setOpen(false);
  };

  const rowClass =
    'flex w-full items-start gap-2 px-3 py-2.5 text-left transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring';

  return (
    <Popover open={open} onOpenChange={setOpen} className={className}>
      <PopoverTrigger
        aria-label={unread > 0 ? `${label} (${unread} unread)` : label}
        className="relative h-10 w-10 rounded-full border-0 bg-transparent p-0 hover:bg-muted"
      >
        <InboxIcon />
        {unread > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground"
          >
            {unread > 99 ? '99+' : unread}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-2rem)] p-0">
        <div className="border-b border-border px-3 py-2">
          <h2 className="text-sm font-semibold">{title}</h2>
        </div>
        {messages.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="max-h-80 overflow-y-auto">
            {messages.map((message) => {
              const content = (
                <>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                      message.unread ? 'bg-primary' : 'bg-transparent'
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium">
                        {message.unread && <span className="sr-only">Unread </span>}
                        {message.from}
                      </span>
                      {message.time && (
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {message.time}
                        </span>
                      )}
                    </span>
                    <span className="block truncate text-sm">{message.subject}</span>
                    {message.preview && (
                      <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground">
                        {message.preview}
                      </span>
                    )}
                  </span>
                </>
              );

              return (
                <li key={message.id} className="border-b border-border last:border-b-0">
                  {message.href ? (
                    <a href={message.href} onClick={() => select(message)} className={rowClass}>
                      {content}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => select(message)}
                      className={rowClass}
                    >
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {viewAllHref && (
          <div className="border-t border-border px-3 py-2 text-center">
            <a
              href={viewAllHref}
              onClick={() => setOpen(false)}
              className="rounded text-xs font-medium text-primary-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {viewAllLabel}
            </a>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
