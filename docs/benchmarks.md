# Validation benchmark

**Published:** 2026-11-05
**Re-verified:** 2026-12-17 (mock baseline)
**Dataset:** [`benchmarks/cases/cases.json`](../benchmarks/cases/cases.json)
**Harness:** [`benchmarks/`](../benchmarks/)
**Baseline provider:** `mock` (deterministic; measures the validator, not a model)

## The question

Slipstream UI claims that `validate_usage` catches AI-generated component
mistakes before they ship. This benchmark tests that claim against 100 known
cases instead of asserting it.

It answers two separate questions:

1. **Coverage:** which defect classes does the validator catch?
2. **Repair:** when the validator catches a defect, does a validation-driven
   repair produce a valid result?

## Method

- **100 cases**: 30 valid, 70 defective, 10 per defect class.
- **7 classes**: unknown prop, invalid enum, missing required prop, invalid
  composition, invalid accessibility, unsupported state, invalid streaming state.
- **Unknown-prop fixture**: uses `hallucinatedProp`, not a `data-*` attribute.
  `data-*` attributes are intentionally accepted as native HTML, so they are not
  a valid hallucinated prop.
- **4 conditions**: docs only (A), TypeScript source (B), manifest only (C),
  manifest + validator + repair (D).
- **Manifest validation rules**: accessibility and state invariants (accessible
  names, non-empty labels, contradictory props, missing result/error payloads
  and minimum counts) are declared per component in `validationRules` and
  evaluated by `validate_usage` for static literal values.
- **Provider**: mock, so every condition receives the same known candidate
  output. This isolates the validator; it is not a model-quality comparison.
- **Scoring**: recall, precision, false-positive rate, repair success. A
  validator-clean output is not treated as proof of semantic correctness.

Reproduce:

```bash
pnpm bench:test
pnpm bench -- --provider mock
```

## Results (mock baseline)

400 runs: 100 cases × 4 conditions.

| Metric | Value |
|---|---|
<<<<<<< HEAD
| Recall before repair | **100%** |
| Precision | **100%** |
| False-positive rate | **0%** |
| Repair success | **100%** (70 attempted) |
=======
| Recall before repair | **62.9%** |
| Precision | **100%** |
| False-positive rate | **0%** |
| Repair success | **100%** (44 attempted) |
>>>>>>> fix/manifest-example-validity

### Coverage by defect class

| Class | Cases per condition | Detected | Recall |
|---|---:|---:|---:|
| Unknown prop | 10 | 10 | **100%** |
| Invalid enum | 10 | 10 | **100%** |
| Missing required prop | 10 | 10 | **100%** |
| Invalid composition (missing root) | 10 | 10 | **100%** |
<<<<<<< HEAD
| Invalid accessibility | 10 | 10 | **100%** |
| Unsupported state | 10 | 10 | **100%** |
| Invalid streaming state | 10 | 10 | **100%** |
=======
| Invalid accessibility | 10 | 3 | **30%** |
| Unsupported state | 10 | 1 | **10%** |
| Invalid streaming state | 10 | 0 | **0%** |
>>>>>>> fix/manifest-example-validity

### Condition comparison

| Condition | Recall | Validator-flagged after repair |
|---|---|---|
<<<<<<< HEAD
| A - docs only | 100% | 70% |
| B - TypeScript source | 100% | 70% |
| C - manifest only | 100% | 70% |
| D - manifest + validator + repair | 100% | 0% |

The mock provider returns the same output for A-C and the fixed output for D, so
the identical recall is expected. The validator detects all 70 defective cases
and every detected defect is repaired to a validator-clean usage in condition D.
=======
| A — docs only | 62.9% | 44% |
| B — TypeScript source | 62.9% | 44% |
| C — manifest only | 62.9% | 44% |
| D — manifest + validator + repair | 62.9% | 0% |

The mock provider returns the same output for A–C and the fixed output for D, so
the identical recall is expected. The meaningful result is that the validator
detects 62.9% of the defects and every detected defect is repaired; the remaining
37.1% are classes the validator does not model.
>>>>>>> fix/manifest-example-validity

## Interpretation

<<<<<<< HEAD
**What is proven:** the validator catches all 70 reviewed defects - structural
errors (unknown props, invalid enums, missing required primary props, absent
component roots), manifest-declared accessibility invariants (accessible names,
non-empty labels and titles) and state/streaming invariants (contradictory
props, missing result or error payloads, empty streaming content, impossible
counts) - for static JSX literals, with no false positives on the 30 valid
cases. The rules live in each manifest's `validationRules` array; the validator
evaluates them generically without component-specific branches. Generated
missing-required cases ignore props owned by a secondary export, so the ground
truth matches the primary component's API, and curated state fixtures use the
components' real prop contracts.
=======
**What is proven:** the validator reliably catches the structural errors that
cause most "this prop does not exist" failures - unknown props, invalid enums,
missing required primary props, and cases where the requested component root is
absent entirely. It does so with no false positives on the 30 valid cases.
Generated missing-required cases ignore props owned by a secondary export, so
the ground truth matches the primary component's API.
>>>>>>> fix/validator-benchmark-truth

**What is not proven:** dynamic expressions are opaque to the validator, and a
100% score on this dataset is not a claim of general semantic correctness. The
validator does not evaluate runtime behavior, visual layout, WCAG conformance,
or prop relationships that no manifest rule declares. The mock baseline also
does not measure model quality.

**Implication for the product:** "validate generated usage" is defensible as a
manifest-contract check that now includes declared accessibility and state
invariants for static usage. It still must not imply runtime correctness, visual
correctness, WCAG conformance, or zero hallucinations on arbitrary code.

## Limitations

- The mock baseline is not a model benchmark. Live runs with
  `--provider openai` or `--provider anthropic` require API keys and produce
  model-dependent results.
- The validator is a heuristic parser, not an AST/TypeScript checker. It parses
  static literals only; identifiers, calls, spreads and template interpolation
  are treated as unknown and skipped.
- The ground truth is the authored case, not a human review of model output.
<<<<<<< HEAD
- Manifest rules cover only the invariants declared in manifests. Compound
  component ownership beyond root presence, arbitrary accessibility semantics
  and unstated state machines are not modeled.
=======
- The validator checks props, required primary props, enums, root presence and
  icon-only accessible names. It does not model most accessibility rules,
  state-machine contradictions, streaming semantics, or which parts belong to
  which compound root.
>>>>>>> fix/validator-benchmark-truth
- Scores are comparable only within the same dataset version, provider and model.

## Next steps

1. Run the benchmark against two live models and publish both results.
2. Add a composite condition (manifest + validator) without repair to separate
   detection from repair.
3. Extend `validationRules` to more components and compound relationships, and
   measure false positives on real generated code, not only the mock dataset.
