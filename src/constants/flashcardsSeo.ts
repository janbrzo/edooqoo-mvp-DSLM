// Single source of truth for /flashcards head metadata.
// The no-account generator owns "make flashcards now" intent; /features/flashcards owns the account workflow.
export const FLASHCARDS_SEO = {
  title: 'Free Flashcard Maker for English Tutors | Edooqoo',
  description:
    'Paste lesson vocabulary and get English flashcards with definitions, example sentences and a CEFR level. Share a study link with your student, no account.',
  path: '/flashcards',
} as const;
