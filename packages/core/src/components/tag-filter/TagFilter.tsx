'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';

export type TagFilterOption = {
  /** Stable key for the tag. */
  key: string;
  /** Visible tag label. */
  label: string;
  /** Optional result count shown next to the label. */
  count?: number;
  /** Accessible name when the visible label is too terse (e.g. "Get rule alerts for NDCA"). */
  ariaLabel?: string;
};

export type TagFilterProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  /** Tags to offer as filters. */
  options: TagFilterOption[];
  /** Controlled selection. Omit for uncontrolled usage with defaultValue. */
  value?: string[];
  /** Initial selection for uncontrolled usage. */
  defaultValue?: string[];
  /** Fired with the next selection whenever it changes. */
  onChange?: (selected: string[]) => void;
  /** Fired when the clear-all action is used. */
  onClearAll?: () => void;
  /** 'single' keeps at most one tag selected; 'multi' toggles freely. Default 'multi'. */
  mode?: 'single' | 'multi';
  /** Accessible name for the filter group. Default "Filter by tag". */
  label?: string;
  /** Shows a clear-all action while anything is selected. Default true. */
  showClear?: boolean;
  /** Label for the clear-all action. Default "Clear all". */
  clearLabel?: string;
  /** Chip scale. Default 'md'. */
  size?: 'sm' | 'md';
};

const chipSizes = {
  sm: 'px-2.5 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
} as const;

const countSizes = {
  sm: 'text-[11px]',
  md: 'text-xs',
} as const;

/**
 * Selectable tag chips for filtering content-hub lists (blog categories,
 * topics, resource types). Each chip is a toggle button with `aria-pressed`,
 * so selection state is announced; a polite live region reports the selection
 * count, and a clear-all action resets the set. Works controlled or
 * uncontrolled and in single- or multi-select mode.
 */
export const TagFilter = React.forwardRef<HTMLDivElement, TagFilterProps>(function TagFilter(
  {
    options,
    value,
    defaultValue = [],
    onChange,
    onClearAll,
    mode = 'multi',
    label = 'Filter by tag',
    showClear = true,
    clearLabel = 'Clear all',
    size = 'md',
    className,
    ...props
  },
  ref
) {
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const isControlled = value !== undefined;
  const active = isControlled ? value : internal;

  const toggle = (key: string) => {
    const next =
      mode === 'single'
        ? active.includes(key)
          ? []
          : [key]
        : active.includes(key)
          ? active.filter((item) => item !== key)
          : [...active, key];
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const clear = () => {
    if (!isControlled) setInternal([]);
    onChange?.([]);
    onClearAll?.();
  };

  const liveMessage =
    active.length === 0
      ? 'No tags selected'
      : `${active.length} ${active.length === 1 ? 'tag' : 'tags'} selected`;

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cn('flex flex-wrap items-center gap-2', className)}
      {...props}
    >
      {options.map((option) => {
        const pressed = active.includes(option.key);
        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={pressed}
            aria-label={option.ariaLabel}
            onClick={() => toggle(option.key)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              chipSizes[size],
              pressed
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-foreground hover:border-primary/50 hover:bg-accent'
            )}
          >
            {option.label}
            {option.count !== undefined && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-px tabular-nums',
                  countSizes[size],
                  pressed ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'
                )}
              >
                {option.count}
              </span>
            )}
          </button>
        );
      })}
      <span aria-live="polite" className="sr-only">
        {liveMessage}
      </span>
      {showClear && active.length > 0 && (
        <button
          type="button"
          onClick={clear}
          className={cn(
            'rounded-sm px-1 font-medium text-primary-ink underline-offset-4 hover:underline',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            size === 'sm' ? 'text-xs' : 'text-sm'
          )}
        >
          {clearLabel}
        </button>
      )}
    </div>
  );
});
