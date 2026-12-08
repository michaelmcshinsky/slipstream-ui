import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { AuthorCard } from './AuthorCard';

describe('AuthorCard', () => {
  it('renders name, role, bio and initials fallback', () => {
    render(<AuthorCard name="Ada Lovelace" role="Editor" bio="Writes about computing history." />);
    expect(screen.getByRole('heading', { name: 'Ada Lovelace' })).toBeInTheDocument();
    expect(screen.getByText('Editor')).toBeInTheDocument();
    expect(screen.getByText('Writes about computing history.')).toBeInTheDocument();
    expect(screen.getByText('AL')).toBeInTheDocument();
  });

  it('accepts avatarSrc and falls back to initials before the image loads', () => {
    // Radix Avatar only mounts the <img> after a load event, which jsdom never fires;
    // the initials fallback is what renders in tests and on slow networks.
    render(<AuthorCard name="Grace Hopper" avatarSrc="/ada.png" />);
    expect(screen.getByText('GH')).toBeInTheDocument();
  });

  it('links the name to the profile when href is set', () => {
    render(<AuthorCard name="Katherine Johnson" href="/authors/kj" />);
    expect(screen.getByRole('link', { name: 'Katherine Johnson' })).toHaveAttribute('href', '/authors/kj');
  });

  it('keeps social links separate from the profile link', () => {
    render(
      <AuthorCard
        name="Margaret Hamilton"
        href="/authors/mh"
        links={[{ href: 'https://x.com/mh', label: 'X profile' }]}
      />
    );
    const profile = screen.getByRole('link', { name: 'Margaret Hamilton' });
    const social = screen.getByRole('link', { name: 'X profile' });
    expect(profile).not.toContainElement(social);
    expect(social).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('supports the plain variant without a Card surface', () => {
    const { container } = render(<AuthorCard name="Edsger Dijkstra" variant="plain" />);
    expect(container.querySelector('article, [class*="rounded-xl"]')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Edsger Dijkstra' })).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <AuthorCard name="Radia Perlman" role="Network engineer" bio="Bridged the internet." />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
