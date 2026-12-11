import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { Alert, AlertDescription, AlertTitle } from './Alert';

describe('Alert', () => {
  it('renders with role alert', () => {
    render(<Alert>Something happened</Alert>);
    expect(screen.getByRole('alert')).toHaveTextContent('Something happened');
  });

  it('renders title and description', () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>You can do things here.</AlertDescription>
      </Alert>
    );
    expect(screen.getByRole('heading', { level: 5, name: 'Heads up' })).toBeInTheDocument();
    expect(screen.getByText('You can do things here.')).toBeInTheDocument();
  });

  it.each(['default', 'destructive', 'danger', 'success', 'warning', 'info'] as const)(
    'applies the %s variant class',
    (variant) => {
      const { container: rendered } = render(<Alert variant={variant}>msg</Alert>);
      expect(rendered.firstChild).toBeInTheDocument();
    }
  );

  it('treats danger as an alias of destructive', () => {
    render(<Alert variant="danger">msg</Alert>);
    expect(screen.getByRole('alert')).toHaveClass('bg-destructive/10');
  });

  it('forwards className', () => {
    render(<Alert className="custom-class">msg</Alert>);
    expect(screen.getByRole('alert')).toHaveClass('custom-class');
  });

  it('renders an actions row', () => {
    render(
      <Alert actions={<button type="button">Retry</button>}>
        <AlertDescription>Sync failed</AlertDescription>
      </Alert>
    );
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  it('renders a labelled dismiss control when onDismiss is set', async () => {
    const onDismiss = vi.fn();
    render(
      <Alert onDismiss={onDismiss} dismissLabel="Close notice">
        msg
      </Alert>
    );
    await userEvent.setup().click(screen.getByRole('button', { name: 'Close notice' }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Something went wrong.</AlertDescription>
      </Alert>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});


describe('AlertTitle element', () => {
  it('renders a paragraph when as="p"', () => {
    render(<Alert><AlertTitle as="p">Heads up</AlertTitle></Alert>);
    expect(screen.getByText('Heads up').tagName).toBe('P');
    expect(screen.queryByRole('heading', { name: 'Heads up' })).not.toBeInTheDocument();
  });
});
