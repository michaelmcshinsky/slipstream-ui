import * as React from 'react';
import { cn } from '../../utils/cn';
import { Figure, type FigureProps } from '../figure/Figure';
import { Image } from '../image/Image';

export type MediaProps = Omit<FigureProps, 'children'> & {
  /**
   * Aspect ratio: 'video' (16:9), 'square' (1:1), 'wide' (2:1), or any CSS
   * aspect-ratio value such as '16/9' or '4/3'. The box reserves space so
   * grids never shift while media loads.
   */
  aspect?: 'video' | 'square' | 'wide' | string;
  /** Image URL. When set, rendered through Image's fallback chain. */
  src?: string;
  /** Alt text for `src` media (required for meaningful images). */
  alt?: string;
  /** Responsive `sizes` hint forwarded to the image. */
  sizes?: string;
  /** Load eagerly and fetch at high priority for the LCP image. */
  priority?: boolean;
  /** Fallback content when `src` is absent or fails (e.g. a placeholder). */
  fallback?: React.ReactNode;
  /** Arbitrary media (video, embed, illustration) rendered inside the frame. */
  children?: React.ReactNode;
};

const aspectClasses = {
  video: 'aspect-video',
  square: 'aspect-square',
  wide: 'aspect-[2/1]',
} as const;

/**
 * Figure-level media frame: a fixed-aspect box that shows an Image (with its
 * fallback chain) or arbitrary children, plus an optional caption and credit
 * via Figure. Reserves layout space before media loads.
 */
const Media = React.forwardRef<HTMLElement, MediaProps>(
  (
    {
      className,
      aspect = 'video',
      src,
      alt = '',
      sizes,
      priority = false,
      fallback,
      caption,
      credit,
      align,
      children,
      ...props
    },
    ref
  ) => {
    const preset = aspectClasses[aspect as keyof typeof aspectClasses];
    const aspectStyle =
      preset === undefined && typeof aspect === 'string' ? { aspectRatio: aspect } : undefined;

    return (
      <Figure
        ref={ref}
        caption={caption}
        credit={credit}
        align={align}
        className={className}
        {...props}
      >
        <div
          className={cn('relative overflow-hidden rounded-lg bg-muted', preset)}
          style={aspectStyle}
        >
          {src ? (
            <Image
              src={src}
              alt={alt}
              priority={priority}
              sizes={sizes}
              fallback={fallback}
              className="h-full w-full object-cover"
            />
          ) : (
            (children ?? fallback)
          )}
        </div>
      </Figure>
    );
  }
);
Media.displayName = 'Media';

export { Media };
