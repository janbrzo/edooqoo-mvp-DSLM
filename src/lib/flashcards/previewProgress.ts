import type { Sm2State } from '@/lib/flashcards/sm2';

/** Browser-only practice position for a shared flashcard link. Never sent to the server. */
export interface FlashcardPracticeProgress {
  round: number;
  index: number;
  progress: Record<string, Sm2State>;
}

export const PUBLIC_FLASHCARD_PROGRESS_PREFIX = 'edooqoo_public_flashcards_v1_';

const isCount = (value: unknown, max: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max;

const isSm2State = (value: unknown): value is Sm2State => {
  if (!value || typeof value !== 'object') return false;
  const state = value as Record<string, unknown>;
  return isCount(state.repetition, 10_000)
    && isCount(state.intervalDays, 100_000)
    && typeof state.easinessFactor === 'number' && state.easinessFactor >= 1.3 && state.easinessFactor <= 5;
};

/** Reads saved practice, keeping only well-formed entries for cards that still exist. */
export function loadPracticeProgress(storageKey: string, cardIds: readonly string[]): FlashcardPracticeProgress | null {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!isCount(parsed.round, 10_000) || parsed.round < 1 || !isCount(parsed.index, cardIds.length)) return null;
    const stored = parsed.progress && typeof parsed.progress === 'object' ? parsed.progress as Record<string, unknown> : {};
    const progress: Record<string, Sm2State> = {};
    for (const id of cardIds) {
      const state = stored[id];
      if (isSm2State(state)) progress[id] = { repetition: state.repetition, easinessFactor: state.easinessFactor, intervalDays: state.intervalDays };
    }
    return { round: parsed.round, index: parsed.index, progress };
  } catch {
    return null;
  }
}

export function savePracticeProgress(storageKey: string, value: FlashcardPracticeProgress): void {
  try { localStorage.setItem(storageKey, JSON.stringify(value)); } catch { /* Storage can be unavailable. */ }
}
