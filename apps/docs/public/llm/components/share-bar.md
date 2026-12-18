# ShareBar

Share row for article and resource pages — copy-link with confirmation, native share sheet and labelled social intent links.

> Component ID: `share-bar`
> Import: `import { ShareBar } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/share-bar
> Registry: https://slipstreamui.com/registry/share-bar.json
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

Every article needs a share affordance, and every site reinvents it badly (trackers, inconsistent labels, icon-only mysteries). ShareBar owns the copy-confirmation state, the safe intent URLs and the named controls so sharing stays private and accessible.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| url | `string` | — | no | URL to share. Defaults to the current page URL at click/link time. |
| title | `string` | — | no | Title passed to the share sheet and encoded into intent URLs. |
| text | `string` | — | no | Extra text passed to the share sheet and encoded into intent URLs. |
| networks | `ShareNetwork[]` | `['x', 'linkedin', 'email']` | no | Social networks to offer as intent links ('x' | 'linkedin' | 'facebook' | 'email'). |
| copyLink | `boolean` | `true` | no | Renders the copy-link button. |
| copyLabel | `string` | `Copy link` | no | Label on the copy button before copying. |
| copiedLabel | `string` | `Copied` | no | Label shown on the copy button after a successful copy. |
| copyErrorLabel | `string` | `Copy failed` | no | Label shown on the copy button when the clipboard write is rejected. |
| onCopyError | `() => void` | — | no | Called when the clipboard write is rejected so the caller can offer a manual fallback. |
| copiedResetMs | `number` | `2000` | no | Milliseconds the copied or failed confirmation stays visible. |
| size | `'default' | 'sm'` | `default` | no | Action size; sm fits toolbars and dense article headers. |
| nativeShare | `boolean` | `true` | no | Also offers the platform share sheet when navigator.share exists. |
| label | `string` | `Share this page` | no | Accessible name for the group. |

## Examples

### Article footer

Default share row: copy link, native share where supported, X/LinkedIn/email intents.

```tsx
<ShareBar url={post.url} title={post.title} text={post.excerpt} />
```

### Minimal copy only

Copy-only variant for layouts that cannot fit network links.

```tsx
<ShareBar url={url} networks={[]} copyLabel="Copy article link" />
```

## Anti-patterns

- **Don't add tracking pixels** — ShareBar builds plain intent URLs only. Share counts and click tracking belong in analytics, not in the share links.
- **Don't hide the copy confirmation** — The copiedLabel swap is the only success signal — keep copyLink enabled and let the state show.

## Accessibility

- **Named controls**: Every network link has an aria-label ("Share on X") and the group has role="group" with a label
- **Copy confirmation**: The copy button text swaps to copiedLabel for copiedResetMs
- **Safe external links**: Network intents open in a new tab with rel="noopener noreferrer"; email uses mailto without target
- **Progressive enhancement**: Native share renders only when navigator.share exists; clipboard failures leave state unchanged

## Composition

- Compose with **AuthorCard** — Share actions sit beside the author byline
  
  ```tsx
  <div className="flex items-center justify-between"><AuthorCard ... /><ShareBar ... /></div>
  ```
- Compose with **SocialLinks** — For profile links rather than share intents, use SocialLinks instead
  
  ```tsx
  <SocialLinks links={author.links} />
  ```
- Related: SocialLinks, AuthorCard, Button, ArticleCard

