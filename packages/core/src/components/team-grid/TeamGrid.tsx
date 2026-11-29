import * as React from 'react';
import { cn } from '../../utils/cn';
import { linkDestination, type LinkLikeProps } from '../../utils/link';
import { Avatar, AvatarFallback, AvatarImage } from '../avatar/Avatar';
import { SocialLinks, type SocialLink } from '../social-links/SocialLinks';

export type TeamMember = {
  /** Person's full name — also the avatar fallback source. */
  name: string;
  /** Role or title, e.g. "Head of Product". */
  role?: string;
  /** Short bio shown under the role when provided. */
  bio?: string;
  /** Profile URL — links the member's name/avatar block when set. */
  href?: string;
  /** Avatar image URL — rendered through Avatar's fallback chain. */
  avatarSrc?: string;
  /** Custom avatar node (e.g. a composed Avatar) overrides `avatarSrc`. */
  avatar?: React.ReactNode;
  /** Outbound social/profile links rendered via SocialLinks. */
  social?: SocialLink[];
};

export type TeamGridProps = React.HTMLAttributes<HTMLDivElement> &
  LinkLikeProps & {
    members: TeamMember[];
    /**
     * Columns at `lg` and up. Default 3. The grid always collapses to a single
     * column on small screens, so 320px stays readable.
     */
    columns?: 2 | 3 | 4;
    /** Accessible name for the grid region (default "Team"). */
    label?: string;
  };

const columnClasses = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
} as const;

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Responsive grid of person cards for about/team pages: avatar, name, role,
 * optional bio and social links. A member's `href` links their identity block
 * (valid alongside the social links — never nested anchors); `avatar` accepts
 * a composed Avatar for full control.
 */
export const TeamGrid = React.forwardRef<HTMLDivElement, TeamGridProps>(
  function TeamGrid(
    {
      className,
      members,
      columns = 3,
      label = 'Team',
      linkComponent,
      linkHrefProp = 'href',
      ...props
    },
    ref
  ) {
    const LinkEl = linkComponent ?? 'a';
    return (
      <div
        ref={ref}
        role="list"
        aria-label={label}
        className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2', columnClasses[columns], className)}
        {...props}
      >
        {members.map((member) => {
          const avatar =
            member.avatar ?? (
              <Avatar className="h-14 w-14">
                {member.avatarSrc && <AvatarImage src={member.avatarSrc} alt="" />}
                <AvatarFallback>{initials(member.name)}</AvatarFallback>
              </Avatar>
            );
          const identity = (
            <>
              <div className="flex items-center gap-3">
                <div className="shrink-0">{avatar}</div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{member.name}</p>
                  {member.role && (
                    <p className="truncate text-xs text-muted-foreground">{member.role}</p>
                  )}
                </div>
              </div>
              {member.bio && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
              )}
            </>
          );
          return (
            <div key={member.name} role="listitem" className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40 hover:bg-accent/40">
                {member.href ? (
                  <LinkEl
                    {...linkDestination(member.href, linkHrefProp)}
                    className="flex-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {identity}
                  </LinkEl>
                ) : (
                  <div className="flex-1">{identity}</div>
                )}
                {member.social && member.social.length > 0 && (
                  <SocialLinks
                    links={member.social}
                    label={`${member.name} links`}
                    className="mt-3"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);
