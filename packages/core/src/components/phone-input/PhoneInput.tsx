'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Input } from '../input/Input';
import { Select } from '../select/Select';

export type PhoneCountry = {
  /** ISO 3166-1 alpha-2 country code, e.g. 'US'. */
  code: string;
  /** ITU dial code including '+', e.g. '+1'. */
  dial: string;
  /** Country name shown in the picker. */
  label: string;
};

/**
 * Small default set covering common regions — pass `countries` for the
 * full list your audience needs. Order is preserved in the picker.
 */
export const DEFAULT_PHONE_COUNTRIES: readonly PhoneCountry[] = [
  { code: 'US', dial: '+1', label: 'United States' },
  { code: 'CA', dial: '+1', label: 'Canada' },
  { code: 'GB', dial: '+44', label: 'United Kingdom' },
  { code: 'IE', dial: '+353', label: 'Ireland' },
  { code: 'DE', dial: '+49', label: 'Germany' },
  { code: 'FR', dial: '+33', label: 'France' },
  { code: 'ES', dial: '+34', label: 'Spain' },
  { code: 'IT', dial: '+39', label: 'Italy' },
  { code: 'NL', dial: '+31', label: 'Netherlands' },
  { code: 'SE', dial: '+46', label: 'Sweden' },
  { code: 'NO', dial: '+47', label: 'Norway' },
  { code: 'DK', dial: '+45', label: 'Denmark' },
  { code: 'PL', dial: '+48', label: 'Poland' },
  { code: 'PT', dial: '+351', label: 'Portugal' },
  { code: 'CH', dial: '+41', label: 'Switzerland' },
  { code: 'AT', dial: '+43', label: 'Austria' },
  { code: 'BE', dial: '+32', label: 'Belgium' },
  { code: 'AU', dial: '+61', label: 'Australia' },
  { code: 'NZ', dial: '+64', label: 'New Zealand' },
  { code: 'JP', dial: '+81', label: 'Japan' },
  { code: 'KR', dial: '+82', label: 'South Korea' },
  { code: 'CN', dial: '+86', label: 'China' },
  { code: 'IN', dial: '+91', label: 'India' },
  { code: 'BR', dial: '+55', label: 'Brazil' },
  { code: 'MX', dial: '+52', label: 'Mexico' },
  { code: 'AR', dial: '+54', label: 'Argentina' },
  { code: 'ZA', dial: '+27', label: 'South Africa' },
  { code: 'AE', dial: '+971', label: 'United Arab Emirates' },
  { code: 'SG', dial: '+65', label: 'Singapore' },
];

export type PhoneInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'value' | 'defaultValue' | 'onChange' | 'type'
> & {
  /**
   * E.164 value, e.g. `'+14155552671'`. `''` when empty.
   * National-format input is normalized on every change.
   */
  value?: string;
  /** Initial E.164 value when uncontrolled. */
  defaultValue?: string;
  /** Called with the E.164 string (or `''`) on every edit. */
  onValueChange?: (value: string) => void;
  /** Countries offered in the dial-code picker. */
  countries?: readonly PhoneCountry[];
  /** ISO code preselected when `value`/`defaultValue` has no recognizable dial code. */
  defaultCountry?: string;
  /** Accessible label for the dial-code picker. */
  countryLabel?: string;
  /**
   * Form field name — renders a hidden input posting the E.164 value so
   * native form submits carry the phone number.
   */
  name?: string;
};

function digitsOf(value: string): string {
  return value.replace(/\D/g, '');
}

function splitE164(
  value: string | undefined,
  countries: readonly PhoneCountry[],
  fallbackCode: string | undefined
): { dial: string; national: string; countryCode: string } {
  const digits = digitsOf(value ?? '');
  if (!digits) {
    const fallback = countries.find((c) => c.code === fallbackCode) ?? countries[0];
    return { dial: fallback.dial, national: '', countryCode: fallback.code };
  }
  // Longest dial-code match wins ('+1242' before '+1').
  const sorted = [...countries].sort((a, b) => b.dial.length - a.dial.length);
  const match = sorted.find((c) => digits.startsWith(c.dial.slice(1)));
  if (match) {
    return { dial: match.dial, national: digits.slice(match.dial.length - 1), countryCode: match.code };
  }
  const fallback = countries.find((c) => c.code === fallbackCode) ?? countries[0];
  return { dial: fallback.dial, national: digits, countryCode: fallback.code };
}

/**
 * Phone number input with a dial-code picker and E.164 value contract.
 * Renders a styled native `Select` for the country code next to an `Input`
 * for the national number; `value`/`onValueChange` are always E.164
 * (`'+14155552671'`), `''` when empty. National digits are stored raw —
 * per-country formatting is intentionally left to the consumer because
 * national rules vary too much for a dependency-free component.
 */
export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  function PhoneInput(
    {
      value,
      defaultValue,
      onValueChange,
      countries = DEFAULT_PHONE_COUNTRIES,
      defaultCountry,
      countryLabel = 'Country code',
      name,
      className,
      id,
      ...props
    },
    ref
  ) {
    const controlled = value !== undefined;
    const initial = splitE164(controlled ? value : defaultValue, countries, defaultCountry);
    const [countryCode, setCountryCode] = React.useState(initial.countryCode);
    const [national, setNational] = React.useState(initial.national);

    // Keep internal state in sync when a controlled value changes externally.
    React.useEffect(() => {
      if (!controlled) return;
      const next = splitE164(value, countries, defaultCountry);
      setCountryCode(next.countryCode);
      setNational(next.national);
    }, [controlled, value, countries, defaultCountry]);

    const country = countries.find((c) => c.code === countryCode) ?? countries[0];
    const e164 = national ? `${country.dial}${national}` : '';

    const emit = (nextCountryCode: string, nextNational: string) => {
      const nextCountry = countries.find((c) => c.code === nextCountryCode) ?? countries[0];
      onValueChange?.(nextNational ? `${nextCountry.dial}${nextNational}` : '');
    };

    return (
      <span className={cn('flex items-stretch gap-2', className)}>
        <Select
          aria-label={countryLabel}
          value={countryCode}
          onValueChange={(next) => {
            const code = String(next);
            setCountryCode(code);
            emit(code, national);
          }}
          options={countries.map((c) => ({
            value: c.code,
            label: `${c.label} (${c.dial})`,
          }))}
          className="w-auto shrink-0"
        />
        <Input
          ref={ref}
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={national}
          onChange={(event) => {
            const digits = digitsOf(event.target.value).slice(0, 15);
            setNational(digits);
            emit(countryCode, digits);
          }}
          {...props}
        />
        {name && <input type="hidden" name={name} value={e164} />}
      </span>
    );
  }
);
