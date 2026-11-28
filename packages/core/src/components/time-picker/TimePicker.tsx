'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Input, type InputProps } from '../input/Input';
import { Popover, PopoverContent, PopoverTrigger } from '../popover';
import { Select } from '../select';

export type TimePickerFormat = '24h' | '12h';

export type TimePickerProps = Omit<InputProps, 'type' | 'value' | 'defaultValue'> & {
  /** "HH:MM" (24h) — controlled. */
  value?: string;
  /** "HH:MM" — initial value when uncontrolled. */
  defaultValue?: string;
  /** Fired with the time string ('' when cleared). */
  onValueChange?: (value: string) => void;
  /** Show a clear button once a time is selected. */
  clearable?: boolean;
  /** Accessible label for the clear button. Default 'Clear time'. */
  clearLabel?: string;
  /**
   * Display contract. '24h' (default) renders the native time input.
   * '12h' renders a button trigger with an hour/minute/AM-PM panel because
   * input[type=time] cannot show AM/PM portably. Both emit "HH:MM".
   */
  format?: TimePickerFormat;
  /** Minute granularity for the panel options and the native input step. Default 1. */
  minuteStep?: number;
  /** Earliest selectable time, "HH:MM" inclusive. */
  min?: string;
  /** Latest selectable time, "HH:MM" inclusive. */
  max?: string;
  /** Text shown before a time is chosen (12h mode). */
  placeholder?: string;
};

const pad = (n: number) => String(n).padStart(2, '0');

/** "HH:MM" -> minutes since midnight, or null when malformed. */
function toMinutes(value: string | undefined): number | null {
  if (!value) return null;
  const match = /^(\d{1,2}):(\d{2})/.exec(value.trim());
  if (!match) return null;
  const minutes = Number(match[1]) * 60 + Number(match[2]);
  return minutes >= 0 && minutes <= 1439 ? minutes : null;
}

