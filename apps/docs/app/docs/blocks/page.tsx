import type { Metadata } from 'next';
import Link from 'next/link';
import { BLOCKS, type BlockManifest } from '@slipstream-ui/registry';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/blocks', {
  title: 'Blocks',
  description:
    'BLOCK_MANIFEST: the page-level sibling of COMPONENT_MANIFEST. Every block declares its content slots, heading level, content rules, responsive behavior and accessibility requirements — the units page recipes compose and validate_page checks.',
});

const CATEGORY_LABELS: Record<BlockManifest['category'], string> = {
  chrome: 'Chrome',
  marketing: 'Marketing',
  app: 'App',
  content: 'Content',
};

const CATEGORIES = ['chrome', 'marketing', 'app', 'content'] as const;

function BlockCard({ block }: { block: BlockManifest }) {
  const requiredSlots = block.slots.filter((slot) => slot.required);
  return (
    <section id={block.id} className="scroll-m-20 rounded-lg border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-lg font-semibold tracking-tight">{block.name}</h3>
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-muted-foreground">
          {block.id}
        </code>
        <span className="text-xs text-muted-foreground">
          {CATEGORY_LABELS[block.category]}
          {block.headingLevel ? ` · h${block.headingLevel}` : ''}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{block.description}</p>
      <p className="mt-3 text-xs text-muted-foreground">
        Renders{' '}
        <Link
          href={`/docs/components/${block.component}`}
          className="font-mono text-primary underline underline-offset-2"
        >
          {block.component}
        </Link>{' '}
        ·{' '}
        <a
          href={`/llm/blocks/${block.id}.md`}
          className="font-mono text-primary underline underline-offset-2"
        >
          machine-readable
        </a>
      </p>
      {requiredSlots.length > 0 && (
        <p className="mt-2 text-xs text-muted-foreground">
          Required slots:{' '}
          {requiredSlots.map((slot) => (
            <code key={slot.name} className="mr-1 rounded bg-muted px-1 py-0.5 font-mono">
              {slot.name}
            </code>
          ))}
        </p>
      )}
      {block.accessibility.length > 0 && (
        <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
          {block.accessibility.slice(0, 3).map((req) => (
            <li key={req.feature}>
              <span className="font-medium text-foreground">{req.feature}:</span> {req.requirement}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function BlocksPage() {
  return (
    <div>
      <h1 className="scroll-m-20 text-3xl font-bold tracking-tight sm:text-4xl">Blocks</h1>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
        A <strong>BLOCK_MANIFEST</strong> is the page-level sibling of COMPONENT_MANIFEST. Where a
        component manifest describes one export&apos;s props, a block manifest describes a page
        section: which component renders it, which content slots it exposes, what heading level its
        title produces, and the content, responsive and accessibility rules a composed page must
        satisfy. Blocks are what{' '}
        <Link href="/docs/page-recipes" className="font-medium text-primary underline underline-offset-2">
          page recipes
        </Link>{' '}
        compose and what the <code className="rounded bg-muted px-1 py-0.5 text-sm font-mono">validate_page</code>{' '}
        MCP tool checks.
      </p>

      <div className="mt-10 space-y-10">
        {CATEGORIES.map((category) => {
          const blocks = BLOCKS.filter((block) => block.category === category);
          if (blocks.length === 0) return null;
          return (
            <section key={category}>
              <h2 className="text-xl font-semibold tracking-tight">
                {CATEGORY_LABELS[category]}{' '}
                <span className="text-sm font-normal text-muted-foreground">({blocks.length})</span>
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {blocks.map((block) => (
                  <BlockCard key={block.id} block={block} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        Machine-readable reference:{' '}
        <a href="/llm/blocks/hero.md" className="font-mono text-primary underline underline-offset-2">
          /llm/blocks/&lt;id&gt;.md
        </a>{' '}
        · validate a page spec with{' '}
        <code className="rounded bg-muted px-1 py-0.5 font-mono">slipstream-ui validate</code> or the{' '}
        <code className="rounded bg-muted px-1 py-0.5 font-mono">validate_page</code> MCP tool.
      </p>
    </div>
  );
}
