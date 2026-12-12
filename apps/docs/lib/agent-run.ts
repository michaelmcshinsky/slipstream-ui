/**
 * Deterministic event model for the agent run console demo.
 *
 * The page simulates one agent run that loops: plan, retrieve, call a tool,
 * draft an answer and validate it. Every value is a pure function of a tick
 * counter, so the server render, the hydrated client and the unit tests all
 * agree. The tick advances on the theme's `--motion-beat`.
 */

export type StepKind = 'plan' | 'retrieve' | 'tool' | 'draft' | 'review';
export type StepStatus = 'done' | 'active' | 'pending';

export type RunStep = {
  id: string;
  label: string;
  detail: string;
  kind: StepKind;
  /** How long the step runs, in ticks. */
  beats: number;
  /** Tick within the cycle when the step starts. */
  startTick: number;
};

const STEP_DEFS: { id: string; label: string; detail: string; kind: StepKind; beats: number }[] = [
  {
    id: 'plan',
    label: 'Plan the run',
    detail: 'intent: pricing-section · tools: search_components, validate_usage',
    kind: 'plan',
    beats: 3,
  },
  {
    id: 'retrieve',
    label: 'Retrieve context',
    detail: '12 chunks · 6 manifests · 2 recipes',
    kind: 'retrieve',
    beats: 5,
  },
  {
    id: 'tool',
    label: 'Call search_components',
    detail: 'query: "pricing table with plan toggle"',
    kind: 'tool',
    beats: 6,
  },
  {
    id: 'draft',
    label: 'Draft the answer',
    detail: 'PricingTable + ComparisonTable + FAQ Accordion',
    kind: 'draft',
    beats: 8,
  },
  {
    id: 'review',
    label: 'Validate usage',
    detail: 'validate_usage · 0 errors · 0 warnings',
    kind: 'review',
    beats: 4,
  },
];

export const RUN_STEPS: RunStep[] = STEP_DEFS.reduce<RunStep[]>((steps, definition) => {
  const startTick = steps.reduce((total, step) => total + step.beats, 0);
  return [...steps, { ...definition, startTick }];
}, []);

const WORK_TICKS = RUN_STEPS.reduce((total, step) => total + step.beats, 0);
/** The run pauses on "complete" for four beats before looping. */
export const CYCLE_TICKS = WORK_TICKS + 4;

const DRAFT_COPY =
  'Here is the pricing section. PricingTable carries the plan grid, ComparisonTable owns the feature matrix and the FAQ uses Accordion with one open item. Every prop comes from the manifest, so validate_usage returns a clean tree.';

const TOOL_ROWS = [
  { tool: 'search_components', calls: 6, p95: 180, errors: 0 },
  { tool: 'get_component_manifest', calls: 11, p95: 95, errors: 0 },
  { tool: 'validate_usage', calls: 4, p95: 240, errors: 0 },
  { tool: 'get_usage_examples', calls: 3, p95: 130, errors: 1 },
];

export type ToolCallRow = (typeof TOOL_ROWS)[number];

export type StepSnapshot = RunStep & { status: StepStatus };

export type RunSnapshot = {
  /** Position in the current cycle. */
  tick: number;
  /** 0-100, rounded. */
  progress: number;
  complete: boolean;
  steps: StepSnapshot[];
  activeStepId: string | null;
  /** Partial answer text while the draft step streams. */
  streamedText: string;
  /** Token rate for the last 24 ticks. */
  tokenHistory: number[];
  tokens: number;
  toolCalls: number;
  retries: number;
  costUsd: number;
  tools: ToolCallRow[];
};

function wave(tick: number, period: number, amplitude: number, offset = 0): number {
  return Math.sin((tick + offset) / period) * amplitude;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function statusFor(step: RunStep, tick: number): StepStatus {
  if (tick >= step.startTick + step.beats) return 'done';
  if (tick >= step.startTick) return 'active';
  return 'pending';
}

function draftTextFor(tick: number): string {
  const draft = RUN_STEPS.find((step) => step.kind === 'draft');
  if (!draft) return '';
  const elapsed = clamp(tick - draft.startTick, 0, draft.beats);
  const fraction = elapsed / draft.beats;
  return DRAFT_COPY.slice(0, Math.floor(DRAFT_COPY.length * fraction));
}

export function buildRunSnapshot(tick: number): RunSnapshot {
  const position = ((Math.floor(tick) % CYCLE_TICKS) + CYCLE_TICKS) % CYCLE_TICKS;
  const complete = position >= WORK_TICKS;
  const workTick = Math.min(position, WORK_TICKS);
  const steps = RUN_STEPS.map((step) => ({ ...step, status: statusFor(step, workTick) }));
  const active = steps.find((step) => step.status === 'active');

  const tokenHistory: number[] = [];
  for (let index = 0; index < 24; index += 1) {
    const point = position - (23 - index);
    tokenHistory.push(Math.round(1180 + wave(point, 5, 160) + wave(point, 11, 70, 2)));
  }

  return {
    tick: position,
    progress: Math.round((workTick / WORK_TICKS) * 100),
    complete,
    steps,
    activeStepId: complete ? null : active?.id ?? null,
    streamedText: complete ? DRAFT_COPY : draftTextFor(workTick),
    tokenHistory,
    tokens: Math.round(18_400 + wave(position, 7, 700) + workTick * 95),
    toolCalls: 18 + Math.round(workTick / 3),
    retries: workTick >= 24 ? 3 : workTick >= 20 ? 2 : 0,
    costUsd: Number((0.42 + (workTick / WORK_TICKS) * 0.18).toFixed(2)),
    tools: TOOL_ROWS,
  };
}
