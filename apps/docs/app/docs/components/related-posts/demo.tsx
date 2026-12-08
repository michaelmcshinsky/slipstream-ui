'use client';

import { RelatedPosts } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const posts = [
  { title: 'How to plan a migration', href: '/articles/migration', description: 'A practical guide to planning the work.', meta: '8 min read' },
  { title: 'What teams look for', href: '/articles/evaluation', description: 'The signals that shape a platform decision.', meta: '6 min read' },
  { title: 'Tokens without tears', href: '/articles/tokens', description: 'Naming and structuring design tokens.', meta: '5 min read' },
  { title: 'Docs that stay current', href: '/articles/docs', description: 'Keeping documentation aligned with code.', meta: '7 min read' },
];

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Article footer rail"
        preview={
          <RelatedPosts heading="Keep reading" posts={posts} />
        }
        code={`<RelatedPosts
  heading="Keep reading"
  posts={related.map((p) => ({
    title: p.title,
    href: p.slug,
    description: p.excerpt,
    meta: p.readTime,
  }))}
/>`}
        usage={`// Posts render as ArticleCards in a grid sized to the count —
// 1, 2, 3 or 4 items each get a sensible column layout.
// Curate to the best few; the grid caps at four columns.`}
        types={`type RelatedPost = {
  title: string;
  href: string;
  description?: string;
  media?: React.ReactNode;
  meta?: React.ReactNode;
  eyebrow?: string;
  id?: string;
};
type RelatedPostsProps = {
  posts: RelatedPost[];
  heading?: string;
  level?: 2 | 3;
  description?: string;
  emptyLabel?: string;
};`}
      />
      <DemoCard
        title="Empty state"
        preview={
          <div className="w-full rounded-lg border border-dashed border-border p-6">
            <RelatedPosts posts={[]} emptyLabel="More guides are on the way." />
          </div>
        }
        code={`<RelatedPosts posts={related} emptyLabel="More guides are on the way." />`}
        usage={`// With no posts and no emptyLabel the section renders nothing —
// safe to drop into templates unconditionally.`}
      />
      <DemoCard
        title="Sparse list"
        preview={<RelatedPosts posts={posts.slice(0, 2)} level={3} />}
        code={`<RelatedPosts posts={related.slice(0, 2)} level={3} />`}
        usage={`// level={3} demotes the heading when the rail sits under an
// existing h2 section on the page.`}
      />
    </>
  );
}
