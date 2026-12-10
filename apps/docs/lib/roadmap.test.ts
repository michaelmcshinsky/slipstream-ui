import { describe, expect, it } from 'vitest';
import { ROADMAP } from './roadmap';
import { VERSION } from './release';

describe('public roadmap', () => {
  it('lists a shipped entry that names the current release', () => {
    const [major, minor] = VERSION.split('.');
    const current = `${major}.${minor}`;
    const shipped = ROADMAP.filter((entry) => entry.state === 'shipped').map((entry) => entry.version);
    expect(shipped.some((version) => version.includes(current))).toBe(true);
  });

  it('uses unique versions and complete entries', () => {
    const versions = ROADMAP.map((entry) => entry.version);
    expect(new Set(versions).size).toBe(versions.length);
    for (const entry of ROADMAP) {
      expect(entry.focus.length).toBeGreaterThan(10);
      expect(entry.items.length).toBeGreaterThan(0);
      expect(['shipped', 'next', 'planned']).toContain(entry.state);
    }
  });

  it('does not advertise shipped work as upcoming', () => {
    const upcoming = ROADMAP.filter((entry) => entry.state !== 'shipped')
      .flatMap((entry) => entry.items)
      .join(' ');
    expect(upcoming).not.toMatch(/storybook/i);
    expect(upcoming).not.toMatch(/timepicker/i);
  });
});
