import { describe, expect, it } from 'vitest';
import { FLASHCARDS_PREVIEW_CARDS, FLASHCARDS_COMPARISON_SOURCES } from '../featureFlashcardsContent';

describe('public flashcard example data boundary', () => {
  it('provides stable unique IDs that cannot be mistaken for persisted UUIDs', () => {
    const ids = FLASHCARDS_PREVIEW_CARDS.map(card => card.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^preview-[a-z-]+$/);
  });

  it('contains vocabulary labels but no learner identifiers or mastery records', () => {
    expect(new Set(FLASHCARDS_PREVIEW_CARDS.map(card => card.cefrLevel))).toEqual(new Set(['B2', 'C1']));
    for (const card of FLASHCARDS_PREVIEW_CARDS) {
      expect(Object.keys(card).sort()).toEqual(['backText', 'cefrLevel', 'frontExample', 'frontText', 'id']);
    }
  });

  it('points competitor sources only at their official HTTPS origins', () => {
    expect(FLASHCARDS_COMPARISON_SOURCES.map(source => new URL(source.url).origin)).toEqual([
      'https://docs.ankiweb.net',
      'https://quizlet.com',
    ]);
    for (const source of FLASHCARDS_COMPARISON_SOURCES) expect(new URL(source.url).protocol).toBe('https:');
  });
});