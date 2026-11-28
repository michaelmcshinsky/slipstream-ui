import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { SocialLinks } from './SocialLinks';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg data-testid="github-icon" viewBox="0 0 24 24" {...props} />
);

describe('SocialLinks', () => {
  it('renders a labelled navigation landmark', () => {
    render(<SocialLinks links={[{ href: 'https://github.com/acme', label: 'GitHub' }]} />);
    expect(screen.getByRole('navigation', { name: 'Social links' })).toBeInTheDocument();
  });

  it('names each destination and applies safe external attributes', () => {
    render(
      <SocialLinks
        links={[
          { href: 'https://github.com/acme', label: 'GitHub', icon: GithubIcon },
          { href: 'https://x.com/acme', label: 'X profile' },
        ]}
      />
    );
    const github = screen.getByRole('link', { name: 'GitHub' });
    expect(github).toHaveAttribute('href', 'https://github.com/acme');
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', expect.stringContaining('noopener'));
    expect(screen.getByRole('link', { name: 'X profile' })).toHaveTextContent('X profile');
  });

  it('renders icon components through Icon sizing', () => {
    render(
      <SocialLinks iconSize="lg" iconTone="primary" links={[{ href: 'https://a.dev', label: 'A', icon: GithubIcon }]} />
    );
    expect(screen.getByTestId('github-icon')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'A' }).querySelector('span')).toHaveClass('text-primary-ink');
  });

  it('accepts a custom landmark label', () => {
    render(
      <SocialLinks label="Follow the studio" links={[{ href: 'https://a.dev', label: 'Site' }]} />
    );
    expect(screen.getByRole('navigation', { name: 'Follow the studio' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <SocialLinks
        label="Studio socials"
        links={[
          { href: 'https://github.com/acme', label: 'GitHub', icon: GithubIcon },
          { href: 'https://x.com/acme', label: 'X' },
        ]}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
