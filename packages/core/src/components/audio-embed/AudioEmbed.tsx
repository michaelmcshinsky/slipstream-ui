import * as React from 'react';
import { cn } from '../../utils/cn';

export type AudioEmbedProps = React.HTMLAttributes<HTMLElement> & {
  /** Audio file URL (mp3/ogg/m4a) hosted by the consumer. */
  src: string;
  /** Visible title and accessible name for the player region. */
  title: string;
  /** Optional supporting line under the title. */
  description?: string;
  /**
   * Transcript affordance — a link (`<a href="/transcript">Transcript</a>`)
   * or inline content. WCAG expects a text alternative for meaningful audio.
   */
  transcript?: React.ReactNode;
  /** Poster/artwork slot rendered beside the player on wider screens. */
  artwork?: React.ReactNode;
};

/**
 * Audio player card: native `<audio controls>` (keyboard accessible, never
 * autoplays), a title, and a transcript slot. Hosting stays with the consumer.
 */
export const AudioEmbed = React.forwardRef<HTMLElement, AudioEmbedProps>(
  function AudioEmbed({ className, src, title, description, transcript, artwork, ...props }, ref) {
    return (
      <figure
        ref={ref}
        className={cn(
          'flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center',
          className
        )}
        {...props}
      >
        {artwork && <div className="shrink-0">{artwork}</div>}
        <figcaption className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{title}</p>
          {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
          <audio
            className="mt-3 h-10 w-full"
            controls
            preload="none"
            src={src}
            aria-label={title}
          />
          {transcript && <div className="mt-2 text-xs text-muted-foreground">{transcript}</div>}
        </figcaption>
      </figure>
    );
  }
);
