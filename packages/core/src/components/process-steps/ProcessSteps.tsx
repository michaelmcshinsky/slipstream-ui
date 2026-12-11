import * as React from 'react';
import { cn } from '../../utils/cn';

export type ProcessStep = {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  /** Wide illustration or screenshot rendered under the copy. */
  media?: React.ReactNode;
};

export type ProcessStepsProps = React.HTMLAttributes<HTMLOListElement> & {
  /** Ordered steps. */
  steps: ProcessStep[];
  /** Desktop column count (2-4). Default 3. */
  columns?: 2 | 3 | 4;
  /** Show step numbers when no icon is provided. Default true. */
  numbered?: boolean;
  /** Content alignment. Default 'left'. */
  align?: 'left' | 'center';
  /** Heading level for step titles (h2-h4). Default 3 — pick the level that
   *  continues your page's outline without skipping a rank. */
  headingLevel?: 2 | 3 | 4;
};

const columnClasses: Record<NonNullable<ProcessStepsProps['columns']>, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

/**
 * Ordered process or onboarding steps. Numbers are derived from the list
 * order and announced as an ordered list, so the sequence survives without
 * relying on decorative connectors.
 */
export const ProcessSteps = React.forwardRef<HTMLOListElement, ProcessStepsProps>(function ProcessSteps(
  { steps, columns = 3, numbered = true, align = 'left', headingLevel = 3, className, ...props },
  ref
) {
  const HeadingTag = { 2: 'h2', 3: 'h3', 4: 'h4' }[headingLevel] as 'h2' | 'h3' | 'h4';
  return (
    <ol ref={ref} className={cn('grid gap-8', columnClasses[columns], className)} {...props}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={cn('flex min-w-0 flex-col gap-4', align === 'center' && 'items-center text-center')}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary-ink [&_svg]:size-5">
            {step.icon ?? (numbered ? String(index + 1).padStart(2, '0') : null)}
          </span>
          <div className="min-w-0">
            <HeadingTag className="text-base font-semibold tracking-tight">{step.title}</HeadingTag>
            {step.description && (
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            )}
          </div>
          {step.media && (
            <div className={cn('mt-1 w-full overflow-hidden rounded-lg', '[&_img]:h-auto [&_img]:w-full')}>
              {step.media}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
});
