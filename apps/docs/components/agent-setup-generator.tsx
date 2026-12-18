'use client';

import { useState } from 'react';
import { CodeBlock } from '@slipstream-ui/ai';

type ClientId = 'claude-code' | 'cursor' | 'windsurf' | 'vscode' | 'opencode' | 'generic';

type ClientSetup = {
  id: ClientId;
  label: string;
  configFile: string;
  config: string;
  rulesFile: string;
  verify: string;
};

const MCP_SERVERS_CONFIG = `{
  "mcpServers": {
    "slipstream-ui": {
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`;

const CLIENTS: ClientSetup[] = [
  {
    id: 'claude-code',
    label: 'Claude Code',
    configFile: '.mcp.json (repo root)',
    config: MCP_SERVERS_CONFIG,
    rulesFile: 'CLAUDE.md',
    verify: 'Run /mcp inside Claude Code and confirm all nine Slipstream tools are listed.',
  },
  {
    id: 'cursor',
    label: 'Cursor',
    configFile: '.cursor/mcp.json (project) or ~/.cursor/mcp.json (global)',
    config: MCP_SERVERS_CONFIG,
    rulesFile: '.cursorrules',
    verify: 'Open Cursor Settings → MCP and confirm the server shows a green status.',
  },
  {
    id: 'windsurf',
    label: 'Windsurf',
    configFile: '~/.codeium/windsurf/mcp_config.json',
    config: MCP_SERVERS_CONFIG,
    rulesFile: 'AGENTS.md',
    verify: 'Open Windsurf MCP settings and confirm the server is connected.',
  },
  {
    id: 'vscode',
    label: 'VS Code / GitHub Copilot',
    configFile: '.vscode/mcp.json',
    config: `{
  "servers": {
    "slipstream-ui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@slipstream-ui/mcp-server"]
    }
  }
}`,
    rulesFile: '.github/copilot-instructions.md',
    verify: 'In Copilot Chat agent mode, open the tool picker and enable the Slipstream tools for the workspace.',
  },
  {
    id: 'opencode',
    label: 'OpenCode',
    configFile: 'opencode.json',
    config: `{
  "mcp": {
    "slipstream-ui": {
      "type": "local",
      "command": ["npx", "-y", "@slipstream-ui/mcp-server"],
      "enabled": true
    }
  }
}`,
    rulesFile: 'AGENTS.md',
    verify: 'Start OpenCode in the project and confirm the slipstream-ui MCP server is listed as enabled.',
  },
  {
    id: 'generic',
    label: 'Other stdio MCP client',
    configFile: 'client MCP settings',
    config: MCP_SERVERS_CONFIG,
    rulesFile: 'AGENTS.md',
    verify: 'Start the client and call list_components; a component list means the server is connected.',
  },
];

const RULES = `# UI components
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
10. Run the project typecheck, lint and tests after integrating the code.`;

export function AgentSetupGenerator() {
  const [clientId, setClientId] = useState<ClientId>('claude-code');
  const client = CLIENTS.find((entry) => entry.id === clientId) ?? CLIENTS[0];

  return (
    <div data-agent-setup className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border bg-muted/50 px-4 py-3">
        <p className="text-sm font-semibold">Generate your agent setup</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Pick a client to get the exact MCP config file and rules file to paste into your project.
        </p>
      </div>
      <div className="space-y-4 p-4">
        <div>
          <label htmlFor="agent-client" className="mb-1.5 block text-xs font-medium text-muted-foreground">
            MCP client
          </label>
          <select
            id="agent-client"
            value={clientId}
            onChange={(event) => setClientId(event.target.value as ClientId)}
            className="w-full min-w-0 max-w-full truncate rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            {CLIENTS.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="mb-2 break-words text-xs font-medium text-muted-foreground">
              Config file:{' '}
              <code className="break-all rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                {client.configFile}
              </code>
            </p>
            <CodeBlock language="json" code={client.config} />
            <p className="mt-2 text-xs text-muted-foreground">{client.verify}</p>
          </div>
          <div className="min-w-0">
            <p className="mb-2 break-words text-xs font-medium text-muted-foreground">
              Rules file:{' '}
              <code className="break-all rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                {client.rulesFile}
              </code>
            </p>
            <CodeBlock language="markdown" code={RULES} />
          </div>
        </div>
      </div>
    </div>
  );
}
