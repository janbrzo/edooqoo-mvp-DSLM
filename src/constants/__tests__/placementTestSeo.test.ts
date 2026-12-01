import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PLACEMENT_TEST_JSON_LD, PLACEMENT_TEST_RELATED_LINKS, PLACEMENT_TEST_SEO } from '../placementTestSeo';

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
});
