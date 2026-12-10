import { describe, expect, it } from 'vitest';
import {
  isFaithfulReading,
  LISTENING_VOICES,
  REALTIME_VOICES,
  splitForSpeech,
  toLegacySpeechVoice,
  toRealtimeVoice,
} from '../../../supabase/functions/_shared/speechText';

const LEGACY_SPEECH_VOICES = ['alloy', 'ash', 'coral', 'echo', 'fable', 'onyx', 'nova', 'sage', 'shimmer'];

describe('speech voices', () => {
  it('maps every stored legacy voice to a voice the Realtime API accepts', () => {
    for (const v of ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer', 'unknown', null]) {
      expect(REALTIME_VOICES).toContain(toRealtimeVoice(v));
    }
    expect(toRealtimeVoice('nova')).toBe('marin');
    expect(toRealtimeVoice('echo')).toBe('echo');
  });

  it('maps every listening voice to a voice the legacy fallback accepts', () => {
    for (const v of [...LISTENING_VOICES, ...REALTIME_VOICES]) {
      expect(LEGACY_SPEECH_VOICES).toContain(toLegacySpeechVoice(v));
    }
  });
});

describe('splitForSpeech', () => {
  it('keeps every word, in order, within the chunk limit', () => {
    const text = Array.from({ length: 60 }, (_, i) => `Sentence number ${i} talks about a client meeting. Is it at ${i} pm?`).join(' ');
    const chunks = splitForSpeech(text, 200);
    expect(chunks.length).toBeGreaterThan(5);
    expect(chunks.every((c) => c.length <= 200)).toBe(true);
    expect(chunks.join(' ')).toBe(text);
  });

  it('cuts at sentence ends and splits an over-long sentence at whitespace', () => {
    expect(splitForSpeech('One two. Three four! Five?', 12)).toEqual(['One two.', 'Three four!', 'Five?']);
    const long = Array.from({ length: 50 }, () => 'word').join(' ');
    const chunks = splitForSpeech(long, 40);
    expect(chunks.every((c) => c.length <= 40)).toBe(true);
    expect(chunks.join(' ')).toBe(long);
  });

  it('returns nothing for blank text', () => {
    expect(splitForSpeech('  \n ')).toEqual([]);
  });
});

describe('isFaithfulReading', () => {
  const text = 'Good morning, Anna. The meeting with the client starts at 3 pm, so please send the report before lunch.';

  it('accepts the same words with different punctuation, case and number spelling', () => {
    expect(isFaithfulReading(text, 'good morning Anna the meeting with the client starts at three p.m. so please send the report before lunch')).toBe(true);
  });

  it('rejects an answer, a cut-off reading, an added comment and a missing transcript', () => {
    expect(isFaithfulReading(text, 'Sure! I can help you prepare for the meeting. What would you like to know?')).toBe(false);
    expect(isFaithfulReading(text, 'Good morning, Anna. The meeting with the client')).toBe(false);
    expect(isFaithfulReading(text, `${text} Let me know if you would like me to read anything else for you today.`)).toBe(false);
    expect(isFaithfulReading(text, '')).toBe(false);
    expect(isFaithfulReading(text, null)).toBe(false);
  });

  it('rejects a reply to a very short prompt', () => {
    expect(isFaithfulReading('How are you?', 'I am fine, thank you. How are you?')).toBe(false);
    expect(isFaithfulReading('How are you?', 'How are you?')).toBe(true);
  });
});
