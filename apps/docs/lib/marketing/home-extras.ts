/**
 * New homepage sections that are not yet localized.
 *
 * Copy lives here (rather than in `marketing/*`) so the English source is
 * shared by the page and its FAQPage JSON-LD. Translators can add a locale
 * override later without changing the layout.
 */
export type HomeExtras = {
  install: {
    eyebrow: string;
    title: string;
    description: string;
    steps: { title: string; body: string }[];
    command: string;
    freeTitle: string;
    freeBody: string;
    freeItems: { label: string; value: string }[];
    freeNote: string;
    licenseLink: string;
  };
  faq: {
    title: string;
    intro: string;
    items: { question: string; answer: string }[];
  };
  benchmarkNote: string;
  benchmarkHref: string;
};

const REPO = 'https://github.com/michaelmcshinsky/slipstream-ui';

export const HOME_EXTRAS: HomeExtras = {
  install: {
    eyebrow: 'Start building',
    title: 'Start building in minutes',
    description:
      'One CLI command scaffolds the theme, component directory and registry config. Using package imports instead? Skip the CLI and install the packages (the quickstart shows both).',
    steps: [
      {
        title: 'Run the CLI (or install packages)',
        body: 'npx @slipstream-ui/cli@latest init writes slipstream.config.json, creates components/slipstream/ and wires theme CSS (it does not install packages or copy components). Package path: pnpm add @slipstream-ui/core @slipstream-ui/ai @slipstream-ui/themes.',
      },
      {
        title: 'Pick components',
        body: 'Browse the catalog, then add source with npx @slipstream-ui/cli@latest add <id> or the shadcn-compatible registry. You own the files.',
      },
      {
        title: 'Install peers',
        body: 'Copying source? The CLI reports which peer packages to install. Using package imports? Only react and react-dom are peers; the packages bring the rest.',
      },
      {
        title: 'Set your theme',
        body: 'Call createTheme() once in your theme module (for example src/theme.ts) and apply the returned CSS variables to your root element, or edit the CSS variables directly.',
      },
      {
        title: 'Optional: connect your agent',
        body: 'Only needed for MCP clients. Point Claude Code, Cursor, Copilot or Codex at the MCP server and run validate_usage before merging; everything above works without it.',
      },
    ],
    command: 'npx @slipstream-ui/cli@latest init',
    freeTitle: 'What is free',
    freeBody:
      'Everything in the open-source project is MIT licensed. No account, seat or paywall gates the components, CLI, registry or MCP server.',
    freeItems: [
      { label: 'Components', value: 'MIT' },
      { label: 'CLI', value: 'MIT' },
      { label: 'MCP server', value: 'MIT' },
      { label: 'Registry', value: 'Public' },
      { label: 'Templates', value: 'MIT' },
      { label: 'Account required', value: 'No' },
    ],
    freeNote:
      'All of the above is MIT licensed today and stays MIT licensed; anything added later will be announced separately.',
    licenseLink: `${REPO}/blob/main/LICENSE`,
  },
  faq: {
    title: 'Questions developers ask first',
    intro: 'The short answers, with links to the pages that go deeper.',
    items: [
      {
        question: 'Is Slipstream UI free?',
        answer:
          'Yes. The packages, CLI, registry and MCP server are MIT licensed. There is no paid tier today and no account requirement.',
      },
      {
        question: 'How is this different from shadcn/ui?',
        answer:
          'shadcn gives you source you own. Slipstream adds a machine-readable manifest per component, an MCP server, and validate_usage, so an agent can read the contract and check generated JSX. The registry and CLI copy source the same way.',
      },
      {
        question: 'Does it work with my stack?',
        answer:
          'React 19 (tested) or React 18 (expected, not fixture-tested) with Next.js 16 App Router (tested), Next.js 14/15, Vite, Remix or Astro. Tailwind CSS 3.4 and 4.x are tested; the prebuilt stylesheets work without Tailwind. The compatibility page records exactly what CI tests.',
      },
      {
        question: 'What does validate_usage actually catch?',
        answer:
          'Unknown props, missing required props, invalid enum values, component roots, icon-only controls without an accessible name, and manifest-declared accessibility and state invariants (labels, empty text, contradictory props, missing result or error payloads) for static JSX literals. It is static: dynamic expressions are skipped, and it does not prove runtime behavior, visual correctness or WCAG conformance.',
      },
      {
        question: 'Do I need an MCP client?',
        answer:
          'No. Docs, copy-paste, the registry and package imports work without an agent. MCP is optional and additive.',
      },
    ],
  },
  benchmarkNote:
<<<<<<< HEAD
    'Measured on 100 reviewed cases (30 valid, 70 defective; deterministic mock provider): 100% recall, 100% precision, 0 false positives on valid usage. Accessibility and state invariants are checked from manifest rules for static literal values; dynamic expressions are skipped.',
=======
    'Measured on 100 reviewed cases (30 valid, 70 defective; deterministic mock provider): 62.9% structural recall, 100% precision, 0 false positives on valid usage. Structural checks miss accessible-name and contradictory-state defects.',
>>>>>>> fix/manifest-example-validity
  benchmarkHref: `${REPO}/blob/main/docs/benchmarks.md`,
};
