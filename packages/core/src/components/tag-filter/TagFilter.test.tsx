import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'jest-axe';
import { TagFilter } from './TagFilter';

const options = [
  { key: 'design', label: 'Design', count: 12 },
  { key: 'engineering', label: 'Engineering', count: 8 },
  { key: 'news', label: 'News' },
];

describe('TagFilter', () => {
  it('toggles tags in multi mode (controlled)', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TagFilter options={options} value={['design']} onChange={onChange} />);
    const engineering = screen.getByRole('button', { name: /Engineering/ });
    expect(engineering).toHaveAttribute('aria-pressed', 'false');
    await user.click(engineering);
    expect(onChange).toHaveBeenCalledWith(['design', 'engineering']);
  });

  it('removes an active tag on second click in multi mode', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TagFilter options={options} value={['design']} onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: /Design/ }));
    expect(onChange).toHaveBeenCalledWith([]);
  });

  it('replaces the selection in single mode', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TagFilter options={options} value={['design']} onChange={onChange} mode="single" />);
    await user.click(screen.getByRole('button', { name: /Engineering/ }));
    expect(onChange).toHaveBeenCalledWith(['engineering']);
    await user.click(screen.getByRole('button', { name: /Design/ }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it('works uncontrolled with defaultValue', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TagFilter options={options} defaultValue={['news']} onChange={onChange} />);
    const news = screen.getByRole('button', { name: /News/ });
    expect(news).toHaveAttribute('aria-pressed', 'true');
    await user.click(news);
    expect(onChange).toHaveBeenCalledWith([]);
    expect(news).toHaveAttribute('aria-pressed', 'false');
  });

  it('fires onClearAll when the clear action is used', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onClearAll = vi.fn();
    render(<TagFilter options={options} value={['design']} onChange={onChange} onClearAll={onClearAll} />);
    await user.click(screen.getByRole('button', { name: 'Clear all' }));
    expect(onChange).toHaveBeenCalledWith([]);
    expect(onClearAll).toHaveBeenCalledTimes(1);
  });

  it('shows clear-all only while something is selected', () => {
    const { rerender } = render(<TagFilter options={options} value={[]} onChange={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'Clear all' })).not.toBeInTheDocument();
    rerender(<TagFilter options={options} value={['design']} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Clear all' })).toBeInTheDocument();
  });

  it('honors showClear={false}', () => {
    render(<TagFilter options={options} value={['design']} onChange={vi.fn()} showClear={false} />);
    expect(screen.queryByRole('button', { name: 'Clear all' })).not.toBeInTheDocument();
  });

  it('renders counts when provided', () => {
    render(<TagFilter options={options} value={[]} onChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Design/ })).toHaveTextContent('12');
  });

  it('has no axe violations', async () => {
    const { container } = render(<TagFilter options={options} value={['design']} onChange={vi.fn()} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});


describe('TagFilter option labels', () => {
  it('uses a per-option aria-label', () => {
    render(
      <TagFilter
        options={[{ key: 'ndca', label: 'NDCA', ariaLabel: 'Get rule alerts for NDCA' }]}
        defaultValue={[]}
      />
    );
    expect(screen.getByRole('button', { name: 'Get rule alerts for NDCA' })).toBeInTheDocument();
  });
});
