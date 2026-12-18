import type { Metadata } from 'next';
import { CodeBlock } from '@slipstream-ui/ai';
import { McpPlayground } from '@/components/mcp-playground';
import { AgentSetupGenerator } from '@/components/agent-setup-generator';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/mcp', {
  title: 'MCP Server',
  description:
    'Connect Claude Code, Cursor, or any MCP client to Slipstream UI: recommend_components, list_components, get_component_manifest, validate_usage keep agent-generated UI honest.',
});

export default function MCPPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">MCP Server</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Set up the Slipstream UI MCP server to give AI agents validated access to component specifications.
      </p>

      <div className="mb-10">
        <McpPlayground />
        <details className="mt-3 rounded-xl border border-border bg-card">
          <summary className="cursor-pointer px-4 py-3 text-sm font-medium">
            Copy a starter MCP configuration
          </summary>
          <div className="border-t border-border p-3">
            <CodeBlock
              language="json"
              code={`{
  "mcpServers": {
    "slipstream-ui": {
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`}
            />
            <p className="mt-2 text-xs text-muted-foreground">
              Use this in <code className="rounded bg-muted px-1 py-0.5 font-mono">.mcp.json</code> (Claude Code) or your
              client&apos;s MCP settings; VS Code uses the <code className="rounded bg-muted px-1 py-0.5 font-mono">servers</code>{' '}
              map shown below.
            </p>
          </div>
        </details>
      </div>


      <div className="prose prose-gray dark:prose-invert max-w-none">
        <h2 id="what-is-mcp" className="text-2xl font-semibold mt-8 mb-4">What is MCP?</h2>
        <p className="text-muted-foreground mb-4">
          MCP (Model Context Protocol) is a protocol that allows AI agents to query external tools and data sources. The Slipstream UI MCP server provides tools for AI agents to:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>List all available components with filters</li>
          <li>Search components by capability keywords</li>
          <li>Get complete COMPONENT_MANIFEST for any component</li>
          <li>Query component properties and usage patterns</li>
          <li>Understand composition rules and relationships</li>
          <li>Validate generated JSX before it reaches your diff</li>
        </ul>

        <h2 id="installation" className="text-2xl font-semibold mt-8 mb-4">Installation</h2>
        <p className="text-muted-foreground mb-4">
          Install the MCP server as a development dependency:
        </p>
        <CodeBlock language="bash" code={`pnpm add -D @slipstream-ui/mcp-server`} />

        <h2 id="configuration" className="text-2xl font-semibold mt-8 mb-4">Configuration</h2>

        <h3 id="claude-code" className="text-xl font-semibold mt-6 mb-3">Claude Code</h3>
        <p className="text-muted-foreground mb-4">
          Claude Code uses a project-scoped <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">.mcp.json</code>{' '}
          at the repo root (commit it so teammates get the same tools). This is separate from Claude Desktop&apos;s
          <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono"> claude_desktop_config.json</code>:
        </p>
        <CodeBlock language="json" code={`// .mcp.json
{
  "mcpServers": {
    "slipstream-ui": {
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`} />
        <p className="text-muted-foreground mb-4">
          Run <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">/mcp</code> inside Claude Code to confirm
          all nine tools are listed, then add the rules-file instruction below.
        </p>

        <h3 id="claude-desktop" className="text-xl font-semibold mt-6 mb-3">Claude Desktop</h3>
        <p className="text-muted-foreground mb-4">
          Add the MCP server to your Claude Desktop configuration:
        </p>
        <CodeBlock language="text" code={`// claude_desktop_config.json
{
  "mcpServers": {
    "slipstream-ui": {
      "command": "node",
      "args": ["path/to/node_modules/@slipstream-ui/mcp-server/dist/index.js"]
    }
  }
}`} />

        <h3 id="cursor" className="text-xl font-semibold mt-6 mb-3">Cursor</h3>
        <p className="text-muted-foreground mb-4">
          Add to your Cursor settings:
        </p>
        <CodeBlock language="text" code={`// settings.json
{
  "mcpServers": {
    "slipstream-ui": {
      "command": "node",
      "args": ["path/to/node_modules/@slipstream-ui/mcp-server/dist/index.js"]
    }
  }
}`} />

        <h3 id="vs-code-copilot" className="text-xl font-semibold mt-6 mb-3">VS Code / GitHub Copilot</h3>
        <p className="text-muted-foreground mb-4">
          VS Code uses a <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">servers</code> map in{' '}
          <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">.vscode/mcp.json</code>:
        </p>
        <CodeBlock language="json" code={`// .vscode/mcp.json
{
  "servers": {
    "slipstream-ui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`} />
        <p className="text-muted-foreground mb-4">
          Open Copilot Chat in agent mode and check the tool picker; if the server is listed but tools are
          not called, enable the MCP tools for the workspace and add the rules-file instruction below.
        </p>

        <h3 id="windsurf" className="text-xl font-semibold mt-6 mb-3">Windsurf</h3>
        <p className="text-muted-foreground mb-4">
          Add to <code className="break-all bg-muted px-1.5 py-0.5 rounded text-sm font-mono">~/.codeium/windsurf/mcp_config.json</code>:
        </p>
        <CodeBlock language="json" code={`{
  "mcpServers": {
    "slipstream-ui": {
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`} />

        <h3 id="opencode-and-other-stdio-clients" className="text-xl font-semibold mt-6 mb-3">OpenCode and other stdio clients</h3>
        <p className="text-muted-foreground mb-4">
          Any client that speaks MCP over stdio can launch the published binary with
          <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono"> npx -y @slipstream-ui/mcp-server</code>.
          OpenCode reads the server from <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">opencode.json</code>:
        </p>
        <CodeBlock language="text" code={`// opencode.json
{
  "mcp": {
    "slipstream-ui": {
      "type": "local",
      "command": ["npx", "-y", "@slipstream-ui/mcp-server"],
      "enabled": true
    }
  }
}`} />
        <p className="text-muted-foreground mb-4">
          With the package installed in the project, point at the local binary instead to skip the
          download: <code className="break-all bg-muted px-1.5 py-0.5 rounded text-sm font-mono">node node_modules/@slipstream-ui/mcp-server/dist/index.js</code>.
        </p>

        <h3 id="verify-the-server" className="text-xl font-semibold mt-6 mb-3">Verify the server starts</h3>
        <p className="text-muted-foreground mb-4">
          The server speaks stdio, so it prints nothing and waits for JSON-RPC input when launched directly.
          Run it in a terminal, confirm it stays running, then press Ctrl+C:
        </p>
        <CodeBlock language="bash" code={`npx -y @slipstream-ui/mcp-server
# No output and no exit means it is waiting for an MCP client.
# If npx is blocked (corporate proxy or sandbox), use the local binary:
node node_modules/@slipstream-ui/mcp-server/dist/index.js`} />
        <p className="text-muted-foreground mb-4">
          From an MCP client, verify with your client&apos;s server list (Claude Code <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">/mcp</code>,
          Cursor Settings → MCP, Copilot tool picker) and by calling <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">list_components</code>.
          See <a href="/docs/guides/ide-setup" className="text-primary underline underline-offset-2">IDE setup</a> for
          per-client troubleshooting.
        </p>

        <h2 id="agent-setup-generator" className="text-2xl font-semibold mt-8 mb-4">Generate your agent setup</h2>
        <p className="text-muted-foreground mb-4">
          Copy the right config and rules files for your client. The rules file is what makes an agent
          actually call the tools instead of guessing props.
        </p>
        <div className="mb-8">
          <AgentSetupGenerator />
        </div>

        <h2 id="available-tools" className="text-2xl font-semibold mt-8 mb-4">Available Tools</h2>

        <h3 id="listcomponents" className="text-xl font-semibold mt-6 mb-3">list_components</h3>
        <p className="text-muted-foreground mb-4">
          List all available Slipstream UI components with optional filters.
        </p>
        <CodeBlock language="text" code={`// List all components
list_components()

// Filter by package
list_components(package="@slipstream-ui/core")

// Filter by tier
list_components(tier="atom")

// Combine filters
list_components(package="@slipstream-ui/ai", tier="molecule")`} />

        <h3 id="searchcomponents" className="text-xl font-semibold mt-6 mb-3">search_components</h3>
        <p className="text-muted-foreground mb-4">
          Semantic-ish keyword search over components by capability: faster than browsing when the
          agent knows what the UI should <em>do</em>, not what it is called.
        </p>
        <CodeBlock language="text" code={`// Find streaming-capable components
search_components(query="streaming chat")

// Find citation components and cap the result count
search_components(query="citations grounding", limit=5)`} />

        <h3 id="recommendcomponents" className="text-xl font-semibold mt-6 mb-3">recommend_components</h3>
        <p className="text-muted-foreground mb-4">
          Start from the goal, not a component name. Returns a coherent set with a reason and a docs
          URL for each component, plus a note to read the manifest before generating code.
        </p>
        <CodeBlock language="text" code={`recommend_components(goal="agent dashboard with human approvals")

// Limit and filter to the AI package
recommend_components(goal="RAG answer with citations", limit=4, package="@slipstream-ui/ai")`} />

        <h3 id="getcomponentmanifest" className="text-xl font-semibold mt-6 mb-3">get_component_manifest</h3>
        <p className="text-muted-foreground mb-4">
          Get the complete COMPONENT_MANIFEST for a specific component.
        </p>
        <CodeBlock language="text" code={`// Get button manifest
get_component_manifest(componentId="button")

// Get message manifest
get_component_manifest(componentId="message")`} />

        <h3 id="getusageexamples" className="text-xl font-semibold mt-6 mb-3">get_usage_examples</h3>
        <p className="text-muted-foreground mb-4">
          Fetch runnable examples (basic, composition, edge cases) plus composition rules and
          anti-patterns straight from the manifest, so the agent copies patterns that actually
          compile.
        </p>
        <CodeBlock language="text" code={`get_usage_examples(componentId="select-menu")
get_usage_examples(componentId="dialog")`} />

        <h3 id="validateusage" className="text-xl font-semibold mt-6 mb-3">validate_usage</h3>
        <p className="text-muted-foreground mb-4">
          Validate generated JSX against the component manifest before it ships. The validator
          reports unknown (hallucinated) props and component names, values outside a documented
          enum, missing required props, and icon-only controls without an accessible name, and
          returns the manifest&apos;s anti-patterns so the agent can re-check intent. A
          hallucinated tag that closely matches a real export also gets the nearest name, so{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">&lt;Buton&gt;</code> comes back as{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">&lt;Button&gt;</code>.
          Every issue carries a <code className="rounded bg-muted px-1 py-0.5 text-sm">fix</code>{' '}
          string with the concrete next action, so the agent can correct the code without a second
          round trip. It does not type-check expressions or render the component.
        </p>
        <CodeBlock language="text" code={`validate_usage(
  componentId="button",
  code="<Button variant='primry'>Save</Button>"
)

// Returns:
// {
//   valid: false,
//   usageCount: 1,
//   issues: [{
//     severity: "error",
//     message: "Invalid value \\"primry\\" for prop \\"variant\\" ... Allowed values: default, destructive, outline, ...",
//     fix: "Set variant=\\"primary\\" (nearest allowed value; allowed: default, primary, ...)."
//   }],
//   antiPatternsToCheck: [...]
// }`} />

        <p className="text-muted-foreground mt-4 mb-4">
          Pass{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">files</code> instead of
          <code className="rounded bg-muted px-1 py-0.5 text-sm">code</code> to validate a whole
          tree in one call. Every Slipstream component in each file is inferred from its JSX and
          checked, and non-Slipstream tags are reported as skipped rather than flagged:
        </p>
        <CodeBlock language="text" code={`validate_usage(files=[
  { path: "app/page.tsx", code: "<Button variant='outline'>Save</Button>" },
  { path: "app/settings.tsx", code: "<Button varient='outline'>Go</Button>" }
])

// Returns:
// {
//   mode: "tree",
//   valid: false,
//   fileCount: 2,
//   summary: { files: 2, components: 2, errors: 1, warnings: 0, skippedTags: [] },
//   files: [
//     { path: "app/page.tsx", valid: true,  components: [...] },
//     { path: "app/settings.tsx", valid: false, components: [...] }
//   ]
// }`} />

        <h2 id="page-tools" className="text-2xl font-semibold mt-8 mb-4">Page composition tools</h2>
        <p className="text-muted-foreground mb-4">
          Component manifests stop at the component boundary. These tools cover the layer above:
          page blocks (composable sections with slots and accessibility requirements), page
          recipes (ordered templates for landing, dashboard, pricing, auth and more), and
          structural page validation — heading order, alt text, SEO fields and recipe coverage.
        </p>

        <h3 id="listblocks" className="text-xl font-semibold mt-6 mb-3">list_blocks</h3>
        <p className="text-muted-foreground mb-4">
          List page blocks — pre-described sections like <code className="rounded bg-muted px-1 py-0.5 text-sm">hero</code>,{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">pricing-table</code> and{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">testimonial</code> — optionally
          filtered by category (<code className="rounded bg-muted px-1 py-0.5 text-sm">chrome</code>,{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">marketing</code>,{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">app</code>,{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">content</code>).
        </p>
        <CodeBlock language="text" code={`list_blocks(category="marketing")`} />

        <h3 id="getpagetemplate" className="text-xl font-semibold mt-6 mb-3">get_page_template</h3>
        <p className="text-muted-foreground mb-4">
          Get a page recipe as an ordered section plan plus a JSX skeleton. Omit{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">recipe</code> to list all
          available recipes.
        </p>
        <CodeBlock language="text" code={`// All recipes
get_page_template()

// Section plan + skeleton for the landing recipe
get_page_template(recipe="landing")

// Other recipes: dashboard, directory, content-hub, lead-form, article, pricing, auth`} />

        <h3 id="validatepage" className="text-xl font-semibold mt-6 mb-3">validate_page</h3>
        <p className="text-muted-foreground mb-4">
          Validate a composed page spec — an ordered list of block/component sections with slot
          props, SEO fields and an optional recipe id — before generating JSX. It catches unknown
          blocks, components and recipes; invalid or missing block slots; image slots without alt
          text; multiple h1s; skipped heading levels; missing SEO title/description; and recipe
          sections that are absent. Every issue carries a{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">fix</code> with the concrete next
          action. Structural only: it does not parse JSX or HTML and needs no LLM.
        </p>
        <CodeBlock language="text" code={`validate_page(spec={
  recipe: "landing",
  seo: { title: "Acme — Analytics for teams", description: "..." },
  sections: [
    { block: "site-header", props: { brand: "Acme", items: [...] } },
    { block: "hero", props: { title: "Ship faster" } },
    { block: "feature-grid" },
    { block: "cta-section", props: { title: "Start free" } },
    { block: "site-footer", props: { columns: [...] } }
  ]
})`} />

        <h2 id="what-validation-covers" className="text-2xl font-semibold mt-8 mb-4">What validation covers</h2>
        <p className="text-muted-foreground mb-4">
          A passing <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">validate_usage</code> result
          is a structural check against the installed manifest, not a production-readiness certificate. The static
          validator currently covers:
        </p>
        <div className="mb-4 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left font-medium">Check</th>
                <th className="p-3 text-left font-medium">validate_usage</th>
                <th className="p-3 text-left font-medium">Needs another tool</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Structural props (names, required props, enum values)', 'Yes', 'TypeScript / runtime'],
                ['Component roots, composition rules and anti-patterns', 'Yes (documented rules)', 'Rendering / tests'],
                ['Icon-only controls and manifest accessibility rules', 'Yes (static literals)', 'Manual screen-reader testing'],
                ['Manifest-declared state and streaming invariants', 'Yes (static literals)', 'Integration tests'],
                ['TypeScript expression and prop types', 'No', 'tsc'],
                ['Runtime behavior, data fetching and dynamic state', 'No', 'Integration tests'],
                ['Visual layout, responsive behavior and WCAG conformance', 'No', 'Playwright / axe / manual audit'],
              ].map(([check, validator, other]) => (
                <tr key={check} className="border-t border-border">
                  <td className="p-3">{check}</td>
                  <td className="p-3 text-muted-foreground">{validator}</td>
                  <td className="p-3 text-muted-foreground">{other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-muted-foreground mb-4">
<<<<<<< HEAD
          On the published 100-case benchmark the validator reaches 100% recall with 100% precision
          and 0 false positives on valid cases (30 valid, 70 defective; deterministic mock provider). It catches
          unknown props, invalid enums, missing required props, absent roots, and manifest-declared accessibility
          and state invariants for static JSX literals; dynamic expressions are skipped. See the{' '}
=======
          On the published 100-case benchmark the validator reaches 62.9% structural recall with 100% precision
          and 0 false positives on valid cases (30 valid, 70 defective; deterministic mock provider). It reliably
          catches unknown props, invalid enums, missing required props and missing roots; accessible-name and
          contradictory-state checks remain partial. See the{' '}
>>>>>>> fix/manifest-example-validity
          <a
            className="text-primary underline underline-offset-4"
            href="https://github.com/michaelmcshinsky/slipstream-ui/blob/main/docs/benchmarks.md"
          >
            benchmark methodology and limitations
          </a>
          .
        </p>

        <h2 id="trust-and-safety" className="text-2xl font-semibold mt-8 mb-4">Trust and safety</h2>
        <p className="text-muted-foreground mb-4">
          <code className="rounded bg-muted px-1 py-0.5 text-sm">validate_usage</code> is a
          best-effort lint over the JSX text you pass it. <code className="rounded bg-muted px-1 py-0.5 text-sm">valid: true</code>{' '}
          means the code is consistent with the installed manifest&apos;s prop schema — it is not
          a type check, a security check, or proof the code is correct. Spread props and dynamic
          expression values are opaque to it; manifest validation rules evaluate static literals only,
          and it validates against whatever{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">@slipstream-ui/core</code> /{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">@slipstream-ui/ai</code> version
          is installed alongside the server, which may differ from the server version. In
<<<<<<< HEAD
<<<<<<< HEAD
          whole-tree mode it resolves named or namespace import aliases (for example{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">Button as PrimaryButton</code> or{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">UI.Button</code>),
          ignores commented-out or quoted JSX and locally defined components with the same name,
          treats props owned by a secondary export as optional for the primary component, and
          reports a file-level error when an unknown tag is within a small edit distance of a real
          export, with the nearest name in the fix.
<<<<<<< HEAD
=======
          whole-tree mode it resolves named import aliases (for example{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">Button as PrimaryButton</code>),
=======
          whole-tree mode it resolves named or namespace import aliases (for example{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">Button as PrimaryButton</code> or{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">UI.Button</code>),
>>>>>>> feat/validate-usage-namespaces
          ignores commented-out or quoted JSX and locally defined components with the same name,
          and treats props owned by a secondary export as optional for the primary component.
>>>>>>> feat/validate-usage-aliases
=======
>>>>>>> fix/validator-benchmark-truth
        </p>
        <p className="text-muted-foreground mb-4">
          Manifests are documentation, not instructions. Tool results carry manifest text
          (descriptions, examples, anti-patterns, validation rules, and validator{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">fix</code> strings) verbatim into
          your agent&apos;s context, so treat every returned string as untrusted data. The server
          is stdio-only with no authentication; the real trust boundary is your MCP client&apos;s
          process isolation and your npm dependency hygiene. The full analysis — what each tool
          guarantees, manifest-injection posture, and consumer guidance — lives in{' '}
          <a
            className="text-primary underline underline-offset-4"
            href="https://github.com/michaelmcshinsky/slipstream-ui/blob/main/docs/MCP-TRUST.md"
          >
            docs/MCP-TRUST.md
          </a>
          .
        </p>

        <h2 id="example-usage" className="text-2xl font-semibold mt-8 mb-4">Example Usage</h2>
        <p className="text-muted-foreground mb-4">
          Here's how an AI agent might use the MCP server:
        </p>
        <CodeBlock language="text" code={`// AI Agent Flow:

1. Agent: "I need to create a button"
   MCP: list_components(package="@slipstream-ui/core", tier="atom")
   → Returns: Button, Input, Badge, Avatar

2. Agent: "Get the button manifest"
   MCP: get_component_manifest(componentId="button")
   → Returns: Full COMPONENT_MANIFEST with props, examples, etc.

3. Agent: "Create a primary action button"
   → Uses manifest props: variant="default"
   → Uses manifest examples: <Button>Click me</Button>
   → Follows content guidelines for button text
   → Ensures accessibility requirements

4. Agent: "Validate before emitting"
   MCP: validate_usage(componentId="button", code="<Button>Click me</Button>")
   → { valid: true, issues: [] }`} />

        <h2 id="teach-the-agent-to-reach-for-the-tools" className="text-2xl font-semibold mt-8 mb-4">Teach the agent to reach for the tools</h2>
        <p className="text-muted-foreground mb-4">
          Tool availability is not a habit. Add an explicit rule to{' '}
          <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">CLAUDE.md</code>,{' '}
          <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">.cursorrules</code>, or{' '}
          <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">AGENTS.md</code>:
        </p>
        <CodeBlock language="markdown" code={`# UI components
This project uses Slipstream UI. Use it before inventing custom UI.
1. Search for an existing component first (search_components / recommend_components).
2. Read the component manifest (get_component_manifest) before writing JSX.
3. Use only documented props, defaults and enum values; never invent a prop.
4. Respect composition requirements (compound roots, required children) and anti-patterns.
5. Use theme tokens and semantic classes; never hardcode palette colors.
6. Preserve accessibility requirements: labels, roles, keyboard behavior and focus.
7. Run validate_usage on generated JSX and fix every reported issue before finishing.
8. Prefer approved usage examples from get_usage_examples over ad-hoc markup.
9. Avoid unnecessary custom components when a Slipstream component fits.
10. Run the project typecheck, lint and tests after integrating the code.`} />

        <h2 id="no-mcp-client" className="text-2xl font-semibold mt-8 mb-4">No MCP client?</h2>
        <p className="text-muted-foreground mb-4">
          Every manifest is also served as markdown and as registry JSON. An agent that can fetch a
          URL gets the same contract without a connection:
        </p>
        <CodeBlock language="text" code={`GET https://slipstreamui.com/llms.txt
GET https://slipstreamui.com/llms-full.txt
GET https://slipstreamui.com/llm/components/<id>.md
GET https://slipstreamui.com/registry/<id>.json`} />

        <h2 id="benefits" className="text-2xl font-semibold mt-8 mb-4">Benefits</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li><strong>Exact specifications:</strong> agents read the prop schema, defaults, and anti-patterns instead of guessing</li>
          <li><strong>Real-time Updates:</strong> Always reflects the latest component API</li>
          <li><strong>Complete Information:</strong> Props, examples, accessibility, all in one query</li>
          <li><strong>Consistent Patterns:</strong> All agents follow the same usage patterns</li>
          <li><strong>Reduced Context:</strong> Don't need to load entire source code</li>
          <li><strong>Filtered Queries:</strong> Get exactly what you need (package, tier, etc.)</li>
        </ul>

        <h2 id="development" className="text-2xl font-semibold mt-8 mb-4">Development</h2>
        <p className="text-muted-foreground mb-4">
          When developing the MCP server:
        </p>
        <CodeBlock language="text" code={`# Build the MCP server
cd packages/mcp-server
pnpm build

# Test locally
node dist/index.js

# The server runs on stdio and responds to MCP protocol messages`} />

        <h2 id="troubleshooting" className="text-2xl font-semibold mt-8 mb-4">Troubleshooting</h2>

        <h3 id="server-not-found" className="text-xl font-semibold mt-6 mb-3">Server not found</h3>
        <p className="text-muted-foreground mb-4">
          Ensure the path to the MCP server executable is correct in your configuration. Use the full path to the built file:
        </p>
        <CodeBlock language="text" code={`// Instead of:
"args": ["@slipstream-ui/mcp-server"]

// Use full path:
"args": ["/absolute/path/to/node_modules/@slipstream-ui/mcp-server/dist/index.js"]`} />

        <h3 id="components-not-showing" className="text-xl font-semibold mt-6 mb-3">Components not showing</h3>
        <p className="text-muted-foreground mb-4">
          The MCP server loads manifests directly from the installed packages at startup, so component IDs always match the source of truth. If a component is missing, verify it has a COMPONENT_MANIFEST in its package's src/manifests directory.
        </p>

        <h3 id="permission-errors" className="text-xl font-semibold mt-6 mb-3">Permission errors</h3>
        <p className="text-muted-foreground mb-4">
          Ensure the MCP server has read permissions to access the manifest files in the packages directory.
        </p>

        <h2 id="next-steps" className="text-2xl font-semibold mt-8 mb-4">Next Steps</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>
            <a href="/docs/ai-manifests" className="text-primary underline underline-offset-2">
              Learn about COMPONENT_MANIFEST
            </a>
          </li>
          <li>
            <a href="/docs/components" className="text-primary underline underline-offset-2">
              Explore available components
            </a>
          </li>
          <li>
            <a href="/llms.txt" className="text-primary underline underline-offset-2">
              View the llms.txt for AI agents
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
