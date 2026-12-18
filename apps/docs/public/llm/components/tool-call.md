# ToolCall

A component for displaying AI tool/function calls with status, arguments, and results

> Component ID: `tool-call`
> Import: `import { ToolCall } from '@slipstream-ui/ai'`
> Docs: https://slipstreamui.com/docs/components/tool-call
> Registry: https://slipstreamui.com/registry/tool-call.json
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

The ToolCall component visualizes when an AI agent uses tools or functions. It shows the tool name, status (pending, running, completed, failed), arguments passed, and the result returned. This provides transparency into the AI's actions.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| toolCall | `ToolCall` | — | yes | The tool call object containing name, arguments, status, and result |
| showResult | `boolean` | `true` | no | Whether to display the tool result |
| className | `string` | — | no | Additional CSS classes to apply |
| labels | `{ pending?: string; running?: string; completed?: string; failed?: string; arguments?: string; result?: string; error?: string }` | — | no | Localized status and section labels. |

## Examples

### Completed tool call

Tool call that completed successfully with result

```tsx
<ToolCall 
  toolCall={{
    id: '1',
    name: 'search',
    arguments: { query: 'React components' },
    status: 'completed',
    result: { results: [...] }
  }}
/>
```

### Running tool call

Tool call currently in progress

```tsx
<ToolCall 
  toolCall={{
    id: '2',
    name: 'calculate',
    arguments: { expression: '2 + 2' },
    status: 'running'
  }}
/>
```

### Failed tool call

Tool call that failed with error message

```tsx
<ToolCall toolCall={{ id: '3', name: 'api_request', arguments: { endpoint: '/users' }, status: 'failed', error: 'Request timed out' }} />
```

### Without result

Tool call with result hidden

```tsx
<ToolCall 
  toolCall={toolCall}
  showResult={false}
/>
```

## Anti-patterns

- **Don't show tool calls for simple operations** — Tool calls should be shown for meaningful operations, not trivial ones.
- **Don't expose sensitive data in arguments** — Never display sensitive credentials or personal data in tool call arguments.
- **Don't ignore failed tool calls** — Failed tool calls should be clearly indicated with error information.

## Accessibility

- **Status indication**: Status is shown with both color and text label for clarity
- **Code readability**: Arguments and results are displayed in pre/code blocks with proper formatting
- **Structure**: Tool call information is organized in clear sections (header, arguments, result)

## Validation rules

`validate_usage` enforces these manifest rules on static JSX literal values; dynamic expressions are skipped.

- **requiresWhen**: Completed tool call has no result — Set toolCall.result when status is completed, or keep status running/pending until a result exists.
- **requiresWhen**: Failed tool call has no error payload — Set toolCall.error when status is failed so the failure reason renders.

## Composition

- Compose with **Message** — ToolCall components are typically displayed within assistant messages to show tool usage
  
  ```tsx
  Message component can contain ToolCall to show when the AI used tools during its response
  ```
- Compose with **Reasoning** — Reasoning often precedes ToolCall to explain why a tool is being invoked
  
  ```tsx
  Reasoning explains the decision to use a tool, ToolCall shows the actual invocation
  ```
- Related: Message, Reasoning, Conversation

