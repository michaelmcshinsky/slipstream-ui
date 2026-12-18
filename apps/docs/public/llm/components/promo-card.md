# PromoCard

Compact promotional panel with eyebrow, copy and action slot for hub sidebars and inline promos.

> Component ID: `promo-card`
> Import: `import { PromoCard } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/promo-card
> Registry: https://slipstreamui.com/registry/promo-card.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: molecule · Package: @slipstream-ui/core@0.23.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: molecule · Package: @slipstream-ui/core@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Hubs need a lighter-weight promo than a full banner. PromoCard owns the tinted surface, eyebrow and action row so newsletter, product and event promos stay visually consistent.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| title | `string` | — | yes | Promo headline. |
| description | `string` | — | no | Supporting copy. |
| eyebrow | `string` | — | no | Small label above the title (e.g. 'Newsletter'). |
| actions | `ReactNode` | — | no | Buttons or links for the promo call to action. |
| tone | `'default' | 'muted' | 'brand' | 'inverse'` | `default` | no | Surface treatment. 'brand' uses the primary tint; 'inverse' is for dark sections. |

## Examples

### Newsletter signup

A sidebar promo with a single action.

```tsx
<PromoCard
  eyebrow="Newsletter"
  title="The weekly dispatch"
  description="Design engineering notes every Friday."
  actions={<Button size="sm">Subscribe</Button>}
  tone="brand"
/>
```

## Anti-patterns

- **Don't put long-form content in it** — PromoCard is a compact panel. Long copy belongs in ArticleCard, Callout or a full section.
- **Don't nest links inside the card surface** — The card itself is not a link. Actions carry their own links.

## Accessibility

- **Semantic heading**: Title renders as a heading element sized by context
- **Action slot**: Actions are consumer-provided controls

## Composition

- Compose with **Button** — Primary promo action
  
  ```tsx
  actions={<Button size="sm">Subscribe</Button>}
  ```
- Compose with **Grid** — Place promos in sidebars or multi-column layouts
  
  ```tsx
  <Grid mdCols={2} gap="lg"><PromoCard ... /><PromoCard ... /></Grid>
  ```
- Related: Callout, Card, Button

