import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, MessageCircle, X } from 'lucide-react';
import type { DailySpark } from '../types/academy';

interface ShareStudioModalProps {
  spark: DailySpark;
  onClose: () => void;
}

type SceneId = 'obsidian' | 'emerald' | 'blueprint' | 'paper';

const SCENES: Array<{
  id: SceneId;
  label: string;
  bgStart: string;
  bgEnd: string;
  text: string;
  muted: string;
  accent: string;
}> = [
  {
    id: 'obsidian',
    label: 'Obsidian Sanctuary',
    bgStart: '#050807',
    bgEnd: '#0E1B16',
    text: '#F8FAFC',
    muted: '#94A3B8',
    accent: '#10B981',
  },
  {
    id: 'emerald',
    label: 'Emerald Prism',
    bgStart: '#042F2E',
    bgEnd: '#064E3B',
    text: '#ECFDF5',
    muted: '#A7F3D0',
    accent: '#34D399',
  },
  {
    id: 'blueprint',
    label: 'Midnight Slate',
    bgStart: '#0B1120',
    bgEnd: '#1E293B',
    text: '#F1F5F9',
    muted: '#94A3B8',
    accent: '#38BDF8',
  },
  {
    id: 'paper',
    label: 'Warm Daylight',
    bgStart: '#F8FAFC',
    bgEnd: '#E2E8F0',
    text: '#0F172A',
    muted: '#475569',
    accent: '#059669',
  },
];

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const testLine = current ? `${current} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = testLine;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function ShareStudioModal({ spark, onClose }: ShareStudioModalProps) {
  const [sceneId, setSceneId] = useState<SceneId>('obsidian');
  const [copied, setCopied] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?view=spark&spark=${encodeURIComponent(spark.id)}`
      : `/?view=spark&spark=${encodeURIComponent(spark.id)}`;

  const formattedShareText = `${spark.tipText}\n\n— ${spark.reference}\n${spark.commentary}\n\nLearn Computer, MS-Office & Web Development skills at Intech Digital Academy Nigeria: ${shareUrl}`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scene = SCENES.find((s) => s.id === sceneId) ?? SCENES[0];
    const size = 1080;
    canvas.width = size;
    canvas.height = size;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, scene.bgStart);
    grad.addColorStop(1, scene.bgEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle geometric border frame
    ctx.strokeStyle = scene.accent;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, size - 112, size - 112);
    ctx.globalAlpha = 1;

    // Top topic kicker
    ctx.fillStyle = scene.accent;
    ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`INTECH DIGITAL ACADEMY NIGERIA  ·  ${spark.topic.toUpperCase()}`, 104, 148);

    // Core Tip Text
    ctx.fillStyle = scene.text;
    ctx.font = '700 54px "Plus Jakarta Sans", system-ui, sans-serif';
    const tipLines = wrapText(ctx, spark.tipText, size - 208).slice(0, 5);
    let y = 260;
    for (const line of tipLines) {
      ctx.fillText(line, 104, y);
      y += 72;
    }

    // Commentary
    y += 28;
    ctx.fillStyle = scene.muted;
    ctx.font = '400 30px "DM Sans", system-ui, sans-serif';
    const commentLines = wrapText(ctx, spark.commentary, size - 208).slice(0, 5);
    for (const line of commentLines) {
      ctx.fillText(line, 104, y);
      y += 46;
    }

    // Footer Reference & URL
    ctx.fillStyle = scene.accent;
    ctx.fillRect(104, size - 190, 96, 4);

    ctx.fillStyle = scene.text;
    ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(spark.reference, 104, size - 134);

    ctx.fillStyle = scene.muted;
    ctx.font = '400 22px "JetBrains Mono", monospace';
    ctx.fillText('Daily Spark · Intech Digital Academy Nigeria', 104, size - 94);

    setPreviewUrl(canvas.toDataURL('image/png'));
  }, [sceneId, spark]);

  const handleDownloadPng = () => {
    if (!previewUrl) return;
    const link = document.createElement('a');
    link.href = previewUrl;
    link.download = `intech-spark-${spark.id}.png`;
    link.click();
  };

  const handleCopyTextAndLink = async () => {
    try {
      await navigator.clipboard.writeText(formattedShareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(formattedShareText)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Share Studio"
    >
      <div className="max-w-3xl w-full rounded-2xl border border-slate-200 dark:border-emerald-950/80 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <h3 className="text-lg font-bold font-display">Spark Share Studio</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Export a crisp PNG insight card or share the direct Spark link
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Share Studio"
            className="min-h-10 min-w-10 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="space-y-3">
            <canvas ref={canvasRef} className="hidden" />
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`Share card preview for ${spark.topic}`}
                referrerPolicy="no-referrer"
                className="w-full aspect-square rounded-xl border border-slate-200 dark:border-slate-800 object-cover"
              />
            ) : (
              <div className="w-full aspect-square rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-sm text-slate-500">
                Rendering card...
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Select Card Scene
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SCENES.map((scene) => {
                  const active = scene.id === sceneId;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => setSceneId(scene.id)}
                      className={`min-h-10 px-3 py-2 rounded-xl text-xs font-medium border text-left transition-colors ${
                        active
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {scene.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Formatted Text & Direct Link
              </p>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-3 text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line max-h-36 overflow-y-auto">
                {formattedShareText}
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download PNG Card</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyTextAndLink}
                  className="min-h-11 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors flex items-center justify-center gap-2"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy Link'}</span>
                </button>

                <a
                  href={whatsappShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-sm font-medium hover:bg-emerald-500/20 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
