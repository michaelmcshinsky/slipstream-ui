# ResultPanel

End-of-flow result panel: status-toned card announcing success/error/pending/info via role=alert (error) or role=status (others), with slots for detail copy and next actions.

> Component ID: `result-panel`
> Import: `import { ResultPanel } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/result-panel
> Registry: https://slipstreamui.com/registry/result-panel.json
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

Wizards, payments and applications all end in an outcome that must be announced and offer a next step. ResultPanel fixes the announce semantics (alert vs status) and tone pairs so consumers don't hand-roll ARIA live regions per flow.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| status | `ResultPanelStatus` | — | yes | 'success' | 'error' | 'pending' | 'info' — drives role and tone. |
| title | `ReactNode` | — | yes | Headline, e.g. 'Application submitted'. |
| children | `ReactNode` | — | no | Supporting detail under the title. |
| actions | `ReactNode` | — | no | Next actions — buttons or links. |

## Examples

### Success with next action

role=status announces politely; actions give the clear next step.

```tsx
<ResultPanel
  status="success"
  title="Application submitted"
  actions={<><Button>View status</Button><Button variant="outline">Done</Button></>}
>
  We'll email you when it's reviewed.
</ResultPanel>
```

### Error with retry

role=alert interrupts — reserved for genuine failures.

```tsx
<ResultPanel status="error" title="Payment failed" actions={<Button onClick={retry}>Retry</Button>} />
```

## Anti-patterns

- **Don't use error for neutral info** — role=alert interrupts screen readers — reserve status='error' for real failures; info/pending announce politely.
- **Don't leave actions empty on dead ends** — Every result should offer a next action — retry, continue, or contact support.

## Accessibility

- **Live announcement**: role=alert for error, role=status + aria-live=polite for the rest
- **Tone**: Semantic token pairs (success/error/info) audited for contrast in both themes

## Composition

- Compose with **Button** — Compose actions with Button variants
  
  ```tsx
  actions={<Button>Continue</Button>}
  ```
- Compose with **FormWizard** — Show after onComplete fires
  
  ```tsx
  {submitted && <ResultPanel status="success" ... />}
  ```
- Related: Alert, Button, EmptyState, FormWizard

