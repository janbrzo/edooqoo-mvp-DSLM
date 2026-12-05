import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PLACEMENT_TEST_JSON_LD, PLACEMENT_TEST_RELATED_LINKS, PLACEMENT_TEST_SEO } from '../placementTestSeo';
import { PLACEMENT_TEST_ALTERNATIVES } from '../placementTestPageContent';
import { sectionsFor } from '@/lib/welcomeTest/flow';
import { WELCOME_TEST_BANK_SIZES } from '../../../supabase/functions/_shared/welcomeTestBank';

const read = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8');

describe('/placement-test SEO contract', () => {
  it('keeps the title under 60 and the description under 160 characters', () => {
    expect(PLACEMENT_TEST_SEO.title.replace(' | Edooqoo', '').length).toBeLessThanOrEqual(60);
    expect(PLACEMENT_TEST_SEO.description.length).toBeLessThanOrEqual(160);
    expect(PLACEMENT_TEST_SEO.title).toMatch(/placement test/i);
  });

  it('is registered in the sitemap, the prerender manifest and the content registry', () => {
    expect(read('public/sitemap.xml')).toContain('<loc>https://edooqoo.com/placement-test</loc>');
    expect(read('scripts/seo/seo-route-manifest.mjs')).toContain("'/placement-test',");
    expect(read('scripts/seo/content-registry.mjs')).toContain("'/placement-test',");
  });

  it('describes a free web application without FAQ or review markup', () => {
    const types = PLACEMENT_TEST_JSON_LD.map((node) => node['@type']);
    expect(types).toEqual(['BreadcrumbList', 'WebApplication']);
    const app = PLACEMENT_TEST_JSON_LD[1] as { offers: { price: string }; alternateName: string[] };
    expect(app.offers.price).toBe('0');
    expect(app.alternateName).toContain('Edooqoo Welcome Test');
    expect(JSON.stringify(PLACEMENT_TEST_JSON_LD)).not.toMatch(/AggregateRating|Review|FAQPage/);
  });

  it('links only to indexable owners of neighbouring intents', () => {
    expect(PLACEMENT_TEST_RELATED_LINKS.map((item) => item.href)).toEqual([
      '/english-placement-test-for-private-tutors.html',
      '/features/placement-test',
      '/cefr-assessment',
      '/tools/cefr-level-test',
    ]);
  });

  it('states the question range the adaptive test really shows (63 before adaptive blocks, 72 in the full bank)', () => {
    const shownAtStart = sectionsFor(2, 'A', {}).reduce((sum, section) => sum + section.questions.length, 0);
    expect(shownAtStart).toBe(63);
    expect(WELCOME_TEST_BANK_SIZES[2]).toBe(72);
    expect(JSON.stringify(PLACEMENT_TEST_JSON_LD)).toContain('63 to 72 questions');
    expect(read('src/pages/PlacementTestPage.tsx')).toContain('Adaptive 63-72 questions');
    for (const file of ['src/pages/features/FeaturePlacementTest.tsx', 'src/pages/HowItWorks.tsx', 'scripts/seo/generate-ai-resources.mjs']) {
      expect(read(file)).not.toMatch(/65 to 72|65-72|about 65 questions/);
    }
  });
  it('cites an official source for every named test and never presents Edooqoo as a certificate', () => {
    const official = ['www.efset.org', 'www.cambridgeenglish.org', 'englishtest.duolingo.com'];
    const named = PLACEMENT_TEST_ALTERNATIVES.filter((test) => test.source !== null);
    expect(named.map((test) => new URL(test.source!.href).host)).toEqual(official);
    expect(named.every((test) => test.source!.href.startsWith('https://'))).toBe(true);
    const own = PLACEMENT_TEST_ALTERNATIVES.filter((test) => test.source === null);
    expect(own.map((test) => test.id)).toEqual(['edooqoo']);
    expect(own[0].outcome).toContain('Not a certificate');
    expect(own[0].format).toContain('63-72');
  });
});
