import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { LineChart } from './LineChart';

const data = [
  { label: 'Jan', revenue: 120, cost: 80 },
  { label: 'Feb', revenue: 200, cost: 140 },
  { label: 'Mar', revenue: 150, cost: null },
];
const series = [
  { key: 'revenue', label: 'Revenue' },
  { key: 'cost', label: 'Cost' },
];

describe('LineChart', () => {
  it('renders a path and point per series value at a fixed width', () => {
    const { container } = render(<LineChart data={data} series={series} width={600} />);
    const paths = container.querySelectorAll('path');
    expect(paths.length).toBeGreaterThanOrEqual(2);
    // revenue 3 points + cost 2 points (Mar is null)
    expect(container.querySelectorAll('circle')).toHaveLength(5);
  });

  it('breaks the line around missing values instead of interpolating', () => {
    const gapped = [
      { label: 'Jan', cost: 80 },
      { label: 'Feb', cost: null },
      { label: 'Mar', cost: 110 },
    ];
    const { container } = render(
      <LineChart data={gapped} series={[series[1]]} width={600} />
    );
    const d = container.querySelector('path')?.getAttribute('d') ?? '';
    // two contiguous runs → two M commands
    expect(d.match(/M/g)?.length).toBe(2);
  });

  it('exposes an accessible summary on the chart region', () => {
    render(<LineChart data={data} series={series} width={600} title="Monthly revenue" />);
    expect(screen.getByRole('img', { name: /Line chart, 3 categories/ })).toBeInTheDocument();
  });

  it('hides point markers when showPoints is false', () => {
    const { container } = render(
      <LineChart data={data} series={series} width={600} showPoints={false} />
    );
    expect(container.querySelectorAll('circle')).toHaveLength(0);
    expect(container.querySelectorAll('path').length).toBeGreaterThanOrEqual(2);
  });

  it('reveals the data table via a keyboard-reachable disclosure', async () => {
    const user = userEvent.setup();
    render(<LineChart data={data} series={series} width={600} />);
    await user.click(screen.getByText('View data table'));
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
  });

  it('renders the empty state when data is empty', () => {
    render(<LineChart data={[]} series={series} width={600} />);
    expect(screen.getByText('No data to display')).toBeInTheDocument();
  });

  it('renders a loading skeleton instead of the chart', () => {
    render(<LineChart data={data} series={series} width={600} loading />);
    expect(screen.getByRole('status', { name: /loading/ })).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <LineChart data={data} series={series} width={600} title="Monthly revenue" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
