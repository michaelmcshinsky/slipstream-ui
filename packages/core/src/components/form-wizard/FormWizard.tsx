'use client';

import * as React from 'react';
import { cn } from '../../utils/cn';
import { Button } from '../button/Button';
import { Stepper } from '../stepper/Stepper';

export type FormWizardStep = {
  /** Stable id, used for keys and data attributes. */
  id: string;
  /** Step label shown in the progress indicator. */
  label: string;
  /** Optional helper text under the progress label. */
  description?: string;
  /** Step body — typically FormFields. Kept mounted while inactive so input values survive. */
  content: React.ReactNode;
};

export type FormWizardProps = React.HTMLAttributes<HTMLElement> & {
  steps: readonly FormWizardStep[];
  /** Zero-based active step (controlled). */
  current?: number;
  /** Initial step when uncontrolled. Default 0. */
  defaultCurrent?: number;
  onStepChange?: (index: number) => void;
  /**
   * Validation gate run before leaving a step via Next (not Back). Return
   * false — or a promise resolving to false — to stay on the step. Throwing
   * also blocks. Omit for ungated navigation.
   */
  validateStep?: (index: number) => boolean | Promise<boolean>;
  /** Called when Finish is pressed on the last step. */
  onComplete?: () => void;
  /** Render the Stepper progress above the step content. Default true. */
  showProgress?: boolean;
  /** Allow jumping to any already-visited step via the progress indicator. Default true. */
  allowStepJump?: boolean;
  nextLabel?: React.ReactNode;
  backLabel?: React.ReactNode;
  finishLabel?: React.ReactNode;
  /** Disables all navigation (e.g. while submitting). */
  busy?: boolean;
};

/**
 * Multi-step form container: Stepper progress, per-step content panels that
 * stay mounted (so uncontrolled inputs keep their values), Back/Next
 * navigation and an optional `validateStep` gate. The last step's primary
 * action becomes Finish and fires `onComplete`.
 */
export const FormWizard = React.forwardRef<HTMLElement, FormWizardProps>(
  function FormWizard(
    {
      steps,
      current,
      defaultCurrent = 0,
      onStepChange,
      validateStep,
      onComplete,
      showProgress = true,
      allowStepJump = true,
      nextLabel = 'Next',
      backLabel = 'Back',
      finishLabel = 'Finish',
      busy = false,
      className,
      ...props
    },
    ref
  ) {
    const [internal, setInternal] = React.useState(defaultCurrent);
    const [furthest, setFurthest] = React.useState(defaultCurrent);
    const [pending, setPending] = React.useState(false);
    const active = current ?? internal;
    const last = steps.length - 1;

    const goTo = React.useCallback(
      (index: number) => {
        const clamped = Math.max(0, Math.min(last, index));
        if (current === undefined) setInternal(clamped);
        setFurthest((prev) => Math.max(prev, clamped));
        onStepChange?.(clamped);
      },
      [current, last, onStepChange]
    );

    const next = React.useCallback(async () => {
      if (busy || pending) return;
      if (active === last) {
        onComplete?.();
        return;
      }
      setPending(true);
      try {
        const ok = validateStep ? await validateStep(active) : true;
        if (ok !== false) goTo(active + 1);
      } catch {
        /* a throwing validator blocks advancement */
      } finally {
        setPending(false);
      }
    }, [active, last, busy, pending, validateStep, goTo, onComplete]);

    const back = React.useCallback(() => {
      if (busy || pending || active === 0) return;
      goTo(active - 1);
    }, [active, busy, pending, goTo]);

    if (steps.length === 0) return null;

    const step = steps[active];

    return (
      <section
        ref={ref}
        aria-label={step ? `Step ${active + 1} of ${steps.length}: ${step.label}` : undefined}
        className={cn('flex flex-col gap-6', className)}
        {...props}
      >
        {showProgress && (
          <Stepper
            steps={steps.map((s) => ({ label: s.label, description: s.description }))}
            current={active}
            onStepClick={
              allowStepJump
                ? (index) => {
                    if (index <= furthest && index !== active && !busy) goTo(index);
                  }
                : undefined
            }
          />
        )}
        <div className="min-w-0">
          {steps.map((s, index) => (
            <div key={s.id} hidden={index !== active} data-step-id={s.id}>
              {s.content}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={back}
            disabled={busy || pending || active === 0}
          >
            {backLabel}
          </Button>
          <Button type="button" onClick={next} disabled={busy || pending}>
            {active === last ? finishLabel : nextLabel}
          </Button>
        </div>
      </section>
    );
  }
);
