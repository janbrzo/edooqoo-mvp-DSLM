// Account-workflow metadata stays separate from the no-account /placement-test tool.
const BASE_URL = 'https://edooqoo.com';
const PAGE_URL = `${BASE_URL}/features/placement-test`;

export const FEATURE_PLACEMENT_TEST_SEO = {
  title: 'Placement Test in Tutor Account: Baseline & Prep | Edooqoo',
  description:
    'Use the English Placement Test in your tutor account to review adult learner profiles and DSLM skill baselines. Plan your first lesson from the results.',
  path: '/features/placement-test',
} as const;

export const FEATURE_PLACEMENT_TEST_JSON_LD: Record<string, unknown>[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Edooqoo', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Placement Test in Tutor Account', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${PAGE_URL}#feature`,
    name: 'Edooqoo Placement Test in Tutor Account',
    url: PAGE_URL,
    description:
      'A tutor-account workflow for reviewing an adult learner\'s adaptive English Placement Test of 63 to 72 questions. Results provide a learning profile and baseline skill context for DSLM and teacher-reviewed lesson preparation. This diagnostic is not an official certificate.',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    inLanguage: 'en',
    featureList: [
      'Student test link from the tutor dashboard',
      'Multi-skill diagnostic with listening and recorded speaking tasks',
      'AI analysis and learning profile for teacher review',
      'Baseline skill context for DSLM and future lesson suggestions',
    ],
    audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
    publisher: { '@id': `${BASE_URL}/#organization` },
    isPartOf: { '@id': `${BASE_URL}/#software` },
  },
];