import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ConsentProvider, useConsentContext } from '../consent-provider/ConsentProvider';
import { ConsentScript, type ConsentScriptProps } from './ConsentScript';

const KEY = 'script-test-consent';

function Controls() {
  const consent = useConsentContext();
  return (
    <>
      <button type="button" onClick={() => consent.setAll(true)}>
        accept-all
      </button>
      <button type="button" onClick={() => consent.clear()}>
        clear
      </button>
      <button
        type="button"
        onClick={() => consent.set({ analytics: true, marketing: false })}
      >
        analytics-only
      </button>
    </>
  );
}

function Harness({ category = 'analytics', ...scriptProps }: Partial<ConsentScriptProps>) {
  return (
    <ConsentProvider storageKey={KEY} purposes={['analytics', 'marketing']}>
      <Controls />
      <ConsentScript category={category} {...scriptProps} />
    </ConsentProvider>
  );
}

async function flush() {
  await act(async () => {});
}

describe('ConsentScript', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.getElementById('a')?.remove();
    document.getElementById('m')?.remove();
    document.getElementById('inline')?.remove();
  });

  it('injects nothing before consent is granted', async () => {
    render(<Harness src="https://example.com/a.js" id="a" />);
    await flush();
    expect(document.getElementById('a')).toBeNull();
  });

  it('injects the external script only after the category is granted', async () => {
    const user = userEvent.setup();
    render(<Harness src="https://example.com/a.js" id="a" />);
    await user.click(screen.getByRole('button', { name: 'accept-all' }));
    await flush();
    const script = document.getElementById('a') as HTMLScriptElement;
    expect(script).not.toBeNull();
    expect(script.src).toBe('https://example.com/a.js');
    expect(script.async).toBe(true);
  });

  it('does not inject when only a different category was granted', async () => {
    const user = userEvent.setup();
    render(<Harness category="marketing" src="https://example.com/m.js" id="m" />);
    await user.click(screen.getByRole('button', { name: 'analytics-only' }));
    await flush();
    expect(document.getElementById('m')).toBeNull();
  });

  it('injects inline code and removes the script when consent is cleared', async () => {
    const user = userEvent.setup();
    render(<Harness id="inline" code="window.__x = 1;" />);
    await user.click(screen.getByRole('button', { name: 'accept-all' }));
    await flush();
    const script = document.getElementById('inline') as HTMLScriptElement;
    expect(script).not.toBeNull();
    expect(script.textContent).toBe('window.__x = 1;');
    await user.click(screen.getByRole('button', { name: 'clear' }));
    await flush();
    expect(document.getElementById('inline')).toBeNull();
  });

  it('does not duplicate an existing script id', async () => {
    const existing = document.createElement('script');
    existing.id = 'a';
    document.head.appendChild(existing);
    const user = userEvent.setup();
    render(<Harness src="https://example.com/a.js" id="a" />);
    await user.click(screen.getByRole('button', { name: 'accept-all' }));
    await flush();
    expect(document.head.querySelectorAll('#a')).toHaveLength(1);
    existing.remove();
  });

  it('calls onError when the external script fails', async () => {
    const onError = vi.fn();
    const user = userEvent.setup();
    render(<Harness src="https://example.com/fail.js" id="a" onError={onError} />);
    await user.click(screen.getByRole('button', { name: 'accept-all' }));
    await flush();
    const script = document.getElementById('a') as HTMLScriptElement;
    script.dispatchEvent(new Event('error'));
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it('has no axe violations', async () => {
    const { container } = render(<Harness src="https://example.com/a.js" id="ax" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
