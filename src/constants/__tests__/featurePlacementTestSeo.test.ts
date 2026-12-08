import { describe, expect, it } from 'vitest';
import { FEATURE_PLACEMENT_TEST_JSON_LD, FEATURE_PLACEMENT_TEST_SEO } from '../featurePlacementTestSeo';
import { PLACEMENT_TEST_JSON_LD, PLACEMENT_TEST_SEO } from '../placementTestSeo';

describe('account Placement Test metadata contract', () => {
  it('fits the full title and description limits', () => {
    expect(FEATURE_PLACEMENT_TEST_SEO.title.length).toBeLessThan(60);
    expect(FEATURE_PLACEMENT_TEST_SEO.description.length).toBeLessThan(160);
  });

  it('owns the account route independently of the public send tool', () => {
    expect(FEATURE_PLACEMENT_TEST_SEO.path).toBe('/features/placement-test');
    expect(FEATURE_PLACEMENT_TEST_SEO.path).not.toBe(PLACEMENT_TEST_SEO.path);
    expect(FEATURE_PLACEMENT_TEST_SEO.title).not.toBe(PLACEMENT_TEST_SEO.title);
    expect(FEATURE_PLACEMENT_TEST_SEO.description).not.toBe(PLACEMENT_TEST_SEO.description);
  });

  it('uses self-referencing canonical-domain entity IDs and ordered breadcrumbs', () => {
    const url = 'https://edooqoo.com/features/placement-test';
    const [breadcrumb, application] = FEATURE_PLACEMENT_TEST_JSON_LD;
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
    const publicIds = PLACEMENT_TEST_JSON_LD.map(node => node['@id']);
    for (const node of FEATURE_PLACEMENT_TEST_JSON_LD) {
      expect(publicIds).not.toContain(node['@id']);
    }
  });

  it('does not invent FAQ rich results, reviews or separate feature pricing', () => {
    expect(FEATURE_PLACEMENT_TEST_JSON_LD.map(node => node['@type'])).toEqual(['BreadcrumbList', 'SoftwareApplication']);
    for (const node of FEATURE_PLACEMENT_TEST_JSON_LD) {
      expect(node).not.toHaveProperty('aggregateRating');
      expect(node).not.toHaveProperty('review');
      expect(node).not.toHaveProperty('offers');
    }
  });
});