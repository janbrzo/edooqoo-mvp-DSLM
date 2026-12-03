import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PUBLIC_PLACEMENT_TEST_PATH } from '@/lib/welcomeTest/publicPlacementTest';

/** Same public demo route the learner opens, framed without the start screen. Browser-only: no learner record, no AI calls. */
export const PLACEMENT_LIVE_TEST_EMBED_SRC = `${PUBLIC_PLACEMENT_TEST_PATH}?embed=1`;

export const PlacementLiveTestEmbed: React.FC = () => (
  <section
    aria-label="Live placement test preview"
    className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-lg"
  >
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4 sm:px-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Live test preview</p>
        <p className="mt-0.5 text-xs text-muted-foreground">The real student test. Click through it right here.</p>
      </div>
      <a
        href={PUBLIC_PLACEMENT_TEST_PATH}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
      >
        Open full screen<ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
    <iframe
      src={PLACEMENT_LIVE_TEST_EMBED_SRC}
      title="Interactive placement test, student view"
      loading="lazy"
      allow="microphone; autoplay"
      className="h-[640px] w-full border-0 bg-background lg:h-[700px]"
    />
  </section>
);

export default PlacementLiveTestEmbed;
