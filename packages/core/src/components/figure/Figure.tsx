import * as React from 'react';
import { cn } from '../../utils/cn';

export type FigureProps = React.HTMLAttributes<HTMLElement> & {
  /** Caption rendered in <figcaption> below the media. */
  caption?: React.ReactNode;
  /** Optional credit/source line appended to the caption. */
  credit?: React.ReactNode;
  /** Caption alignment (default 'left'). */
  align?: 'left' | 'center';
};

/**
 * Semantic figure wrapper: media plus an optional caption and credit line.
 * Use for any illustrated or media content that needs a <figcaption>;
 * Media builds on this for aspect-ratio frames.
 */
const Figure = React.forwardRef<HTMLElement, FigureProps>(
  ({ className, caption, credit, align = 'left', children, ...props }, ref) => (
    <figure ref={ref} className={cn('m-0', className)} {...props}>
      {children}
      {(caption || credit) && (
        <figcaption
          className={cn(
            'mt-2 text-xs text-muted-foreground',
            align === 'center' && 'text-center'
          )}
        >
          {caption}
          {credit && <span className="mt-0.5 block text-muted-foreground/80">{credit}</span>}
        </figcaption>
      )}
    </figure>
  )
);
Figure.displayName = 'Figure';

export { Figure };
