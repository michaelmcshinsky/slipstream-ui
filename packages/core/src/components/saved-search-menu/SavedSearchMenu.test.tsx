import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { SavedSearchMenu } from './SavedSearchMenu';

const searches = [
  { id: 's1', name: 'My open deals', description: 'Stage: proposal' },
  { id: 's2', name: 'Renewals this month' },
];

describe('SavedSearchMenu', () => {
  it('opens the panel and lists saved searches', async () => {
    const user = userEvent.setup();
    render(<SavedSearchMenu searches={searches} onApply={() => {}} />);
    await user.click(screen.getByRole('button', { name: 'Saved searches' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('My open deals')).toBeInTheDocument();
    expect(screen.getByText('Stage: proposal')).toBeInTheDocument();
    expect(screen.getByText('Renewals this month')).toBeInTheDocument();
  });

  it('applies a search and closes the panel', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();
    render(<SavedSearchMenu searches={searches} onApply={onApply} />);
    await user.click(screen.getByRole('button', { name: 'Saved searches' }));
    await user.click(screen.getByRole('button', { name: /My open deals/ }));
    expect(onApply).toHaveBeenCalledWith(searches[0]);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('deletes a search without applying it', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();
    const onDelete = vi.fn();
    render(
      <SavedSearchMenu searches={searches} onApply={onApply} onDelete={onDelete} />
    );
    await user.click(screen.getByRole('button', { name: 'Saved searches' }));
    await user.click(screen.getByRole('button', { name: 'Delete My open deals' }));
    expect(onDelete).toHaveBeenCalledWith(searches[0]);
    expect(onApply).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('renders the empty state', async () => {
    const user = userEvent.setup();
    render(<SavedSearchMenu searches={[]} onApply={() => {}} />);
    await user.click(screen.getByRole('button', { name: 'Saved searches' }));
    expect(screen.getByText('No saved searches yet')).toBeInTheDocument();
  });

  it('has no axe violations when open', async () => {
    const user = userEvent.setup();
    render(
      <SavedSearchMenu searches={searches} onApply={() => {}} onDelete={() => {}} />
    );
    await user.click(screen.getByRole('button', { name: 'Saved searches' }));
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } })
    ).toHaveNoViolations();
  });
});
