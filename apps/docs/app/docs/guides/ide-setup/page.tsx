import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeBlock } from '@slipstream-ui/ai';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/guides/ide-setup', {
  title: 'Set up Claude Code, Cursor & Windsurf',
  description:
    'Step-by-step MCP wiring for AI coding IDEs: .mcp.json for Claude Code, Cursor, Windsurf, VS Code / GitHub Copilot, OpenCode and generic stdio clients, plus rules-file patterns that make agents reach for Slipstream first.',
});

export default function IdeSetupGuidePage() {
  return (
    <div>
      <h1 className="scroll-m-20 text-3xl font-bold tracking-tight sm:text-4xl">
        Set up Claude Code, Cursor &amp; Windsurf
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        Give every agent in your toolchain the same component truth: install the MCP server, add a
        rules file so it <em>knows</em> to call the tools, and verify with one prompt. Covers Claude
        Code, Cursor, Windsurf, VS Code / GitHub Copilot, OpenCode, and any generic stdio client.
      </p>

      <h2 id="0-install" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">0. Install</h2>
      <div className="mt-4">
        <CodeBlock language="bash" code={`# In your project (dev dependency: agents run it locally)
pnpm add -D @slipstream-ui/mcp-server

# Verify the binary answers on stdio
npx -y @slipstream-ui/mcp-server </dev/null || true   # starts and waits for MCP input`} />
      </div>

      <h2 id="1-claude-code" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">1. Claude Code</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Project-scoped config lives in <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">.mcp.json</code>{' '}
        at the repo root (commit it: teammates and CI share it):
      </p>
      <div className="mt-4">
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
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Verify inside Claude Code with <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">/mcp</code>: the
        server should list the full tool set (list_components, search_components, recommend_components,
        get_component_manifest, get_usage_examples, validate_usage, list_blocks, get_page_template, validate_page).
      </p>

      <h2 id="2-cursor" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">2. Cursor</h2>
      <div className="mt-4">
        <CodeBlock
          language="json"
          code={`// .cursor/mcp.json (project) or ~/.cursor/mcp.json (global)
{
  "mcpServers": {
    "slipstream-ui": {
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`}
        />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Settings → MCP shows the server status. Green = the full tool set is available to Cursor&apos;s agent.
      </p>

      <h2 id="3-windsurf" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">3. Windsurf</h2>
      <div className="mt-4">
        <CodeBlock
          language="json"
          code={`// ~/.codeium/windsurf/mcp_config.json
{
  "mcpServers": {
    "slipstream-ui": {
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`}
        />
      </div>

      <h2 id="4-vs-code-copilot" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">
        4. VS Code / GitHub Copilot
      </h2>
      <div className="mt-4">
        <CodeBlock
          language="json"
          code={`// .vscode/mcp.json (VS Code uses "servers" and an explicit stdio type)
{
  "servers": {
    "slipstream-ui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`}
        />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Check the tool picker in Copilot Chat&apos;s agent mode; enable the server for the workspace if it is listed but not called.
      </p>

      <h2 id="5-opencode-generic" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">
        5. OpenCode and other stdio clients
      </h2>
      <div className="mt-4">
        <CodeBlock
          language="json"
          code={`// opencode.json
{
  "mcp": {
    "slipstream-ui": {
      "type": "local",
      "command": ["npx", "-y", "@slipstream-ui/mcp-server"],
      "enabled": true
    }
  }
}`}
        />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Generic stdio clients launch <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">npx -y @slipstream-ui/mcp-server</code>;
        project-scoped configs live in <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">.mcp.json</code> (Claude Code)
        or your client&apos;s MCP settings.
      </p>

      <h2 id="6-teach-the-agent" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">
        6. Teach the agent to <em>reach</em> for the tools
      </h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        MCP availability is not a habit. Add two sentences to your rules file
        (<code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">CLAUDE.md</code>,{' '}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">.cursorrules</code>, or{' '}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">AGENTS.md</code>):
      </p>
      <div className="mt-4">
        <CodeBlock
          language="markdown"
          code={`# UI components
This project uses Slipstream UI. Use it before inventing custom UI.
1. Search for an existing component first (search_components / recommend_components).
2. Read the component manifest (get_component_manifest) before writing JSX.
3. Use only documented props, defaults and enum values; never invent a prop.
4. Respect composition requirements and anti-patterns from the manifest.
5. Use theme tokens and semantic classes; never hardcode palette colors.
6. Preserve accessibility requirements: labels, roles, keyboard behavior and focus.
7. Run validate_usage on generated JSX and fix every reported issue before finishing.
8. Prefer approved usage examples from get_usage_examples.
9. Avoid unnecessary custom components when a Slipstream component fits.
10. Run the project typecheck, lint and tests after integrating the code.`}
        />
      </div>

      <h2 id="7-verify-with-one-prompt" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">7. Verify with one prompt</h2>
      <div className="mt-4">
        <CodeBlock
          language="text"
          code={`Ask your agent: "Add a prompt input with stop-generation to our chat page,
then validate the JSX before showing me the diff."

Healthy run:  search_components("chat input")
              get_component_manifest("prompt-input")
              validate_usage(...)  -> ok
              diff shown

Unhealthy run: props like onSubmitChat / isBusy appear: the agent skipped
the tools. Strengthen the rules file, then re-ask.`}
        />
      </div>

      <h2 id="troubleshooting" className="mt-12 scroll-m-20 text-2xl font-semibold tracking-tight">Troubleshooting</h2>
      <div className="mt-4 space-y-4">
        {[
          ['Server shows "failed to start"', 'Use the full local path to node_modules/@slipstream-ui/mcp-server/dist/index.js instead of npx if your sandbox blocks npx downloads.'],
          ['Tools listed but always error', 'The server reads manifests from the installed packages: run pnpm install and confirm @slipstream-ui/core is present.'],
          ['Agent never calls the tools', 'Rules file missing or too weak; name the tools explicitly (see step 4). Also check the agent has MCP permission enabled.'],
          ['Global vs project scope', 'Project-scoped configs (committed) beat global ones: they version the tool access with the codebase.'],
        ].map(([symptom, fix]) => (
          <div key={symptom} className="rounded-xl border border-border bg-card p-4">
            <p className="font-medium">{symptom}</p>
            <p className="mt-1 text-sm text-muted-foreground">{fix}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-border bg-card p-6">
        <h2 id="related" className="font-semibold">Related</h2>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <Link href="/docs/guides/agent-integration" className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:bg-muted">Agent integration</Link>
          <Link href="/docs/mcp" className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:bg-muted">MCP reference</Link>
          <Link href="/llms.txt" className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:bg-muted">llms.txt fallback</Link>
        </div>
      </div>
    </div>
  );
}
