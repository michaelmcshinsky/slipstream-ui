# RelatedPosts

Keep-reading rail for article and resource pages — a headed grid of ArticleCards sized to the item count, with an empty state.

> Component ID: `related-posts`
> Import: `import { RelatedPosts } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/related-posts
> Registry: https://slipstreamui.com/registry/related-posts.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: organism · Package: @slipstream-ui/core@0.23.0
=======
> Tier: organism · Package: @slipstream-ui/core@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: organism · Package: @slipstream-ui/core@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Article pages end with recommendations, and every site reinvents the grid. RelatedPosts owns the section heading, the count-aware responsive columns and the empty contract so related content looks consistent and never renders a hollow grid.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| posts | `RelatedPost[]` | — | yes | Related articles or resources ({ title, href, description?, media?, meta?, eyebrow?, id? }). Renders nothing when empty unless emptyLabel is set. |
| heading | `string` | `Related posts` | no | Section heading. |
| level | `2 | 3` | `2` | no | Heading level for the section title. |
| description | `string` | — | no | Optional supporting copy under the heading. |
| emptyLabel | `string` | — | no | Copy shown when posts is empty. When both posts and emptyLabel are absent the section renders nothing. |

## Examples

### Article footer rail

Four-up grid at the foot of an article.

```tsx
<RelatedPosts
  heading="Keep reading"
  posts={related.map(p => ({ title: p.title, href: p.slug, description: p.excerpt, meta: p.readTime }))}
/>
```

### Sparse recommendations

Shows a message instead of disappearing when nothing is related yet.

```tsx
<RelatedPosts posts={related} emptyLabel="More guides are on the way." />
```

## Anti-patterns

- **Don't pass more than four posts** — The grid caps at four columns; extras wrap awkwardly. Curate to the best three or four.
- **Don't duplicate the page H1 as heading** — The section heading is a sibling of the article outline — keep it at h2 or demote to h3 under a parent section.

## Accessibility

- **Section semantics**: Renders a section element with a real heading (h2 by default)
- **Empty contract**: Returns null when posts is empty and no emptyLabel is provided
- **Card accessibility**: Delegated to ArticleCard — each post is one named link

## Composition

- Compose with **ArticleCard** — Each post renders as an ArticleCard
  
  ```tsx
  posts={[{ title, href, description, media, meta }]}
  ```
- Compose with **AuthorCard** — Often paired with AuthorCard and ShareBar at the article foot
  
  ```tsx
  <><AuthorCard ... /><ShareBar ... /><RelatedPosts ... /></>
  ```
- Related: ArticleCard, FeaturedPost, Grid, Section, EmptyState

