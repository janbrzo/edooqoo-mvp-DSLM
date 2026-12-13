import { describe, expect, it } from 'vitest';
import {
  parseFlashcardTerms,
  parseGeneratedFlashcards,
  PUBLIC_FLASHCARD_MAX_TERMS,
  sanitizeStoredFlashcards,
} from '../../../../supabase/functions/_shared/publicFlashcards';

describe('parseFlashcardTerms', () => {
  it('splits on commas, semicolons and line breaks and keeps the typed order', () => {
    expect(parseFlashcardTerms('contingency plan, trade-off; follow up on\nelaborate on').terms)
      .toEqual(['contingency plan', 'trade-off', 'follow up on', 'elaborate on']);
  });

  it('accepts a single word', () => {
    expect(parseFlashcardTerms('deadline').terms).toEqual(['deadline']);
  });

  it('drops empty entries, extra spaces, quotes and case-insensitive duplicates', () => {
    expect(parseFlashcardTerms(' , "Trade-off" ;; trade-off,  follow   up on. ,').terms).toEqual(['Trade-off', 'follow up on']);
  });

  it('counts entries that are too long instead of sending them', () => {
    const result = parseFlashcardTerms(`ok, ${'x'.repeat(61)}`);
    expect(result.terms).toEqual(['ok']);
    expect(result.tooLong).toBe(1);
  });

  it('keeps at most twelve terms and reports the rest', () => {
    const result = parseFlashcardTerms(Array.from({ length: 15 }, (_, i) => `word${i}`).join(','));
    expect(result.terms).toHaveLength(PUBLIC_FLASHCARD_MAX_TERMS);
    expect(result.overLimit).toBe(3);
  });

  it('returns no terms for separators only', () => {
    expect(parseFlashcardTerms(' ;, \n ').terms).toEqual([]);
  });
});

describe('parseGeneratedFlashcards', () => {
  const terms = ['trade-off', 'follow up on'];

  it('keeps the teacher term on the front and maps model text by index', () => {
    const cards = parseGeneratedFlashcards(JSON.stringify({ cards: [
      { index: 2, definition: 'take further action to check progress.', example: 'I will follow up on the invoice.', cefr_level: 'b2' },
      { index: 1, definition: 'A balance between two things.', example: 'Speed is a trade-off for detail.', cefr_level: 'C1' },
    ] }), terms);
    expect(cards.map(card => card.frontText)).toEqual(terms);
    expect(cards[0]).toEqual({ id: 'card-1', frontText: 'trade-off', frontExample: 'Speed is a trade-off for detail.', backText: 'A balance between two things.', cefrLevel: 'C1' });
    expect(cards[1].cefrLevel).toBe('B2');
    expect(cards[1].backText).toBe('Take further action to check progress.');
  });

  it('never invents a card for a skipped, repeated-back or out-of-range entry', () => {
    const cards = parseGeneratedFlashcards(JSON.stringify({ cards: [
      { index: 1, definition: 'Trade-off', example: '' },
      { index: 7, definition: 'Not requested.' },
      { index: 2, definition: '' },
    ] }), terms);
    expect(cards).toEqual([]);
  });

  it('removes em dashes and markup, and leaves an unknown level empty', () => {
    const [card] = parseGeneratedFlashcards(JSON.stringify({ cards: [
      { index: 1, definition: 'A balance \u2014 one gain means one loss <b>', example: null, cefr_level: 'Z9' },
    ] }), terms);
    expect(card.backText).toBe('A balance, one gain means one loss b');
    expect(card.frontExample).toBeNull();
    expect(card.cefrLevel).toBeNull();
  });

  it('returns no cards for malformed output', () => {
    expect(parseGeneratedFlashcards('I cannot help with that.', terms)).toEqual([]);
    expect(parseGeneratedFlashcards('[1,2]', terms)).toEqual([]);
  });
});

describe('sanitizeStoredFlashcards', () => {
  it('drops rows without a term or definition and bounds the set size', () => {
    const rows = [
      { id: 'card-1', frontText: 'deadline', backText: 'The latest time to finish something.', frontExample: 'The deadline is Friday.', cefrLevel: 'B1' },
      { id: 'x', frontText: '', backText: 'No term.' },
      { frontText: 'budget', backText: '' },
      ...Array.from({ length: 20 }, (_, i) => ({ frontText: `w${i}`, backText: 'Meaning.' })),
    ];
    const cards = sanitizeStoredFlashcards(rows);
    expect(cards[0]).toEqual(rows[0]);
    expect(cards.length).toBeLessThanOrEqual(PUBLIC_FLASHCARD_MAX_TERMS);
    expect(cards.every(card => card.frontText && card.backText)).toBe(true);
    expect(sanitizeStoredFlashcards('nope')).toEqual([]);
  });
});
