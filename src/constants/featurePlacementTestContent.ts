// Account-workflow copy for /features/placement-test. The no-account tool copy lives in placementTestPageContent.ts.

export interface AccountPlacementWorkflowStep {
  number: number;
  title: string;
  description: string;
}

export const ACCOUNT_PLACEMENT_WORKFLOW: readonly AccountPlacementWorkflowStep[] = [
  {
    number: 1,
    title: 'Send the test from your account',
    description:
      'Add your new student and share their personal test link. They open it on a phone, tablet or computer and do not need to create an account.',
  },
  {
    number: 2,
    title: 'Your student completes the diagnostic',
    description:
      'The adaptive test has 63 to 72 questions across grammar, vocabulary, reading, listening, writing and recorded speaking, plus the goals and preferences that shape your lessons.',
  },
  {
    number: 3,
    title: 'You review the analysis',
    description:
      'Closed answers are scored by key, and writing and speaking are assessed by AI. You see per-skill results, a summary and a suggested CEFR starting point, which stays a suggestion for your judgement.',
  },
  {
    number: 4,
    title: 'You plan lesson one from the baseline',
    description:
      'The results become the starting point of the student profile: goals, a skill baseline for DSLM and lesson suggestions. A suggestion pre-fills the worksheet form, and you decide what to generate.',
  },
];

export interface AccountPlacementComparisonRow {
  aspect: string;
  levelCall: string;
  documentTest: string;
  account: string;
}

export const ACCOUNT_PLACEMENT_COMPARISON: readonly AccountPlacementComparisonRow[] = [
  {
    aspect: 'Your time',
    levelCall: 'You run the conversation live, then write up your notes.',
    documentTest: 'You send the file, wait for it to come back and mark it by hand.',
    account: 'Your student completes the test on their own. You review the finished results.',
  },
  {
    aspect: 'Skills covered',
    levelCall: 'Mostly speaking and listening, depending on what comes up.',
    documentTest: 'Usually grammar, vocabulary and reading. No recorded speaking.',
    account: 'Grammar, vocabulary, reading, listening, writing and recorded speaking in one sitting.',
  },
  {
    aspect: 'How the level is decided',
    levelCall: 'Your impression during the call.',
    documentTest: 'A score you total yourself.',
    account: 'Answers scored by key, writing and speaking assessed by AI, and a suggested CEFR starting point that you review.',
  },
  {
    aspect: 'Where the result lives',
    levelCall: 'In your notes.',
    documentTest: 'In a file or an email attachment.',
    account: 'In the student profile, with per-skill results you can return to.',
  },
  {
    aspect: 'What happens next',
    levelCall: 'You plan lesson one from your notes.',
    documentTest: 'You plan lesson one from the marked test.',
    account: 'The results give you a skill baseline and lesson suggestions to review before lesson one.',
  },
  {
    aspect: 'A good fit when',
    levelCall: 'You want to meet the student and hear them speak freely.',
    documentTest: 'You need a quick written check that works offline.',
    account: 'You want evidence across skills before the first lesson.',
  },
];

export const ACCOUNT_PLACEMENT_PROFILE_EXAMPLE = {
  learner: 'Anna Chen',
  context: 'Product manager, needs English for client calls',
  level: 'C1',
  skills: [
    { skill: 'Grammar', score: 82, level: 'C1' },
    { skill: 'Vocabulary', score: 78, level: 'B2' },
    { skill: 'Reading', score: 88, level: 'C1' },
    { skill: 'Listening', score: 71, level: 'B2' },
    { skill: 'Speaking', score: 85, level: 'C1' },
  ],
  summary:
    'Strong overall profile with reading as the clearest strength. Listening is the weakest area and is worth early attention.',
  suggestions: [
    'Following fast-paced client calls',
    'Clarifying and checking details politely',
    'Summarising a meeting in writing',
  ],
} as const;
