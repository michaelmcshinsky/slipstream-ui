# FormWizard

Multi-step form container: Stepper progress, per-step content panels that stay mounted so uncontrolled inputs keep their values, Back/Next navigation and an optional validateStep gate. The last step's primary action becomes Finish and fires onComplete.

> Component ID: `form-wizard`
> Import: `import { FormWizard } from '@slipstream-ui/core'`
> Docs: https://slipstreamui.com/docs/components/form-wizard
> Registry: https://slipstreamui.com/registry/form-wizard.json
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

Quote, application and checkout flows repeat the same wizard mechanics — progress, step gating, preserved state. FormWizard owns the navigation contract (visited-step jumps, async validation gate, busy lock) while each step's content stays consumer-owned, so any FormField composition works inside.

## Props

| Prop | Type | Default | Required | Description |
|---|---|---|---|---|
| steps | `readonly FormWizardStep[]` | — | yes | Steps with id, label, optional description and content. |
| current | `number` | — | no | Zero-based active step (controlled). |
| defaultCurrent | `number` | `0` | no | Initial step when uncontrolled. |
| onStepChange | `(index: number) => void` | — | no | Called whenever the active step changes. |
| validateStep | `(index: number) => boolean | Promise<boolean>` | — | no | Gate run before Next; false or a throw blocks advancement. Not run on Back. |
| onComplete | `() => void` | — | no | Called when Finish is pressed on the last step. |
| showProgress | `boolean` | `true` | no | Render the Stepper progress above the step content. |
| allowStepJump | `boolean` | `true` | no | Allow jumping to already-visited steps via the progress indicator. |
| nextLabel | `ReactNode` | `'Next'` | no | Next button label. |
| backLabel | `ReactNode` | `'Back'` | no | Back button label. |
| finishLabel | `ReactNode` | `'Finish'` | no | Finish button label on the last step. |
| busy | `boolean` | `false` | no | Disables all navigation, e.g. while submitting. |

## Examples

### Basic three-step flow

Steps stay mounted — uncontrolled inputs keep values when navigating back.

```tsx
const steps = [
  { id: 'account', label: 'Account', content: <AccountStep /> },
  { id: 'profile', label: 'Profile', content: <ProfileStep /> },
  { id: 'review', label: 'Review', content: <ReviewStep /> },
];

<FormWizard
  steps={steps}
  validateStep={(i) => i !== 0 || emailIsValid}
  onComplete={submit}
/>
```

### Controlled step

Drive the active step from outside state when needed.

```tsx
const [step, setStep] = useState(0);
<FormWizard steps={steps} current={step} onStepChange={setStep} />
```

## Anti-patterns

- **Don't gate Back navigation** — validateStep runs only before Next — visitors must always be able to return and fix earlier answers.
- **Don't unmount step content yourself** — FormWizard keeps every step mounted (hidden) specifically so uncontrolled field values survive; conditionally rendering steps inside content defeats that.

## Accessibility

- **Step semantics**: Section labelled 'Step N of M: label'; progress is an ordered Stepper list with aria-current=step
- **Keyboard**: Back/Next/Finish are native Buttons; visited steps are clickable in the Stepper
- **State preservation**: Inactive steps render hidden, not unmounted — focus and values survive navigation

## Composition

- Compose with **Stepper** — Renders the progress indicator; onStepClick is wired to visited steps only
  
  ```tsx
  <Stepper steps={...} current={active} onStepClick={goTo} />
  ```
- Compose with **FormField** — Compose step content with FormField/Input/Select — values persist across steps
  
  ```tsx
  content: <FormField id="email" label="Email"><Input /></FormField>
  ```
- Compose with **ResultPanel** — Show the outcome after onComplete fires
  
  ```tsx
  {done && <ResultPanel status="success" title="Submitted" />}
  ```
- Related: Stepper, FormField, ResultPanel, Button

