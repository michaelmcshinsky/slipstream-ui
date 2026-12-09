'use client';

import * as React from 'react';
import { ResultPanel, Section, SectionHeading } from '@slipstream-ui/core';
import type { CalculatorSection } from './types';

function formatAmount(
  value: number,
  input: CalculatorSection['inputs'][number],
  locale: string | undefined
): string {
  return new Intl.NumberFormat(locale, {
    style: input.format === 'currency' ? 'currency' : input.format === 'percent' ? 'percent' : 'decimal',
    currency: input.format === 'currency' ? 'USD' : undefined,
    maximumFractionDigits: input.format === 'percent' ? 1 : 0,
  }).format(value);
}

export function CalculatorBlock({ section }: { section: CalculatorSection }) {
  const [values, setValues] = React.useState<Record<string, number>>(() =>
    Object.fromEntries(section.inputs.map((input) => [input.id, input.defaultValue]))
  );

  const formula = section.formula ?? { kind: 'sum' as const };
  const total =
    formula.kind === 'annual-labor-cost'
      ? (values[formula.peopleInput] ?? 0) *
        (values[formula.hoursInput] ?? 0) *
        (values[formula.costInput] ?? 0) *
        (formula.weeksPerYear ?? 52)
      : section.inputs.reduce(
          (sum, input) => sum + (values[input.id] ?? input.defaultValue) * input.unitAmount,
          0
        );
  const formattedTotal = new Intl.NumberFormat(section.locale, {
    style: 'currency',
    currency: section.currency,
    maximumFractionDigits: 0,
  }).format(total);

  return (
    <Section padding="lg" width="md">
      <SectionHeading title={section.title} description={section.description} />
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-6">
          {section.inputs.map((input) => {
            const value = values[input.id] ?? input.defaultValue;
            const id = `calculator-${input.id}`;
            return (
              <div key={input.id}>
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <label htmlFor={id} className="text-sm font-medium">
                    {input.label}
                  </label>
                  <span className="text-sm tabular-nums text-muted-foreground">
                    {formatAmount(value, input, section.locale)}
                  </span>
                </div>
                <input
                  id={id}
                  type="range"
                  min={input.min}
                  max={input.max}
                  step={input.step}
                  value={value}
                  aria-valuetext={formatAmount(value, input, section.locale)}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      [input.id]: Number(event.target.value),
                    }))
                  }
                  className="w-full"
                />
              </div>
            );
          })}
        </div>
        <div className="space-y-4">
          <ResultPanel
            status="success"
            title={`${section.resultLabel}: ${formattedTotal}`}
          >
            {section.resultDescription && <p>{section.resultDescription}</p>}
          </ResultPanel>
          {section.assumptions?.length ? (
            <div className="rounded-lg border border-border bg-muted/40 p-4">
              <h3 className="text-sm font-semibold">Assumptions</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {section.assumptions.map((assumption) => (
                  <li key={assumption}>{assumption}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
