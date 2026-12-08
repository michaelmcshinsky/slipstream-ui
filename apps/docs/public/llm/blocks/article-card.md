# Article card

Linked article or resource card with media, eyebrow, title, summary and metadata.

> Block ID: `article-card`
> Renders: `article-card` as `<ArticleCard>`
> Category: content
> Heading level: h3

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| title | text | yes | Card title. |
| description | text | no | Summary excerpt. |
| href | text | yes | Destination. |
| eyebrow | text | no | Category/kicker label. |
| media | image (alt required) | no | Cover image; alt describes the article. |
| meta | text | no | Date/reading-time metadata. |

## Content rules

- Card titles summarize the destination; avoid clickbait.

## Responsive

Cards stack in a responsive grid.

## Accessibility

- **Link name**: Whole card links; accessible name includes the title.
- **Alt text**: media alt describes the article topic, not "image".

## Example

```tsx
<ArticleCard title="Getting started" href="/docs/start" media={{ src: "/cover.png", alt: "Getting started guide" }} />
```
