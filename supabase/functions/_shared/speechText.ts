// Pure text and voice helpers for speech synthesis through the Realtime API.
// No Deno APIs and no remote imports (unit-tested with Vitest).

/** Voices the Realtime API accepts for audio output. */
export const REALTIME_VOICES = [
  "alloy", "ash", "ballad", "coral", "echo", "sage", "shimmer", "verse", "marin", "cedar",
] as const;
export type RealtimeVoice = (typeof REALTIME_VOICES)[number];

/** Voices accepted by every speech path (Realtime and the legacy Speech API fallbacks). */
export const LISTENING_VOICES: RealtimeVoice[] = ["marin", "cedar", "alloy", "ash", "coral", "echo", "sage", "shimmer"];

const LEGACY_TO_REALTIME: Record<string, RealtimeVoice> = { nova: "marin", onyx: "cedar", fable: "ballad" };
const REALTIME_TO_LEGACY: Record<string, string> = { marin: "nova", cedar: "onyx", ballad: "fable", verse: "alloy" };

/** Maps any stored or requested voice name to one the Realtime API accepts. */
export function toRealtimeVoice(voice: unknown): RealtimeVoice {
  const v = typeof voice === "string" ? voice.toLowerCase() : "";
  if ((REALTIME_VOICES as readonly string[]).includes(v)) return v as RealtimeVoice;
  return LEGACY_TO_REALTIME[v] ?? "marin";
}

/** Maps a voice name to one the legacy Speech API models accept (used only by the fallback). */
export function toLegacySpeechVoice(voice: unknown): string {
  const v = typeof voice === "string" ? voice.toLowerCase() : "";
  if (REALTIME_TO_LEGACY[v]) return REALTIME_TO_LEGACY[v];
  return ["alloy", "ash", "coral", "echo", "fable", "onyx", "nova", "sage", "shimmer"].includes(v) ? v : "nova";
}

/**
 * Splits text into chunks of at most `maxChars`, cut at sentence ends (then at
 * whitespace for an over-long sentence). Short chunks keep a voice model
 * reading word for word. Joining the chunks with a space restores every word.
 */
export function splitForSpeech(text: string, maxChars = 600): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  const sentences = clean.match(/[^.!?…]+(?:[.!?…]+["'”’)\]]*|$)\s*/g) ?? [clean];
  const pieces: string[] = [];
  for (const s of sentences) {
    let rest = s.trim();
    while (rest.length > maxChars) {
      const cut = rest.lastIndexOf(" ", maxChars);
      const at = cut > 0 ? cut : maxChars;
      pieces.push(rest.slice(0, at).trim());
      rest = rest.slice(at).trim();
    }
    if (rest) pieces.push(rest);
  }
  const chunks: string[] = [];
  let current = "";
  for (const p of pieces) {
    if (current && current.length + 1 + p.length > maxChars) {
      chunks.push(current);
      current = p;
    } else {
      current = current ? `${current} ${p}` : p;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^\p{L}\p{N}' ]+/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Number of words by which the spoken transcript differs from the expected
 * text (longest common subsequence over normalised words).
 */
export function spokenWordMismatch(expected: string, spoken: string): { mismatch: number; total: number } {
  const a = words(expected);
  const b = words(spoken);
  const total = Math.max(a.length, b.length);
  if (!a.length || !b.length) return { mismatch: total, total };
  let prev = new Array<number>(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const row = new Array<number>(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) {
      row[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], row[j - 1]);
    }
    prev = row;
  }
  return { mismatch: total - prev[b.length], total };
}

/**
 * True when the model read the text as written. A few differing words are
 * tolerated because the transcript spells numbers, symbols and contractions
 * its own way; an answer, a summary, an addition or a cut-off reading fails.
 */
export function isFaithfulReading(expected: string, spoken: string | null | undefined): boolean {
  if (!spoken) return false;
  const { mismatch, total } = spokenWordMismatch(expected, spoken);
  if (total === 0) return false;
  const allowed = total <= 4 ? 1 : Math.max(2, Math.ceil(total * 0.12));
  return mismatch <= allowed;
}
