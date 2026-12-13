/**
 * Pure helpers for the no-account flashcard generator (no Deno or network
 * imports, so the browser, Vitest and the Edge Function share one contract).
 *
 * The front of a card is always the teacher's own term. The model only
 * supplies the definition, an example sentence and a CEFR estimate, and every
 * model value is bounded and checked before it reaches a stored card.
 */

export const PUBLIC_FLASHCARD_MAX_TERMS = 12;
export const PUBLIC_FLASHCARD_MAX_TERM_LENGTH = 60;
export const PUBLIC_FLASHCARD_MAX_TEXT_LENGTH = 220;
export const PUBLIC_FLASHCARD_TOKEN_PATTERN = /^[A-Za-z0-9_-]{20,64}$/;
export const PUBLIC_FLASHCARD_CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type PublicFlashcardCefr = (typeof PUBLIC_FLASHCARD_CEFR_LEVELS)[number];

export interface PublicFlashcard {
  id: string;
  frontText: string;
  frontExample: string | null;
  backText: string;
  cefrLevel: PublicFlashcardCefr | null;
}

export interface ParsedFlashcardTerms {
  /** Unique, trimmed terms in the order the teacher typed them. */
  terms: string[];
  /** Entries longer than the per-term limit. */
  tooLong: number;
  /** Valid entries beyond the per-set limit. */
  overLimit: number;
}

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/g;

const cleanInline = (value: string) => value.replace(CONTROL_CHARS, " ").replace(/\s+/g, " ").trim();

/** Splits pasted vocabulary on commas, semicolons and line breaks. */
export function parseFlashcardTerms(input: string): ParsedFlashcardTerms {
  const seen = new Set<string>();
  const terms: string[] = [];
  let tooLong = 0;
  let overLimit = 0;
  for (const part of String(input ?? "").split(/[,;\n\r]+/)) {
    const term = cleanInline(part).replace(/^["'“”‘’]+|["'“”‘’.]+$/g, "").trim();
    if (!term) continue;
    if (term.length > PUBLIC_FLASHCARD_MAX_TERM_LENGTH) { tooLong++; continue; }
    const key = term.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (terms.length >= PUBLIC_FLASHCARD_MAX_TERMS) { overLimit++; continue; }
    terms.push(term);
  }
  return { terms, tooLong, overLimit };
}

/** Generated copy never carries an em dash (project writing rule) or markup. */
function cleanGeneratedText(value: unknown): string {
  if (typeof value !== "string") return "";
  const text = cleanInline(value.replace(/\s*\u2014\s*/g, ", ").replace(/[<>]/g, ""));
  return text.length > PUBLIC_FLASHCARD_MAX_TEXT_LENGTH ? "" : text;
}

function parseJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = String(raw ?? "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim();
  try {
    const value = JSON.parse(trimmed);
    return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

/**
 * Maps model output to cards by the echoed 1-based index. A term the model
 * skipped, refused or only repeated back gets no card; it is never invented.
 */
export function parseGeneratedFlashcards(raw: string, terms: readonly string[]): PublicFlashcard[] {
  const parsed = parseJsonObject(raw);
  const rows = Array.isArray(parsed?.cards) ? parsed.cards as unknown[] : [];
  const byIndex = new Map<number, PublicFlashcard>();
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const item = row as Record<string, unknown>;
    const index = typeof item.index === "number" ? item.index : Number.parseInt(String(item.index ?? ""), 10);
    if (!Number.isInteger(index) || index < 1 || index > terms.length || byIndex.has(index)) continue;
    const term = terms[index - 1];
    const rawDefinition = cleanGeneratedText(item.definition);
    if (!rawDefinition || rawDefinition.toLowerCase() === term.toLowerCase()) continue;
    const definition = rawDefinition.charAt(0).toUpperCase() + rawDefinition.slice(1);
    const example = cleanGeneratedText(item.example);
    const level = typeof item.cefr_level === "string" ? item.cefr_level.trim().toUpperCase() : "";
    byIndex.set(index, {
      id: `card-${index}`,
      frontText: term,
      frontExample: example || null,
      backText: definition,
      cefrLevel: (PUBLIC_FLASHCARD_CEFR_LEVELS as readonly string[]).includes(level) ? level as PublicFlashcardCefr : null,
    });
  }
  return [...byIndex.entries()].sort((a, b) => a[0] - b[0]).map(([, card]) => card);
}

/** Cards read back from storage are re-validated before they reach a browser. */
export function sanitizeStoredFlashcards(value: unknown): PublicFlashcard[] {
  if (!Array.isArray(value)) return [];
  const cards: PublicFlashcard[] = [];
  for (const row of value.slice(0, PUBLIC_FLASHCARD_MAX_TERMS)) {
    if (!row || typeof row !== "object") continue;
    const item = row as Record<string, unknown>;
    const frontText = typeof item.frontText === "string" ? cleanInline(item.frontText) : "";
    const backText = cleanGeneratedText(item.backText);
    if (!frontText || frontText.length > PUBLIC_FLASHCARD_MAX_TERM_LENGTH || !backText) continue;
    const level = typeof item.cefrLevel === "string" ? item.cefrLevel : "";
    cards.push({
      id: typeof item.id === "string" && /^card-\d{1,2}$/.test(item.id) ? item.id : `card-${cards.length + 1}`,
      frontText,
      frontExample: cleanGeneratedText(item.frontExample) || null,
      backText,
      cefrLevel: (PUBLIC_FLASHCARD_CEFR_LEVELS as readonly string[]).includes(level) ? level as PublicFlashcardCefr : null,
    });
  }
  return cards;
}
