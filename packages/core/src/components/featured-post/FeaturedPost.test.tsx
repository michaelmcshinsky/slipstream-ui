import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { FeaturedPost } from './FeaturedPost';

describe('FeaturedPost', () => {
  it('renders title, eyebrow, description, media and meta inside one link', () => {
    render(
      <FeaturedPost
        title="The state of design systems"
        href="/blog/design-systems"
        eyebrow="Essay"
        description="How teams keep one source of truth."
        media={<img src="/cover.png" alt="" />}
        meta="8 min read"
      />
    );
    const link = screen.getByRole('link', { name: /The state of design systems/ });
    expect(link).toHaveAttribute('href', '/blog/design-systems');
    expect(screen.getByText('Essay')).toBeInTheDocument();
    expect(screen.getByText('How teams keep one source of truth.')).toBeInTheDocument();
    expect(screen.getByText('8 min read')).toBeInTheDocument();
  });

  it('renders an h2 title by default and h3 at level 3', () => {
    const { rerender } = render(<FeaturedPost title="Post" href="/p" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Post' })).toBeInTheDocument();
    rerender(<FeaturedPost title="Post" href="/p" level={3} />);
    expect(screen.getByRole('heading', { level: 3, name: 'Post' })).toBeInTheDocument();
  });

  it('supports router link components via linkHrefProp', () => {
    const RouterLink = ({ to, children, ...rest }: { to: string; children: React.ReactNode }) => (
      <a href="#" data-router-to={to} {...rest}>{children}</a>
    );
    render(
      <FeaturedPost title="Routed" href="/r" linkComponent={RouterLink} linkHrefProp="to" />
    );
    expect(screen.getByRole('link', { name: /Routed/ })).toHaveAttribute('data-router-to', '/r');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <FeaturedPost title="Post" href="/p" eyebrow="Guide" description="Copy" meta="5 min" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
