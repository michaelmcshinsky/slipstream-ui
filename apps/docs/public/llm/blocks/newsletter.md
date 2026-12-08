# Newsletter

Email capture block with inline or stacked layout, pending state, success and failure feedback.

> Block ID: `newsletter`
> Renders: `newsletter` as `<Newsletter>`
> Category: marketing
> Heading level: h2

## Slots

| Slot | Kind | Required | Description |
|---|---|---|---|
| title | text | yes | Capture headline — renders at level (default h2). |
| description | text | no | What subscribers get. |
| placeholder | text | no | Input placeholder (default "you@example.com"). |
| buttonLabel | text | no | Submit label (default "Subscribe"). |
| consent | component | no | Consent checkbox/link slot. |

## Content rules

- Say what the subscriber receives and how often.
- Provide a consent slot where privacy rules require it.

## Responsive

layout="stacked" on narrow contexts; inline keeps input+button on one row.

## Accessibility

- **Form**: Input has a visible or aria label; errors use role=alert.
- **Feedback**: Success/failure messages are announced, not just visual.

## Example

```tsx
<Newsletter title="Release notes" description="One email per release." onSubmit={subscribe} />
```
