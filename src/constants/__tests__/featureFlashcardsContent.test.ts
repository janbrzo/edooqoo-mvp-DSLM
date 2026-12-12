import { describe, expect, it } from 'vitest';
import {
  ACCOUNT_FLASHCARDS_COMPARISON,
  ACCOUNT_FLASHCARDS_WORKFLOW,
  FLASHCARDS_PREVIEW_CARDS,
  FLASHCARDS_COMPARISON_SOURCES,
} from '../featureFlashcardsContent';

const accountCopy = [
  ...ACCOUNT_FLASHCARDS_WORKFLOW.flatMap(step => [step.title, step.description]),
  ...ACCOUNT_FLASHCARDS_COMPARISON.flatMap(row => [row.aspect, row.account, row.anki, row.quizlet, row.notebook]),
].join(' ');

describe('account flashcards workflow and comparison content', () => {
  it('describes four consecutive steps that end with the teacher deciding', () => {
    expect(ACCOUNT_FLASHCARDS_WORKFLOW.map(step => step.number)).toEqual([1, 2, 3, 4]);
    expect(ACCOUNT_FLASHCARDS_WORKFLOW[3].description).toMatch(/decide what to revisit/);
  });

  it('fills every comparison cell and gives each alternative a fair use case', () => {
    for (const row of ACCOUNT_FLASHCARDS_COMPARISON) {
      for (const value of [row.aspect, row.account, row.anki, row.quizlet, row.notebook]) expect(value.trim().length).toBeGreaterThan(8);
    }
    const fit = ACCOUNT_FLASHCARDS_COMPARISON.find(row => row.aspect === 'A good fit when');
    expect(fit?.anki).toBeTruthy();
    expect(fit?.quizlet).toBeTruthy();
    expect(fit?.notebook).toBeTruthy();
  });

  it('never names a rating scale the study session does not offer', () => {
    expect(accountCopy).not.toMatch(/\b(Hard|Good|Easy)\b/);
    expect(accountCopy).not.toMatch(/four (ratings|buttons|choices)/i);
  });

  it('makes no time-saving, guarantee, ranking or one-click claims', () => {
    expect(accountCopy).not.toMatch(/\b\d+\s*(seconds?|minutes?|min|hours?|%)/i);
    expect(accountCopy).not.toMatch(/guarantee|one[- ]click|automatic(ally)?|better than|best|\u2014/i);
  });
});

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