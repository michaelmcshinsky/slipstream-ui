import * as React from 'react';
import { cn } from '../../utils/cn';

export type AvatarGroupProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Avatar children. Only the first `max - 1` render when the list overflows. */
  children: React.ReactNode;
  /**
   * Most avatars to show before collapsing the rest into a `+N` bubble.
   * Default 4; values below 1 are clamped to 1.
   */
  max?: number;
  /** Accessible name for the group. Default "Group members". */
  label?: string;
};

/**
 * Overlapping avatar row with an overflow bubble. The group owns the overlap
 * and the ring that separates each face from the one behind it; children keep
 * their own image/fallback so every avatar stays individually accessible.
 */
const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ children, max = 4, label = 'Group members', className, ...props }, ref) => {
    const items = React.Children.toArray(children).filter(Boolean);
    const limit = Math.max(1, Math.floor(max));
    const visible = items.length > limit ? items.slice(0, limit - 1) : items;
    const hidden = items.length - visible.length;

    return (
      <div
        ref={ref}
        data-slot="avatar-group"
        role="group"
        aria-label={label}
        className={cn(
          'flex items-center -space-x-2',
          '[&>*]:ring-2 [&>*]:ring-background',
          className
        )}
        {...props}
      >
        {visible}
        {hidden > 0 ? (
          <span
            data-slot="avatar-group-overflow"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-xs font-semibold text-muted-foreground"
          >
            <span aria-hidden="true">+{hidden}</span>
            <span className="sr-only">and {hidden} more</span>
          </span>
        ) : null}
      </div>
    );
  }
);
AvatarGroup.displayName = 'AvatarGroup';

export { AvatarGroup };
