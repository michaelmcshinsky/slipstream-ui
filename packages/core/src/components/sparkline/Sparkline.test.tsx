import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { Sparkline } from './Sparkline';

const values = [12, 18, 15, 22, 19, 28, null, 30, 26, 31];

describe('Sparkline', () => {
  it('renders an svg sparkline at a fixed width', () => {
    const { container } = render(<Sparkline values={values} label="Revenue" width={200} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '200');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('exposes an accessible summary', () => {
    render(<Sparkline values={values} label="Revenue" width={200} />);
    expect(screen.getByRole('img', { name: /Revenue: 10 points/ })).toBeInTheDocument();
  });

  it('breaks the line around null values', () => {
    const { container } = render(<Sparkline values={values} label="Revenue" width={200} filled={false} />);
    // null at index 6 splits the line into two segments → two paths
    const paths = container.querySelectorAll('path');
    expect(paths).toHaveLength(2);
  });

  it('renders a data table behind a disclosure by default', async () => {
    const user = userEvent.setup();
    render(<Sparkline values={[1, 2, 3]} label="Revenue" width={200} />);
    await user.click(screen.getByText('View data table'));
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
  });

  it('omits the table when showTable is false', () => {
    render(<Sparkline values={[1, 2, 3]} label="Revenue" width={200} showTable={false} />);
    expect(screen.queryByText('View data table')).not.toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('renders the empty state for all-null values', () => {
    render(<Sparkline values={[null, null]} label="Revenue" width={200} />);
    expect(screen.getByText('No data to display')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Sparkline values={values} label="Revenue" width={200} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
