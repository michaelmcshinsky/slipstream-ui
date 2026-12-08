import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { AreaChart } from './AreaChart';

const data = [
  { label: 'Jan', revenue: 120, cost: 80 },
  { label: 'Feb', revenue: 200, cost: 140 },
  { label: 'Mar', revenue: 150, cost: null },
];
const series = [
  { key: 'revenue', label: 'Revenue' },
  { key: 'cost', label: 'Cost' },
];

describe('AreaChart', () => {
  it('renders an area and line path per series at a fixed width', () => {
    const { container } = render(<AreaChart data={data} series={series} width={600} />);
    const paths = container.querySelectorAll('path');
    // revenue + cost each contribute an area fill and a line stroke
    expect(paths.length).toBeGreaterThanOrEqual(4);
  });

  it('exposes an accessible summary on the chart region', () => {
    render(<AreaChart data={data} series={series} width={600} title="Monthly revenue" />);
    expect(screen.getByRole('img', { name: /Area chart, 3 categories/ })).toBeInTheDocument();
  });

  it('renders the data table disclosure', () => {
    render(<AreaChart data={data} series={series} width={600} />);
    expect(screen.getByText('View data table').tagName).toBe('SUMMARY');
  });

  it('renders the empty state when data is empty', () => {
    render(<AreaChart data={[]} series={series} width={600} />);
    expect(screen.getByText('No data to display')).toBeInTheDocument();
  });

  it('renders a loading skeleton instead of the chart', () => {
    render(<AreaChart data={data} series={series} width={600} loading />);
    expect(screen.getByRole('status', { name: /loading/ })).toBeInTheDocument();
  });

  it('respects a custom color on a series', () => {
    const { container } = render(
      <AreaChart data={data} series={[{ key: 'revenue', label: 'Revenue', color: '#123456' }]} width={600} />
    );
    // jsdom serializes the inline style color to rgb()
    expect(container.innerHTML).toContain('rgb(18, 52, 86)');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <AreaChart data={data} series={series} width={600} title="Monthly revenue" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
