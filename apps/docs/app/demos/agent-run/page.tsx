import type { Metadata } from 'next';
import { consoleDarkTheme, themeToCssVariables } from '@slipstream-ui/themes';
import { Navbar } from '@/components/site/navbar';
import { MobileNav } from '@/components/site/mobile-nav';
import { Footer } from '@/components/site/footer';
import { AgentRunConsole } from '@/components/site/agent-run-console';
import { withSeo } from '@/lib/seo';

const description =
  'A live agent run console built from Slipstream AI and core components: a beat-driven trace, streamed draft, tool latency table and token sparkline, skinned with the Console theme.';

export const metadata: Metadata = withSeo('/demos/agent-run', {
  title: 'Agent run console demo',
  description,
});

/**
 * Scope the Console dark theme to this page's main region. Variables never
 * reach <html>, so the surrounding site chrome keeps the reader's own theme.
 */
const consoleScopeCss = `.ops-console {
  ${themeToCssVariables(consoleDarkTheme)}
}`;

export default function AgentRunDemoPage() {
  return (
    <div className="min-h-screen bg-background">
      <style>{consoleScopeCss}</style>
      <Navbar />
      <div className="px-4">
        <MobileNav />
      </div>
      <main id="main" className="ops-console bg-background font-sans text-foreground">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Live demo</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Agent run console</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            One simulated agent run over Slipstream manifests, rendered with the Console theme.
            The trace, metrics, tool table and sparkline share a single beat from{' '}
            <code className="rounded bg-muted px-1 py-0.5 text-sm">--motion-beat</code>, and the
            whole surface starts paused when the visitor prefers reduced motion.
          </p>
          <div className="mt-8">
            <AgentRunConsole />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
