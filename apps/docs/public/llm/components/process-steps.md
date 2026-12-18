# ProcessSteps

Ordered process cards with derived step numbers or custom icons.

> Component ID: `process-steps`
> Import: `import { ProcessSteps } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/process-steps
> Registry: https://slipstreamui.com/registry/process-steps.json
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

Marketing pages explain a process as 01/02/03 cards. ProcessSteps uses an ordered list so the sequence is structural, derives the numbers from order and supports icons without turning the section into arbitrary divs.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| steps | `ProcessStep[]` | — | yes | Ordered steps: title, optional description and icon. |
| columns | `2 | 3 | 4` | `3` | no | Desktop column count. |
| numbered | `boolean` | `true` | no | Show step numbers when no icon is provided. |
| align | `'left' | 'center'` | `left` | no | Content alignment. |
| headingLevel | `2 | 3 | 4` | `3` | no | Heading level for step titles (h2-h4); pick the level that continues the page outline without skipping a rank. |
| steps[].media | `ReactNode` | — | no | Wide illustration or screenshot rendered under the step copy. |

## Examples

### Advisor process

Three numbered process steps.

```tsx
<ProcessSteps
  steps={[
    { title: 'Meet your consultant', description: 'Share your goals.' },
    { title: 'Review advisors', description: 'Compare recommendations.' },
    { title: 'Interview and hire', description: 'Choose with confidence.' },
  ]}
/>
```

## Anti-patterns

- **Don't hardcode step numbers** — Numbers come from the list order. Hardcoded numbers drift when steps are inserted or reordered.

## Accessibility

- **Ordered sequence**: Renders ol/li so the order is announced
- **Icon or number**: The marker is visual; the list order carries the sequence

## Composition

- Compose with **Section** — Place ProcessSteps inside a Section band
  
  ```tsx
  <Section><ProcessSteps steps={steps} /></Section>
  ```
- Related: Stepper, Timeline, FeatureGrid

