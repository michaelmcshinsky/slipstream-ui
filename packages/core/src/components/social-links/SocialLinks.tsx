import * as React from 'react';
import { cn } from '../../utils/cn';
import { Icon, type IconProps } from '../icon/Icon';

export type SocialLink = {
  /** Destination URL. Rendered with safe external-link attributes. */
  href: string;
  /** Accessible name for the destination (e.g. "GitHub"). */
  label: string;
  /** Optional icon element or component rendered inside the link. */
  icon?: React.ReactElement | React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export type SocialLinksProps = React.HTMLAttributes<HTMLElement> & {
  links: SocialLink[];
  /** Accessible name for the navigation landmark (default "Social links"). */
  label?: string;
  /** Icon size passed through to Icon (default 'md'). */
  iconSize?: IconProps['size'];
  /** Icon tone (default 'muted'). */
  iconTone?: IconProps['tone'];
};

function isElement(icon: SocialLink['icon']): icon is React.ReactElement {
  return React.isValidElement(icon);
}

/**
 * Row of outbound social/profile links. Every destination is named via
 * `aria-label`, external links get `target="_blank" rel="noopener noreferrer"`,
 * and icon-only links stay accessible because the label is always applied.
 */
const SocialLinks = React.forwardRef<HTMLElement, SocialLinksProps>(
  ({ className, links, label = 'Social links', iconSize = 'md', iconTone = 'muted', ...props }, ref) => (
    <nav ref={ref} aria-label={label} className={cn('flex items-center gap-1', className)} {...props}>
      <ul className="flex items-center gap-1">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.icon ? link.label : undefined}
              className={cn(
                'inline-flex items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                link.icon ? 'h-9 w-9' : 'px-3 py-1.5 text-sm'
              )}
            >
              {link.icon ? (
                isElement(link.icon) ? (
                  <Icon size={iconSize} tone={iconTone}>
                    {link.icon}
                  </Icon>
                ) : (
                  <Icon
                    size={iconSize}
                    tone={iconTone}
                    icon={link.icon as React.ComponentType<React.SVGProps<SVGSVGElement>>}
                  />
                )
              ) : (
                link.label
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
);
SocialLinks.displayName = 'SocialLinks';

export { SocialLinks };
