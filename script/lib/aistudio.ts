/**
 * Google AI Studio (Gemini TTS) client. Dependency-free fetch wrapper around:
 *   POST /v1beta/models/{model}:generateContent
 *
 * Returns raw 16-bit signed little-endian PCM (24 kHz) or container audio
 * depending on the API response, ready to encode to MP3 via ffmpeg.
 */
import { optionalEnv } from './env';

export const DEFAULT_AISTUDIO_MODEL = 'gemini-2.5-flash-preview-tts';
export const DEFAULT_AISTUDIO_VOICE = 'Kore';

export type AiStudioVoice = {
  name: string;
  tone: string;
};

export const AISTUDIO_VOICES: readonly AiStudioVoice[] = [
  { name: 'Zephyr', tone: 'Bright' },
  { name: 'Puck', tone: 'Upbeat' },
  { name: 'Charon', tone: 'Informative' },
  { name: 'Kore', tone: 'Firm' },
  { name: 'Fenrir', tone: 'Excitable' },
  { name: 'Leda', tone: 'Youthful' },
  { name: 'Orus', tone: 'Firm' },
  { name: 'Aoede', tone: 'Breezy' },
  { name: 'Callirrhoe', tone: 'Easy-going' },
  { name: 'Autonoe', tone: 'Bright' },
  { name: 'Enceladus', tone: 'Breathy' },
  { name: 'Iapetus', tone: 'Clear' },
  { name: 'Umbriel', tone: 'Easy-going' },
  { name: 'Algieba', tone: 'Smooth' },
  { name: 'Despina', tone: 'Smooth' },
  { name: 'Erinome', tone: 'Clear' },
  { name: 'Algenib', tone: 'Gravelly' },
  { name: 'Rasalgethi', tone: 'Informative' },
  { name: 'Laomedeia', tone: 'Upbeat' },
  { name: 'Achernar', tone: 'Soft' },
  { name: 'Alnilam', tone: 'Firm' },
  { name: 'Schedar', tone: 'Even' },
  { name: 'Gacrux', tone: 'Mature' },
  { name: 'Pulcherrima', tone: 'Forward' },
  { name: 'Achird', tone: 'Friendly' },
  { name: 'Zubenelgenubi', tone: 'Casual' },
  { name: 'Vindemiatrix', tone: 'Gentle' },
  { name: 'Sadachbia', tone: 'Lively' },
  { name: 'Sadaltager', tone: 'Knowledgeable' },
  { name: 'Sulafat', tone: 'Warm' },
] as const;

const VOICE_BY_LOWER = new Map(AISTUDIO_VOICES.map((voice) => [voice.name.toLowerCase(), voice]));

export function resolveAiStudioVoice(requested: string): AiStudioVoice {
  const match = VOICE_BY_LOWER.get(requested.trim().toLowerCase());
  if (!match) {
    throw new Error(
      `Unknown AI Studio voice "${requested}". Valid voices: ${AISTUDIO_VOICES.map((v) => v.name).join(', ')}`,
    );
  }
  return match;
}

export type AiStudioTtsOptions = {
  voiceName: string;
  text: string;
  modelId?: string;
  stylePrompt?: string;
};

export type AiStudioTtsResult = {
  audio: Buffer;
  mimeType: string;
  sampleRate: number;
};

type GenerateContentPart = {
  text?: string;
  inlineData?: { mimeType?: string; data?: string };
  inline_data?: { mime_type?: string; data?: string };
};

type GenerateContentResponse = {
  candidates?: Array<{
    content?: { parts?: GenerateContentPart[] };
    finishReason?: string;
  }>;
  error?: { message?: string; status?: string; code?: number };
};

function apiKey(): string {
  const key = optionalEnv('GEMINI_API_KEY') ?? optionalEnv('AISTUDIO_API_KEY');
  if (!key) {
    throw new Error(
      'Missing GEMINI_API_KEY. Create one at https://aistudio.google.com/apikey\nAdd GEMINI_API_KEY=... to .env (see .env.example).',
    );
  }
  return key;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function synthesizeAiStudioSpeech(options: AiStudioTtsOptions): Promise<AiStudioTtsResult> {
  const key = apiKey();
  const base = (optionalEnv('AISTUDIO_BASE_URL') || 'https://generativelanguage.googleapis.com').replace(/\/+$/, '');
  const modelId = options.modelId ?? optionalEnv('AISTUDIO_TTS_MODEL') ?? DEFAULT_AISTUDIO_MODEL;
  const url = `${base}/v1beta/models/${encodeURIComponent(modelId)}:generateContent`;

  const promptText = options.stylePrompt?.trim()
    ? `${options.stylePrompt.trim()}\n\n${options.text}`
    : options.text;

  const payload = {
    contents: [{ parts: [{ text: promptText }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: options.voiceName,
          },
        },
      },
    },
  };

  let lastError = 'Unknown AI Studio TTS error';
  for (let attempt = 0; attempt < 4; attempt++) {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key,
      },
      body: JSON.stringify(payload),
    });

    if (response.status === 429 || response.status === 503) {
      lastError = `AI Studio TTS ${response.status} ${response.statusText}`;
      if (attempt < 3) {
        const retryAfter = Number(response.headers.get('retry-after'));
        const delayMs = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 3000 * 2 ** attempt;
        await sleep(delayMs);
        continue;
      }
      throw new Error(lastError);
    }

    const bodyText = await response.text();
    if (!response.ok) {
      throw new Error(`AI Studio TTS ${response.status}: ${bodyText}`);
    }

    const json = JSON.parse(bodyText) as GenerateContentResponse;
    if (json.error?.message) {
      throw new Error(`AI Studio TTS error: ${json.error.message}`);
    }

    const candidate = json.candidates?.[0];
    const parts = candidate?.content?.parts ?? [];
    for (const part of parts) {
      const data = part.inlineData?.data ?? part.inline_data?.data;
      if (!data) continue;
      const mimeType = part.inlineData?.mimeType ?? part.inline_data?.mime_type ?? 'audio/L16;codec=pcm;rate=24000';
      const rateMatch = /rate=(\d+)/i.exec(mimeType);
      const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
      return {
        audio: Buffer.from(data, 'base64'),
        mimeType,
        sampleRate: Number.isFinite(sampleRate) && sampleRate > 0 ? sampleRate : 24000,
      };
    }

    const reason = candidate?.finishReason ? ` (finishReason: ${candidate.finishReason})` : '';
    throw new Error(`AI Studio TTS returned no audio payload${reason}.`);
  }

  throw new Error(lastError);
}
