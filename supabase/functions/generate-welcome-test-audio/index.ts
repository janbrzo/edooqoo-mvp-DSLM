/**
 * generate-welcome-test-audio - Generate TTS audio for Welcome Test listening questions.
 * Uses the OpenAI Realtime API (word-for-word reading, verified against the spoken
 * transcript), with the legacy TTS-1 Speech API as fallback until its 2027-01-06 shutdown.
 * Uploads to R2 for permanent storage.
 */

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { logModelFailure } from "../_shared/modelFailureLogger.ts";
import { resolveCaller, teacherIdOf } from "../_shared/auth.ts";
import { REALTIME_SPEECH_MODEL, RealtimeSpeechError, synthesizeRealtimeSpeech } from "../_shared/realtimeSpeech.ts";
import { REALTIME_VOICES, toLegacySpeechVoice } from "../_shared/speechText.ts";

/** Listening transcripts are short; the cap stops the endpoint being a free TTS proxy. */
const MAX_TRANSCRIPT_CHARS = 2000;
const ALLOWED_VOICES = new Set<string>(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer', ...REALTIME_VOICES]);

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Paid TTS and storage: only the service role or a signed-in teacher.
    const caller = await resolveCaller(req);
    if (caller.kind !== 'service' && !teacherIdOf(caller)) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { transcript, voice } = await req.json();

    if (!transcript || typeof transcript !== 'string') {
      return new Response(JSON.stringify({ error: 'transcript is required' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    
    if (!OPENAI_API_KEY) {
      return new Response(JSON.stringify({ error: 'OPENAI_API_KEY not configured.' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (transcript.length > MAX_TRANSCRIPT_CHARS) {
      return new Response(JSON.stringify({ error: `transcript is limited to ${MAX_TRANSCRIPT_CHARS} characters` }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const selectedVoice = typeof voice === 'string' && ALLOWED_VOICES.has(voice) ? voice : 'nova';
    
    let audioArrayBuffer: ArrayBuffer;
    try {
      const speech = await synthesizeRealtimeSpeech({ apiKey: OPENAI_API_KEY, text: transcript, voice: selectedVoice, timeoutMs: 80_000 });
      audioArrayBuffer = speech.mp3.buffer as ArrayBuffer;
      console.log(`Realtime speech: ${speech.chunks} chunks, ~${speech.seconds}s`);
    } catch (realtimeError) {
      const message = (realtimeError as Error).message;
      console.warn(`${REALTIME_SPEECH_MODEL} failed, falling back to tts-1:`, message);
      await logModelFailure({
        model: REALTIME_SPEECH_MODEL,
        provider: 'openai',
        status: realtimeError instanceof RealtimeSpeechError ? realtimeError.status : 500,
        endpoint: '/v1/realtime',
        error: message.slice(0, 500),
        functionName: 'generate-welcome-test-audio',
      });

      // Legacy Speech API fallback (reads the input verbatim).
      const response = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'tts-1',
          input: transcript,
          voice: toLegacySpeechVoice(selectedVoice),
          response_format: 'mp3',
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error('TTS generation error:', errText);
        await logModelFailure({
          model: 'tts-1',
          provider: 'openai',
          status: response.status,
          endpoint: 'https://api.openai.com/v1/audio/speech',
          error: errText.slice(0, 500),
          functionName: 'generate-welcome-test-audio',
        });
        return new Response(JSON.stringify({ error: 'Audio generation failed', details: errText }), {
          status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      audioArrayBuffer = await response.arrayBuffer();
    }

    // Raw audio bytes - use chunked conversion to avoid stack overflow
    const bytes = new Uint8Array(audioArrayBuffer);
    const chunkSize = 8192;
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
      for (let j = 0; j < chunk.length; j++) {
        binary += String.fromCharCode(chunk[j]);
      }
    }
    const audioBase64 = btoa(binary);

    // Upload to R2
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const timestamp = Date.now();

    const uploadResponse = await fetch(`${supabaseUrl}/functions/v1/upload-to-r2`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        base64Image: audioBase64,
        filename: `audio/welcome-test-listening-${timestamp}.mp3`,
        contentType: 'audio/mpeg',
      }),
    });

    let audioUrl = `data:audio/mpeg;base64,${audioBase64}`;

    if (uploadResponse.ok) {
      const uploadData = await uploadResponse.json();
      if (uploadData.success && uploadData.url) {
        audioUrl = uploadData.url;
        console.log('R2 upload success:', audioUrl);
      }
    } else {
      console.warn('R2 upload failed, returning base64 fallback');
    }

    return new Response(JSON.stringify({ success: true, audio_url: audioUrl }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
