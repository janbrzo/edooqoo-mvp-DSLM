import React from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { PUBLIC_PLACEMENT_TEST_PATH } from '@/lib/welcomeTest/publicPlacementTest';
import { flushEmbeddedPlacementSession, PLACEMENT_PREVIEW_FRAME_ATTRIBUTE } from '@/lib/welcomeTest/publicPlacementHandoff';
import { Button } from '@/components/ui/button';

/** Same public demo route the learner opens, framed without the start screen. Browser-only: no learner record, no AI calls. */
export const PLACEMENT_LIVE_TEST_EMBED_SRC = `${PUBLIC_PLACEMENT_TEST_PATH}?embed=1`;

interface PlacementLiveTestEmbedProps {
  variant?: 'card' | 'embedded';
  onSendPlacement?: () => void;
  showSendAction?: boolean;
}

export const PlacementLiveTestEmbed: React.FC<PlacementLiveTestEmbedProps> = ({
  variant = 'card',
  onSendPlacement,
  showSendAction = false,
}) => {
  const frameRef = React.useRef<HTMLIFrameElement>(null);
  const [handoffError, setHandoffError] = React.useState(false);
  const handleOpen = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const saved = flushEmbeddedPlacementSession(frameRef.current?.contentWindow ?? null);
    setHandoffError(!saved);
    if (!saved) event.preventDefault();
    // A synchronous save lets the native link preserve modifier clicks,
    // keyboard activation, noreferrer and normal browser popup handling.
  };
  return (
  <section
    aria-label="Live placement test preview"
    className={variant === 'embedded'
      ? 'flex h-full min-h-0 flex-col overflow-hidden bg-card'
      : 'flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-lg'}
  >
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4 sm:px-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Live test preview</p>
        <p className="mt-0.5 text-xs text-muted-foreground">The real student test. Click through it right here.</p>
        <p className="mt-0.5 text-xs text-muted-foreground">Answers are saved in this browser. Continue full screen anytime.</p>
      </div>
      <Button asChild variant="ghost" size="sm" className="h-auto rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground hover:text-primary">
      <a
        href={PUBLIC_PLACEMENT_TEST_PATH}
        target="_blank"
        rel="noreferrer"
        onClick={handleOpen}
        onAuxClick={handleOpen}
      >
        Open full screen<ArrowUpRight className="h-3.5 w-3.5" />
      </a>
      </Button>
    </div>
    {handoffError && <p role="alert" className="border-b border-border px-5 py-3 text-xs text-destructive">Your progress could not be saved. Keep this preview open and allow browser storage before trying again.</p>}
    <iframe
      ref={frameRef}
      {...{ [PLACEMENT_PREVIEW_FRAME_ATTRIBUTE]: '' }}
      src={PLACEMENT_LIVE_TEST_EMBED_SRC}
      title="Interactive placement test, student view"
      loading="lazy"
      allow="microphone; autoplay"
      className={variant === 'embedded'
        ? 'h-[600px] w-full shrink-0 border-0 bg-card sm:h-[500px]'
        : 'h-[700px] w-full border-0 bg-card lg:h-[590px]'}
    />
    {showSendAction && (
      <div className="flex shrink-0 justify-end border-t border-border px-5 py-3 sm:px-6">
        {onSendPlacement ? (
          <Button type="button" onClick={onSendPlacement} className="rounded-full">
            <Send className="h-4 w-4" />Send to student
          </Button>
        ) : (
          <Button asChild className="rounded-full">
            <a href="/placement-test"><Send className="h-4 w-4" />Send to student</a>
          </Button>
        )}
      </div>
    )}
  </section>
  );
};

export default PlacementLiveTestEmbed;
