'use client';

import * as React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../popover/Popover';

export type SavedSearch = {
  /** Stable identity for lists and delete handlers. */
  id: string;
  /** Search name shown in the list. */
  name: string;
  /** Optional filter summary. */
  description?: string;
};

export type SavedSearchMenuProps = {
  /** Saved searches in display order. */
  searches: SavedSearch[];
  /** Called when a saved search is applied. */
  onApply: (search: SavedSearch) => void;
  /** Enables the per-row delete control when provided. */
  onDelete?: (search: SavedSearch) => void;
  /** Extra per-row control rendered before the delete button (alert toggle, edit, share). */
  renderItemAction?: (search: SavedSearch) => React.ReactNode;
  /** Footer slot below the list, e.g. a "Save current search" action. */
  footer?: React.ReactNode;
  /** Shown when there are no saved searches. Default 'No saved searches yet'. */
  emptyLabel?: string;
  /** Accessible name for the trigger. Default 'Saved searches'. */
  label?: string;
  /** Panel heading. Default 'Saved searches'. */
  title?: string;
  /** Accessible verb for the delete controls. Default 'Delete'. */
  deleteLabel?: string;
  className?: string;
};

function BookmarkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v5M14 11v5" />
    </svg>
  );
}

/**
 * Trigger and panel for a member's saved searches: apply one with a click or
 * delete it without leaving the current page. Applying closes the panel; the
 * consumer owns persistence and navigation.
 */
export function SavedSearchMenu({
  searches,
  onApply,
  onDelete,
  renderItemAction,
  footer,
  emptyLabel = 'No saved searches yet',
  label = 'Saved searches',
  title = 'Saved searches',
  deleteLabel = 'Delete',
  className,
}: SavedSearchMenuProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen} className={className}>
      <PopoverTrigger
        aria-label={label}
        className="h-10 gap-1.5 rounded-full border-0 bg-transparent px-2 text-sm hover:bg-muted"
      >
        <BookmarkIcon />
        <span className="hidden sm:inline">{label}</span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-2rem)] p-0">
        <div className="border-b border-border px-3 py-2">
          <h2 className="text-sm font-semibold">{title}</h2>
        </div>
        {searches.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="max-h-80 overflow-y-auto">
            {searches.map((search) => (
              <li
                key={search.id}
                className="flex items-center gap-1 border-b border-border px-2 py-1 last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    onApply(search);
                    setOpen(false);
                  }}
                  className="min-w-0 flex-1 rounded px-1.5 py-1.5 text-left transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="block truncate text-sm font-medium">{search.name}</span>
                  {search.description && (
                    <span className="block truncate text-xs text-muted-foreground">
                      {search.description}
                    </span>
                  )}
                </button>
                {renderItemAction?.(search)}
                {onDelete && (
                  <button
                    type="button"
                    aria-label={`${deleteLabel} ${search.name}`}
                    onClick={() => onDelete(search)}
                    className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <TrashIcon />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
        {footer && <div className="border-t border-border p-2">{footer}</div>}
      </PopoverContent>
    </Popover>
  );
}
