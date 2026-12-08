# Hero

Responsive marketing hero with badge, eyebrow, headline, copy, actions and an optional media slot.

> Block ID: `hero`
> Renders: `hero` as `<Hero>`
> Category: marketing
> Heading level: h1

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| title | text | yes | Headline — typically the page's h1 on landing pages. |
| description | text | no | Supporting copy under the headline. |
| eyebrow | text | no | Small label above the title. |
| badge | component | no | Badge beside the eyebrow/title. — allows: badge |
| actions | component | no | Primary/secondary CTAs. — allows: button, button-group, link |
| media | image (alt required) | no | Hero image/illustration; reserves its aspect ratio. |

## Content rules

- On landing pages the hero title is the single h1; set level={2} when a page-header already owns the h1.
- One primary action max; secondary actions stay visually quieter.

## Responsive

Media stacks below copy on small screens; size="lg" is for top-of-page heroes only.

## Accessibility

- **Heading**: level prop picks h1 vs h2; never two h1s on a page.
- **Alt text**: media requires meaningful alt or alt="" for decorative art.
- **Contrast**: Text-over-media variants must keep 4.5:1 contrast.

## Example

```tsx
<Hero title="Ship faster" description="..." actions={<Button>Start free</Button>} media={{ src: "/hero.png", alt: "Dashboard preview" }} />
```
