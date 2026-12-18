# FeaturedPost

Large hero tile for the top article or resource on a hub page.

> Component ID: `featured-post`
> Import: `import { FeaturedPost } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/featured-post
> Registry: https://slipstreamui.com/registry/featured-post.json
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

Content hubs need one visually dominant post above the grid. FeaturedPost owns the oversized media, heading scale and metadata row so the lead story reads as a hero rather than an oversized ArticleCard.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| title | `string` | — | yes | Featured post title. |
| href | `string` | — | yes | Destination URL. |
| eyebrow | `string` | — | no | Category or content type label. |
| description | `string` | — | no | Supporting summary copy. |
| media | `ReactNode` | — | no | Cover image, illustration or video poster. |
| meta | `ReactNode` | — | no | Date, read time, author or other metadata. |
| level | `2 | 3` | `2` | no | Heading level for the title. Use 3 when the hero sits under a page-level h1/h2. |
| linkComponent | `React.ElementType` | — | no | Custom link element for routers. |
| linkHrefProp | `'href' | 'to'` | `href` | no | Prop name used to pass the destination to linkComponent ('href' for anchors and most routers, 'to' for react-router). |

## Examples

### Lead story

The dominant tile at the top of a hub page.

```tsx
<FeaturedPost
  href="/articles/state-of-design-2026"
  eyebrow="Featured"
  title="The state of design systems"
  description="What 40 teams told us about tokens, governance and AI."
  meta="12 min read"
  media={<img src="/cover.jpg" alt="" />}
/>
```

## Anti-patterns

- **Don't stack interactive controls inside** — The whole hero is one link. Put share, save or menu actions outside it.
- **Don't use it for every card** — One featured post per hub. Repeat items belong in ArticleCard grids.

## Accessibility

- **Single link**: The hero is one link containing the title, summary and metadata
- **Heading level**: Title renders as h2 by default; level=3 when nested under another heading

## Composition

- Compose with **ArticleCard** — Pairs with an ArticleCard grid for the remaining posts
  
  ```tsx
  <><FeaturedPost ... /><Grid mdCols={3}>{rest.map(p => <ArticleCard ... />)}</Grid></>
  ```
- Related: ArticleCard, RelatedPosts, TagFilter

