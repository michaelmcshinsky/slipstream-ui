import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { axe } from 'jest-axe';
import { ShareBar } from './ShareBar';

describe('ShareBar', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // userEvent.setup() installs its own navigator.clipboard, so spy after setup.
  function mockClipboard() {
    return vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
  }

  it('copies the provided URL and confirms', async () => {
    const user = userEvent.setup();
    const writeText = mockClipboard();
    render(<ShareBar url="https://example.com/post" />);
    await user.click(screen.getByRole('button', { name: 'Copy link' }));
    expect(writeText).toHaveBeenCalledWith('https://example.com/post');
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument();
  });

  it('copies the current URL when url is omitted', async () => {
    const user = userEvent.setup();
    const writeText = mockClipboard();
    render(<ShareBar networks={[]} />);
    await user.click(screen.getByRole('button', { name: 'Copy link' }));
    expect(writeText).toHaveBeenCalledWith(window.location.href);
  });

  it('renders social intent links with safe attributes', () => {
    render(<ShareBar url="https://example.com/p" title="Hello" />);
    const x = screen.getByRole('link', { name: 'Share on X' });
    expect(x).toHaveAttribute('href', expect.stringContaining('twitter.com/intent/tweet'));
    expect(x).toHaveAttribute('target', '_blank');
    expect(x).toHaveAttribute('rel', 'noopener noreferrer');
    const email = screen.getByRole('link', { name: 'Share by email' });
    expect(email).toHaveAttribute('href', expect.stringContaining('mailto:'));
    expect(email).not.toHaveAttribute('target');
  });

  it('filters networks and hides copy when not requested', () => {
    render(<ShareBar url="https://e.com" networks={['x']} copyLink={false} />);
    expect(screen.queryByRole('button', { name: /Copy/ })).not.toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('returns null when every control is disabled', () => {
    const { container } = render(<ShareBar url="https://e.com" networks={[]} copyLink={false} nativeShare={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('surfaces a clipboard failure and calls onCopyError', async () => {
    const user = userEvent.setup();
    const onCopyError = vi.fn();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    render(<ShareBar url="https://example.com/post" onCopyError={onCopyError} />);
    await user.click(screen.getByRole('button', { name: 'Copy link' }));
    expect(onCopyError).toHaveBeenCalledOnce();
    expect(await screen.findByRole('button', { name: 'Copy failed' })).toBeInTheDocument();
  });

  it('supports the compact size', () => {
    render(<ShareBar url="https://example.com/post" size="sm" networks={[]} />);
    const button = screen.getByRole('button', { name: 'Copy link' });
    expect(button).toHaveClass('h-8');
  });

  it('has no axe violations', async () => {
    const { container } = render(<ShareBar url="https://example.com/post" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
