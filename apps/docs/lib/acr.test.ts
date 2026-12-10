import { describe, expect, it } from 'vitest';
import { ACR_CRITERIA, ACR_META, ACR_SUMMARY, CONFORMANCE_LABEL } from './acr';

const CONFORMANCE_VALUES = ['supports', 'partially-supports', 'does-not-support', 'not-applicable'];

describe('WCAG 2.2 ACR data', () => {
  it('covers all 55 Level A and AA success criteria', () => {
    // WCAG 2.2 has 31 Level A and 24 Level AA criteria (4.1.1 was removed).
    expect(ACR_SUMMARY.total).toBe(55);
    expect(ACR_SUMMARY.levelA).toBe(31);
    expect(ACR_SUMMARY.levelAA).toBe(24);
  });

  it('uses unique, well-formed criterion ids', () => {
    const ids = ACR_CRITERIA.map((criterion) => criterion.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[1-4]\.\d+\.\d+$/);
    }
  });

  it('includes every criterion new in WCAG 2.2 that applies at A or AA', () => {
    const ids = new Set(ACR_CRITERIA.map((criterion) => criterion.id));
    for (const id of ['2.4.11', '2.5.7', '2.5.8', '3.2.6', '3.3.7', '3.3.8']) {
      expect(ids.has(id)).toBe(true);
    }
    // 2.4.12, 2.4.13 and 3.3.9 are AAA and intentionally out of scope.
    for (const id of ['2.4.12', '2.4.13', '3.3.9', '4.1.1']) {
      expect(ids.has(id)).toBe(false);
    }
  });

  it('gives every criterion a conformance level, remarks and evidence', () => {
    for (const criterion of ACR_CRITERIA) {
      expect(CONFORMANCE_VALUES).toContain(criterion.conformance);
      expect(['A', 'AA']).toContain(criterion.level);
      expect(criterion.title.length).toBeGreaterThan(2);
      expect(criterion.remarks.length).toBeGreaterThan(30);
      expect(criterion.evidence.length).toBeGreaterThan(0);
      for (const evidence of criterion.evidence) {
        expect(evidence.label.length).toBeGreaterThan(3);
        expect(evidence.href).toMatch(/^(https:\/\/|\/)/);
      }
    }
  });

  it('keeps the summary consistent with the rows', () => {
    expect(ACR_SUMMARY.supports + ACR_SUMMARY.partiallySupports + ACR_SUMMARY.doesNotSupport + ACR_SUMMARY.notApplicable).toBe(
      ACR_SUMMARY.total
    );
    expect(Object.keys(CONFORMANCE_LABEL)).toHaveLength(4);
  });

  it('publishes an owner, dates and review cadence', () => {
    expect(ACR_META.owner.length).toBeGreaterThan(3);
    expect(ACR_META.reportDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(ACR_META.nextReview > ACR_META.lastReviewed).toBe(true);
    expect(ACR_META.methods.length).toBeGreaterThan(2);
    expect(ACR_META.limitations.some((line) => /screen-reader/i.test(line))).toBe(true);
  });
});
