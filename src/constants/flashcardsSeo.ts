// Single source of truth for /flashcards head metadata.
// The no-account generator owns "make flashcards now" intent; /features/flashcards owns the account workflow.
const BASE_URL = 'https://edooqoo.com';
const PAGE_URL = `${BASE_URL}/flashcards`;

export const FLASHCARDS_SEO = {
  title: 'Free Flashcard Maker for English Tutors | Edooqoo',
  description:
    'Paste lesson vocabulary and get English flashcards with definitions, example sentences and a CEFR level. Share a study link with your student, no account.',
  path: '/flashcards',
} as const;

// Breadcrumb and one free web application entity. No FAQPage, ratings or reviews:
// the visible FAQ stays plain content, and the account workflow entity lives on /features/flashcards.
export const FLASHCARDS_JSON_LD: Record<string, unknown>[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Edooqoo', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Free Flashcard Maker', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${PAGE_URL}#flashcard-maker`,
    name: 'Edooqoo Flashcard Maker',
    alternateName: ['Edooqoo Free Flashcard Maker for English Tutors'],
    url: PAGE_URL,
    description:
      'Free flashcard maker for private English tutors. A tutor pastes up to 12 words or phrases from a lesson and gets cards with a definition, an example sentence and a CEFR label for the vocabulary, then shares a study link that works for 30 days. The student practises in the browser without an account.',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    inLanguage: 'en',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: [
      'Up to 12 words or phrases per set',
      'Definition, example sentence and CEFR label for each card',
      'Study link that works for 30 days, no student account',
      'Two ratings (Again, I Know This) with SM-2 review intervals',
      'Optional email delivery to the student with a copy for the tutor',
    ],
    audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
    publisher: { '@id': `${BASE_URL}/#organization` },
    isPartOf: { '@id': `${BASE_URL}/#software` },
  },
];
