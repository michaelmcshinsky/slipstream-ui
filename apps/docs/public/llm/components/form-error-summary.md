# FormErrorSummary

Focusable error summary for long forms: role=alert panel listing each error as an in-page link to its field, and moves focus to itself on mount so users land on the summary first.

> Component ID: `form-error-summary`
> Import: `import { FormErrorSummary } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/form-error-summary
> Registry: https://slipstreamui.com/registry/form-error-summary.json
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

Long forms fail users who submit and can't find the error. The summary announces all problems at once, links each to its field, and takes focus — the GOV.UK / WCAG error-summary pattern.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| errors | `readonly FormErrorItem[]` | — | yes | Errors with fieldId, label and message; renders nothing when empty. |
| title | `ReactNode` | `'There is a problem'` | no | Heading text. |

## Examples

### Summarize validation failures

The same messages appear in the summary and beside each field.

```tsx
const [errors, setErrors] = useState<FormErrorItem[]>([]);

<FormErrorSummary errors={errors} />
<Form>
  <FormField id="email" label="Email" error={errors.find(e => e.fieldId === 'email')?.message}>
    <Input />
  </FormField>
</Form>
```

## Anti-patterns

- **Don't show field-only errors** — The summary exists for forms long enough that users miss inline errors — pair it with FormField error props, don't replace them.
- **Don't render with zero errors** — The component returns null for an empty list; an empty alert region is noise.

## Accessibility

- **Announcement**: role=alert announces the summary; focus moves to the panel on mount
- **Field links**: Each error links to #fieldId — the target input must carry that id

## Composition

- Compose with **FormField** — error prop shows the same message beside the field; id matches fieldId
  
  ```tsx
  <FormField id="email" error={msg}><Input /></FormField>
  ```
- Compose with **Form** — Place the summary above the form fields
  
  ```tsx
  <Form><FormErrorSummary errors={errors} />...</Form>
  ```
- Related: FormField, Form, Alert

