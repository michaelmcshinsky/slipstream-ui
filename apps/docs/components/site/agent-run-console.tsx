'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { StreamingIndicator } from '@slipstream-ui/ai';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  MetricCard,
  Progress,
  Sparkline,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@slipstream-ui/core';
import { buildRunSnapshot, CYCLE_TICKS, type StepStatus } from '@/lib/agent-run';

const STATUS_BADGE: Record<StepStatus, { label: string; variant: 'success' | 'info' | 'neutral' }> = {
  done: { label: 'Done', variant: 'success' },
  active: { label: 'Running', variant: 'info' },
  pending: { label: 'Queued', variant: 'neutral' },
};

const STATUS_GLYPH: Record<StepStatus, string> = {
  done: '✓',
  active: '▸',
  pending: '·',
};

/** Clamp a CSS duration string to a sane tick, so a stray token cannot spin. */
function readBeatMs(value: string, fallback: number): number {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed) || parsed <= 0) return fallback;
  return Math.min(2000, Math.max(200, parsed));
}

/**
 * Agent run console: one beat drives the trace, the metrics and the token
 * sparkline, so the panels agree the way a real run monitor must. The tick
 * comes from `--motion-beat`, set by the Console theme wrapper on the page.
 */
export function AgentRunConsole() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const snapshot = useMemo(() => buildRunSnapshot(tick), [tick]);
  const activeStepRef = useRef<string | null>(null);
  const beatRef = useRef(500);

  // Reduced motion: start paused and let the person resume explicitly.
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!query) return;
    if (query.matches) setRunning(false);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setRunning(false);
    };
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);

  // One clock for the whole console, paced by the theme's beat token.
  useEffect(() => {
    if (!running || !rootRef.current) return;
    const value = getComputedStyle(rootRef.current).getPropertyValue('--motion-beat');
    beatRef.current = readBeatMs(value, 500);
  }, [running]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((value) => value + 1), beatRef.current);
    return () => window.clearInterval(id);
  }, [running]);

  // Announce step changes, never every tick.
  useEffect(() => {
    if (snapshot.activeStepId === activeStepRef.current) return;
    activeStepRef.current = snapshot.activeStepId;
    if (!snapshot.activeStepId) {
      setAnnouncement('Run complete. Validating again on the next cycle.');
      return;
    }
    const step = snapshot.steps.find((entry) => entry.id === snapshot.activeStepId);
    if (step) {
      const index = snapshot.steps.indexOf(step) + 1;
      setAnnouncement(`Step ${index} of ${snapshot.steps.length}: ${step.label}.`);
    }
  }, [snapshot]);

  const latestRate = snapshot.tokenHistory[snapshot.tokenHistory.length - 1];

  return (
    <div ref={rootRef} className="font-sans">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={snapshot.complete ? 'success' : 'info'} dot>
              {snapshot.complete ? 'Run complete' : 'Run in progress'}
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">run_8421 · agent: builder</span>
          </div>
          <h2 className="mt-3 scroll-m-20 text-2xl font-semibold tracking-tight">
            Pricing section build
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            A live trace of one agent run over Slipstream manifests: plan, retrieval, a tool call,
            a streamed draft and a validation pass. One beat drives every panel.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            aria-pressed={!running}
            onClick={() => setRunning((value) => !value)}
          >
            {running ? 'Pause run' : 'Resume run'}
          </Button>
        </div>
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Tokens"
          value={snapshot.tokens.toLocaleString('en-US')}
          hint={`${latestRate} tok/min now`}
        />
        <MetricCard
          label="Tool calls"
          value={snapshot.toolCalls}
          hint="across 4 tools"
          tone="default"
        />
        <MetricCard
          label="Retries"
          value={snapshot.retries}
          hint="budget 3 per run"
          tone={snapshot.retries >= 3 ? 'warning' : 'default'}
        />
        <MetricCard label="Cost" value={`$${snapshot.costUsd.toFixed(2)}`} hint="budget $0.60" />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="p-4 pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">Trace</CardTitle>
                <CardDescription>Five steps, ordered, with the active step streaming</CardDescription>
              </div>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {snapshot.progress}%
              </span>
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <Progress value={snapshot.progress} label="Run progress" className="mb-4 h-1.5" />
            <ol className="space-y-3">
              {snapshot.steps.map((step, index) => {
                const badge = STATUS_BADGE[step.status];
                return (
                  <li key={step.id} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                        step.status === 'done'
                          ? 'border-success/60 text-success-ink'
                          : step.status === 'active'
                            ? 'border-info/60 text-info-ink'
                            : 'border-border text-muted-foreground'
                      }`}
                    >
                      {STATUS_GLYPH[step.status]}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium">
                          {index + 1}. {step.label}
                        </span>
                        <Badge variant={badge.variant} size="sm">
                          {badge.label}
                        </Badge>
                      </div>
                      <p className="mt-0.5 break-words font-mono text-xs text-muted-foreground">
                        {step.detail}
                      </p>
                      {step.status === 'active' && step.kind === 'draft' ? (
                        <div className="mt-2 rounded border border-border bg-muted/40 p-2">
                          <p className="text-xs leading-relaxed text-foreground">
                            {snapshot.streamedText || '…'}
                          </p>
                          <StreamingIndicator
                            isStreaming
                            size="sm"
                            text="Streaming draft"
                            className="mt-1.5"
                          />
                        </div>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-base">Token rate</CardTitle>
              <CardDescription>Last 24 beats</CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <Sparkline
                values={snapshot.tokenHistory}
                label="Token rate over the last 24 beats"
                tone={snapshot.retries >= 3 ? 'warning' : 'info'}
                height={56}
                showTable={false}
                valueFormatter={(value) => `${Math.round(value)} tok/min`}
              />
              <p className="mt-2 text-xs text-muted-foreground">
                Latest{' '}
                <span className="font-mono tabular-nums text-foreground">{latestRate}</span> tok/min
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-base">Tool calls</CardTitle>
              <CardDescription>Calls, p95 latency, errors</CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tool</TableHead>
                    <TableHead className="text-right">p95</TableHead>
                    <TableHead className="text-right">Err</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {snapshot.tools.map((tool) => (
                    <TableRow key={tool.tool}>
                      <TableCell className="font-mono text-xs">{tool.tool}</TableCell>
                      <TableCell className="text-right font-mono text-xs tabular-nums">
                        {tool.p95} ms
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant={tool.errors > 0 ? 'warning' : 'neutral'} size="sm">
                          {tool.errors}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Position{' '}
        <span className="font-mono tabular-nums text-foreground">{snapshot.tick}</span> of{' '}
        {CYCLE_TICKS} beats.{' '}
        {running
          ? 'Values advance once per theme beat.'
          : 'Resume to continue; reduced-motion visitors start paused.'}
      </p>
    </div>
  );
}
