import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { calculateSM2, SM2_INITIAL_STATE, type Sm2State } from '@/lib/flashcards/sm2';
import { FLASHCARDS_PREVIEW_CARDS, FLASHCARDS_PREVIEW_CONTEXT } from '@/constants/featureFlashcardsContent';
import { loadPracticeProgress, savePracticeProgress } from '@/lib/flashcards/previewProgress';
import type { ReviewQuality } from '@/types/flashcards';

/** Example cards and generated no-account cards share this shape; generated ones may lack an example or level. */
export interface FlashcardPreviewCard {
  id: string;
  frontText: string;
  frontExample: string | null;
  backText: string;
  cefrLevel: string | null;
}

interface FlashcardLivePreviewProps {
  variant?: 'card' | 'embedded';
  className?: string;
  /** Cards to practise; the fictional example set is used when none are given. */
  cards?: readonly FlashcardPreviewCard[] | null;
  label?: string;
  title?: string;
  notice?: string;
  /** Keeps round, position and intervals in this browser only (shared study links). */
  storageKey?: string;
}

// Same two ratings the student sees in a real study session.
const RATINGS: readonly { quality: ReviewQuality; label: string; tone: string }[] = [
  { quality: 0, label: 'Again', tone: 'border-destructive/40 hover:bg-destructive/10' },
  { quality: 2, label: 'I Know This', tone: 'border-success/40 hover:bg-success/10' },
];

export const formatReviewInterval = (days: number) => (days === 1 ? '1 day' : `${days} days`);

const schedule = (state: Sm2State, quality: ReviewQuality): Sm2State => {
  const next = calculateSM2(quality, state.repetition, state.easinessFactor, state.intervalDays);
  return { repetition: next.newRepetition, easinessFactor: next.newEF, intervalDays: next.newInterval };
};

