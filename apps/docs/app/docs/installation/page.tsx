import type { Metadata } from 'next';
import { CodeBlock } from '@slipstream-ui/ai';
import { PACKAGES, npmPackageUrl } from '@/lib/site';

import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/installation', {
  title: 'Installation',
  description:
    'Install Slipstream UI via pnpm packages, the @slipstream-ui/cli command, or the shadcn-compatible registry: with manual Tailwind and CSS variable setup for Next.js, Vite, Remix, and Astro.',
});

export default function InstallationPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Installation</h1>
      <p className="text-lg text-muted-foreground mb-4">
        Get started with Slipstream UI in your project.
      </p>
      <p className="mb-8 leading-relaxed text-muted-foreground">
        Slipstream UI is <strong className="text-foreground">React-first</strong>: every component is
        a React 18–19 / TypeScript component (React 19 tested, React 18 expected). It runs in any React environment: Next.js, Vite,
        Remix, and Astro are all covered below. Framework-agnostic builds (Vue, Svelte, vanilla JS)
        are not on the roadmap yet; if your app renders React, you can use Slipstream.
      </p>

      <div className="prose prose-gray dark:prose-invert max-w-none">
        <div className="mb-6 rounded-lg border border-warning/40 bg-warning/10 p-4 text-sm">
          <strong className="text-foreground">Migrating from the old slipstream-ui package?</strong>
          <p className="mt-1 text-muted-foreground">
            The original <code>slipstream-ui</code> npm package (v3.x, Tailwind 2/3 era) is deprecated and no longer maintained.
            Use <code>@slipstream-ui/core</code> and <code>@slipstream-ui/ai</code> instead: they are unrelated to the old package
            and ship with machine-readable manifests, an MCP server, and a shadcn-compatible registry.
          </p>
        </div>

        <h2 id="recommended-path" className="text-2xl font-semibold mt-8 mb-4">Which path should I use?</h2>
        <div className="mb-8 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left font-medium">Your situation</th>
                <th className="p-3 text-left font-medium">Recommended path</th>
                <th className="p-3 text-left font-medium">First command</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Existing Next.js App Router app with server components', 'CLI add or registry copy-in', 'npx @slipstream-ui/cli@latest add button'],
                ['Existing Vite app, quickest integration', 'Package imports (or CLI add for editable source)', 'pnpm add @slipstream-ui/core @slipstream-ui/ai'],
                ['Want to own and edit component source', 'CLI add', 'npx @slipstream-ui/cli@latest add message'],
                ['Already use shadcn', 'Registry copy-in', 'npx shadcn@latest add https://slipstreamui.com/registry/button.json'],
                ['Want the most minimal setup', 'Package imports (no init needed)', 'pnpm add @slipstream-ui/core @slipstream-ui/themes'],
              ].map(([situation, path, command]) => (
                <tr key={situation} className="border-t border-border">
                  <td className="p-3 text-muted-foreground">{situation}</td>
                  <td className="p-3 font-medium">{path}</td>
                  <td className="p-3"><code className="break-words text-xs">{command}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="choose-an-installation-path" className="text-2xl font-semibold mt-8 mb-4">Compare the installation paths</h2>
        <div className="mb-6 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left font-medium">Path</th>
                <th className="p-3 text-left font-medium">How</th>
                <th className="p-3 text-left font-medium">Server components</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="p-3 font-medium">Package imports</td>
                <td className="p-3 text-muted-foreground">Install the npm packages and import from the root or a component subpath such as <code>@slipstream-ui/core/card</code>.</td>
                <td className="p-3 text-muted-foreground">The root entry is one client bundle for compatibility. Subpaths keep each file's directive, so presentational components stay server-rendered.</td>
              </tr>
              <tr className="border-t border-border">
                <td className="p-3 font-medium">Registry copy-in</td>
                <td className="p-3 text-muted-foreground">Copy component source with <code>npx shadcn@latest add</code>. You own the files.</td>
                <td className="p-3 text-muted-foreground">Per-file directives are preserved. Presentational components stay server-rendered.</td>
              </tr>
              <tr className="border-t border-border">
                <td className="p-3 font-medium">CLI add</td>
                <td className="p-3 text-muted-foreground"><code>npx @slipstream-ui/cli@latest add &lt;id&gt;</code> copies the component, its dependency closure, and shared utils.</td>
                <td className="p-3 text-muted-foreground">Same as registry copy-in, with dependency resolution handled for you.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
          Use package imports for a quick client-side integration. Use registry or
          CLI copies when the host app renders server components, needs editable
          source, or wants to avoid a package-wide client boundary. The
          compatibility matrix and the consumer smoke build record what is tested.
        </p>

        <h2 id="published-packages" className="text-2xl font-semibold mt-8 mb-4">Published packages</h2>
        <p className="mb-4 text-muted-foreground">
          Every package is published to npm with matching types and a{' '}
          <code>COMPONENT_MANIFEST</code> where it ships components. Open the npm link
          for a package to see its version history and dependency list.
        </p>
        <div className="mb-8 overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left font-medium">Package</th>
                <th className="p-3 text-left font-medium">What it provides</th>
                <th className="p-3 text-left font-medium">npm</th>
              </tr>
            </thead>
            <tbody>
              {PACKAGES.map((pkg) => (
                <tr key={pkg.name} className="border-t border-border">
                  <td className="whitespace-nowrap p-3 font-mono text-xs">{pkg.name}</td>
                  <td className="p-3 text-muted-foreground">{pkg.summary}</td>
                  <td className="whitespace-nowrap p-3">
                    <a
                      href={npmPackageUrl(pkg.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${pkg.name} on npm`}
                      className="text-primary underline underline-offset-2 hover:text-primary/80"
                    ><span className="sr-only"> (opens in new tab)</span>
                      npm ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="prerequisites" className="text-2xl font-semibold mt-8 mb-4">Prerequisites</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>Node.js 20.9 or higher (CI runs Node 22)</li>
          <li>pnpm 8 or higher (recommended)</li>
          <li>React 19 (tested) or React 18 (expected, not fixture-tested; peer range ^18 || ^19)</li>
          <li>Next.js 16 App Router (tested) or Next.js 14/15 (expected); Vite 8 is tested</li>
          <li>Tailwind CSS 3.4 or 4.x (both tested), or no Tailwind at all via the prebuilt stylesheets</li>
          <li>TypeScript (recommended)</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          The <a href="/docs/compatibility" className="text-primary underline underline-offset-2">compatibility matrix</a> records
          which versions are tested by CI.
        </p>

        <h2 id="quick-start-with-cli" className="text-2xl font-semibold mt-8 mb-4">Quick Start with CLI</h2>
        <p className="text-muted-foreground mb-4">
          The CLI initializes configuration and theme wiring, then copies the components you choose:
        </p>
        <CodeBlock language="bash" code={`npx @slipstream-ui/cli@latest init
npx @slipstream-ui/cli@latest add message`} />
        <p className="text-muted-foreground mb-4">
          <code>init</code> does <strong>not</strong> install npm packages or add components. It:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>Detects Next.js/Vite and whether Tailwind is present</li>
          <li>Writes <code>slipstream.config.json</code> and creates <code>components/slipstream/</code></li>
          <li>Wires your global stylesheet: Tailwind 4 theme import plus <code>@source</code> paths, Tailwind 3 CSS variables, or the prebuilt stylesheets when no Tailwind is found</li>
          <li>Leaves your existing theme variables in place and appends only missing Slipstream tokens</li>
          <li>Prints any packages you still need to install</li>
        </ul>
        <p className="text-muted-foreground mb-4">
          For package imports without the CLI, run{' '}
          <code>pnpm add @slipstream-ui/core @slipstream-ui/ai @slipstream-ui/themes</code>.
          For source copies, run <code>add &lt;id&gt;</code>: it copies the component and its local
          dependencies, and the CLI reports any peer packages you still need to install. There is
          no <code>init copy</code> variant; <code>add</code> is the copy step.
        </p>
        <p className="text-muted-foreground mb-8">
          <strong>Running it again:</strong> <code>init</code> stops if <code>slipstream.config.json</code> already exists
          unless you pass <code>--defaults</code>, which refreshes the config. Existing theme CSS and existing component
          files are not overwritten by <code>init</code>; <code>add</code> skips existing files unless you pass{' '}
          <code>--overwrite</code>. To undo initialization, delete <code>slipstream.config.json</code> and{' '}
          <code>components/slipstream/</code>, and revert the stylesheet additions in your global CSS.
        </p>

        <h2 id="manual-installation" className="text-2xl font-semibold mt-8 mb-4">Manual Installation</h2>
        <p className="text-muted-foreground mb-4">
          If you prefer to install manually, follow these steps:
        </p>

        <h3 id="1-install-packages" className="text-xl font-semibold mt-6 mb-3">1. Install packages</h3>
        <CodeBlock language="bash" code={`pnpm add @slipstream-ui/core @slipstream-ui/ai @slipstream-ui/themes`} />

        <h3 id="2-configure-tailwind-css" className="text-xl font-semibold mt-6 mb-3">2. Configure Tailwind CSS</h3>
        <p className="text-muted-foreground mb-4">
          Extend your Tailwind config with the Slipstream UI theme. Tailwind CSS 3
          users can use the published preset, which carries every token mapping and
          the animate plugin:
        </p>
        <CodeBlock language="js" code={`// tailwind.config.js
module.exports = {
  presets: [require('@slipstream-ui/themes/tailwind-preset')],
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/@slipstream-ui/**/*.{js,ts,tsx}',
  ],
}`} />
        <p className="text-muted-foreground mb-4">
          If you already maintain your own token map, the longhand equivalent is below.
        </p>
        <CodeBlock language="bash" code={`// tailwind.config.js
const path = require('node:path')
// Resolve the real package directory: pnpm symlinks make a literal
// ./node_modules/@slipstream-ui glob unreliable.
const slipstreamDist = path.dirname(require.resolve('@slipstream-ui/core'))

module.exports = {
  darkMode: ['class'],
  content: [
    './src/**/*.{ts,tsx}',
    \`\${slipstreamDist}/**/*.{js,mjs}\`,
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
        },
        warning: {
          DEFAULT: 'hsl(var(--warning))',
          foreground: 'hsl(var(--warning-foreground))',
          ink: 'hsl(var(--warning-ink))',
        },
        info: {
          DEFAULT: 'hsl(var(--info))',
          foreground: 'hsl(var(--info-foreground))',
          ink: 'hsl(var(--info-ink))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}`} />

        <h3 id="3-add-css-variables" className="text-xl font-semibold mt-6 mb-3">3. Add CSS variables</h3>
        <p className="text-muted-foreground mb-4">
          Add the CSS variables to your global CSS file:
        </p>
        <CodeBlock language="css" code={`@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222 85% 7%;
    --card: 0 0% 100%;
    --card-foreground: 222 85% 7%;
    --popover: 0 0% 100%;
    --popover-foreground: 222 85% 7%;
    --primary: 224 89% 53%;
    --primary-foreground: 0 0% 100%;
    --secondary: 214 45% 96%;
    --secondary-foreground: 222 47% 11%;
    --muted: 214 40% 96%;
    --muted-foreground: 219 12% 42%;
    --accent: 214 45% 96%;
    --accent-foreground: 222 47% 11%;
    --destructive: 348 68% 44%;
    --destructive-foreground: 0 0% 100%;
    --success: 142 63% 32%;
    --success-foreground: 0 0% 100%;
    --warning: 38 92% 50%;
    --warning-foreground: 26 83% 14%;
    --warning-ink: 32 90% 32%;
    --info: 190 76% 38%;
    --info-foreground: 222 75% 10%;
    --info-ink: 190 90% 28%;
    --border: 214 28% 89%;
    --input: 214 28% 89%;
    --ring: 224 89% 53%;
    --radius: 0.375rem;
  }

  .dark {
    color-scheme: dark;
    --background: 220 6% 7%;
    --foreground: 220 9% 95%;
    --card: 220 5% 12%;
    --card-foreground: 220 9% 95%;
    --popover: 220 5% 15%;
    --popover-foreground: 220 9% 95%;
    --primary: 224 90% 70%;
    --primary-foreground: 220 30% 8%;
    --secondary: 220 5% 16%;
    --secondary-foreground: 220 9% 95%;
    --muted: 220 5% 16%;
    --muted-foreground: 220 6% 68%;
    --accent: 220 5% 16%;
    --accent-foreground: 220 9% 95%;
    --destructive: 0 76% 64%;
    --destructive-foreground: 220 30% 8%;
    --success: 142 62% 52%;
    --success-foreground: 220 30% 8%;
    --warning: 38 92% 60%;
    --warning-foreground: 26 83% 14%;
    --warning-ink: 38 92% 62%;
    --info: 190 80% 58%;
    --info-foreground: 220 30% 8%;
    --info-ink: 190 80% 62%;
    --border: 220 6% 22%;
    --input: 220 6% 28%;
    --ring: 224 90% 70%;
  }
}`} />

        <h3 id="4-import-components" className="text-xl font-semibold mt-6 mb-3">4. Import components</h3>
        <p className="text-muted-foreground mb-4">
          Start using components in your app:
        </p>
        <CodeBlock language="tsx" code={`import { Button } from '@slipstream-ui/core'
import { Message, Conversation } from '@slipstream-ui/ai'

function App() {
  return (
    <div>
      <Button>Click me</Button>
      <Conversation messages={messages} />
    </div>
  )
}`} />

        <h2 id="package-managers" className="text-2xl font-semibold mt-8 mb-4">Package Managers</h2>
        <p className="text-muted-foreground mb-4">
          Slipstream UI works with all major package managers:
        </p>

        <h3 id="pnpm-recommended" className="text-xl font-semibold mt-6 mb-3">pnpm (recommended)</h3>
        <CodeBlock language="bash" code={`pnpm add @slipstream-ui/core @slipstream-ui/ai`} />

        <h3 id="npm" className="text-xl font-semibold mt-6 mb-3">npm</h3>
        <CodeBlock language="bash" code={`npm install @slipstream-ui/core @slipstream-ui/ai`} />

        <h3 id="yarn" className="text-xl font-semibold mt-6 mb-3">yarn</h3>
        <CodeBlock language="bash" code={`yarn add @slipstream-ui/core @slipstream-ui/ai`} />

        <h2 id="local-checkout" className="text-2xl font-semibold mt-8 mb-4">Local checkout</h2>
        <p className="mb-4 leading-relaxed text-muted-foreground">
          When the package is linked from a local checkout through a pnpm workspace
          or a <code>file:</code> dependency, Vite can resolve a second React copy
          from the package's development dependencies. Dedupe React in the
          consumer config:
        </p>
        <CodeBlock language="ts" code={`// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    dedupe: ['react', 'react-dom', 'react/jsx-runtime'],
  },
});`} />
        <p className="mt-4 mb-8 text-sm leading-relaxed text-muted-foreground">
          A repacked tarball reinstalled under the same name and version may come
          from the package manager cache. Bump the version or clear the store
          entry before reinstalling. Registry copies are unaffected.
        </p>

        <h2 id="framework-setup" className="text-2xl font-semibold mt-8 mb-4">Framework Setup</h2>
        <p className="text-muted-foreground mb-4">
          Slipstream UI works with any React framework. Here are the specifics for the most common setups:
        </p>

        <h3 id="nextjs-app-router" className="text-xl font-semibold mt-6 mb-3">Next.js (App Router)</h3>
        <p className="text-muted-foreground mb-4">
          Add the CSS variables to your global stylesheet, then import components in client components:
        </p>
        <CodeBlock language="bash" code={`// app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    color-scheme: light dark;
    /* ... CSS variables from step 3 ... */
  }

  /* Map <meta name="color-scheme"> to CSS color-scheme property */
  :root:has(> head > meta[name="color-scheme"][content="dark"]) {
    color-scheme: dark;
  }
  :root:has(> head > meta[name="color-scheme"][content="light"]) {
    color-scheme: light;
  }

  .dark {
    /* ... dark CSS variables ... */
  }
}`} />
        <CodeBlock language="bash" code={`// app/layout.tsx
import './globals.css';

// Pre-paint theme script (avoids flash of wrong theme)
// Updates <meta name="color-scheme"> to sync with localStorage override.
const THEME_INIT = \`
try {
  const stored = localStorage.getItem('slipstream-theme');
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (stored === 'dark' || (!stored && matchMedia('(prefers-color-scheme: dark)').matches)) {
    meta.content = 'dark';
  } else if (stored === 'light') {
    meta.content = 'light';
  }
} catch {}\`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}`} />
        <p className="text-muted-foreground mb-4">
          Components use <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">&apos;use client&apos;</code> internally,
          so they work as client components within server layouts. No additional configuration is needed.
        </p>
        <p className="text-muted-foreground mb-4">
          Presentational components can also render directly in a Server Component when imported from their
          subpaths (their files carry no client directive):
        </p>
        <CodeBlock language="tsx" code={`// app/page.tsx - a React Server Component (no "use client" needed)
import { Card, CardContent, CardHeader, CardTitle } from '@slipstream-ui/core/card';
import { Section } from '@slipstream-ui/core/section';

export default function Page() {
  return (
    <Section>
      <Card>
        <CardHeader>
          <CardTitle>Deployments</CardTitle>
        </CardHeader>
        <CardContent>Rendered on the server with no client boundary.</CardContent>
      </Card>
    </Section>
  );
}`} />

        <h3 id="vite-react" className="text-xl font-semibold mt-6 mb-3">Vite + React</h3>
        <p className="text-muted-foreground mb-4">
          Import the CSS variables in your entry file and add the Tailwind content paths:
        </p>
        <CodeBlock language="bash" code={`// src/main.tsx
import './index.css';
import App from './App';

// src/index.css: same CSS variables as above
// tailwind.config.js: content paths include:
//   './src/**/*.{ts,tsx}',
//   './node_modules/@slipstream-ui/**/*.{js,ts,tsx}'`} />

        <h3 id="remix" className="text-xl font-semibold mt-6 mb-3">Remix</h3>
        <p className="text-muted-foreground mb-4">
          Add the CSS via your root route&apos;s <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">links</code> export:
        </p>
        <CodeBlock language="bash" code={`// app/root.tsx
import stylesheet from '~/tailwind.css';

export const links = () => [
  { rel: 'stylesheet', href: stylesheet },
];

// Same CSS variables + Tailwind content paths as above`} />

        <h3 id="astro" className="text-xl font-semibold mt-6 mb-3">Astro</h3>
        <p className="text-muted-foreground mb-4">
          Use a React integration for interactive components. Static markup works without it:
        </p>
        <CodeBlock language="bash" code={`# Install the React integration
npx astro add react

// Then use components in .astro files with client:load
// for interactive components:
---
import { Button } from '@slipstream-ui/core';
---
<Button client:load>Click me</Button>`} />

        <h3 id="no-tailwind" className="text-xl font-semibold mt-6 mb-3">No Tailwind CSS</h3>
        <p className="text-muted-foreground mb-4">
          Slipstream ships prebuilt stylesheets. Import them once from your entry file or root layout, in
          this order (themes first, then components):
        </p>
        <CodeBlock language="tsx" code={`import '@slipstream-ui/themes/styles.css';
import '@slipstream-ui/core/styles.css';`} />

        <h3 id="any-other-react-setup" className="text-xl font-semibold mt-6 mb-3">Any other React setup</h3>
        <p className="text-muted-foreground mb-4">
          As long as you have React 18 or 19 and either Tailwind CSS 3.4+/4.x or the
          prebuilt stylesheets (@slipstream-ui/core/styles.css plus
          @slipstream-ui/themes/styles.css), Slipstream UI works. Components are plain
          React; runtime dependencies are @radix-ui/react-slot,
          @radix-ui/react-avatar, class-variance-authority, clsx, tailwind-merge, and
          tailwindcss-animate, all installed automatically.
        </p>

        <h2 id="verify-install" className="text-2xl font-semibold mt-8 mb-4">Verify the install</h2>
        <p className="text-muted-foreground mb-4">
          Render one component in a page and start your dev server. You should see a themed button, which
          confirms the package resolves and the stylesheet is loaded:
        </p>
        <CodeBlock language="tsx" code={`import { Button } from '@slipstream-ui/core';

export default function Page() {
  return <Button>Slipstream is installed</Button>;
}`} />
        <p className="text-muted-foreground mb-8">
          If TypeScript cannot resolve the package, confirm it is in your <code>package.json</code> and rerun
          your package manager&apos;s install. If the button renders unstyled, work through the next section.
        </p>

        <h2 id="troubleshooting-unstyled" className="text-2xl font-semibold mt-8 mb-4">Troubleshooting: components render unstyled</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>
            Confirm your global stylesheet is imported once by your app entry (for example{' '}
            <code>app/layout.tsx</code> in Next.js or <code>src/main.tsx</code> in Vite) and contains the Slipstream
            CSS variables or theme import.
          </li>
          <li>
            With Tailwind, make sure your config scans the package output: the published preset plus{' '}
            <code>./node_modules/@slipstream-ui/**/*.&#123;js,ts,tsx&#125;</code> for Tailwind 3, or{' '}
            <code>@source</code> entries pointing at <code>@slipstream-ui/core/dist</code> and{' '}
            <code>@slipstream-ui/ai/dist</code> for Tailwind 4. pnpm symlinks can make a literal node_modules glob
            unreliable; resolve the package path with <code>require.resolve</code> instead.
          </li>
          <li>
            Not using Tailwind? Import the prebuilt sheets: <code>@slipstream-ui/themes/styles.css</code> then{' '}
            <code>@slipstream-ui/core/styles.css</code>.
          </li>
          <li>
            Dark-mode classes are driven by the <code>.dark</code> class on <code>&lt;html&gt;</code>; verify your
            pre-paint theme script toggles that class.
          </li>
        </ul>

        <h2 id="next-steps" className="text-2xl font-semibold mt-8 mb-4">Next Steps</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>
            <a href="/docs/theming" className="text-primary underline underline-offset-2">
              Configure your theme
            </a>
          </li>
          <li>
            <a href="/docs/components" className="text-primary underline underline-offset-2">
              Explore available components
            </a>
          </li>
          <li>
            <a href="/docs/ai-manifests" className="text-primary underline underline-offset-2">
              Learn about COMPONENT_MANIFEST
            </a>
          </li>
          <li>
            <a href="/docs/mcp" className="text-primary underline underline-offset-2">
              Set up the MCP server
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
