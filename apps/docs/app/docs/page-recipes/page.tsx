import type { Metadata } from 'next';
import Link from 'next/link';
import { PAGE_RECIPES, getBlock, type PageRecipe } from '@slipstream-ui/registry';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/page-recipes', {
  title: 'Page recipes',
  description:
    'PAGE_RECIPE: ordered page templates that compose blocks and components into complete pages — landing, dashboard, directory, content hub, lead form, article, pricing and auth — with SEO guidance and heading outlines.',
});

function RecipeCard({ recipe }: { recipe: PageRecipe }) {
  return (
    <section id={recipe.id} className="scroll-m-20 rounded-lg border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-lg font-semibold tracking-tight">{recipe.name}</h3>
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-muted-foreground">
          {recipe.id}
        </code>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{recipe.description}</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Goal: {recipe.goal}
      </p>

      <ol className="mt-4 space-y-1.5">
        {recipe.sections.map((section, index) => {
          const isBlock = section.kind === 'block' || (!section.kind && getBlock(section.id));
          return (
            <li key={`${section.id}-${index}`} className="flex items-baseline gap-2 text-sm">
              <span className="w-5 shrink-0 text-right font-mono text-xs text-muted-foreground">
                {index + 1}.
              </span>
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                {section.id}
              </code>
              <span className="text-xs text-muted-foreground">
                {isBlock ? 'block' : 'component'}
                {section.required ? '' : ' · optional'}
              </span>
              {section.notes && (
                <span className="text-xs text-muted-foreground">— {section.notes}</span>
              )}
            </li>
          );
        })}
      </ol>

      <p className="mt-4 text-xs text-muted-foreground">
        SEO title: {recipe.seo.titleGuidance}
        <br />
        SEO description: {recipe.seo.descriptionGuidance}
        {recipe.headingOutline?.length
          ? ` · Outline: h${recipe.headingOutline.join(' → h')}`
          : ''}
      </p>
      <p className="mt-2 text-xs">
        <a
          href={`/llm/recipes/${recipe.id}.md`}
          className="font-mono text-primary underline underline-offset-2"
        >
          /llm/recipes/{recipe.id}.md
        </a>
      </p>
    </section>
  );
}

export default function PageRecipesPage() {
  return (
    <div>
      <h1 className="scroll-m-20 text-3xl font-bold tracking-tight sm:text-4xl">Page recipes</h1>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
        A <strong>PAGE_RECIPE</strong> is an ordered template that composes{' '}
        <Link href="/docs/blocks" className="font-medium text-primary underline underline-offset-2">
          blocks
        </Link>{' '}
        and components into a complete page. Each recipe declares its goal, required sections, SEO
        guidance and expected heading outline — and{' '}
        <code className="rounded bg-muted px-1 py-0.5 text-sm font-mono">validate_page</code>{' '}
        checks a page spec against it. See a live example at{' '}
        <Link
          href="/docs/templates/landing"
          className="font-medium text-primary underline underline-offset-2"
        >
          /docs/templates/landing
        </Link>
        .
      </p>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {PAGE_RECIPES.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
