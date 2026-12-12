import { describe, expect, it } from 'vitest';
import { buildRunSnapshot, CYCLE_TICKS, RUN_STEPS } from './agent-run';

describe('buildRunSnapshot', () => {
  it('is deterministic for a given tick', () => {
    expect(buildRunSnapshot(7)).toEqual(buildRunSnapshot(7));
  });

  it('walks the five steps in order as the tick advances', () => {
    const statuses = RUN_STEPS.map((_, index) => {
      const step = RUN_STEPS[index];
      const snapshot = buildRunSnapshot(step.startTick);
      return snapshot.steps[index].status;
    });
    expect(statuses).toEqual(['active', 'active', 'active', 'active', 'active']);

    const finished = buildRunSnapshot(RUN_STEPS[RUN_STEPS.length - 1].startTick + 1);
    expect(finished.steps[0].status).toBe('done');
    expect(finished.steps[4].status).toBe('active');
  });

  it('reports progress and completes before looping', () => {
    const workTicks = RUN_STEPS.reduce((total, step) => total + step.beats, 0);
    expect(buildRunSnapshot(0).progress).toBe(0);
    expect(buildRunSnapshot(workTicks).complete).toBe(true);
    expect(buildRunSnapshot(workTicks).progress).toBe(100);
    expect(buildRunSnapshot(workTicks).activeStepId).toBeNull();
    expect(buildRunSnapshot(CYCLE_TICKS).progress).toBe(0);
  });

  it('streams the draft only while the draft step is active', () => {
    const draft = RUN_STEPS.find((step) => step.kind === 'draft')!;
    expect(buildRunSnapshot(draft.startTick - 1).streamedText).toBe('');
    const mid = buildRunSnapshot(draft.startTick + Math.floor(draft.beats / 2));
    expect(mid.streamedText.length).toBeGreaterThan(0);
    const full = buildRunSnapshot(RUN_STEPS.reduce((total, step) => total + step.beats, 0));
    expect(full.streamedText.length).toBeGreaterThan(mid.streamedText.length);
  });

  it('keeps the sparkline window and metric ranges stable', () => {
    for (const tick of [0, 12, 25, 29, 60]) {
      const snapshot = buildRunSnapshot(tick);
      expect(snapshot.tokenHistory).toHaveLength(24);
      expect(snapshot.progress).toBeGreaterThanOrEqual(0);
      expect(snapshot.progress).toBeLessThanOrEqual(100);
      expect(snapshot.tokens).toBeGreaterThan(0);
      expect(snapshot.costUsd).toBeGreaterThanOrEqual(0.42);
      expect(snapshot.costUsd).toBeLessThanOrEqual(0.6);
      expect(snapshot.retries).toBeLessThanOrEqual(3);
    }
  });

  it('normalizes negative ticks', () => {
    expect(buildRunSnapshot(-3)).toEqual(buildRunSnapshot(CYCLE_TICKS - 3));
  });
});
