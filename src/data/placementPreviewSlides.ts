import { BANK2_NEW_QUESTIONS } from '@/data/welcomeTestBank2';
import { ALL_WELCOME_TEST_QUESTIONS } from '@/data/welcomeTestQuestions';
import type { WelcomeTestQuestionDef } from '@/types/welcomeTest';

export type PlacementPreviewSlideKind = 'choice' | 'listening' | 'speaking' | 'preference';

export interface PlacementPreviewSlide {
  id: string;
  questionId: string;
  kind: PlacementPreviewSlideKind;
  skillLabel: string;
  cefrBadge: string;
  prompt: string;
  passage?: string;
  options?: string[];
  correctAnswer?: string;
  audioUrl?: string;
  audioTranscript?: string;
  maxRecordingSeconds?: number;
  teacherNote: string;
}

const BANK_BY_ID = new Map<string, WelcomeTestQuestionDef>(
  [...ALL_WELCOME_TEST_QUESTIONS, ...BANK2_NEW_QUESTIONS].map((q) => [q.id, q]),
);

function requireQuestion(id: string): WelcomeTestQuestionDef {
  const item = BANK_BY_ID.get(id);
  if (!item) throw new Error(`Missing placement preview question: ${id}`);
  return item;
}

function firstAnswer(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function splitQuotedPassage(text: string): { prompt: string; passage?: string } {
  const parts = text.split('\n\n').map((part) => part.trim()).filter(Boolean);
  if (parts.length >= 3) {
    return {
      passage: parts[1].replace(/^"|"$/g, ''),
      prompt: parts.slice(2).join(' '),
    };
  }
  return { prompt: text };
}

const qGrammar = requireQuestion('wt_q62');
const qVocab = requireQuestion('wt_q66');
const qReading = requireQuestion('wt_q69');
const qListening = requireQuestion('wt_q72');
const qSpeaking = requireQuestion('wt_q36s');
const qProfile = requireQuestion('wt_q42');
const readingSplit = splitQuotedPassage(qReading.question_text);

export const PLACEMENT_PREVIEW_SLIDES: PlacementPreviewSlide[] = [
  {
    id: 'grammar',
    questionId: qGrammar.id,
    kind: 'choice',
    skillLabel: 'Grammar',
    cefrBadge: qGrammar.cefr ?? 'C1',
    prompt: qGrammar.question_text,
    options: qGrammar.options ?? [],
    correctAnswer: firstAnswer(qGrammar.correct_answer),
    teacherNote: 'Adaptive routing serves C1 mixed conditionals only after a learner clears B1 and B2 checkpoints.',
  },
  {
    id: 'vocabulary',
    questionId: qVocab.id,
    kind: 'choice',
    skillLabel: 'Vocabulary',
    cefrBadge: qVocab.cefr ?? 'C1',
    prompt: qVocab.question_text,
    options: qVocab.options ?? [],
    correctAnswer: firstAnswer(qVocab.correct_answer),
    teacherNote: 'Tests precision in adult workplace register rather than school-textbook word lists.',
  },
  {
    id: 'reading',
    questionId: qReading.id,
    kind: 'choice',
    skillLabel: 'Reading',
    cefrBadge: qReading.cefr ?? 'B1',
    passage: readingSplit.passage,
    prompt: readingSplit.prompt,
    options: qReading.options ?? [],
    correctAnswer: firstAnswer(qReading.correct_answer),
    teacherNote: 'Checks whether the student reads practical workplace emails for actionable details and offers.',
  },
  {
    id: 'listening',
    questionId: qListening.id,
    kind: 'listening',
    skillLabel: 'Listening',
    cefrBadge: qListening.cefr ?? 'B2',
    prompt: qListening.question_text,
    options: qListening.options ?? [],
    correctAnswer: firstAnswer(qListening.correct_answer),
    audioUrl: qListening.audio_url,
    audioTranscript: qListening.audio_transcript,
    teacherNote: 'Real audio clips test listening comprehension across workplace and career decisions.',
  },
  {
    id: 'speaking',
    questionId: qSpeaking.id,
    kind: 'speaking',
    skillLabel: 'Speaking',
    cefrBadge: `Audio · ${qSpeaking.max_recording_seconds ?? 45}s`,
    prompt: qSpeaking.question_text,
    maxRecordingSeconds: qSpeaking.max_recording_seconds ?? 45,
    teacherNote: 'Students record directly in the browser; AI evaluates fluency, clarity, and pragmatic tone for your report.',
  },
  {
    id: 'profile',
    questionId: qProfile.id,
    kind: 'preference',
    skillLabel: 'Profile',
    cefrBadge: 'Coaching style',
    prompt: qProfile.question_text,
    options: qProfile.options ?? [],
    teacherNote: 'Captures correction preferences, speaking anxiety, and goals so lesson 1 matches how the student learns.',
  },
];