function fromMinutes(total: number): string {
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

/** All stepped minute-of-hour values. */
function minuteChoices(step: number): number[] {
  const out: number[] = [];
  for (let m = 0; m < 60; m += step) out.push(m);
  return out;
}

/**
 * Minutes-of-hour values that keep `hour24:minute` inside [minBound, maxBound].
 * hour24 is the 24-hour hour the candidate belongs to.
 */
function allowedMinutes(hour24: number, minBound: number, maxBound: number, step: number): number[] {
  const base = hour24 * 60;
  return minuteChoices(step).filter((m) => {
    const total = base + m;
    return total >= minBound && total <= maxBound;
  });
}

/** Whether any stepped minute keeps `hour24` inside the bounds. */
function hourHasValidMinute(hour24: number, minBound: number, maxBound: number, step: number): boolean {
  return allowedMinutes(hour24, minBound, maxBound, step).length > 0;
}

/** "HH:MM" -> { hour12, minute, period } for the 12h panel. */
function to12(hour24: number, minute: number): { hour12: number; minute: number; period: 'AM' | 'PM' } {
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return { hour12, minute, period };
}

/** { hour12, minute, period } -> minutes since midnight. */
function from12(hour12: number, minute: number, period: 'AM' | 'PM'): number {
  const hour24 = (hour12 % 12) + (period === 'PM' ? 12 : 0);
  return hour24 * 60 + minute;
}

/** "21:30" -> "9:30 PM". */
function format12(value: string): string {
  const total = toMinutes(value);
  if (total === null) return '';
  const { hour12, minute, period } = to12(Math.floor(total / 60), total % 60);
  return `${hour12}:${pad(minute)} ${period}`;
}

const PERIODS = ['AM', 'PM'] as const;

/**
 * Time field with an "HH:MM" contract. The 24h format is a native time input;
 * the 12h format is a button trigger with an hour/minute/period panel.
 */
export const TimePicker = React.forwardRef<HTMLInputElement, TimePickerProps>(function TimePicker(
  {
    value,
    defaultValue,
    onValueChange,
    onChange,
    clearable = false,
    clearLabel = 'Clear time',
    format = '24h',
    minuteStep = 1,
    min,
    max,
    placeholder,
    className,
    name,
    id,
    disabled,
    required,
    'aria-label': ariaLabel,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...props
  },
  ref
) {
  const [internal, setInternal] = React.useState(defaultValue ?? '');
  const current = value ?? internal;
  const step = Math.min(60, Math.max(1, Math.floor(minuteStep)));

  const commit = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const clearButton = clearable && current ? (
    <button
      type="button"
      onClick={() => commit('')}
      aria-label={clearLabel}
      className="absolute right-1.5 top-1/2 z-10 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      ✕
    </button>
  ) : null;

  if (format === '12h') {
    return (
      <TimePicker12h
        current={current}
        commit={commit}
        clearButton={clearButton}
        step={step}
        min={min}
        max={max}
        placeholder={placeholder ?? 'Pick a time'}
        className={className}
        name={name}
        id={id}
        disabled={disabled}
        ariaLabel={ariaLabel}
        ariaDescribedBy={ariaDescribedBy}
        ariaInvalid={ariaInvalid}
      />
    );
  }

  return (
    <div className={cn('relative flex items-center', className)}>
      <Input
        ref={ref}
        type="time"
        value={current}
        min={min}
        max={max}
        step={step * 60}
        placeholder={placeholder}
        name={name}
        id={id}
        disabled={disabled}
        required={required}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        onChange={(event) => {
          commit(event.target.value);
          onChange?.(event);
        }}
        className={clearable && current ? 'pr-9' : undefined}
        {...props}
      />
      {clearButton}
    </div>
  );
});
TimePicker.displayName = 'TimePicker';

type TimePicker12hConfig = {
  current: string;
  commit: (value: string) => void;
  clearButton: React.ReactNode;
  step: number;
  min?: string;
  max?: string;
  placeholder: string;
  className?: string;
  name?: string;
  id?: string;
  disabled?: boolean;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  ariaInvalid?: boolean | 'true' | 'false' | 'grammar' | 'spelling';
};

function TimePicker12h({
  current,
  commit,
  clearButton,
  step,
  min,
  max,
  placeholder,
  className,
  name,
  id,
  disabled,
  ariaLabel,
  ariaDescribedBy,
  ariaInvalid,
}: TimePicker12hConfig) {
  const [open, setOpen] = React.useState(false);

  const total = toMinutes(current);
  const minBound = toMinutes(min) ?? 0;
  const maxBound = toMinutes(max) ?? 1439;

  // Draft selection derived from the committed value; falls back to the
  // earliest in-range time so the panel always has a coherent selection.
  const draft = React.useMemo(() => {
    if (total !== null) {
      const hour24 = Math.floor(total / 60);
      const { hour12, minute, period } = to12(hour24, total % 60);
      return { hour12, minute, period };
    }
    // No value: anchor the draft at the lower bound so the panel opens on
    // the earliest selectable time.
    const anchor = minBound;
    const hour24 = Math.floor(anchor / 60);
    const { hour12, minute, period } = to12(hour24, anchor % 60);
    return { hour12, minute, period };
  }, [total, minBound]);

  const minutesFor = (hour12: number, period: 'AM' | 'PM') => {
    const hour24 = (hour12 % 12) + (period === 'PM' ? 12 : 0);
    return allowedMinutes(hour24, minBound, maxBound, step);
  };

  const hours12 = Array.from({ length: 12 }, (_, i) => i + 1);

  const hour24Of = (h12: number, p: 'AM' | 'PM') => (h12 % 12) + (p === 'PM' ? 12 : 0);

  // An hour is selectable only when it yields valid minutes under the period
  // currently shown, so a disabled-looking choice can never be committed.
  const isHourEnabled = (h12: number) => minutesFor(h12, draft.period).length > 0;

  const isPeriodEnabled = (p: 'AM' | 'PM') =>
    hours12.some((h) => hourHasValidMinute(hour24Of(h, p), minBound, maxBound, step));

  const minuteOptions = minutesFor(draft.hour12, draft.period);
  const validMinute = minuteOptions.includes(draft.minute) ? draft.minute : minuteOptions[0];

  const emit = (h12: number, minute: number, p: 'AM' | 'PM') => {
    commit(fromMinutes(from12(h12, minute, p)));
  };

  const onHour = (h12: number) => {
    const options = minutesFor(h12, draft.period);
    if (options.length === 0) return;
    const minute = options.includes(draft.minute) ? draft.minute : options[0];
    emit(h12, minute, draft.period);
  };

  const onPeriod = (p: 'AM' | 'PM') => {
    // The current hour may have no valid minutes under the new period (e.g.
    // min=13:00 makes every AM hour invalid); snap to the first valid hour.
    let hour = draft.hour12;
    let options = minutesFor(hour, p);
    if (options.length === 0) {
      hour = hours12.find((h) => minutesFor(h, p).length > 0) ?? hour;
      options = minutesFor(hour, p);
      if (options.length === 0) return;
    }
    const minute = options.includes(draft.minute) ? draft.minute : options[0];
    emit(hour, minute, p);
  };

  const label = total !== null ? format12(current) : placeholder;

  return (
    <div className={cn('relative flex items-center', className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id={id}
          type="button"
          disabled={disabled}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          className={cn(
            'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-left text-sm',
            'hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
            total === null && 'text-muted-foreground',
            clearButton && 'pr-9'
          )}
        >
          <span>{label}</span>
          <span aria-hidden="true" className="text-muted-foreground">
            ▾
          </span>
        </PopoverTrigger>
        <PopoverContent side="bottom" align="start" matchTriggerWidth className="p-3">
          <div className="flex items-end gap-2">
            <Select
              label="Hour"
              labelHidden
              className="flex-1"
              value={String(draft.hour12)}
              onValueChange={(v) => onHour(Number(Array.isArray(v) ? v[0] : v))}
              options={hours12.map((h) => ({
                value: String(h),
                label: pad(h),
                disabled: !isHourEnabled(h),
              }))}
            />
            <Select
              label="Minute"
              labelHidden
              className="flex-1"
              value={String(validMinute)}
              onValueChange={(v) => emit(draft.hour12, Number(Array.isArray(v) ? v[0] : v), draft.period)}
              options={minuteOptions.map((m) => ({ value: String(m), label: pad(m) }))}
            />
            <Select
              label="AM or PM"
              labelHidden
              className="flex-1"
              value={draft.period}
              onValueChange={(v) => onPeriod((Array.isArray(v) ? v[0] : v) as 'AM' | 'PM')}
              options={PERIODS.map((p) => ({
                value: p,
                label: p,
                disabled: !isPeriodEnabled(p),
              }))}
            />
          </div>
        </PopoverContent>
      </Popover>
      {clearButton}
      {name ? <input type="hidden" name={name} value={current} /> : null}
    </div>
  );
}
