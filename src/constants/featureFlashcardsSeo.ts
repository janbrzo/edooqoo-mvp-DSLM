// Product/signup metadata for the tutor-account flashcard workflow.
const BASE_URL = 'https://edooqoo.com';
const PAGE_URL = `${BASE_URL}/features/flashcards`;

export const FEATURE_FLASHCARDS_SEO = {
  title: 'English Flashcards for Adult Learners | Edooqoo',
  description:
    'Create English flashcards from lesson vocabulary, share sets with adult learners and track spaced-repetition reviews. Start a set in your tutor account.',
  path: '/features/flashcards',
} as const;

export const FEATURE_FLASHCARDS_JSON_LD: Record<string, unknown>[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Edooqoo', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'English Flashcards', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${PAGE_URL}#feature`,
    name: 'Edooqoo English Flashcards',
    url: PAGE_URL,
    description:
      'A tutor-account workflow for creating and editing vocabulary flashcard sets, sharing them with adult English learners and reviewing per-card spaced-repetition progress. Review ratings describe recall practice, not a certified CEFR level.',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    inLanguage: 'en',
    featureList: [
      'Flashcard sets from worksheet vocabulary or manual entry',
      'Editable terms, definitions or translations and example sentences',
      'Shared student practice with optional bidirectional cards',
      'Per-card SM-2 review scheduling and retention progress',
    ],
    audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
    publisher: { '@id': `${BASE_URL}/#organization` },
    isPartOf: { '@id': `${BASE_URL}/#software` },
  },
];