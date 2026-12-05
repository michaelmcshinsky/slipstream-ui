import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ConsentProvider } from '../consent-provider/ConsentProvider';
import { ConsentPreferencesDialog, type ConsentCategory } from './ConsentPreferencesDialog';

const KEY = 'prefs-dialog-test';

const categories: ConsentCategory[] = [
  { id: 'necessary', label: 'Necessary', description: 'Required for the site to work.', required: true },
  { id: 'analytics', label: 'Analytics', description: 'Helps us improve.' },
  { id: 'marketing', label: 'Marketing' },
];

function Harness({ onOpenChange = vi.fn() }: { onOpenChange?: (open: boolean) => void }) {
  return (
    <ConsentProvider storageKey={KEY} purposes={['necessary', 'analytics', 'marketing']}>
      <ConsentPreferencesDialog
        open
        onOpenChange={onOpenChange}
        categories={categories}
      />
    </ConsentProvider>
  );
}

describe('ConsentPreferencesDialog', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders a labelled dialog with one switch per category', async () => {
    const { container } = render(<Harness />);
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('switch', { name: /Necessary/ })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('switch', { name: /Analytics/ })).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByRole('switch', { name: /Marketing/ })).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByRole('switch', { name: /Necessary/ })).toBeDisabled();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('seeds the draft from a stored decision when reopened', async () => {
    window.localStorage.setItem(
      KEY,
      JSON.stringify({ p: { necessary: true, analytics: true, marketing: false }, at: Date.now() })
    );
    render(<Harness />);
    await waitFor(() =>
      expect(screen.getByRole('switch', { name: /Analytics/ })).toHaveAttribute('aria-checked', 'true')
    );
    expect(screen.getByRole('switch', { name: /Marketing/ })).toHaveAttribute('aria-checked', 'false');
  });

  it('toggles categories by keyboard and saves through consent.set', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Harness onOpenChange={onOpenChange} />);
    const analytics = await screen.findByRole('switch', { name: /Analytics/ });
    analytics.focus();
    await user.keyboard(' ');
    expect(analytics).toHaveAttribute('aria-checked', 'true');
    await user.click(screen.getByRole('button', { name: 'Save preferences' }));
    const stored = JSON.parse(window.localStorage.getItem(KEY)!);
    expect(stored.p).toEqual({ necessary: true, analytics: true, marketing: false });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('required categories cannot be toggled off', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const necessary = await screen.findByRole('switch', { name: /Necessary/ });
    await user.click(necessary);
    expect(necessary).toHaveAttribute('aria-checked', 'true');
  });
});
