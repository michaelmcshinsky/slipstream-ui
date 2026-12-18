# SiteFooter

Marketing footer: brand + tagline column, link columns and a legal bar; router-agnostic via linkComponent.

> Component ID: `site-footer`
> Import: `import { SiteFooter } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/site-footer
> Registry: https://slipstreamui.com/registry/site-footer.json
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

Footers are copied between projects with inconsistent link handling. SiteFooter provides the standard multi-column layout, safe external links and a legal row.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| brand | `ReactNode` | — | no | Brand slot. |
| tagline | `string` | — | no | Short line under the brand. |
| contact | `ReactNode` | — | no | Contact block under the tagline (address, email, phone, links). |
| socialLinks | `SocialLink[]` | — | no | Social/profile links rendered under the contact block via SocialLinks: { href, label, icon? }[]. |
| columns | `SiteFooterColumn[]` | — | yes | Link columns: { title, links: { label, href, external? }[] }. Up to 3 columns use a 4-track grid; 4 or more widen to 5/6 tracks. |
| newsletter | `ReactNode` | — | no | Capture slot (typically <Newsletter />) rendered as a full-width band between the link grid and the legal bar. |
| legal | `ReactNode` | — | no | Bottom bar (copyright, legal, status links). |
| linkComponent | `React.ElementType` | — | no | Router link element. |
| linkHrefProp | `'href' | 'to'` | `href` | no | Prop used to pass the destination to linkComponent: href for anchors/Next Link, to for react-router. |
| activeHref | `string` | — | no | Current route, used to mark the matching link with aria-current=page. |
| match | `'prefix' | 'exact'` | `prefix` | no | Prefix matching highlights parents of the current route; exact only identical hrefs. |

## Examples

### Standard footer

Brand, columns and legal row.

```tsx
<SiteFooter
  brand={<img src="/logo.svg" alt="Acme" className="h-10" />}
  tagline="Ship UI your AI understands."
  columns={[{ title: 'Docs', links: [{ label: 'Intro', href: '/docs' }] }]}
  legal={<span>© 2026 Acme</span>}
/>
```

## Anti-patterns

- **Don't duplicate the same links in two columns** — Keep each destination in exactly one column for predictable scanning.

## Accessibility

- **Landmark semantics**: Renders <footer> with headed link groups

## Composition

- Compose with **SiteHeader** — Pair for a complete marketing shell
  
  ```tsx
  <SiteHeader … />…<SiteFooter … />
  ```
- Related: SiteHeader, Link, Separator

