'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';

export type FormErrorItem = {
  /** id of the form control the error belongs to — becomes the link target. */
  fieldId: string;
  /** Short field name used as the link text, e.g. "Email". */
  label: string;
  /** The validation message shown next to the field. */
  message: string;
};

export type FormErrorSummaryProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Errors to summarize; render nothing when empty. */
  errors: readonly FormErrorItem[];
  /** Heading text. Default 'There is a problem'. */
  title?: React.ReactNode;
};

/**
 * Focusable error summary for long forms: renders a `role="alert"` panel
 * listing each error as an in-page link to its field (`#fieldId`), and moves
 * focus to itself on mount so screen-reader and keyboard users land on the
 * summary first. Pair with `FormField`'s `error` prop — the same message
 * should appear both here and beside the field.
 */
export const FormErrorSummary = React.forwardRef<HTMLDivElement, FormErrorSummaryProps>(
  function FormErrorSummary({ errors, title = 'There is a problem', className, ...props }, ref) {
    const innerRef = React.useRef<HTMLDivElement | null>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLDivElement);

    React.useEffect(() => {
      if (errors.length > 0) innerRef.current?.focus();
    }, [errors.length]);

    if (errors.length === 0) return null;

    return (
      <div
        ref={innerRef}
        role="alert"
        tabIndex={-1}
        className={cn(
          'rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive outline-none',
          'focus-visible:ring-2 focus-visible:ring-destructive/30',
          className
        )}
        {...props}
      >
        <p className="font-medium">{title}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {errors.map((error) => (
            <li key={error.fieldId}>
              <a href={`#${error.fieldId}`} className="underline underline-offset-2">
                {error.label}
              </a>
              : {error.message}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
