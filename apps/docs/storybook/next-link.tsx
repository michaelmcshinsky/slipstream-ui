import * as React from 'react';

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href?: string | { pathname?: string };
};

/**
 * Storybook runs outside Next, so the one docs demo that imports next/link
 * gets a plain-anchor shim with the same href API.
 */
export default function Link({ href, children, ...props }: LinkProps) {
  const resolved = typeof href === 'string' ? href : (href?.pathname ?? '#');
  return (
    <a href={resolved} {...props}>
      {children}
    </a>
  );
}
