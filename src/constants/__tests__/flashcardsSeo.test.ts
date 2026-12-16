import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FLASHCARDS_JSON_LD, FLASHCARDS_SEO } from '../flashcardsSeo';
import { FEATURE_FLASHCARDS_JSON_LD } from '../featureFlashcardsSeo';
import { FLASHCARDS_LINK_DAYS } from '../flashcardsPageContent';
import { PUBLIC_FLASHCARD_MAX_TERMS } from '../../../supabase/functions/_shared/publicFlashcards';
import { getContentRegistry } from '../../../scripts/seo/content-registry.mjs';

const read = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8');

describe('/flashcards SEO registration', () => {
  it('is registered in the sitemap, the prerender manifest, the AI resources and the site navigation', () => {
    expect(read('public/sitemap.xml').split('<loc>https://edooqoo.com/flashcards</loc>').length).toBe(2);
    expect(read('scripts/seo/seo-route-manifest.mjs')).toContain("'/flashcards',");
    expect(read('scripts/seo/generate-ai-resources.mjs')).toContain("'/flashcards',");
    expect(read('index.html')).toContain('href="/flashcards"');
    expect(read('src/components/GlobalFooter.tsx')).toContain('to="/flashcards"');
    expect(read('src/pages/features/FeatureFlashcards.tsx')).toContain('to="/flashcards"');
  });

  it('is indexable in the content registry while token and shared study links stay out of the index', () => {
    const registry = getContentRegistry({ root: process.cwd() }) as { route: string; state: string; indexable: boolean }[];
    const page = registry.find(entry => entry.route === '/flashcards');
    expect(page?.state).toBe('keep');
    expect(page?.indexable).toBe(true);
    const source = read('scripts/seo/content-registry.mjs');
    const pattern = new RegExp(source.match(/\/\^\\\/flashcards[^\n]*?\/(?=,)/)![0].slice(1, -1));
    expect(pattern.test('/flashcards')).toBe(false);
    expect(pattern.test('/flashcards/shared/abc')).toBe(true);
    expect(pattern.test('/flashcards/some-token')).toBe(true);
    expect(read('public/robots.txt')).toContain('Disallow: /flashcards/');
    expect(read('public/robots.txt')).not.toMatch(/Disallow: \/flashcards\s*$/m);
  });

  it('describes one free web application with the limits the page states, without FAQ or review markup', () => {
    expect(FLASHCARDS_JSON_LD.map(node => node['@type'])).toEqual(['BreadcrumbList', 'WebApplication']);
    const app = FLASHCARDS_JSON_LD[1] as { url: string; offers: { price: string }; description: string };
    expect(app.url).toBe(`https://edooqoo.com${FLASHCARDS_SEO.path}`);
    expect(app.offers.price).toBe('0');
    expect(app.description).toContain(`up to ${PUBLIC_FLASHCARD_MAX_TERMS} words`);
    expect(app.description).toContain(`${FLASHCARDS_LINK_DAYS} days`);
    const json = JSON.stringify(FLASHCARDS_JSON_LD);
    expect(json).not.toMatch(/AggregateRating|Review"|FAQPage|\u2014|Hard|Easy/);
  });

  it('does not reuse the entity IDs of the account feature page', () => {
    const own = FLASHCARDS_JSON_LD.map(node => node['@id']);
    const feature = FEATURE_FLASHCARDS_JSON_LD.map(node => node['@id']);
    expect(own.filter(id => feature.includes(id))).toEqual([]);
  });
});
