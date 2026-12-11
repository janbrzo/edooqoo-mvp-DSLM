import { describe, expect, it } from 'vitest';
import { calculateSM2 } from '@/lib/flashcards/sm2';

describe('SM-2 scheduling', () => {
  it('schedules successful reviews at 1 day, 6 days, then interval times easiness', () => {
    expect(calculateSM2(2, 0, 2.5, 0)).toEqual({ newRepetition: 1, newEF: 2.5, newInterval: 1 });
    expect(calculateSM2(2, 1, 2.5, 1)).toEqual({ newRepetition: 2, newEF: 2.5, newInterval: 6 });
    expect(calculateSM2(2, 2, 2.5, 6)).toEqual({ newRepetition: 3, newEF: 2.5, newInterval: 15 });
  });

  it('resets a failed card to one day and lowers easiness', () => {
    const result = calculateSM2(0, 3, 2.5, 15);
    expect(result.newRepetition).toBe(0);
    expect(result.newInterval).toBe(1);
    expect(result.newEF).toBeCloseTo(2.18, 5);
  });

  it('never lowers easiness below 1.3', () => {
    expect(calculateSM2(0, 0, 1.3, 1).newEF).toBe(1.3);
  });
});
