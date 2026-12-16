import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Avatar, AvatarFallback } from '../avatar';
import { AvatarGroup } from './AvatarGroup';

function members(count: number) {
  return Array.from({ length: count }, (_, index) => (
    <Avatar key={index}>
      <AvatarFallback>U{index + 1}</AvatarFallback>
    </Avatar>
  ));
}

describe('AvatarGroup', () => {
  it('renders every avatar when the list fits', () => {
    const { container } = render(<AvatarGroup>{members(3)}</AvatarGroup>);

    const group = container.querySelector('[data-slot="avatar-group"]')!;
    expect(group).toHaveAttribute('role', 'group');
    expect(group.children).toHaveLength(3);
    expect(group.querySelector('[data-slot="avatar-group-overflow"]')).toBeNull();
  });

  it('collapses the overflow into a counted bubble', () => {
    const { container } = render(<AvatarGroup max={4}>{members(6)}</AvatarGroup>);

    const group = container.querySelector('[data-slot="avatar-group"]')!;
    expect(group.children).toHaveLength(4);
    expect(screen.getByText('+3')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('and 3 more')).toHaveClass('sr-only');
  });

  it('shows only the bubble when max is 1', () => {
    const { container } = render(<AvatarGroup max={1}>{members(4)}</AvatarGroup>);

    const group = container.querySelector('[data-slot="avatar-group"]')!;
    expect(group.children).toHaveLength(1);
    expect(screen.getByText('+4')).toBeInTheDocument();
    expect(screen.queryByText('U1')).not.toBeInTheDocument();
  });

  it('clamps a non-positive max to one visible bubble', () => {
    const { container } = render(<AvatarGroup max={0}>{members(2)}</AvatarGroup>);

    const group = container.querySelector('[data-slot="avatar-group"]')!;
    expect(group.children).toHaveLength(1);
    expect(screen.getByText('+2')).toBeInTheDocument();
  });

  it('names the group and allows an aria-label override', () => {
    const { unmount } = render(<AvatarGroup>{members(2)}</AvatarGroup>);
    expect(screen.getByRole('group', { name: 'Group members' })).toBeInTheDocument();
    unmount();

    render(<AvatarGroup aria-label="Project members">{members(2)}</AvatarGroup>);
    expect(screen.getByRole('group', { name: 'Project members' })).toBeInTheDocument();
  });

  it('forwards the ref to the container', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<AvatarGroup ref={ref}>{members(1)}</AvatarGroup>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('data-slot', 'avatar-group');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <AvatarGroup max={3} aria-label="Reviewers">
        {members(5)}
      </AvatarGroup>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
