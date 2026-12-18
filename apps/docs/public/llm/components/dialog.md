# Dialog

Accessible modal dialog with focus trap/restore, backdrop and Escape dismissal, size presets, optional header/footer slots, a scrollable body, and opt-in fade motion.

> Component ID: `dialog`
> Import: `import { Dialog } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/dialog
> Registry: https://slipstreamui.com/registry/dialog.json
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

Modals interrupt the task flow on purpose: confirmations, small forms, and destructive-action guards. The Dialog implements the full modal contract — aria-modal labelling, initial focus, a Tab focus trap, Escape and backdrop dismissal, and focus restoration to the opener — so consumers never hand-roll focus management.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| open | `boolean` | — | yes | Whether the dialog is visible (controlled) |
| onOpenChange | `(open: boolean) => void` | — | yes | Called when the user requests open/close (escape, backdrop, close button) |
| title | `string` | — | no | Accessible name + default header title. Optional when composing a custom header with ariaLabel. |
| description | `string` | — | no | Optional supporting text, wired via aria-describedby |
| closeOnBackdrop | `boolean` | `true` | no | Whether clicking the backdrop closes the dialog |
| initialFocusRef | `React.RefObject<HTMLElement | null>` | — | no | Element focused on open; defaults to the first focusable element |
| ariaLabel | `string` | — | no | Accessible label for the dialog (required for screen readers) |
| showClose | `boolean` | `true` | no | Hide the close (?) button in the header; Escape and backdrop still close. |
| closeLabel | `string` | `'Close dialog'` | no | Accessible label for the close button. |
| animate | `boolean` | `false` | no | Fade the backdrop and panel in/out on open/close (needs tailwindcss-animate; reduced motion respected). |
| size | `'sm' | 'md' | 'lg' | 'xl' | '2xl'` | `md` | no | Panel max-width preset. |
| header | `ReactNode` | — | no | Replaces the default header row — compose with DialogHeader/DialogTitle/DialogDescription (ids wire automatically). |
| footer | `ReactNode` | — | no | Action row pinned under the body. |
| scrollable | `boolean` | `false` | no | Caps the body height and scrolls inside the panel. |
| bodyClassName | `string` | — | no | Extra classes for the body wrapper. |

## Examples

### Destructive confirmation

Controlled dialog; the opener keeps the open state.

```tsx
const [open, setOpen] = useState(false);

<Dialog
  open={open}
  onOpenChange={setOpen}
  title="Delete project?"
  description="This cannot be undone."
>
  <button onClick={confirmDelete}>Delete</button>
</Dialog>
```

## Anti-patterns

- **Do not open a dialog without a focusable control** — Users must be able to act or dismiss without a mouse. Always include at least one button inside the dialog body.

## Accessibility

- **Modal semantics**: role=dialog with aria-modal=true, aria-labelledby from the title, and aria-describedby when a description is provided.
- **Focus management**: Initial focus moves into the dialog; Tab wraps between focusable elements; focus returns to the opener on close.
- **Escape dismissal**: Escape closes the dialog via the onOpenChange callback.

## Validation rules

`validate_usage` enforces these manifest rules on static JSX literal values; dynamic expressions are skipped.

- **accessibleName**: Dialog has no accessible title — Add title="..." (or ariaLabel, or a DialogTitle inside header) so the dialog is announced.

## Composition

- Compose with **Button** — Dialog footers use Button for primary/secondary actions.
  
  ```tsx
  <Dialog ...><Button onClick={onConfirm}>Confirm</Button></Dialog>
  ```
- Related: Button, Toast, Drawer, Confirmation

