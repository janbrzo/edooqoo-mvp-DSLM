// Presentation-only examples, not learner records or production review state.
export interface AccountFlashcardWorkflowStep {
  number: number;
  title: string;
  description: string;
}

export const ACCOUNT_FLASHCARDS_WORKFLOW: readonly AccountFlashcardWorkflowStep[] = [
  {
    number: 1,
    title: 'Choose vocabulary from your lesson',
    description:
      'Create a set from worksheet vocabulary or enter your own terms. Keep the words and phrases relevant to your adult learner\'s work and goals.',
  },
  {
    number: 2,
    title: 'Review and edit the cards',
    description:
      'Check each term, definition or translation and example sentence before sharing. Choose whether the student practises in one direction or both.',
  },
  {
    number: 3,
    title: 'Share the set with your student',
    description:
      'Send the set\'s study link or use Student Hub access. Your student reveals each answer and rates their recall during practice between lessons.',
  },
  {
    number: 4,
    title: 'Review retention before the next lesson',
    description:
      'SM-2 schedules the next review from each card\'s history and rating. Use the recorded review progress as vocabulary context, then decide what to revisit in class.',
  },
];

export interface FlashcardPreviewExample {
  id: string;
  frontText: string;
  frontExample: string;
  backText: string;
  cefrLevel: 'B2' | 'C1';
}

export const FLASHCARDS_PREVIEW_CONTEXT = {
  title: 'Client meetings and project decisions',
  label: 'Example vocabulary set',
  notice: 'Illustrative practice only. Reviews here do not save student progress.',
} as const;

// CEFR labels describe the example vocabulary, never a learner's proficiency.
export const FLASHCARDS_PREVIEW_CARDS: readonly FlashcardPreviewExample[] = [
  {
    id: 'preview-elaborate',
    frontText: 'elaborate on',
    frontExample: 'Could you elaborate on the risks before we approve the proposal?',
    backText: 'Explain something in more detail.',
    cefrLevel: 'B2',
  },
  {
    id: 'preview-trade-off',
    frontText: 'trade-off',
    frontExample: 'The trade-off is a faster launch with fewer features.',
    backText: 'A balance between two things when gaining one means giving up some of the other.',
    cefrLevel: 'C1',
  },
  {
    id: 'preview-follow-up',
    frontText: 'follow up on',
    frontExample: 'I will follow up on the delivery date with our supplier.',
    backText: 'Take further action to check progress or get more information.',
    cefrLevel: 'B2',
  },
  {
    id: 'preview-contingency',
    frontText: 'contingency plan',
    frontExample: 'We need a contingency plan in case the client delays approval.',
    backText: 'An alternative plan for a possible problem or unexpected situation.',
    cefrLevel: 'C1',
  },
];

export interface AccountFlashcardComparisonRow {
  aspect: string;
  account: string;
  anki: string;
  quizlet: string;
  notebook: string;
}

// Fit-based choices, not a feature-absence checklist or a scheduler ranking.
export const ACCOUNT_FLASHCARDS_COMPARISON: readonly AccountFlashcardComparisonRow[] = [
  {
    aspect: 'Starting point',
    account: 'Build a student set from worksheet vocabulary or manual entries in your tutor account.',
    anki: 'Build or import decks in a dedicated flashcard workflow.',
    quizlet: 'Use a separate study-set workflow for your vocabulary.',
    notebook: 'Write terms and meanings alongside your lesson notes.',
  },
  {
    aspect: 'Between-lesson practice',
    account: 'Share a study link with optional practice in both directions.',
    anki: 'Organise review around your chosen decks and study settings.',
    quizlet: 'Organise practice around the study sets you choose.',
    notebook: 'Cover the meanings and recall them, then check your notes.',
  },
  {
    aspect: 'Review routine',
    account: 'Per-card SM-2 scheduling uses previous reviews and recall ratings.',
    anki: 'Choose and configure the review workflow in Anki.',
    quizlet: 'Choose the study workflow available for your account.',
    notebook: 'Decide which terms to revisit and when.',
  },
  {
    aspect: 'Lesson preparation',
    account: 'Return to student-specific sets and review progress in the same tutor workspace.',
    anki: 'Bring relevant deck observations into your lesson notes.',
    quizlet: 'Bring relevant study-set observations into your lesson notes.',
    notebook: 'Use annotations and your learner\'s feedback to plan follow-up practice.',
  },
  {
    aspect: 'A good fit when',
    account: 'You want lesson vocabulary and student review history together in your tutor workflow.',
    anki: 'You want a dedicated deck-based review workflow with configurable study settings.',
    quizlet: 'You prefer a separate study-set workflow alongside your lesson preparation.',
    notebook: 'You prefer handwritten, offline practice and a review routine you manage yourself.',
  },
];

export const FLASHCARDS_COMPARISON_SOURCES = [
  { name: 'Anki documentation', url: 'https://docs.ankiweb.net/' },
  { name: 'Quizlet flashcards', url: 'https://quizlet.com/features/flashcards' },
] as const;