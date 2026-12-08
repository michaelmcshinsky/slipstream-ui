import * as React from 'react';
import { cn } from '../../utils/cn';
import { linkDestination, type LinkLikeProps } from '../../utils/link';
import { Avatar, AvatarFallback, AvatarImage } from '../avatar/Avatar';
import { Card, CardContent } from '../card/Card';
import { SocialLinks, type SocialLink } from '../social-links/SocialLinks';

export type AuthorCardProps = React.HTMLAttributes<HTMLElement> & LinkLikeProps & {
  /** Author name. */
  name: string;
  /** Role or title (e.g. "Senior editor"). */
  role?: string;
  /** Short bio or affiliation line. */
  bio?: string;
  /** Avatar image URL. Falls back to initials when omitted or it fails to load. */
  avatarSrc?: string;
  /** Avatar alt text; defaults to an empty alt since the name is adjacent. */
  avatarAlt?: string;
  /** Author profile or website destination. */
  href?: string;
  /** Social/profile links rendered under the bio. */
  links?: SocialLink[];
  /** Card surface or plain row. Default 'card'. */
  variant?: 'card' | 'plain';
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Author byline card for article and resource pages. The avatar falls back to
 * initials when the image is missing or fails, the bio clamps to three lines,
 * and optional social links reuse SocialLinks so every destination stays
 * named and safe. When `href` is set only the name links out — social links
 * remain separate targets.
 */
export const AuthorCard = React.forwardRef<HTMLElement, AuthorCardProps>(function AuthorCard(
  {
    name,
    role,
    bio,
    avatarSrc,
    avatarAlt = '',
    href,
    links,
    linkComponent,
    linkHrefProp = 'href',
    variant = 'card',
    className,
    ...props
  },
  ref
) {
  const Link = linkComponent ?? 'a';
  const plain = variant === 'plain';

  const body = (
    <>
      <Avatar className={cn(plain ? 'h-12 w-12' : 'h-14 w-14')}>
        {avatarSrc && <AvatarImage src={avatarSrc} alt={avatarAlt} />}
        <AvatarFallback className="text-sm font-semibold">{initials(name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        {href ? (
          <Link
            {...linkDestination(href, linkHrefProp)}
            className="truncate rounded-sm text-base font-semibold tracking-tight hover:text-primary-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {name}
          </Link>
        ) : (
          <h3 className="truncate text-base font-semibold tracking-tight">{name}</h3>
        )}
        {role && <p className="mt-0.5 truncate text-sm text-muted-foreground">{role}</p>}
        {bio && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{bio}</p>}
        {links && links.length > 0 && (
          <SocialLinks links={links} className="mt-3" iconSize="sm" />
        )}
      </div>
    </>
  );

  if (plain) {
    return (
      <div ref={ref as never} className={cn('flex items-start gap-4', className)} {...props}>
        {body}
      </div>
    );
  }

  return (
    <Card ref={ref as never} className={cn(className)} {...props}>
      <CardContent className="flex items-start gap-4 p-5">{body}</CardContent>
    </Card>
  );
});
