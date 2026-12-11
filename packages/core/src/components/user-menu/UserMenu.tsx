'use client';

import * as React from 'react';
import { linkDestination, type LinkLikeProps } from '../../utils/link';
import { Avatar, AvatarFallback, AvatarImage } from '../avatar/Avatar';
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuTrigger,
} from '../menu/Menu';

export type UserMenuAction = {
  /** Visible item label. */
  label: string;
  /** Destination URL; renders the item as a link. */
  href?: string;
  /** Selection handler for non-link items. */
  onSelect?: () => void;
  /** Optional leading icon. */
  icon?: React.ReactNode;
  /** Render the item in the destructive tone. */
  destructive?: boolean;
};

export type UserMenuProps = LinkLikeProps & {
  /** Display name shown in the trigger and menu header. */
  name: string;
  /** Secondary line in the menu header (email, role). */
  email?: string;
  /** Custom secondary line (plan, team, role); overrides `email` in the trigger and header. */
  secondary?: React.ReactNode;
  /** Avatar image URL. Falls back to initials when absent. */
  avatarSrc?: string;
  /** Initials override; derived from `name` by default. */
  initials?: string;
  /** Account actions rendered above the sign-out item. */
  actions?: UserMenuAction[];
  /** Render a sign-out item that calls this handler. */
  onSignOut?: () => void;
  /** Sign-out item label. Default 'Sign out'. */
  signOutLabel?: string;
  /** Menu header label. Default 'Account'. */
  menuLabel?: string;
  /** Accessible name for the trigger. Default `Account menu for <name>`. */
  label?: string;
  /** Show the name and email beside the avatar from the sm breakpoint. Default true. */
  showName?: boolean;
  className?: string;
};

function deriveInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Account trigger and dropdown. Shows the signed-in identity in the trigger
 * and exposes profile, settings and sign-out actions through the shared Menu
 * primitive, so arrow keys, typeahead, Escape and outside-click behaviour match
 * every other menu in the library.
 */
export function UserMenu({
  name,
  email,
  secondary,
  avatarSrc,
  initials,
  actions = [],
  onSignOut,
  signOutLabel = 'Sign out',
  menuLabel = 'Account',
  label,
  showName = true,
  linkComponent,
  linkHrefProp,
  className,
}: UserMenuProps) {
  const Link = linkComponent ?? 'a';
  const fallback = initials ?? deriveInitials(name);

  return (
    <Menu className={className}>
      <MenuTrigger
        aria-label={label ?? `Account menu for ${name}`}
        className="h-10 gap-2 rounded-full border-0 bg-transparent p-1 pr-1 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Avatar className="h-8 w-8">
          {avatarSrc && <AvatarImage src={avatarSrc} alt="" />}
          <AvatarFallback className="text-xs font-medium">{fallback}</AvatarFallback>
        </Avatar>
        {showName && (
          <span className="hidden min-w-0 flex-col items-start pr-2 text-left sm:flex">
            <span className="max-w-[12rem] truncate text-sm font-medium leading-tight">{name}</span>
            {(secondary ?? email) && (
              <span className="max-w-[12rem] truncate text-xs leading-tight text-muted-foreground">
                {secondary ?? email}
              </span>
            )}
          </span>
        )}
      </MenuTrigger>
      <MenuContent className="w-60">
        <MenuLabel>{menuLabel}</MenuLabel>
        <div className="px-2 pb-1">
          <p className="truncate text-sm font-medium">{name}</p>
          {(secondary ?? email) && (
            <p className="truncate text-xs text-muted-foreground">{secondary ?? email}</p>
          )}
        </div>
        {(actions.length > 0 || onSignOut) && <MenuSeparator />}
        {actions.map((action) => {
          const icon = action.icon ? (
            <span aria-hidden="true" className="mr-2 shrink-0 [&_svg]:h-4 [&_svg]:w-4">
              {action.icon}
            </span>
          ) : null;

          if (action.href) {
            return (
              <MenuItem key={action.label} asChild destructive={action.destructive}>
                <Link {...linkDestination(action.href, linkHrefProp)}>
                  {icon}
                  <span>{action.label}</span>
                </Link>
              </MenuItem>
            );
          }

          return (
            <MenuItem
              key={action.label}
              destructive={action.destructive}
              onClick={action.onSelect}
            >
              {icon}
              {action.label}
            </MenuItem>
          );
        })}
        {onSignOut && (
          <MenuItem destructive onClick={onSignOut}>
            {signOutLabel}
          </MenuItem>
        )}
      </MenuContent>
    </Menu>
  );
}
