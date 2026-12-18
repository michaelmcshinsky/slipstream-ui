# Reasoning

A collapsible component for displaying AI reasoning steps and chain-of-thought processes

> Component ID: `reasoning`
> Import: `import { Reasoning } from '@slipstream-ui/ai'`
> Docs: https://slipstreamui.com/docs/components/reasoning
> Registry: https://slipstreamui.com/registry/reasoning.json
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

The Reasoning component displays the step-by-step thought process of an AI agent. It's collapsible to avoid cluttering the interface while still providing transparency into how the AI arrived at its conclusions.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| steps | `ReasoningStep[]` | — | yes | Array of reasoning steps to display |
| collapsible | `boolean` | `true` | no | Whether the reasoning can be collapsed/expanded |
| defaultExpanded | `boolean` | `false` | no | Whether the reasoning is expanded by default |
| className | `string` | — | no | Additional CSS classes to apply |
| duration | `number` | — | no | Elapsed reasoning time in seconds; renders a duration chip |
| isStreaming | `boolean` | — | no | Shows a streaming indicator while reasoning is in progress |
| labels | `{ title?: string; count?: (count: number) => string; thinking?: string; step?: (index: number) => string }` | — | no | Localized header, count and step labels. |
| formatTime | `(date: Date) => string` | — | no | Formats message or step timestamps. Defaults to the runtime toLocaleTimeString(). |
| locale | `string` | — | no | BCP-47 locale used by the default timestamp formatter. |

## Examples

### Basic reasoning

Collapsible reasoning with multiple steps

```tsx
<Reasoning 
  steps={[
    { id: '1', content: 'I need to analyze the user\'s request.' },
    { id: '2', content: 'The user wants to know about React components.' },
    { id: '3', content: 'I should provide a comprehensive answer.' }
  ]}
/>
```

### Expanded by default

Reasoning that shows steps immediately

```tsx
<Reasoning 
  steps={steps}
  defaultExpanded={true}
/>
```

### Non-collapsible

Reasoning that cannot be collapsed

```tsx
<Reasoning 
  steps={steps}
  collapsible={false}
/>
```

### With timestamps

Reasoning steps with timing information

```tsx
<Reasoning 
  steps={[
    { id: '1', content: 'Step 1', timestamp: new Date() },
    { id: '2', content: 'Step 2', timestamp: new Date() }
  ]}
/>
```

## Anti-patterns

- **Don't show reasoning for simple responses** — Reasoning is valuable for complex tasks but adds noise for simple responses.
- **Don't make steps too verbose** — Reasoning steps should be concise and focused on key decision points.
- **Don't show empty reasoning** — The component returns null for empty arrays, but it's better to not render it at all.

## Accessibility

- **Collapsible state**: Uses aria-expanded to communicate collapsible state to screen readers
- **Keyboard navigation**: Collapsible button is keyboard accessible with Enter/Space to toggle
- **Visual hierarchy**: Steps are numbered and visually distinct with clear hierarchy

## Validation rules

`validate_usage` enforces these manifest rules on static JSX literal values; dynamic expressions are skipped.

- **conflict**: Reasoning cannot report a duration while streaming — Clear duration until streaming completes.
- **requiresWhen**: Streaming reasoning has no steps — Provide at least one reasoning step while streaming, or omit isStreaming.

## Composition

- Compose with **Message** — Reasoning is typically displayed before or within an assistant's message to show thought process
  
  ```tsx
  Message component can contain Reasoning to show the AI's thinking before the final response
  ```
- Compose with **ToolCall** — Reasoning often precedes tool calls to explain why a tool is being used
  
  ```tsx
  Reasoning explains the decision to use a tool, ToolCall shows the actual tool invocation
  ```
- Related: Message, ToolCall, Conversation

