import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import { RelatedPosts } from './RelatedPosts';

const posts = [
  { title: 'One', href: '/p/1', description: 'First' },
  { title: 'Two', href: '/p/2', description: 'Second' },
  { title: 'Three', href: '/p/3', description: 'Third' },
  { title: 'Four', href: '/p/4', description: 'Fourth' },
];

describe('RelatedPosts', () => {
  it('renders a heading and a card per post', () => {
    render(<RelatedPosts posts={posts} heading="Keep reading" />);
    expect(screen.getByRole('heading', { name: 'Keep reading' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(4);
    expect(screen.getByRole('link', { name: /One/ })).toHaveAttribute('href', '/p/1');
  });

  it('renders nothing for an empty list', () => {
    const { container } = render(<RelatedPosts posts={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders a single post', () => {
    render(<RelatedPosts posts={[posts[0]]} />);
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('link', { name: /One/ })).toBeInTheDocument();
  });

  it('caps the grid at four columns of classes for larger lists', () => {
    const many = [...posts, { title: 'Five', href: '/p/5' }, { title: 'Six', href: '/p/6' }];
    render(<RelatedPosts posts={many} />);
    expect(screen.getAllByRole('article')).toHaveLength(6);
  });

  it('renders an empty label instead of cards when provided', () => {
    render(<RelatedPosts posts={[]} emptyLabel="No recommendations yet" />);
    expect(screen.getByText('No recommendations yet')).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<RelatedPosts posts={posts} heading="Keep reading" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
