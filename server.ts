import express from 'express';
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config();

const PORT = 3000;
const app = express();
app.use(express.json({ limit: '1mb' }));

async function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  const { GoogleGenAI } = await import('@google/genai');
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: 'intech-digital-academy',
    timestamp: new Date().toISOString(),
  });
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
        : 'Mixed Career Tech Skills (Computer Basics, Windows OS, MS Word, MS Excel, PowerPoint, HTML & CSS, JavaScript & React, AI & Video, Digital Career)';

    const count =
      typeof body?.count === 'number' && Number.isFinite(body.count)
        ? Math.min(Math.max(Math.round(body.count), 1), 6)
        : 3;

    const excludeList = Array.isArray(body?.excludeSnippets)
      ? body.excludeSnippets
          .filter((item): item is string => typeof item === 'string')
          .slice(0, 30)
      : [];

    const { Type } = await import('@google/genai');
    const ai = await getAiClient();
    const exclusionText =
      excludeList.length > 0
        ? `Do NOT repeat or closely paraphrase any of these existing tips:\n- ${excludeList.join('\n- ')}`
        : '';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Generate ${count} crisp, actionable micro-learning sparks for Intech Digital Academy learners focused on: ${topic}.
Each spark must help ambitious job seekers, students, aspiring web developers, or freelancers level up practical skills across Computer Basics, Windows OS, MS-Office, HTML & CSS, JavaScript & React, Google AI Studio, AI Website Building, or AI Video Creation.
Allowed topics: Computer Basics, Windows OS, MS Word, MS Excel, PowerPoint, HTML & CSS, JavaScript & React, AI & Video, Digital Career.
${exclusionText}`,
      config: {
        systemInstruction:
          'You are a practical tech, web development, and AI instructor at Intech Digital Academy. Write sharp, zero-fluff career tips focused on getting hired, shipping websites, using Google AI Studio cleanly, and producing crisp video content.',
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
                description:
                  'One of: Computer Basics, Windows OS, MS Word, MS Excel, PowerPoint, HTML & CSS, JavaScript & React, AI & Video, Digital Career',
              },
              tipText: {
                type: Type.STRING,
                description: 'Sharp 1-2 sentence core tip, AI Studio tip, or keyboard shortcut',
              },
              reference: {
                type: Type.STRING,
                description: 'Course module or workplace skill reference',
              },
              commentary: {
                type: Type.STRING,
                description: '2-3 sentence practical explanation showing why it helps in real jobs or client projects',
              },
              codeSnippet: {
                type: Type.STRING,
                description: 'Optional short shortcut cheat sheet, HTML/CSS/JS snippet, AI prompt pattern, or Excel formula',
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

    const validTopics = [
      'Computer Basics',
      'Windows OS',
      'MS Word',
      'MS Excel',
      'PowerPoint',
      'HTML & CSS',
      'JavaScript & React',
      'AI & Video',
      'Digital Career',
    ];
    const sparks = (Array.isArray(parsed) ? parsed : [])
      .filter((item) => item && typeof item.tipText === 'string' && typeof item.commentary === 'string')
      .map((item, idx) => ({
        id:
          (item.id ?? `spark-ai-${Date.now()}-${idx}`)
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, '-')
            .slice(0, 64) + `-${Math.floor(Math.random() * 900 + 100)}`,
        topic: validTopics.includes(item.topic ?? '') ? item.topic! : 'Computer Basics',
        tipText: item.tipText!.slice(0, 900),
        reference: (item.reference ?? 'Intech Academy Practical Guide').slice(0, 180),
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

function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    let viteMiddleware: RequestHandler | null = null;
    let viteInitError: unknown = null;

    const viteReadyPromise = import('vite')
      .then(({ createServer: createViteServer }) =>
        createViteServer({
          server: { middlewareMode: true },
          appType: 'spa',
        })
      )
      .then((vite) => {
        viteMiddleware = vite.middlewares;
      })
      .catch((err) => {
        viteInitError = err;
        console.error('Failed to initialize Vite dev middleware:', err);
      });

    app.use(async (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      await viteReadyPromise;
      if (viteInitError) {
        res.status(500).send('Vite dev middleware failed to initialize.');
        return;
      }
      if (viteMiddleware) {
        viteMiddleware(req, res, next);
        return;
      }
      next();
    });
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

  const httpServer = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Intech Digital Academy server running on http://0.0.0.0:${PORT}`);
  });

  httpServer.on('error', (err) => {
    console.error('HTTP server error:', err);
    process.exit(1);
  });
}

startServer();
