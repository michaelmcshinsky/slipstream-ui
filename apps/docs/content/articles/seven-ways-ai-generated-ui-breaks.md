# Seven ways AI-generated UI breaks, with real before/after cases

*Published 2026-11-18 · Slipstream UI*

Our [100-case validation benchmark](/articles/validation-benchmark-100-cases)
<<<<<<< HEAD
reported the numbers: 100% recall, 100% precision, zero false positives. The
=======
reported the numbers: 62.9% recall, 100% precision, zero false positives. The
>>>>>>> fix/manifest-example-validity
numbers are easy to quote and hard to picture. This article walks through the
actual cases: the broken JSX an agent produces, what the validator reports, and
what a repair looks like.

Every example below is a real entry in `benchmarks/cases/cases.json`, run through
the same `validate_usage` path an MCP client uses. The snippets are minimal
reproductions of each defect class, not full component trees.

## 1. The hallucinated prop

Agents guess API names from training data. When the guess is wrong, the prop is
invented:

```tsx
// candidate
<Alert hallucinatedProp="true">Content</Alert>

// validate_usage
{
  "valid": false,
  "issues": [
    { "severity": "error", "message": "Unknown prop \"hallucinatedProp\" on <Alert> (usage). This prop does not exist in the manifest." }
  ]
}

// repaired
<Alert>Content</Alert>
```

This is the highest-value catch. Unknown props are the most common way generated
UI diverges from the library's actual contract, and TypeScript cannot always see
them when the code lives in a `.md` prompt or a string the agent assembles at
runtime.

## 2. The missing required prop

```tsx
// candidate
<AreaChart series={[]} />

// validate_usage
{
  "valid": false,
  "issues": [
    { "severity": "error", "message": "Missing required prop(s) on <AreaChart> (usage): \"data\".", "fix": "Add data (ChartDatum[]) to <AreaChart>." }
  ]
}

// repaired
<AreaChart data={[]} series={[]} />
```

An omitted required prop usually surfaces as a runtime crash or a silently empty
region. Catching it statically turns a production bug into a pre-merge warning.

## 3. The invalid enum value

```tsx
// candidate
<AnnouncementBar message="example" tone="__invalid__" />

// validate_usage
{
  "valid": false,
  "issues": [
    { "severity": "error", "message": "Invalid value \"__invalid__\" for prop \"tone\" on <AnnouncementBar> (usage). Allowed values: muted, brand, inverse.", "fix": "Set tone to one of: muted, brand, inverse." }
  ]
}

// repaired
<AnnouncementBar message="example" />
```

Enum drift is subtle: the code compiles, the component renders, and the variant
falls back to a default the author did not choose. The manifest knows the legal
values; the validator enforces them.

## 4. The missing component root

Component-mode calls validate the tag you asked for. Ask it to check a dialog
while the dialog root never appears, and it reports exactly that:

```tsx
// validate_usage(componentId: "dialog", code: "<DialogContent>...</DialogContent>")
{
  "valid": false,
  "issues": [
    { "severity": "warning", "message": "Found \"Dialog\" in code but not as a JSX element; verify it is used as <Dialog ... />.", "fix": "Replace the text reference with a rendered element, for example <Dialog />." },
    { "severity": "error", "message": "No <Dialog> usage found in the provided code.", "fix": "Render the component as <Dialog ... /> in this file." }
  ]
}
```

This is a root-presence check, not a parent/child parser: tree mode does not
know that `DialogContent` belongs to `Dialog`. The benchmark class passes because
each case is validated as the component the caller meant to build, and that
root never appears. Orphaned parts are where agents fail most creatively:
rendering `TabPanel` without `Tabs`, or `DialogContent` without `Dialog`, looks
plausible and behaves incorrectly because context is missing and no type error
points at the real problem.

## 5. The placeholder that is not a label

```tsx
// candidate
<Input placeholder="Email" />

// validate_usage
Input has no accessible name; placeholder text is not a label (usage).
```

<<<<<<< HEAD
The Input manifest declares an accessible-name rule: an `id` paired with a
`Label`, `aria-label` or `aria-labelledby` satisfies it, and placeholder text
does not. The same manifest-driven check covers `Select`, `Switch`, `Progress`
and `Dialog` (`title`, `ariaLabel`, `header` or a `DialogTitle` descendant).
=======
This one is in the benchmark's honest-miss column. The validator does not yet
catch accessible-name violations derived from the manifest's accessibility
section: recall on that class is 30%. We publish the miss because it is the
roadmap: accessible-name checks are next, and the same 100 cases will measure
whether they work.
>>>>>>> fix/manifest-example-validity

## 6. The contradictory state pair

```tsx
// candidate
<Reasoning steps={[]} isStreaming duration={1200} />

// validate_usage
Reasoning cannot report a duration while streaming (usage).
Streaming reasoning has no steps (usage).
```

State invariants are declared as `validationRules` in the manifest:
`isStreaming` conflicts with `duration` and requires non-empty `steps`;
`Message` rejects `isStreaming` alongside `error`; `PromptInput` rejects
`isLoading` alongside `hasError`; a multi-select rejects a single string value.

## 7. The streaming claim with nothing streaming

```tsx
// candidate
<ToolCall toolCall={{ id: "1", name: "search", arguments: {}, status: "failed" }} />

// validate_usage
Failed tool call has no error payload (usage).
```

Agent-state coherence is checked against the real component contract: completed
tool calls need a `result`, failed tool calls need `error`, a streaming message
needs content, a streaming conversation cannot point at an empty message list,
and empty `Response` children are rejected. These rules evaluate static JSX
literals; dynamic expressions are treated as unknown and skipped.

## What this adds up to

| Defect class | Validator recall |
|---|---|
| Unknown prop | 100% |
| Missing required prop | 100% |
| Invalid enum | 100% |
| Missing component root | 100% |
<<<<<<< HEAD
<<<<<<< HEAD
| Accessibility | 100% |
| Unsupported state | 100% |
| Streaming state | 100% |
=======
| Accessibility | 40% |
| Unsupported state | 10% |
| Streaming state | 10% |
>>>>>>> fix/article-claims
=======
| Accessibility | 30% |
| Unsupported state | 10% |
| Streaming state | 0% |
>>>>>>> fix/manifest-example-validity

The validator now checks both structural contract violations and the
accessibility and state invariants each manifest declares. That is still a
bounded claim: the 100 reviewed fixtures are static literals run through the
mock provider, dynamic expressions are not evaluated, and runtime, visual and
WCAG correctness remain outside a static JSX validator. The full method and
limits are in the benchmark report.

## Try it yourself

```bash
pnpm bench:test        # run the 100 cases against the validator
pnpm bench -- --provider mock
```

The dataset is committed at `benchmarks/cases/cases.json`; results land in
`benchmarks/results/`. To see `validate_usage` on your own code, point any MCP
client at the [Slipstream MCP server](/docs/mcp) or use
[`npx @slipstream-ui/cli@latest`](/docs/cli) in a project that already has the
components installed.

Related: [the benchmark methodology and full report](/articles/validation-benchmark-100-cases),
[docs/benchmarks.md](https://github.com/michaelmcshinsky/slipstream-ui/blob/main/docs/benchmarks.md).

*These cases come from a deterministic mock provider. They measure the harness
and the validator, not any specific model's output quality.*
