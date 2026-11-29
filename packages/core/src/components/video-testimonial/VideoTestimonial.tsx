import * as React from 'react';
import { cn } from '../../utils/cn';
import { Avatar, AvatarFallback, AvatarImage } from '../avatar/Avatar';
import { Media } from '../media/Media';

export type VideoTestimonialProps = React.HTMLAttributes<HTMLElement> & {
  /**
   * Video file URL (mp4/webm) hosted by the consumer. Rendered with native
   * `controls` and `preload="none"` — never autoplays.
   */
  src?: string;
  /** Poster frame shown before playback. */
  poster?: string;
  /** Accessible name for the video region / person quoted. */
  name: string;
  /** Role or title, e.g. "Head of Product". */
  role?: string;
  /** Company or organization name. */
  company?: string;
  /** Avatar image URL — rendered through Avatar's fallback chain. */
  avatarSrc?: string;
  /** Fallback initials/text shown when `avatarSrc` is absent or fails. */
  avatarFallback?: React.ReactNode;
  /** The testimonial copy shown under the video. */
  quote?: string;
  /**
   * Transcript slot — a link (`<a href="/transcript">…</a>`) or inline text.
   * Captions/transcripts are required for meaningful video; provide one.
   */
  transcript?: React.ReactNode;
  /** Custom embed (iframe, etc.) rendered inside the aspect frame instead of `src`. */
  children?: React.ReactNode;
};

/**
 * Video testimonial card: an aspect-video frame (native `<video controls>` or
 * a consumer embed), an attribution row and the quote. Pairs with `transcript`
 * for WCAG caption coverage — hosting and uploading stay with the consumer.
 */
export const VideoTestimonial = React.forwardRef<HTMLElement, VideoTestimonialProps>(
  function VideoTestimonial(
    {
      className,
      src,
      poster,
      name,
      role,
      company,
      avatarSrc,
      avatarFallback,
      quote,
      transcript,
      children,
      ...props
    },
    ref
  ) {
    return (
      <figure
        ref={ref}
        className={cn(
          'flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm',
          className
        )}
        {...props}
      >
        <Media
          aspect="video"
          className="overflow-hidden rounded-lg border border-border"
          aria-label={name}
        >
          {children ??
            (src ? (
              <video
                className="h-full w-full object-cover"
                controls
                preload="none"
                poster={poster}
                src={src}
              />
            ) : (
              poster ? (
                <img src={poster} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
                  {name}
                </div>
              )
            ))}
        </Media>
        <figcaption className="flex items-start gap-3">
          {(avatarSrc || avatarFallback) && (
            <Avatar className="h-10 w-10">
              {avatarSrc && <AvatarImage src={avatarSrc} alt="" />}
              <AvatarFallback>{avatarFallback ?? name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{name}</p>
            {(role || company) && (
              <p className="text-xs text-muted-foreground">
                {[role, company].filter(Boolean).join(', ')}
              </p>
            )}
            {quote && <blockquote className="mt-2 text-sm leading-relaxed">“{quote}”</blockquote>}
            {transcript && (
              <div className="mt-2 text-xs text-muted-foreground">{transcript}</div>
            )}
          </div>
        </figcaption>
      </figure>
    );
  }
);
