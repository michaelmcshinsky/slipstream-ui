# AuthorCard

Author byline card with avatar, role, bio and social links for article pages.

> Component ID: `author-card`
> Import: `import { AuthorCard } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/author-card
> Registry: https://slipstreamui.com/registry/author-card.json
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

Every article ends with an author block. AuthorCard composes Avatar, Card and SocialLinks so the byline, bio clamp and social row stay consistent across blogs and resource hubs.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| name | `string` | — | yes | Author name. |
| role | `string` | — | no | Role or title (e.g. 'Senior editor'). |
| bio | `string` | — | no | Short bio or affiliation line, clamped to three lines. |
| avatarSrc | `string` | — | no | Avatar image URL. Falls back to initials when omitted or it fails to load. |
| avatarAlt | `string` | `` | no | Avatar alt text; defaults to empty since the name is adjacent. |
| href | `string` | — | no | Author profile or website destination; only the name links out. |
| links | `SocialLink[]` | — | no | Social/profile links rendered under the bio via SocialLinks. |
| linkComponent | `React.ElementType` | — | no | Custom link element for routers. |
| linkHrefProp | `'href' | 'to'` | `href` | no | Prop name used to pass the destination to linkComponent. |
| variant | `'card' | 'plain'` | `card` | no | Card surface or plain row for inline bylines. |

## Examples

### Article byline

Standard author card at the foot of an article.

```tsx
<AuthorCard
  name="Ada Lovelace"
  role="Senior editor"
  bio="Covers design systems and front-end architecture."
  avatarSrc="/ada.jpg"
  href="/authors/ada"
  links={[{ label: 'Mastodon', href: 'https://mstdn.social/@ada' }]}
/>
```

## Anti-patterns

- **Don't link the whole card** — Only the name links to the profile so social links remain separate targets and screen readers get distinct link names.
- **Don't put long bios** — The bio clamps to three lines. Longer copy belongs on the author profile page.

## Accessibility

- **Avatar fallback**: Initials render when avatarSrc is missing or fails to load
- **Named social links**: SocialLinks gives every link an accessible name and safe rel attributes

## Composition

- Compose with **Avatar** — Avatar with initials fallback is built in
  
  ```tsx
  <AuthorCard name="Grace Hopper" avatarSrc="/grace.jpg" />
  ```
- Compose with **SocialLinks** — Optional social row rendered via SocialLinks
  
  ```tsx
  links={[{ label: 'GitHub', href: 'https://github.com/ada' }]}
  ```
- Related: Avatar, SocialLinks, Card, EntityCard, ShareBar

