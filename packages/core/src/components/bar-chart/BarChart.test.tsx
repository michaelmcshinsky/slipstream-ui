import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { BarChart } from './BarChart';

const data = [
  { label: 'Jan', revenue: 120, cost: 80 },
  { label: 'Feb', revenue: 200, cost: 140 },
  { label: 'Mar', revenue: 150, cost: null },
];
const series = [
  { key: 'revenue', label: 'Revenue' },
  { key: 'cost', label: 'Cost' },
];

describe('BarChart', () => {
  it('renders bars for each series value at a fixed width', () => {
    const { container } = render(<BarChart data={data} series={series} width={600} />);
    const rects = container.querySelectorAll('rect');
    // 3 revenue + 2 cost (Mar cost is null) = 5 bars
    expect(rects).toHaveLength(5);
    expect(container.querySelector('svg')).toHaveAttribute('width', '600');
  });

  it('exposes an accessible summary on the chart region', () => {
    render(<BarChart data={data} series={series} width={600} title="Monthly revenue" />);
    expect(screen.getByRole('img', { name: /Monthly revenue/ })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Bar chart, 3 categories/ })).toBeInTheDocument();
  });

  it('shows a legend for multi-series charts', () => {
    render(<BarChart data={data} series={series} width={600} />);
    const legend = screen.getByRole('list');
    expect(within(legend).getByText('Revenue')).toBeInTheDocument();
    expect(within(legend).getByText('Cost')).toBeInTheDocument();
  });

  it('hides the legend for a single series', () => {
    render(<BarChart data={data} series={[series[0]]} width={600} />);
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('reveals the data table via a keyboard-reachable disclosure', async () => {
    const user = userEvent.setup();
    render(<BarChart data={data} series={series} width={600} />);
    const toggle = screen.getByText('View data table');
    expect(toggle.tagName).toBe('SUMMARY');
    await user.click(toggle);
    const table = screen.getByRole('table');
    expect(within(table).getByText('Jan')).toBeInTheDocument();
    expect(within(table).getByText('Revenue')).toBeInTheDocument();
    // null renders as an em dash
    expect(within(table).getAllByText('—')).toHaveLength(1);
  });

  it('renders the empty state when data is empty', () => {
    render(<BarChart data={[]} series={series} width={600} />);
    expect(screen.getByText('No data to display')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders a custom empty node when provided', () => {
    render(<BarChart data={[]} series={series} width={600} empty={<p>No revenue yet</p>} />);
    expect(screen.getByText('No revenue yet')).toBeInTheDocument();
  });

  it('renders a loading skeleton instead of the chart', () => {
    render(<BarChart data={data} series={series} width={600} loading />);
    expect(screen.getByRole('status', { name: /loading/ })).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <BarChart data={data} series={series} width={600} title="Monthly revenue" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});


describe('BarChart labelling', () => {
  it('uses label for the accessible name and xFormatter for axis ticks only', () => {
    render(
      <BarChart
        label="Allocation"
        xFormatter={(value) => value.toUpperCase()}
        data={[{ label: 'shoes', a: 4 }]}
        series={[{ key: 'a', label: 'Value' }]}
        width={400}
      />
    );
    expect(screen.getByRole('img', { name: /Allocation/ })).toBeInTheDocument();
    expect(screen.getByText('SHOES')).toBeInTheDocument();
  });
});
