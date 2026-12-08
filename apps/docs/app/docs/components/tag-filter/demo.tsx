'use client';

import * as React from 'react';
import { ArticleCard, Grid, TagFilter } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const options = [
  { key: 'design', label: 'Design', count: 12 },
  { key: 'engineering', label: 'Engineering', count: 8 },
  { key: 'news', label: 'News', count: 5 },
  { key: 'research', label: 'Research' },
];

const posts = [
  { title: 'How to plan a migration', href: '/articles/migration', description: 'A practical guide to planning the work.', meta: '8 min read' },
  { title: 'What teams look for', href: '/articles/evaluation', description: 'The signals that shape a platform decision.', meta: '6 min read' },
];

export default function Demo() {
  const [selected, setSelected] = React.useState<string[]>([]);
  const [topic, setTopic] = React.useState<string[]>([]);

  return (
    <>
      <DemoCard
        title="Controlled filter"
        preview={
          <div className="w-full space-y-4">
            <TagFilter options={options} value={selected} onChange={setSelected} />
            <p className="text-sm text-muted-foreground">
              {selected.length === 0 ? 'Showing all posts' : `Filtering by: ${selected.join(', ')}`}
            </p>
          </div>
        }
        code={`const [selected, setSelected] = useState<string[]>([]);
<TagFilter
  options={[
    { key: 'design', label: 'Design', count: 12 },
    { key: 'engineering', label: 'Engineering', count: 8 },
  ]}
  value={selected}
  onChange={setSelected}
/>`}
        usage={`// Each chip is a toggle button with aria-pressed — selection is announced.
// A polite live region reports "N tags selected".
// Clear-all appears only while something is selected.`}
        types={`type TagFilterOption = { key: string; label: string; count?: number };
type TagFilterProps = {
  options: TagFilterOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (selected: string[]) => void;
  onClearAll?: () => void;
  mode?: 'single' | 'multi';
  label?: string;
  showClear?: boolean;
  clearLabel?: string;
  size?: 'sm' | 'md';
};`}
      />
      <DemoCard
        title="Single-select mode"
        preview={
          <div className="w-full space-y-4">
            <TagFilter
              mode="single"
              label="Filter by topic"
              options={options}
              value={topic}
              onChange={setTopic}
            />
            <p className="text-sm text-muted-foreground">
              {topic[0] ? `Topic: ${topic[0]}` : 'No topic selected'}
            </p>
          </div>
        }
        code={`<TagFilter
  mode="single"
  label="Filter by topic"
  options={topics}
  value={topic}
  onChange={setTopic}
/>`}
        usage={`// mode="single" keeps at most one tag selected — selecting a new
// tag replaces the old one; clicking the active tag clears it.`}
      />
      <DemoCard
        title="Filtering a grid"
        preview={
          <div className="w-full space-y-4">
            <TagFilter options={options} value={selected} onChange={setSelected} size="sm" />
            <Grid mdCols={2} gap="lg">
              {posts.map((post) => (
                <ArticleCard key={post.href} {...post} />
              ))}
            </Grid>
          </div>
        }
        code={`<TagFilter options={tags} value={selected} onChange={setSelected} size="sm" />
<Grid mdCols={2} gap="lg">
  {filteredPosts.map((post) => <ArticleCard key={post.href} {...post} />)}
</Grid>`}
        usage={`// Pair with a filtered list — TagFilter owns the chips, the
// consumer owns which posts match the selection.`}
      />
    </>
  );
}
