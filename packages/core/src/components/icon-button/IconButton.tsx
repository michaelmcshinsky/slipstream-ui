import * as React from 'react';
import { cn } from '../../utils/cn';
import { Button, type ButtonProps } from '../button/Button';

export type IconButtonProps = Omit<ButtonProps, 'size'> & {
  /**
   * Accessible name for the icon-only control. Required: an icon button
   * without a label is invisible to screen readers.
   */
  label: string;
  /** Square edge length. `md` is Button's `icon` size (h-10 w-10). */
  size?: 'sm' | 'md' | 'lg';
};

const sizeClasses = {
  sm: 'h-8 w-8',
  md: undefined,
  lg: 'h-11 w-11',
} as const;

/**
 * Square icon-only button built on Button's `icon` size. `label` is required
 * and becomes `aria-label`, so the control always has an accessible name.
 */
const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, label, size = 'md', ...props }, ref) => (
    <Button
      ref={ref}
      size="icon"
      aria-label={label}
      className={cn(sizeClasses[size], className)}
      {...props}
    />
  )
);
IconButton.displayName = 'IconButton';

export { IconButton };
