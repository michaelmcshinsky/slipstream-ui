'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Input } from '../input/Input';

export type CurrencyInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'value' | 'defaultValue' | 'onChange' | 'type'
> & {
  /**
   * Amount in minor units (cents for USD: 1299 = $12.99). `null` when empty.
   * This is the value contract — format/locale concerns never leak into it.
   */
  value?: number | null;
  /** Initial minor-unit amount when uncontrolled. */
  defaultValue?: number | null;
  /** Called with the minor-unit amount (or `null`) on every valid edit. */
  onValueChange?: (minorUnits: number | null) => void;
  /** ISO 4217 currency code, e.g. 'USD', 'EUR', 'JPY'. Default 'USD'. */
  currency?: string;
  /** BCP 47 locale for display formatting, e.g. 'de-DE'. */
  locale?: string;
  /**
   * Fraction digits override. Defaults to the currency's ISO minor unit
   * (USD/EUR 2, JPY 0). Values are still stored in minor units.
   */
  decimals?: number;
  /**
   * Form field name — renders a hidden input posting the minor-unit amount
   * so native form submits carry a parseable number.
   */
  name?: string;
};

function minorDigits(currency: string, decimals: number | undefined): number {
  if (decimals !== undefined) return decimals;
  try {
    return (
      new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions()
        .maximumFractionDigits ?? 2
    );
  } catch {
    return 2;
  }
}

function formatMinor(minor: number | null, currency: string, locale: string | undefined, digits: number): string {
  if (minor === null) return '';
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(minor / 10 ** digits);
  } catch {
    return String(minor / 10 ** digits);
  }
}

/** Parse free-typed text into minor units; null when nothing parseable. */
function parseMinor(text: string, digits: number): number | null {
  const cleaned = text.replace(/[^\d.,-]/g, '');
  if (!cleaned || cleaned === '-' || cleaned === '.' || cleaned === ',') return null;
  // Last separator is the decimal point; earlier ones are thousands.
  const lastDot = cleaned.lastIndexOf('.');
  const lastComma = cleaned.lastIndexOf(',');
  const sep = Math.max(lastDot, lastComma);
  const normalized =
    sep === -1
      ? cleaned
      : cleaned.slice(0, sep).replace(/[.,]/g, '') + '.' + cleaned.slice(sep + 1).replace(/[.,]/g, '');
  const amount = Number.parseFloat(normalized);
  if (!Number.isFinite(amount)) return null;
  return Math.round(amount * 10 ** digits);
}

/**
 * Currency amount input with a minor-unit value contract. While focused the
 * field shows raw editable text; on blur it formats through
 * `Intl.NumberFormat` (currency style, consumer locale). `value` is always
 * minor units — `1299` for $12.99 — so storage and submission never depend
 * on display formatting. `name` posts the minor-unit integer via a hidden
 * input for native forms.
 */
export const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  function CurrencyInput(
    {
      value,
      defaultValue,
      onValueChange,
      currency = 'USD',
      locale,
      decimals,
      name,
      className,
      id,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) {
    const digits = minorDigits(currency, decimals);
    const controlled = value !== undefined;
    const [minor, setMinor] = React.useState<number | null>(
      controlled ? (value ?? null) : (defaultValue ?? null)
    );
    const [text, setText] = React.useState<string | null>(null);
    const [focused, setFocused] = React.useState(false);

    React.useEffect(() => {
      if (controlled) setMinor(value ?? null);
    }, [controlled, value]);

    const shown = focused || text !== null ? (text ?? '') : formatMinor(minor, currency, locale, digits);

    const commit = (raw: string) => {
      const next = parseMinor(raw, digits);
      setMinor(next);
      setText(null);
      onValueChange?.(next);
    };

    return (
      <span className={cn('block', className)}>
        <Input
          ref={ref}
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={shown}
          onFocus={(event) => {
            setFocused(true);
            setText(formatMinor(minor, currency, locale, digits) === '' ? '' : String(minor === null ? '' : minor / 10 ** digits));
            onFocus?.(event);
          }}
          onChange={(event) => {
            const raw = event.target.value;
            setText(raw);
            const next = parseMinor(raw, digits);
            setMinor(next);
            onValueChange?.(next);
          }}
          onBlur={(event) => {
            setFocused(false);
            commit(text ?? shown);
            onBlur?.(event);
          }}
          {...props}
        />
        {name && <input type="hidden" name={name} value={minor ?? ''} />}
      </span>
    );
  }
);
