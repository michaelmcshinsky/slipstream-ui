'use client';

import { useState } from 'react';
import { CodeBlock } from '@slipstream-ui/ai';
import { cn } from '@slipstream-ui/core';
import { useI18n } from '@slipstream-ui/i18n/react';

export type DemoCardProps = {
  /** Rendered live preview. */
  preview: React.ReactNode;
  /** Source code shown in the Code tab. */
  code: string;
  /** Usage examples shown in the Usage tab (import + JSX). */
  usage?: string;
  /** TypeScript type definitions shown in the Types tab. */
  types?: string;
  title?: string;
  /** Prism language identifier for the code tabs. */
  language?: string;
  className?: string;
  /** Start on the code tab instead of the preview. */
  defaultTab?: DemoTab;
};

type DemoTab = 'preview' | 'code' | 'usage' | 'types';

/**
 * Tabbed Preview/Code/Usage/Types card used by every component docs page.
 * The code tabs reuse the library's own highlighted CodeBlock component.
 */
export function DemoCard({
  preview,
  code,
  usage,
  types,
  title,
  language = 'tsx',
  className,
  defaultTab = 'preview',
}: DemoCardProps) {
  const [tab, setTab] = useState<DemoTab>(defaultTab);
  const { t } = useI18n();

  // Build the tab list dynamically so tabs without content don't appear.
  const tabs: { value: DemoTab; label: string }[] = [
    { value: 'preview', label: t('site.demo.preview') },
    { value: 'code', label: t('site.demo.code') },
  ];
  if (usage) tabs.push({ value: 'usage', label: t('site.demo.usage') });
  if (types) tabs.push({ value: 'types', label: t('site.demo.types') });

  // Keep the active tab valid if content changes.
  const activeTab = tabs.some((t) => t.value === tab) ? tab : 'preview';
  const tabId = (value: DemoTab) => `demo-tab-${value}`;
  const panelId = (value: DemoTab) => `demo-panel-${value}`;

  function onTabKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = tabs.findIndex((t) => t.value === activeTab);
    let next = -1;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    if (next < 0) return;
    event.preventDefault();
    setTab(tabs[next]!.value);
    document.getElementById(tabId(tabs[next]!.value))?.focus();
  }

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border', className)}>
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3 py-1.5">
        <div
          role="tablist"
          aria-label={t('site.demo.view', { title: title ?? t('site.demo.defaultTitle') })}
          className="flex gap-1"
          onKeyDown={onTabKeyDown}
        >
          {tabs.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="tab"
              id={tabId(value)}
              aria-selected={activeTab === value}
              aria-controls={panelId(value)}
              tabIndex={activeTab === value ? 0 : -1}
              onClick={() => setTab(value)}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                activeTab === value
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {/* Title sits OUTSIDE the tablist so it can never read as (or be
            mistaken for) a clickable tab: demos titled "Usage" looked like
            a dead tab next to the real Usage tab. */}
        {title && <span className="shrink-0 text-xs text-muted-foreground">{title}</span>}
      </div>
      <div role="tabpanel" id={panelId(activeTab)} aria-labelledby={tabId(activeTab)}>
        {activeTab === 'preview' ? (
          // Block layout (not flex): children with w-full must resolve against
          // the full preview width. The old flex+w-max shrink-wrapped wrappers
          // so Progress collapsed to 0px and Accordions sized to closed content.
          <div
            tabIndex={0}
            className="overflow-x-auto bg-background p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <div className="min-h-24 w-full">{preview}</div>
          </div>
        ) : (
          <CodeBlock
            code={
              activeTab === 'code' ? code : activeTab === 'usage' ? usage! : types!
            }
            language={activeTab === 'types' ? 'typescript' : language}
            className="rounded-none border-0"
          />
        )}
      </div>
    </div>
  );
}
