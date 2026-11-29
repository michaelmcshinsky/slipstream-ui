import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { TeamGrid, type TeamMember } from './TeamGrid';

const members: TeamMember[] = [
  {
    name: 'Ada Lovelace',
    role: 'CTO',
    bio: 'Built the first compiler.',
    avatarSrc: '/ada.jpg',
    social: [{ href: 'https://github.com/ada', label: 'GitHub' }],
  },
  {
    name: 'Grace Hopper',
    role: 'VP Engineering',
    href: '/team/grace',
  },
];

describe('TeamGrid', () => {
  it('renders member cards with name, role and bio', () => {
    render(<TeamGrid members={members} />);
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.getByText('CTO')).toBeInTheDocument();
    expect(screen.getByText('Built the first compiler.')).toBeInTheDocument();
    expect(screen.getByText('Grace Hopper')).toBeInTheDocument();
  });

  it('renders avatar fallbacks with member initials', () => {
    render(<TeamGrid members={members} />);
    // jsdom images never fire load, so Avatar shows initials for both.
    expect(screen.getByText('AL')).toBeInTheDocument();
    expect(screen.getByText('GH')).toBeInTheDocument();
  });

  it('links member cards through href and linkComponent/linkHrefProp', () => {
    const { rerender } = render(<TeamGrid members={members} />);
    const link = screen.getByRole('link', { name: /Grace Hopper/ });
    expect(link).toHaveAttribute('href', '/team/grace');

    const To = ({ to, children, ...rest }: { to: string; children?: ReactNode }) => (
      <a href={to} data-to={to} {...rest}>
        {children}
      </a>
    );
    rerender(<TeamGrid members={members} linkComponent={To} linkHrefProp="to" />);
    const routed = screen.getByRole('link', { name: /Grace Hopper/ });
    expect(routed).toHaveAttribute('data-to', '/team/grace');
  });

  it('renders social links with safe external attributes', () => {
    render(<TeamGrid members={members} />);
    const social = screen.getByRole('link', { name: 'GitHub' });
    expect(social).toHaveAttribute('target', '_blank');
    expect(social).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('exposes the grid as a labelled list', () => {
    render(<TeamGrid members={members} label="Leadership" />);
    expect(screen.getByRole('list', { name: 'Leadership' })).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<TeamGrid members={members} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
