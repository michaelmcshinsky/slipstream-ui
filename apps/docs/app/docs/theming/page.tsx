import type { Metadata } from 'next';
import { CodeBlock } from '@slipstream-ui/ai';
import { ThemeShowcase } from '@/components/theme-showcase';
import { withSeo } from '@/lib/seo';

export const metadata: Metadata = withSeo('/docs/theming', {
  title: 'Theming',
  description:
    'Theme Slipstream UI with one createTheme() call: CSS variable emission, dark mode, multi-token radius, and violet/zinc presets that switch instantly without rebuilds.',
});

export default function ThemingPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Theming</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Customize Slipstream UI to match your brand with the theming system.
      </p>

      <div className="mb-10 rounded-xl border border-border bg-card p-5">
        <h2 id="live-switcher" className="text-xl font-semibold mb-1">Live switcher</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Default, Violet, Zinc and Console presets below are applied through CSS variables in real
          time, with no rebuilds and no screenshots. Console switches color, radius, density, motion
          and type together.
        </p>
        <ThemeShowcase />
      </div>

      <div className="prose prose-gray dark:prose-invert max-w-none">
        <h2 id="overview" className="text-2xl font-semibold mt-8 mb-4">Overview</h2>
        <p className="text-muted-foreground mb-4">
          Slipstream UI uses CSS variables for theming, making it easy to customize colors, spacing, and other design tokens. The theming system is built on HSL color values for easy manipulation and consistent results.
        </p>

        <h2 id="using-createtheme" className="text-2xl font-semibold mt-8 mb-4">Using createTheme()</h2>
        <p className="text-muted-foreground mb-4">
          The <code className="bg-muted px-2 py-1 rounded">createTheme()</code> function lets you create custom themes from brand colors:
        </p>
        <CodeBlock language="tsx" code={`import { createTheme } from '@slipstream-ui/themes'

const customTheme = createTheme({
  brandColor: '224 89% 58%',  // HSL values
  borderRadius: '0.5rem',
  darkMode: false
})`} />

        <h2 id="preset-themes" className="text-2xl font-semibold mt-8 mb-4">Preset Themes</h2>
        <p className="text-muted-foreground mb-4">
          Slipstream UI includes several preset themes:
        </p>

        <h3 id="default-blue" className="text-xl font-semibold mt-6 mb-3">Default (Blue)</h3>
        <CodeBlock language="tsx" code={`import { defaultTheme } from '@slipstream-ui/themes'`} />

        <h3 id="dark" className="text-xl font-semibold mt-6 mb-3">Dark</h3>
        <CodeBlock language="tsx" code={`import { darkTheme } from '@slipstream-ui/themes'`} />

        <h3 id="zinc-neutral" className="text-xl font-semibold mt-6 mb-3">Zinc (Neutral)</h3>
        <CodeBlock language="tsx" code={`import { zincTheme, zincDarkTheme } from '@slipstream-ui/themes'`} />

        <h3 id="violet-purple" className="text-xl font-semibold mt-6 mb-3">Violet (Purple)</h3>
        <CodeBlock language="tsx" code={`import { violetTheme, violetDarkTheme } from '@slipstream-ui/themes'`} />

        <h3 id="console-industrial" className="text-xl font-semibold mt-6 mb-3">Console (Industrial)</h3>
        <CodeBlock language="tsx" code={`import { consoleTheme, consoleDarkTheme } from '@slipstream-ui/themes'`} />
        <p className="text-muted-foreground mt-3 mb-4">
          A character skin for control rooms, dashboards and telemetry: sharp 4px corners, compact
          controls, a monospace finish, amber signal color and a faster motion set. The dark variant
          pairs graphite surfaces with crisp 3:1 borders. Structure never changes, so every component
          keeps its accessibility contract.
        </p>
        <CodeBlock language="tsx" code={`// Swap in your own industrial font without forking the preset
const brandConsole = createTheme({
  darkMode: true,
  borderRadius: '0.25rem',
  density: 'compact',
  typography: {
    sans: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
})`} />

        <h2 id="css-variables" className="text-2xl font-semibold mt-8 mb-4">CSS Variables</h2>
        <p className="text-muted-foreground mb-4">
          The theme system uses CSS variables that you can override in your global CSS:
        </p>
        <CodeBlock language="css" code={`:root {
  --background: 0 0% 100%;
  --foreground: 222 85% 7%;
  --primary: 224 89% 58%;
  --primary-foreground: 0 0% 100%;
  --primary-ink: 224 89% 40%;   /* text-safe primary */
  --primary-hover: 224 89% 52%;
  --secondary: 214 45% 96%;
  --secondary-foreground: 222 47% 11%;
  --muted: 214 40% 96%;
  --muted-foreground: 219 12% 42%;
  --accent: 214 45% 96%;
  --accent-foreground: 222 47% 11%;
  --destructive: 348 68% 44%;
  --destructive-foreground: 0 0% 100%;
  --success: 142 63% 32%;
  --success-ink: 142 70% 26%;
  --border: 214 28% 89%;
  --input: 214 28% 89%;
  --ring: 224 89% 58%;
  --radius: 0.375rem;
}

.dark {
  --background: 220 6% 7%;
  --card: 220 5% 10%;
  --foreground: 220 9% 95%;
  --primary: 224 90% 70%;
  --primary-foreground: 220 30% 8%;
  --border: 220 6% 20%;
  --input: 220 6% 25%;
  /* ... and so on */
}`} />

        <h2 id="motion" className="text-2xl font-semibold mt-8 mb-4">Motion</h2>
        <p className="text-muted-foreground mb-4">
          Components read motion tokens instead of raw millisecond values, so one theme can slow
          everything down without touching component code. The tokens ship with the CSS-variable
          contract and are emitted by <code className="rounded bg-muted px-1 py-0.5 text-sm">createTheme()</code>.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left font-medium">Token</th>
                <th className="p-3 text-left font-medium">Default</th>
                <th className="p-3 text-left font-medium">Use for</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['--motion-fast', '150ms', 'Hover, focus and press feedback'],
                ['--motion-normal', '250ms', 'Most transitions, dropdowns'],
                ['--motion-slow', '400ms', 'Overlays, panels, large movement'],
                ['--motion-beat', '500ms', 'Shared cadence for repeating telemetry'],
                ['--motion-ease', 'cubic-bezier(0.4, 0, 0.2, 1)', 'Standard easing'],
                ['--motion-ease-in', 'cubic-bezier(0, 0, 0.2, 1)', 'Entrances'],
                ['--motion-ease-out', 'cubic-bezier(0.34, 1.56, 0.64, 1)', 'Emphasis only, never loops'],
              ].map(([token, value, use]) => (
                <tr key={token} className="border-t border-border">
                  <td className="p-3 font-mono text-xs">{token}</td>
                  <td className="p-3 font-mono text-xs">{value}</td>
                  <td className="p-3 text-muted-foreground">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 mb-4 text-muted-foreground">
          Tailwind maps them to <code className="rounded bg-muted px-1 py-0.5 text-sm">duration-fast</code>,{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">duration-normal</code>,{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">duration-slow</code>,{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">duration-beat</code> and{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">ease-standard</code> /{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">ease-in</code> /{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">ease-out</code>. Override individual
          tokens without rebuilding components:
        </p>
        <CodeBlock language="tsx" code={`const theme = createTheme({
  motion: {
    slow: '600ms',
    beat: '750ms',
  },
})`} />
        <h3 id="motion-rules" className="text-xl font-semibold mt-6 mb-3">Motion rules</h3>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>
            Reduced motion is mandatory. Loop animations pair{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">animate-spin</code> /{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">animate-pulse</code> with{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">motion-reduce:animate-none</code>,
            and moving transitions pair with{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">motion-reduce:transition-none</code>.
            <code className="ml-1 rounded bg-muted px-1 py-0.5 text-sm">pnpm check:motion</code> fails CI
            when a guard is missing.
          </li>
          <li>
            JS-timed transitions read{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">window.matchMedia('(prefers-reduced-motion: reduce)')</code>{' '}
            and commit the final state immediately, the way Accordion skips its collapse delay.
          </li>
          <li>
            Never flash more than three times in any one-second period (WCAG 2.3.1). Alarms should
            stay steady and change color or text instead of blinking, and telemetry updates belong in
            a polite live region so they do not interrupt a screen reader mid-sentence.
          </li>
          <li>
            Telemetry panels that repeat on a cadence read{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">--motion-beat</code> instead of a
            local interval, so a status wall stays in phase and a user who slows motion slows the
            whole wall.
          </li>
          <li>
            One easing family, three durations. Reach for a new curve only when the motion carries
            meaning, and document why.
          </li>
        </ul>

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> feat/ops-console-demo
        <h2 id="typography" className="text-2xl font-semibold mt-8 mb-4">Typography</h2>
        <p className="text-muted-foreground mb-4">
          A theme can carry its own type finish. <code className="rounded bg-muted px-1 py-0.5 text-sm">typography.sans</code>{' '}
          and <code className="rounded bg-muted px-1 py-0.5 text-sm">typography.mono</code> are emitted as{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">--font-sans-stack</code> /{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">--font-mono-stack</code>, which the Tailwind
          preset maps to <code className="rounded bg-muted px-1 py-0.5 text-sm">font-sans</code> and{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">font-mono</code>. Omit them and the default
          stacks apply, so existing themes are unchanged.
        </p>
        <p className="text-muted-foreground mb-4">
          Stacks are only references, never downloads. Ship the font with your app (or a{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">next/font</code> variable) and name it
          first in the stack; the rest is fallback.
        </p>

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> fix/theme-token-drift
        <p className="text-muted-foreground mt-4 mb-4">
          A hand-written sheet must define every color token in both the light and dark blocks.
          Missing one does not fail loudly: <code className="rounded bg-muted px-1 py-0.5 text-sm">hsl(var(--token))</code>{' '}
          becomes invalid and the utility silently drops, so text such as{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-sm">text-primary-ink</code> inherits its parent
          color instead. <code className="rounded bg-muted px-1 py-0.5 text-sm">pnpm check:theme</code> compares
          every token sheet against the theme and fails CI on drift.
        </p>

<<<<<<< HEAD
=======
>>>>>>> feat/console-theme
=======
>>>>>>> feat/motion-tokens
=======
>>>>>>> feat/ops-console-demo
=======
>>>>>>> fix/theme-token-drift
        <h2 id="dark-mode" className="text-2xl font-semibold mt-8 mb-4">Dark Mode</h2>
        <p className="text-muted-foreground mb-4">
          To enable dark mode, update the <code className="bg-muted px-2 py-1 rounded">{'<meta name="color-scheme">'}</code> element in the document head. This controls the CSS <code className="bg-muted px-2 py-1 rounded">color-scheme</code> property, which affects <code className="bg-muted px-2 py-1 rounded">light-dark()</code>, system colors, and native UI. Map the meta tag to CSS using the <code className="bg-muted px-2 py-1 rounded">:has()</code> selector:
        </p>
        <CodeBlock language="css" code={`/* In your global CSS */
:root {
  color-scheme: light dark;
}

/* Map <meta name="color-scheme"> to CSS color-scheme property */
:root:has(> head > meta[name="color-scheme"][content="dark"]) {
  color-scheme: dark;
}
:root:has(> head > meta[name="color-scheme"][content="light"]) {
  color-scheme: light;
}

/* Dark mode variables (unchanged) */
.dark {
  --background: 220 6% 7%;
  /* ... */
}`} />
        <p className="text-muted-foreground mt-4 mb-4">
          Toggle by updating the meta tag content (<code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">light dark</code>, <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">light</code>, or <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">dark</code>):
        </p>
        <CodeBlock language="css" code={`// Toggle dark mode
const meta = document.querySelector('meta[name="color-scheme"]');
meta.content = 'dark'; // or 'light', or 'light dark' for system`} />

        <h3 id="the-dark-class-path" className="text-xl font-semibold mt-6 mb-3">The .dark class path</h3>
        <p className="text-muted-foreground mb-4">
          Most Tailwind setups (including this site) toggle dark mode by adding a <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">.dark</code> class
          to <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">&lt;html&gt;</code> or a wrapper, with <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">darkMode: 'class'</code> in the Tailwind config.
          The library ships a ready-made control — <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">ThemeToggle</code> — that owns the button, icon and
          accessible label while your app owns storage and the class switch. Persist the choice under a stable key
          (this site uses <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">slipstream-theme</code>) and apply it before first paint to avoid a theme flash:
        </p>
        <CodeBlock language="tsx" code={`import { ThemeToggle } from '@slipstream-ui/core'

// Apply the stored preference before hydration (inline script in <head>)
// document.documentElement.classList.toggle('dark', stored === 'dark')

function ThemeButton() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  function change(next: 'light' | 'dark') {
    setTheme(next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    localStorage.setItem('slipstream-theme', next)
  }

  return <ThemeToggle theme={theme} onThemeChange={change} />
}`} />

        <h2 id="custom-brand-colors" className="text-2xl font-semibold mt-8 mb-4">Custom Brand Colors</h2>
        <p className="text-muted-foreground mb-4">
          When creating a custom theme, provide your brand color in HSL format:
        </p>
        <CodeBlock language="css" code={`// Convert your brand color to HSL
// Example: #3B82F6 (blue) → 217 91% 60%
const brandTheme = createTheme({
  brandColor: '217 91% 60%',
  borderRadius: '0.75rem'
})`} />

        <h2 id="converting-colors-to-hsl" className="text-2xl font-semibold mt-8 mb-4">Converting Colors to HSL</h2>
        <p className="text-muted-foreground mb-4">
          You can use online tools or CSS to convert your brand colors to HSL:
        </p>
        <CodeBlock language="css" code={`/* In CSS */
:root {
  --brand: 217 91% 60%;  /* #3B82F6 */
}`} />

        <h2 id="layering-z-index-scale" className="text-2xl font-semibold mt-8 mb-4">Layering (z-index scale)</h2>
        <p className="text-muted-foreground mb-4">
          Components use a small, documented ladder instead of ad-hoc numbers. Extend it rather than
          inventing new values: stacking bugs come from stray <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">z-[500]</code>s.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="p-3 text-left font-medium">Layer</th>
                <th className="p-3 text-left font-medium">Value</th>
                <th className="p-3 text-left font-medium">Used by</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Docked / in-page', 'z-10', 'Sticky toolbars inside a page section'],
                ['Sticky headers', 'z-30', 'AppShell header, table headers'],
                ['Site chrome', 'z-40', 'Marketing navbar, doc banner'],
                ['Overlays', 'z-50', 'Dialog, Drawer, Menu, Popover, Tooltip, Autocomplete listbox'],
                ['Notifications', 'z-60', 'Toaster: always above overlays'],
              ].map(([layer, value, usedBy]) => (
                <tr key={layer} className="border-t border-border">
                  <td className="p-3">{layer}</td>
                  <td className="p-3 font-mono text-xs">{value}</td>
                  <td className="p-3 text-muted-foreground">{usedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Keep app-level chrome at or below 60. If a page needs a higher layer (onboarding tours,
          devtools), reserve a single documented value instead of escalating per component.
        </p>

        <h2 id="next-steps" className="text-2xl font-semibold mt-8 mb-4">Next Steps</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
          <li>
            <a href="/demos/agent-run" className="text-primary underline underline-offset-2">
              See the Console theme in a live agent run console
            </a>
          </li>
          <li>
            <a href="/docs/components" className="text-primary underline underline-offset-2">
              Explore components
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
