# We tested 100 AI-generated component usages. Here is what the validator caught.

*Published 2026-11-05 · Slipstream UI*

Every AI UI library says its components are “agent-ready.” Almost none publish a
number. We built a 100-case benchmark and ran it against our own validator. The
result is more useful than a slogan, and less flattering than a launch page.

## The setup

The dataset has 100 cases: 30 valid usages and 70 defects, ten in each class:

- unknown/hallucinated prop
- invalid enum value
- missing required prop
- compound component used without its root
- missing accessible name
- contradictory state
- contradictory streaming/agent state

Each case is run under four conditions:

| Condition | Context |
|---|---|
| A | canonical component markdown |
| B | TypeScript source |
| C | the component manifest |
| D | manifest + `validate_usage` + repair |

The published baseline uses a deterministic mock provider, so A–C receive the
same known output and D receives the known fix. This measures the **harness and
the validator**, not model quality. A live model run is a separate experiment.

## The result

| Metric | Value |
|---|---|
<<<<<<< HEAD
| Recall before repair | **100%** |
=======
| Recall before repair | **62.9%** |
>>>>>>> fix/manifest-example-validity
| Precision | **100%** |
| False-positive rate | **0%** |
| Repair success on detected defects | **100%** (70 attempted) |

Coverage by class:

| Class | Recall |
|---|---|
| Unknown prop | **100%** |
| Invalid enum | **100%** |
| Missing required prop | **100%** |
| Missing component root | **100%** |
<<<<<<< HEAD
<<<<<<< HEAD
| Accessibility | **100%** |
| Unsupported state | **100%** |
| Streaming state | **100%** |

## What this means

The validator catches every reviewed defect: structural failures (a prop that
does not exist, a value outside an enum, a required prop omitted, a tabs usage
whose `<Tabs>` root never appears) as well as manifest-declared accessibility
and state invariants. Components can now declare `validationRules` in their
manifest, and `validate_usage` evaluates them generically: inputs need an
accessible label or id, `Message` rejects `isStreaming` alongside `error`,
`Conversation` cannot stream an id with an empty message list, completed tool
calls need a result, failed tool calls need an error, `Response` rejects empty
children, and so on.
=======
| Accessibility | **40%** |
=======
| Accessibility | **30%** |
>>>>>>> fix/manifest-example-validity
| Unsupported state | **10%** |
| Streaming state | **0%** |

## What this means

The validator is good at the failure mode that produces the most obvious broken
UI: a prop that does not exist, a value outside an enum, a required prop omitted,
or a tabs usage whose `<Tabs>` root never appears. Those are exactly the errors
a model makes when it guesses an API from training data.
>>>>>>> fix/article-claims

The rules are static and conservative. They evaluate JSX literals, not runtime
values: an identifier, call expression or spread is treated as unknown and
skipped. The 100 reviewed fixtures were also updated so every curated state
case uses the component's real prop contract.

That is still not a general semantic reviewer. A validator-clean result does not
prove runtime behavior, visual layout, WCAG conformance, or an invariant no
manifest declares. "Zero hallucinations" is still not a claim. "The validator
checks the manifest contract, including declared accessibility and state rules,
for static usage" is.

## Why publish the full method?

<<<<<<< HEAD
A 100% score is only meaningful with its limits attached. The mock provider
isolates the validator, the dataset includes 30 valid usages as a
false-positive guard, and the rules live in inspectable manifests rather than
special cases in the validator. The benchmark still documents what sits outside
the number:
=======
Because the misses are the roadmap. A benchmark that only reports the 100% rows
is marketing. The low-recall rows tell us what to build next:
>>>>>>> fix/manifest-example-validity

1. Live model output, which includes dynamic expressions the static evaluator
   intentionally leaves alone.
2. Invariants no manifest rule declares yet, and compound-component ownership
   beyond root presence.
3. Runtime behavior, visual correctness and WCAG conformance, which need tests
   and human review rather than a static JSX check.

## Reproduce it

```bash
pnpm bench:test
pnpm bench -- --provider mock
```

The dataset is at `benchmarks/cases/cases.json`; results are written to
`benchmarks/results/`. Live runs require `OPENAI_API_KEY` or
`ANTHROPIC_API_KEY`.

The full report, including limitations, is at
[`docs/benchmarks.md`](https://github.com/michaelmcshinsky/slipstream-ui/blob/main/docs/benchmarks.md).
