import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Topbar } from './Topbar';

describe('Topbar', () => {
  it('renders every slot in order inside a labelled group', () => {
    render(
      <Topbar
        leading={<button type="button">Menu</button>}
        breadcrumbs={<span>Projects / Atlas</span>}
        search={<input aria-label="Search" />}
        actions={<button type="button">Share</button>}
        user={<span>Ada</span>}
      />
    );

    const group = screen.getByRole('group', { name: 'Application toolbar' });
    expect(group).toBeInTheDocument();
    expect(screen.getByText('Projects / Atlas')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Search' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument();
    expect(screen.getByText('Ada')).toBeInTheDocument();
  });

  it('accepts a custom accessible name', () => {
    render(<Topbar label="Workspace toolbar" search={<input aria-label="Find" />} />);
    expect(screen.getByRole('group', { name: 'Workspace toolbar' })).toBeInTheDocument();
  });

  it('renders children in the trailing cluster', () => {
    render(
      <Topbar>
        <button type="button">Save</button>
      </Topbar>
    );
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <Topbar
        breadcrumbs={<span>Home / Settings</span>}
        search={<input aria-label="Search" />}
        actions={<button type="button">Invite</button>}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