// Browser-only practice: no learner, no server-side reviews, no network calls.
const FlashcardLivePreview: React.FC<FlashcardLivePreviewProps> = ({
  variant = 'card',
  className,
  cards,
  label = FLASHCARDS_PREVIEW_CONTEXT.label,
  title = FLASHCARDS_PREVIEW_CONTEXT.title,
  notice = FLASHCARDS_PREVIEW_CONTEXT.notice,
  storageKey,
}) => {
  const deck: readonly FlashcardPreviewCard[] = cards && cards.length > 0 ? cards : FLASHCARDS_PREVIEW_CARDS;
  const restore = () => (storageKey ? loadPracticeProgress(storageKey, deck.map(item => item.id)) : null);
  const [initial] = useState(restore);
  const [index, setIndex] = useState(initial?.index ?? 0);
  const [revealed, setRevealed] = useState(false);
  const [round, setRound] = useState(initial?.round ?? 1);
  const [progress, setProgress] = useState<Record<string, Sm2State>>(initial?.progress ?? {});

  // A different set (generated cards replacing the example) starts from its own first card.
  const shownDeck = useRef(deck);
  useEffect(() => {
    if (shownDeck.current === deck) return;
    shownDeck.current = deck;
    const saved = restore();
    setIndex(saved?.index ?? 0);
    setRound(saved?.round ?? 1);
    setProgress(saved?.progress ?? {});
    setRevealed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck]);

  useEffect(() => {
    if (storageKey) savePracticeProgress(storageKey, { round, index, progress });
  }, [storageKey, round, index, progress]);

  const total = deck.length;
  const finished = index >= total;
  const card = finished ? undefined : deck[index];
  const stateOf = (id: string) => progress[id] ?? SM2_INITIAL_STATE;

  const rate = (quality: ReviewQuality) => {
    if (!card) return;
    setProgress(previous => ({ ...previous, [card.id]: schedule(previous[card.id] ?? SM2_INITIAL_STATE, quality) }));
    setRevealed(false);
    setIndex(current => current + 1);
  };

  const nextRound = () => {
    setRound(current => current + 1);
    setIndex(0);
    setRevealed(false);
  };

  const restart = () => {
    setProgress({});
    setRound(1);
    setIndex(0);
    setRevealed(false);
  };

  return (
    <section
      aria-label="Flashcard practice preview"
      data-testid="flashcard-live-preview"
      className={cn(
        'flex min-h-[520px] flex-col bg-card p-5 md:p-6',
        variant === 'card' && 'rounded-3xl border border-border shadow-sm',
        className,
      )}
    >
      <header className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{label}</p>
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
        </div>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {finished ? `Round ${round} complete` : `Round ${round} · Card ${index + 1} of ${total}`}
        </p>
      </header>

      <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(Math.min(index, total) / total) * 100}%` }} />
      </div>

      {card ? (
        <div className="mt-5 flex flex-1 flex-col">
          <div
            role="button"
            tabIndex={0}
            aria-label={revealed ? 'Click card to hide answer' : 'Click card to show answer'}
            aria-pressed={revealed}
            onClick={() => setRevealed(current => !current)}
            onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                if (!event.repeat) setRevealed(current => !current);
              }
            }}
            className={cn(
              'flex flex-1 flex-col items-center justify-center rounded-2xl border border-border bg-background p-6 text-center',
              'cursor-pointer transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            )}
          >
            <p className="mb-3 text-xs text-muted-foreground">
              English
              {card.cefrLevel && <span className="ml-1 rounded border border-border px-1.5 py-0.5 font-medium">{card.cefrLevel} vocabulary</span>}
            </p>
            <p className="break-words text-2xl font-bold text-foreground md:text-3xl">{card.frontText}</p>
            {card.frontExample && <p className="mt-3 text-sm italic text-muted-foreground">"{card.frontExample}"</p>}
            <p className="mt-4 text-xs text-muted-foreground">{revealed ? 'Click the card to hide the answer' : 'Click the card to show the answer'}</p>
            {revealed && (
              <p data-testid="flashcard-preview-answer" className="mt-5 border-t border-border pt-5 text-base font-medium text-foreground">
                {card.backText}
              </p>
            )}
          </div>

          {revealed ? (
            <div className="mt-4 space-y-2">
              <p className="text-center text-sm text-muted-foreground">How well did you know this?</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {RATINGS.map(rating => (
                  <Button
                    key={rating.label}
                    type="button"
                    variant="outline"
                    className={cn('h-auto min-h-11 flex-col gap-0.5 whitespace-normal py-2', rating.tone)}
                    onClick={() => rate(rating.quality)}
                  >
                    <span className="font-semibold">{rating.label}</span>
                    <span className="text-xs font-normal text-muted-foreground">
                      Next review in {formatReviewInterval(schedule(stateOf(card.id), rating.quality).intervalDays)}
                    </span>
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <Button type="button" size="lg" className="mt-4 min-h-11 w-full" onClick={() => setRevealed(true)}>
              Show answer
            </Button>
          )}
        </div>
      ) : (
        <div className="mt-5 flex flex-1 flex-col">
          <h3 className="text-sm font-semibold text-foreground">What SM-2 scheduled after this round</h3>
          <ul className="mt-3 max-h-[320px] flex-1 space-y-2 overflow-y-auto">
            {deck.map(item => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm">
                <span className="font-medium text-foreground">{item.frontText}</span>
                <span className="text-muted-foreground">Next review in {formatReviewInterval(stateOf(item.id).intervalDays)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Button type="button" className="min-h-11 whitespace-normal" onClick={nextRound}>Practise the next round</Button>
            <Button type="button" variant="outline" className="min-h-11 whitespace-normal" onClick={restart}>
              <RotateCcw aria-hidden="true" className="h-4 w-4" />Start over
            </Button>
          </div>
        </div>
      )}

      <p className="mt-4 text-center text-xs text-muted-foreground">{notice}</p>
    </section>
  );
};

export default FlashcardLivePreview;
