// Copy for the no-account /flashcards page. Limits mirror the public-flashcards Edge Function
// (12 terms, 60 characters, 30-day link, 3 sends) and are checked by flashcardsPageContent.test.ts.
export const FLASHCARDS_LINK_DAYS = 30;
export const FLASHCARDS_MAX_SENDS = 3;

export const FLASHCARDS_PAGE_STEPS = [
  {
    step: '1',
    title: 'Paste the words from your lesson',
    description:
      'Type or paste up to 12 English words or phrases, separated by commas or semicolons. Phrasal verbs and short collocations work too.',
  },
  {
    step: '2',
    title: 'Check the set in the preview',
    description:
      'Each card gets a plain definition, an example sentence and a CEFR label for the vocabulary. Click through the cards exactly as your student will.',
  },
  {
    step: '3',
    title: 'Share the study link',
    description:
      'The link is copied as soon as the set is ready. Paste it into a chat, open WhatsApp, or send it by email with your name on it.',
  },
] as const;

export const FLASHCARDS_CARD_ANATOMY = [
  {
    id: 'term',
    title: 'Your word, unchanged',
    description: 'The front of the card is always the exact word or phrase you entered. The generator never swaps it for a synonym.',
  },
  {
    id: 'definition',
    title: 'A short definition',
    description: 'One plain English sentence on the back, written for an adult learner rather than copied from a school dictionary.',
  },
  {
    id: 'example',
    title: 'An example sentence',
    description: 'The word in a realistic adult context, shown on the front so the student recalls the meaning from use.',
  },
  {
    id: 'level',
    title: 'A CEFR label',
    description: 'An estimate of how advanced the vocabulary is (A1-C2). It describes the word, not your student.',
  },
] as const;

export const FLASHCARDS_LINK_VS_ACCOUNT = [
  {
    aspect: 'Where the set lives',
    link: `Behind one study link that works for ${FLASHCARDS_LINK_DAYS} days.`,
    account: 'In the student profile, next to the lessons the words came from.',
  },
  {
    aspect: 'Changing a card',
    link: 'Change the words and generate a new set.',
    account: 'Edit any term, meaning or example before you share, or add a translation.',
  },
  {
    aspect: 'Practice direction',
    link: 'English term first, definition on the back.',
    account: 'One direction or both, chosen per set.',
  },
  {
    aspect: 'Review progress',
    link: 'Kept in the student’s browser. You do not see it.',
    account: 'Recorded per card, so you can check retention before the next lesson.',
  },
  {
    aspect: 'Where the words come from',
    link: 'The list you paste here.',
    account: 'Your own entries or the vocabulary of a worksheet you taught.',
  },
] as const;

export const FLASHCARDS_PAGE_FAQS = [
  {
    id: 'account',
    question: 'Can I make flashcards for a student without an account?',
    answer:
      'Yes. Paste the vocabulary into the box at the top of this page and select Generate flashcard set. You get a study link straight away, and your student opens it without signing up.',
  },
  {
    id: 'limits',
    question: 'How many words can one set have?',
    answer:
      'Up to 12 words or phrases per set, each up to 60 characters. Entries that are not English or are too unclear to define are left out, and the page tells you which ones.',
  },
  {
    id: 'study',
    question: 'How does my student practise?',
    answer:
      'The student opens the link on a phone or laptop, reads the word and example, reveals the definition and marks the card Again or I Know This. Each rating shows when the card would return under SM-2 spaced repetition. Progress stays in that browser, so the same link on the same device continues where they stopped.',
  },
  {
    id: 'expiry',
    question: 'How long does the link work?',
    answer: `The study link works for ${FLASHCARDS_LINK_DAYS} days. After that, generate a new set from the same words. A set can be emailed from this page up to ${FLASHCARDS_MAX_SENDS} times; copying the link has no limit.`,
  },
  {
    id: 'progress',
    question: 'Can I see which cards my student got wrong?',
    answer:
      'Not with the free link: practice is stored only in the student’s browser. Sets created in a tutor account record each review, so you can look at retention before the next lesson.',
  },
  {
    id: 'quality',
    question: 'Who writes the definitions and examples?',
    answer:
      'An AI model writes the definition, the example sentence and the CEFR estimate for each word you enter. Click through the set in the preview before sharing it, and regenerate with different wording if a card does not fit your lesson.',
  },
  {
    id: 'email',
    question: 'What happens to the email addresses I enter?',
    answer:
      'Only if you choose Send to student. Your student’s address is used to deliver the study link and yours to send you a copy of it; they are used only for these two messages. You can skip email entirely by copying the link and sharing it yourself.',
  },
] as const;

export const FLASHCARDS_RELATED_LINKS = [
  {
    href: '/features/flashcards',
    label: 'Flashcards in your tutor account',
    note: 'Editable sets, practice in both directions and review history per card.',
    spa: true,
  },
  {
    href: '/spaced-repetition-flashcards-esl.html',
    label: 'Guide: spaced repetition flashcards for ESL',
    note: 'How SM-2 scheduling works and how to use review history in a 1:1 lesson.',
    spa: false,
  },
  {
    href: '/placement-test',
    label: 'Free English placement test for tutors',
    note: 'Send an adaptive test before lesson one, also without an account.',
    spa: true,
  },
] as const;
