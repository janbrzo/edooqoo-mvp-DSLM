import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import type { PublicFlashcard } from '../../../supabase/functions/_shared/publicFlashcards';

// One contract for the browser and the Edge Function: parsing and limits are shared.
export {
  parseFlashcardTerms,
  PUBLIC_FLASHCARD_MAX_TERMS,
  PUBLIC_FLASHCARD_MAX_TERM_LENGTH,
  PUBLIC_FLASHCARD_TOKEN_PATTERN,
} from '../../../supabase/functions/_shared/publicFlashcards';
export type { PublicFlashcard, ParsedFlashcardTerms } from '../../../supabase/functions/_shared/publicFlashcards';

export interface PublicFlashcardSet {
  token: string;
  setUrl: string;
  cards: PublicFlashcard[];
  /** Entries the generator could not turn into a card (not English, unclear). */
  skippedTerms: string[];
  expiresAt: string;
}

export interface SharedFlashcardSet {
  cards: PublicFlashcard[];
  studentName: string | null;
  teacherName: string | null;
  expiresAt: string;
}

export class PublicFlashcardsError extends Error {
  constructor(message: string, public status: number | null) { super(message); }
}

async function call<T>(body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke('public-flashcards', { body });
  if (error) {
    let message = 'Could not reach the flashcard service. Please try again.';
    let status: number | null = null;
    if (error instanceof FunctionsHttpError) {
      status = error.context.status;
      try { message = (await error.context.json()).error ?? message; } catch { /* keep message */ }
    }
    throw new PublicFlashcardsError(message, status);
  }
  return data as T;
}

export async function createPublicFlashcardSet(terms: string[]): Promise<PublicFlashcardSet> {
  const response = await call<PublicFlashcardSet & { success: true }>({ action: 'create', terms });
  return { token: response.token, setUrl: response.setUrl, cards: response.cards, skippedTerms: response.skippedTerms ?? [], expiresAt: response.expiresAt };
}

export const getPublicFlashcardSet = (token: string) => call<SharedFlashcardSet>({ action: 'get', token });

export function sendPublicFlashcardSet(input: { token: string; studentName: string; studentEmail: string; teacherEmail: string; teacherName?: string }) {
  return call<{ success: true; setUrl: string; studentSent: boolean; teacherConfirmed: boolean }>({ action: 'send', ...input });
}
