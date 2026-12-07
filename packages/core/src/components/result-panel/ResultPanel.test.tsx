import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { ResultPanel } from './ResultPanel';

describe('ResultPanel', () => {
  it('announces errors with role=alert', () => {
    render(<ResultPanel status="error" title="Payment failed">Try again.</ResultPanel>);
    expect(screen.getByRole('alert')).toHaveTextContent('Payment failed');
  });

  it('announces non-error statuses with role=status', () => {
    const { rerender } = render(<ResultPanel status="success" title="Done" />);
    expect(screen.getByRole('status')).toHaveTextContent('Done');
    rerender(<ResultPanel status="pending" title="Processing" />);
    expect(screen.getByRole('status')).toHaveTextContent('Processing');
    rerender(<ResultPanel status="info" title="Heads up" />);
    expect(screen.getByRole('status')).toHaveTextContent('Heads up');
  });

  it('renders detail content and action buttons', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(
      <ResultPanel status="error" title="Submission failed" actions={<button type="button" onClick={onRetry}>Retry</button>}>
        <p>Check your connection.</p>
      </ResultPanel>
    );
    expect(screen.getByText('Check your connection.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <ResultPanel status="success" title="All set" actions={<button type="button">Continue</button>}>
        Your changes were saved.
      </ResultPanel>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
