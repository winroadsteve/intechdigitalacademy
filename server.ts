import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config();

const PORT = 3000;
const app = express();
app.use(express.json({ limit: '1mb' }));

type VoicePresetId = 'cyber-oracle' | 'quest-commander' | 'arcade-hype' | 'warm-classic';

interface VoicePresetConfig {
  voiceName: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr';
  style: string;
  label: string;
}

const VOICE_PRESETS: Record<VoicePresetId, VoicePresetConfig> = {
  'cyber-oracle': {
    voiceName: 'Charon',
    style: 'Calm, poised, futuristic tech sanctuary mentor with crystalline articulation',
    label: 'Cyber Oracle',
  },
  'quest-commander': {
    voiceName: 'Fenrir',
    style: 'Focused, decisive strategic coach with motivating clarity and steady pacing',
    label: 'Quest Commander',
  },
  'arcade-hype': {
    voiceName: 'Puck',
    style: 'Upbeat, energetic tech educator with bright momentum and crisp emphasis',
    label: 'Arcade Hype',
  },
  'warm-classic': {
    voiceName: 'Kore',
    style: 'Warm classic Nigerian English mentor voice: articulate, encouraging, grounded, and conversational',
    label: 'Warm Classic (NG)',
  },
};

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sanitizeSpeechText(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' See the code snippet on your screen for reference. ')
    .replace(/[#*`_>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 3200);
}

async function generateVoiceAudio(params: {
  text: string;
  title?: string;
  preset?: string;
}): Promise<{ audioBase64: string; mimeType: string; modelUsed: string; preset: VoicePresetId }> {
  const ai = getAiClient();
  const presetKey: VoicePresetId =
    params.preset && params.preset in VOICE_PRESETS
      ? (params.preset as VoicePresetId)
      : 'warm-classic';
  const presetConfig = VOICE_PRESETS[presetKey];

  const cleanBody = sanitizeSpeechText(params.text);
  if (!cleanBody) {
    throw new Error('Text content is required for audio synthesis.');
  }

  const spokenText = params.title
    ? `${params.title.trim().slice(0, 140)}. ${cleanBody}`
    : cleanBody;

  const modelsToTry = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'];
  let lastError: unknown = null;

  for (const model of modelsToTry) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: spokenText,
                speechMetadata: {
                  style: presetConfig.style,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: presetConfig.voiceName,
              },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (base64Audio) {
        return {
          audioBase64: base64Audio,
          mimeType: 'audio/wav',
          modelUsed: model,
          preset: presetKey,
        };
      }
      lastError = new Error(`Model ${model} returned no audio payload.`);
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Unable to generate TTS audio.');
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: 'intech-digital-academy',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/lesson-audio', async (req: Request, res: Response) => {
  try {
    const body = req.body as { text?: unknown; title?: unknown; preset?: unknown };
    if (typeof body?.text !== 'string' || body.text.trim().length === 0) {
      res.status(400).json({ error: 'Lesson text is required.' });
      return;
    }

    const result = await generateVoiceAudio({
      text: body.text,
      title: typeof body.title === 'string' ? body.title : undefined,
      preset: typeof body.preset === 'string' ? body.preset : undefined,
    });
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'TTS generation failed.';
    res.status(502).json({
      error: message,
      fallbackRecommended: true,
    });
  }
});

app.post('/api/briefing-audio', async (req: Request, res: Response) => {
  try {
    const body = req.body as { text?: unknown; title?: unknown; preset?: unknown };
    if (typeof body?.text !== 'string' || body.text.trim().length === 0) {
      res.status(400).json({ error: 'Briefing text is required.' });
      return;
    }

    const result = await generateVoiceAudio({
      text: body.text,
      title: typeof body.title === 'string' ? body.title : 'Daily Briefing',
      preset: typeof body.preset === 'string' ? body.preset : undefined,
    });
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Briefing TTS generation failed.';
    res.status(502).json({
      error: message,
      fallbackRecommended: true,
    });
  }
});

app.post('/api/sparks/generate', async (req: Request, res: Response) => {
  try {
    const body = req.body as {
      topic?: unknown;
      excludeSnippets?: unknown;
      count?: unknown;
    };

    const topic =
      typeof body?.topic === 'string' && body.topic.trim() && body.topic !== 'All'
        ? body.topic.trim().slice(0, 40)
        : 'Mixed Tech (Frontend, AI Systems, Career, Productivity, Design, Cloud)';

    const count =
      typeof body?.count === 'number' && Number.isFinite(body.count)
        ? Math.min(Math.max(Math.round(body.count), 1), 6)
        : 3;

    const excludeList = Array.isArray(body?.excludeSnippets)
      ? body.excludeSnippets
          .filter((item): item is string => typeof item === 'string')
          .slice(0, 30)
      : [];

    const ai = getAiClient();
    const exclusionText =
      excludeList.length > 0
        ? `Do NOT repeat or closely paraphrase any of these existing tips:\n- ${excludeList.join('\n- ')}`
        : '';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Generate ${count} crisp, actionable micro-learning sparks for Intech Digital Academy learners focused on: ${topic}.
Each spark must deliver a high-signal insight, mental model, or engineering/design habit learners can apply immediately today.
Allowed topics: Frontend, AI Systems, Career, Productivity, Design, Cloud.
${exclusionText}`,
      config: {
        systemInstruction:
          'You are a senior staff engineer and design mentor at Intech Digital Academy. Produce practical, grounded, zero-fluff micro-lessons.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: {
                type: Type.STRING,
                description: 'URL-safe slug id using lowercase letters, numbers, and hyphens',
              },
              topic: {
                type: Type.STRING,
                description: 'One of: Frontend, AI Systems, Career, Productivity, Design, Cloud',
              },
              tipText: {
                type: Type.STRING,
                description: 'Sharp 1-2 sentence core insight or rule of thumb',
              },
              reference: {
                type: Type.STRING,
                description: 'Principle name, spec, or standard reference',
              },
              commentary: {
                type: Type.STRING,
                description: '2-3 sentence practical explanation of why this matters in production',
              },
              codeSnippet: {
                type: Type.STRING,
                description: 'Optional short 2-5 line code or prompt example',
              },
            },
            required: ['id', 'topic', 'tipText', 'reference', 'commentary'],
          },
        },
      },
    });

    const rawText = (response.text ?? '[]').trim();
    const parsed = JSON.parse(rawText) as Array<{
      id?: string;
      topic?: string;
      tipText?: string;
      reference?: string;
      commentary?: string;
      codeSnippet?: string;
    }>;

    const validTopics = ['Frontend', 'AI Systems', 'Career', 'Productivity', 'Design', 'Cloud'];
    const sparks = (Array.isArray(parsed) ? parsed : [])
      .filter((item) => item && typeof item.tipText === 'string' && typeof item.commentary === 'string')
      .map((item, idx) => ({
        id:
          (item.id ?? `spark-ai-${Date.now()}-${idx}`)
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, '-')
            .slice(0, 64) + `-${Math.floor(Math.random() * 900 + 100)}`,
        topic: validTopics.includes(item.topic ?? '') ? item.topic! : 'AI Systems',
        tipText: item.tipText!.slice(0, 900),
        reference: (item.reference ?? 'Intech Academy Field Guide').slice(0, 180),
        commentary: item.commentary!.slice(0, 1100),
        codeSnippet: typeof item.codeSnippet === 'string' ? item.codeSnippet.slice(0, 600) : '',
        isAiGenerated: true,
      }));

    res.json({ sparks });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to generate sparks.';
    res.status(502).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Intech Digital Academy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
