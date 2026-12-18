# Attachment / AttachmentList

File chips for prompts and messages. `Attachment` renders one file; `AttachmentList` renders a wrapping row. Display-only: upload and file-system logic stay in the consumer.

> Component ID: `attachment`
> Import: `import { Attachment } from '@slipstream-ui/ai'`
> Docs: https://slipstreamui.com/docs/components/attachment
> Registry: https://slipstreamui.com/registry/attachment.json
<<<<<<< HEAD
<<<<<<< HEAD
> Tier: molecule · Package: @slipstream-ui/ai@0.23.0
=======
> Tier: molecule · Package: @slipstream-ui/ai@0.20.0
>>>>>>> release-0.20.0
=======
> Tier: molecule · Package: @slipstream-ui/ai@0.20.1
>>>>>>> release-0.20.1
> Manifest schema: v1 · manifest: v1

## Design intent

Show what files are part of a conversation turn (name, size, type, thumbnail, upload status) without coupling the library to any upload implementation.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| attachment | `AttachmentItem` | — | yes | File descriptor: id, name, size, type, previewUrl, status. |
| attachments | `AttachmentItem[]` | — | yes | Files to display (AttachmentList). |
| onRemove | `(attachment) => void` | — | no | Remove callback; omit to hide remove controls. |

## Examples

### Prompt attachments

```tsx
<AttachmentList attachments={[{ id: '1', name: 'spec.pdf', size: '2.4 MB', status: 'done' }]} onRemove={remove} />
```

### Uploading image

```tsx
<Attachment attachment={{ id: '2', name: 'chart.png', previewUrl: '/chart.png', status: 'uploading' }} />
```

## Anti-patterns

- **Do not use Attachment for drag-and-drop targets** — The chip displays an existing item; build dropzones in the consumer and render AttachmentList once items exist.

## Accessibility

- **Remove control**: Icon-only remove button has an aria-label including the file name.
- **Upload status**: Uploading state is announced via role=status.
- **Decorative thumbnails**: Preview images are aria-hidden; the file name carries the meaning.

## Validation rules

`validate_usage` enforces these manifest rules on static JSX literal values; dynamic expressions are skipped.

- **nonEmpty**: Attachment has no file name — Give the attachment a non-empty name, even while uploading.

