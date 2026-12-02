// Single source of truth for /placement-test head metadata, structured data and related links.
// The title stays under 60 characters and the description under 160 (see mem://seo/per-route-metadata-pattern).
const BASE_URL = 'https://edooqoo.com';
const PAGE_URL = `${BASE_URL}/placement-test`;

export const PLACEMENT_TEST_SEO = {
  title: 'Free English Placement Test for Tutors (CEFR A1-C2) | Edooqoo',
  description:
    'Send a free adaptive English placement test to an adult 1:1 student, no account needed. Grammar, vocabulary, reading, listening, speaking and a CEFR report.',
  path: '/placement-test',
} as const;

export const PLACEMENT_TEST_JSON_LD: Record<string, unknown>[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Edooqoo', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'English Placement Test', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${PAGE_URL}#placement-test`,
    name: 'Edooqoo Placement Test',
    alternateName: ['Edooqoo Adaptive English Placement Test', 'Edooqoo Welcome Test'],
    url: PAGE_URL,
    description:
      'Adaptive English placement test of 63 to 72 questions that a private tutor sends to an adult 1:1 student. It covers grammar, vocabulary, reading, listening, writing and speaking and gives a suggested CEFR starting point (A1-C2) for teacher review. It is not an official certificate.',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    inLanguage: 'en',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: [
      'Adaptive questions across CEFR A1-C2',
      'Audio listening tasks and recorded speaking',
      'Teacher report with separate results per skill',
      'Three lesson proposals and a learning path generated on request',
      'Invitation link sent without a teacher account',
    ],
    audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
    publisher: { '@id': `${BASE_URL}/#organization` },
    isPartOf: { '@id': `${BASE_URL}/#software` },
  },
];

export const PLACEMENT_TEST_RELATED_LINKS = [
  {
    href: '/english-placement-test-for-private-tutors.html',
    label: 'Reference: English placement test for private tutors',
    note: 'What the diagnostic measures, what evidence it stores and where teacher review happens.',
    spa: false,
  },
  {
    href: '/features/placement-test',
    label: 'Placement Test in your tutor account',
    note: 'How results become the student profile, the DSLM baseline and the learning path.',
    spa: true,
  },
  {
    href: '/cefr-assessment',
    label: 'CEFR assessment hub for 1:1 tutors',
    note: 'How to place an adult learner per skill and turn the result into lesson objectives.',
    spa: true,
  },
  {
    href: '/tools/cefr-level-test',
    label: 'Quick CEFR level check (browser only)',
    note: 'A short anonymous self-check for learners. It is separate from the teacher-issued placement test.',
    spa: true,
  },
] as const;
