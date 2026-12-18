# Give Claude Code a component contract, not a component gallery

*Published 2026-11-05 · Slipstream UI*

Coding agents are good at writing React. They are bad at knowing your component
API. The failure is quiet: the code compiles, the page renders, and then a prop
that never existed shows up in review, or worse, in production.

A gallery does not fix this. A contract does.

## The problem with “here are the components”

A component gallery tells an agent what exists. It does not tell the agent what
is allowed. The model still has to infer:

- which props are required
- which enum values are valid
- which compound parts need a parent
- which combinations are contradictory
- what the accessible name should be

It infers all of that from the statistical average of the React it was trained
on. That average is not your design system.

## A contract has three parts

**1. A machine-readable manifest per component.** A JSON object, not a prose
page, with the prop schema, required flags, defaults, enums, anti-patterns,
accessibility requirements and composition rules.

**2. A discovery surface the agent can call.** An MCP server exposes
`list_components`, `search_components`, `get_component_manifest` and
`get_usage_examples`. The agent asks; it does not guess.

**3. A validator.** After the agent writes JSX, `validate_usage` checks it
against the manifest before it lands in the diff. Unknown props and component
names, invalid enum values, missing required props, and a call whose requested
component root never appears all fail.

The third part is the difference between documentation and enforcement.

## Wiring it up

Add the MCP server to Claude Code, Cursor, Codex or any MCP client:

```json
{
  "mcpServers": {
    "slipstream-ui": {
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}
```

Then give the agent a rule it cannot skip, in `AGENTS.md` or the project rules:

```md
When building UI with Slipstream UI:
1. Call search_components to find the component.
2. Read get_component_manifest before writing JSX.
3. Call validate_usage on the JSX. Fix every error before returning code.
4. Never invent a prop. If the manifest does not list it, it does not exist.
```

That last instruction is the whole point. It turns “the model probably knows”
into “the tool checked.”

## What it catches, and what it does not

<<<<<<< HEAD
<<<<<<< HEAD
Our 100-case benchmark measured 100% recall before repair, with 100% precision
and zero false positives on the valid cases. It caught every structural defect
(unknown props, invalid enums, missing required props and absent component
roots) and every manifest-declared accessibility and state invariant: missing
labels, empty names, contradictory props, missing tool-call results or errors,
empty streaming content and impossible counts.
=======
Our 100-case benchmark measured 65.7% recall before repair, with 100% precision
=======
Our 100-case benchmark measured 62.9% recall before repair, with 100% precision
>>>>>>> fix/manifest-example-validity
and zero false positives on the valid cases. It caught every structural defect:
unknown props, invalid enums, missing required props and cases where the
requested component root is absent.
>>>>>>> fix/article-claims

Those rules are static and conservative. `validate_usage` evaluates JSX literal
values and skips dynamic expressions, and a clean result is not proof of runtime
behavior, visual correctness or WCAG conformance. The full method and its limits
are published in `docs/benchmarks.md`.

## The practical setup

- 150+ components, each with a manifest.
- MCP tools for discovery, manifests, page recipes and validation.
- A validator that runs before code ships.
- Tailwind 3.4 and v4 theme contracts compile against the component sources.
- Stateless components: bring Vercel AI SDK, LangGraph, or a raw stream.

The agent still writes the UI. The contract makes sure it writes *your* UI.

Repository: https://github.com/michaelmcshinsky/slipstream-ui
Benchmark: [`docs/benchmarks.md`](https://github.com/michaelmcshinsky/slipstream-ui/blob/main/docs/benchmarks.md)
