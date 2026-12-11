import type { ReviewQuality } from '@/types/flashcards';

export interface Sm2State {
  repetition: number;
  easinessFactor: number;
  intervalDays: number;
}

export const SM2_INITIAL_STATE: Sm2State = { repetition: 0, easinessFactor: 2.5, intervalDays: 0 };

// SM-2 scheduling shared by real student reviews and the public illustrative preview.
export function calculateSM2(
  quality: ReviewQuality,
  repetition: number,
  easinessFactor: number,
  intervalDays: number
): { newRepetition: number; newEF: number; newInterval: number } {
  let newEF = easinessFactor;
  let newRepetition = repetition;
  let newInterval = intervalDays;

  if (quality < 2) {
    // Failed - reset
    newRepetition = 0;
    newInterval = 1;
  } else {
    // Success
    if (repetition === 0) {
      newInterval = 1;
    } else if (repetition === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(intervalDays * easinessFactor);
    }
    newRepetition = repetition + 1;
  }

  // Update easiness factor
  newEF = easinessFactor + (0.1 - (3 - quality) * (0.08 + (3 - quality) * 0.02));
  newEF = Math.max(1.3, newEF); // Minimum EF is 1.3

  return { newRepetition, newEF, newInterval };
}
