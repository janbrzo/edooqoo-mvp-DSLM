import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FLASHCARDS_SEO } from '../flashcardsSeo';
import { FEATURE_FLASHCARDS_SEO } from '../featureFlashcardsSeo';
import {
  FLASHCARDS_CARD_ANATOMY,
  FLASHCARDS_LINK_DAYS,
  FLASHCARDS_LINK_VS_ACCOUNT,
  FLASHCARDS_MAX_SENDS,
  FLASHCARDS_PAGE_FAQS,
  FLASHCARDS_PAGE_STEPS,
  FLASHCARDS_RELATED_LINKS,
} from '../flashcardsPageContent';
import { PUBLIC_FLASHCARD_MAX_TERMS, PUBLIC_FLASHCARD_MAX_TERM_LENGTH } from '../../../supabase/functions/_shared/publicFlashcards';

const read = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8');
const copy = JSON.stringify([FLASHCARDS_PAGE_STEPS, FLASHCARDS_CARD_ANATOMY, FLASHCARDS_LINK_VS_ACCOUNT, FLASHCARDS_PAGE_FAQS, FLASHCARDS_RELATED_LINKS]);

describe('/flashcards page content contract', () => {
  it('keeps the title under 60 and the description under 160 characters, distinct from the feature page', () => {
    expect(FLASHCARDS_SEO.title.length).toBeLessThanOrEqual(60);
    expect(FLASHCARDS_SEO.description.length).toBeLessThanOrEqual(160);
    expect(FLASHCARDS_SEO.path).toBe('/flashcards');
    expect(FLASHCARDS_SEO.title).not.toBe(FEATURE_FLASHCARDS_SEO.title);
    expect(FLASHCARDS_SEO.description).not.toBe(FEATURE_FLASHCARDS_SEO.description);
  });

  it('states the same limits the server enforces', () => {
    const edge = read('supabase/functions/public-flashcards/index.ts');
    expect(edge).toContain(`SET_TTL_MS = ${FLASHCARDS_LINK_DAYS} * 24 * 60 * 60 * 1000`);
    expect(edge).toContain(`MAX_SENDS_PER_SET = ${FLASHCARDS_MAX_SENDS}`);
    const limits = FLASHCARDS_PAGE_FAQS.find(faq => faq.id === 'limits')?.answer ?? '';
    expect(limits).toContain(`${PUBLIC_FLASHCARD_MAX_TERMS} words`);
    expect(limits).toContain(`${PUBLIC_FLASHCARD_MAX_TERM_LENGTH} characters`);
    expect(FLASHCARDS_PAGE_STEPS[0].description).toContain(`up to ${PUBLIC_FLASHCARD_MAX_TERMS} `);
  });

  it('names only the two real ratings and never promises tutor-visible progress on the free link', () => {
    expect(copy).not.toMatch(/\b(Hard|Easy|Good)\b/);
    expect(copy).toContain('Again or I Know This');
    const progress = FLASHCARDS_PAGE_FAQS.find(faq => faq.id === 'progress')?.answer ?? '';
    expect(progress).toMatch(/^Not with the free link/);
    expect(FLASHCARDS_LINK_VS_ACCOUNT.find(row => row.aspect === 'Review progress')?.link).toContain('You do not see it');
  });

  it('uses no em dashes, time-saving numbers or guarantees', () => {
    expect(copy + JSON.stringify(FLASHCARDS_SEO)).not.toMatch(/\u2014|guarantee|\d+\s?(x|%)\s|hours? saved/i);
  });

  it('links to the account workflow, the reference guide and the placement send page', () => {
    expect(FLASHCARDS_RELATED_LINKS.map(item => item.href)).toEqual([
      '/features/flashcards',
      '/spaced-repetition-flashcards-esl.html',
      '/placement-test',
    ]);
  });

  it('is routed before the token routes in the app', () => {
    expect(read('src/App.tsx')).toContain('<Route path="/flashcards" element={<FlashcardsPage />} />');
  });
});
