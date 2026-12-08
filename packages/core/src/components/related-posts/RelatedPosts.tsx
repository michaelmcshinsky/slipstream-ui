import * as React from 'react';
import { cn } from '../../utils/cn';
import { ArticleCard, type ArticleCardProps } from '../article-card/ArticleCard';

export type RelatedPost = Pick<
  ArticleCardProps,
  'title' | 'href' | 'description' | 'media' | 'meta' | 'eyebrow'
> & {
  /** Stable key; falls back to href. */
  id?: string;
};

export type RelatedPostsProps = React.HTMLAttributes<HTMLElement> & {
  /** Related articles or resources to surface. */
  posts: RelatedPost[];
  /** Section heading. Default "Related posts". */
  heading?: string;
  /** Heading level for the section title. Default 2. */
  level?: 2 | 3;
  /** Optional supporting copy under the heading. */
  description?: string;
  /** Copy shown when `posts` is empty. Renders nothing when both are absent. */
  emptyLabel?: string;
};

const gridClasses: Record<number, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

/**
 * "Keep reading" rail for article and resource pages. Posts render as
 * ArticleCards in a responsive grid sized to the item count; pass
 * `emptyLabel` to show a message instead of disappearing when there is
 * nothing to recommend.
 */
export const RelatedPosts = React.forwardRef<HTMLElement, RelatedPostsProps>(function RelatedPosts(
  { posts, heading = 'Related posts', level = 2, description, emptyLabel, className, ...props },
  ref
) {
  if (posts.length === 0 && !emptyLabel) return null;

  const Heading = level === 3 ? 'h3' : 'h2';
  const count = Math.min(posts.length, 4);

  return (
    <section ref={ref} className={cn('flex flex-col gap-6', className)} {...props}>
      <div className="flex flex-col gap-1">
        <Heading className="text-xl font-bold tracking-tight">{heading}</Heading>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {posts.length === 0 ? (
        <p className="text-sm text-muted-foreground">{emptyLabel}</p>
      ) : (
        <div className={cn('grid grid-cols-1 gap-6', gridClasses[count])}>
          {posts.map((post) => (
            <ArticleCard
              key={post.id ?? post.href}
              title={post.title}
              href={post.href}
              description={post.description}
              media={post.media}
              meta={post.meta}
              eyebrow={post.eyebrow}
              className="h-full"
            />
          ))}
        </div>
      )}
    </section>
  );
});
