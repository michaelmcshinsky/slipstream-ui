import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders title, description and actions', () => {
    render(
      <EmptyState
        title="No classes yet"
        description="Create your first class to get started."
        action={<button type="button">New class</button>}
        secondaryAction={<a href="/docs">Learn more</a>}
      />
    );
    expect(screen.getByText('No classes yet')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'New class' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Learn more' })).toBeInTheDocument();
  });

  it('supports a compact size', () => {
    const { container } = render(<EmptyState size="sm" title="Nothing here" />);
    expect(container.firstChild).toHaveClass('py-6');
  });

  it('accepts an actions alias and renders the title as a heading', () => {
    render(
      <EmptyState
        title="Nothing here"
        titleAs="h3"
        actions={<button type="button">Try again</button>}
      />
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Nothing here' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<EmptyState title="Empty" description="Nothing to show" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('action object form', () => {
  it('renders a button from { label, onClick }', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<EmptyState title="No results" action={{ label: 'Clear filters', onClick, variant: 'outline' }} />);
    const button = screen.getByRole('button', { name: 'Clear filters' });
    expect(button).toHaveClass('border');
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders a link when href is provided', () => {
    render(<EmptyState title="No results" action={{ label: 'Create one', href: '/new' }} />);
    const link = screen.getByRole('link', { name: 'Create one' });
    expect(link).toHaveAttribute('href', '/new');
    expect(screen.queryByRole('button', { name: 'Create one' })).not.toBeInTheDocument();
  });

  it('still accepts a rendered node', () => {
    render(<EmptyState title="No results" action={<button type="button">Custom</button>} />);
    expect(screen.getByRole('button', { name: 'Custom' })).toBeInTheDocument();
  });

  it('routes action hrefs through linkComponent and linkHrefProp', () => {
    const RouterLink = ({ to, children, ...rest }: { to: string; children: React.ReactNode }) => (
      <a href={to} data-to={to} {...rest}>{children}</a>
    );
    render(
      <EmptyState
        title="No results"
        linkComponent={RouterLink}
        linkHrefProp="to"
        action={{ label: 'Create one', href: '/new' }}
      />
    );
    expect(screen.getByRole('link', { name: 'Create one' })).toHaveAttribute('data-to', '/new');
  });
});

describe('align and tone', () => {
  it('renders a left-aligned tinted panel', () => {
    const { container } = render(
      <EmptyState align="start" tone="panel" title="No matches" description="Try widening the filters." />
    );
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass('items-start', 'text-left', 'bg-muted', 'border-border');
    expect(root).not.toHaveClass('border-dashed');
  });

  it('keeps the centered dashed default', () => {
    const { container } = render(<EmptyState title="Empty" />);
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass('items-center', 'text-center', 'border-dashed');
    expect(root).not.toHaveClass('bg-muted');
  });
});


describe('EmptyState title styling', () => {
  it('applies title and description class hooks', () => {
    render(<EmptyState title="Nothing here" description="Try again" titleClassName="text-3xl" descriptionClassName="italic" />);
    expect(screen.getByText('Nothing here')).toHaveClass('text-3xl');
    expect(screen.getByText('Try again')).toHaveClass('italic');
  });
});
