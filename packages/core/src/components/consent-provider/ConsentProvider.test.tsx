import { act, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { beforeEach, describe, expect, it } from 'vitest';
import { ConsentProvider, useConsentContext } from './ConsentProvider';
import { useConsent } from '../../utils/consent';

const KEY = 'provider-test-consent';

function Probe() {
  const consent = useConsentContext();
  return (
    <div>
      <span data-testid="decided">{String(consent.decided)}</span>
      <span data-testid="prefs">{JSON.stringify(consent.preferences)}</span>
      <button type="button" onClick={() => consent.setAll(true)}>
        grant
      </button>
    </div>
  );
}

describe('ConsentProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shares one decision across the tree', async () => {
    render(
      <ConsentProvider storageKey={KEY} purposes={['analytics', 'marketing']}>
        <Probe />
      </ConsentProvider>
    );
    expect(screen.getByTestId('decided')).toHaveTextContent('false');
    act(() => screen.getByRole('button', { name: 'grant' }).click());
    expect(screen.getByTestId('decided')).toHaveTextContent('true');
    expect(screen.getByTestId('prefs')).toHaveTextContent(
      '{"analytics":true,"marketing":true}'
    );
  });

  it('passes version and storage options through to useConsent', () => {
    const memory = new Map<string, string>();
    memory.set(KEY, JSON.stringify({ p: { analytics: true }, at: Date.now(), v: 'old' }));
    const storage = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => void memory.set(key, value),
      removeItem: (key: string) => void memory.delete(key),
    };
    render(
      <ConsentProvider storageKey={KEY} purposes={['analytics']} version="new" storage={storage}>
        <Probe />
      </ConsentProvider>
    );
    // Version mismatch re-prompts even though a decision exists.
    expect(screen.getByTestId('decided')).toHaveTextContent('false');
  });

  it('useConsentContext throws outside a provider', () => {
    const spy = console.error;
    console.error = () => {};
    expect(() => render(<Probe />)).toThrow(/ConsentProvider/);
    console.error = spy;
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <ConsentProvider storageKey={KEY}>
        <div>child</div>
      </ConsentProvider>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('useConsent alongside provider', () => {
  it('standalone useConsent still works without a provider', () => {
    function Standalone() {
      const consent = useConsent({ storageKey: KEY });
      return <span data-testid="standalone">{String(consent.decided)}</span>;
    }
    render(<Standalone />);
    expect(screen.getByTestId('standalone')).toHaveTextContent('false');
  });
});
