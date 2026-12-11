import { describe, expect, it } from 'vitest';
import { FEATURE_FLASHCARDS_JSON_LD, FEATURE_FLASHCARDS_SEO } from '../featureFlashcardsSeo';
import { FEATURE_PLACEMENT_TEST_JSON_LD } from '../featurePlacementTestSeo';

describe('flashcards feature metadata contract', () => {
  it('fits the complete title and description budgets', () => {
    expect(FEATURE_FLASHCARDS_SEO.title.length).toBeLessThanOrEqual(60);
    expect(FEATURE_FLASHCARDS_SEO.description.length).toBeLessThanOrEqual(155);
  });

  it('owns the existing product route and canonical-domain entities', () => {
    const url = 'https://edooqoo.com/features/flashcards';
    expect(FEATURE_FLASHCARDS_SEO.path).toBe('/features/flashcards');
    const [breadcrumb, application] = FEATURE_FLASHCARDS_JSON_LD;
    expect(breadcrumb).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, item: 'https://edooqoo.com/' },
        { '@type': 'ListItem', position: 2, item: url },
      ],
    });
    expect(application).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${url}#feature`,
      url,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      publisher: { '@id': 'https://edooqoo.com/#organization' },
      isPartOf: { '@id': 'https://edooqoo.com/#software' },
    });
  });

  it('keeps entity identity separate from Placement Test', () => {
    const placementIds = FEATURE_PLACEMENT_TEST_JSON_LD.map(node => node['@id']);
    for (const node of FEATURE_FLASHCARDS_JSON_LD) {
      expect(placementIds).not.toContain(node['@id']);
    }
  });

  it('does not publish fabricated rich-result claims', () => {
    expect(FEATURE_FLASHCARDS_JSON_LD.map(node => node['@type'])).toEqual(['BreadcrumbList', 'SoftwareApplication']);
    for (const node of FEATURE_FLASHCARDS_JSON_LD) {
      expect(node).not.toHaveProperty('aggregateRating');
      expect(node).not.toHaveProperty('review');
      expect(node).not.toHaveProperty('offers');
    }
  });
});