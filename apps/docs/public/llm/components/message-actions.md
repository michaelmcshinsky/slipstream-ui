# MessageActions

Feedback toolbar for an AI response: copy to clipboard, thumbs up/down rating, and regenerate. Every action is a callback; the component holds no conversation state.

> Component ID: `message-actions`
> Import: `import { MessageActions } from '@slipstream-ui/ai'`
> Docs: https://slipstreamui.com/docs/components/message-actions
> Registry: https://slipstreamui.com/registry/message-actions.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: atom · Package: @slipstream-ui/ai@0.23.0
=======
> Tier: atom · Package: @slipstream-ui/ai@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: atom · Package: @slipstream-ui/ai@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Collect user trust signals (copy, rating, regeneration) with minimal API surface; consumers own what happens after each action.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| content | `string` | — | no | Text to copy; omit to hide the copy action. |
| onCopy | `(content: string) => void` | — | no | Called after copy with the copied text. |
| onFeedback | `(rating: 'up' | 'down' | undefined) => void` | — | no | Rating callback; selecting the active rating again passes undefined. |
| onRegenerate | `() => void` | — | no | Regeneration request; omit to hide the action. |
| autohide | `'always' | 'on-hover' | 'not-last'` | `always` | no | Controls visibility: always visible, visible on hover/focus, or hidden until hover for non-latest messages. |
| labels | `{ copy?, copied?, thumbUp?, thumbDown?, regenerate? }` | — | no | Overrides for all visible labels; enables localization. |

## Examples

### Full feedback bar

```tsx
<MessageActions content={message.content} onCopy={copy} onFeedback={(r) => track(r)} onRegenerate={regen} />
```

### Ratings only

```tsx
<MessageActions onFeedback={(r) => save(r)} />
```

## Anti-patterns

- **Do not place MessageActions inside the message text flow** — Render it below the Message bubble so actions remain visually and semantically separate from content.

## Accessibility

- **Toolbar semantics**: Root has role=toolbar with an aria-label.
- **Toggle state**: Rating buttons expose aria-pressed so screen readers announce selection.
- **Icon buttons**: All icon-only controls have accessible labels; labels are localizable.

