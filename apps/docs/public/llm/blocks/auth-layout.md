# Auth layout

Authentication surface with a centered card or a split form/aside layout, plus brand, title, footer and size presets.

> Block ID: `auth-layout`
> Renders: `auth-layout` as `<AuthLayout>`
> Category: app
> Heading level: none (no page-level heading)

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| title | text | yes | Screen title (sign in / sign up). |
| description | text | no | Supporting line. |
| brand | component | no | Logo/wordmark slot. |
| logo | component | no | Logo variant. |
| footer | component | no | Footer links under the card. |
| aside | component | no | Split-layout aside content. |
| children | richtext | yes | The auth form (FormLayout + fields). |

## Content rules

- One auth surface per page; do not stack multiple forms.
- Forms inside need labelled fields and an error summary (form-error-summary).

## Responsive

variant="split" collapses to centered card on small screens.

## Accessibility

- **Landmark**: Main landmark wraps the form; heading order stays h1→h2.
- **Labels**: Every field has a visible label; errors are announced.

## Example

```tsx
<AuthLayout title="Sign in" brand={<Logo />} footer={<LegalLinks />}>...</AuthLayout>
```
