import { useEffect, useRef, useState } from 'react';
import { Headphones, Loader2, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { VoicePresetId } from '../types/academy';

interface ZipphoraAudioPlayerProps {
  title: string;
  text: string;
  mode: 'lesson' | 'briefing';
  onFinished?: () => void;
}

const PRESET_OPTIONS: Array<{ id: VoicePresetId; label: string; tone: string }> = [
  { id: 'warm-classic', label: 'Warm Classic', tone: 'Nigerian English mentor' },
  { id: 'cyber-oracle', label: 'Cyber Oracle', tone: 'Calm futuristic focus' },
  { id: 'quest-commander', label: 'Quest Commander', tone: 'Strategic coach' },
  { id: 'arcade-hype', label: 'Arcade Hype', tone: 'High-energy sprint' },
];

export function ZipphoraAudioPlayer({
  title,
  text,
  mode,
  onFinished,
}: ZipphoraAudioPlayerProps) {
  const [preset, setPreset] = useState<VoicePresetId>('warm-classic');
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'paused' | 'fallback-playing'>('idle');
  const [notice, setNotice] = useState<string>('');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cacheRef = useRef<Record<string, string>>({});

  const stopAll = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [title, text]);

  const startBrowserFallback = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setNotice('Audio playback unavailable in this browser.');
      setStatus('idle');
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/```[\s\S]*?```/g, '').replace(/[#*`_]/g, ' ');
    const utterance = new SpeechSynthesisUtterance(`${title}. ${cleanText}`);
    utterance.rate = preset === 'arcade-hype' ? 1.08 : preset === 'cyber-oracle' ? 0.94 : 1.0;
    utterance.pitch = preset === 'warm-classic' ? 1.02 : 1.0;
    utterance.onend = () => {
      setStatus('idle');
      onFinished?.();
    };
    utterance.onerror = () => {
      setStatus('idle');
    };
    setNotice('Playing via device voice fallback.');
    setStatus('fallback-playing');
    window.speechSynthesis.speak(utterance);
  };

  const playWavBase64 = (base64: string) => {
    const audio = new Audio(`data:audio/wav;base64,${base64}`);
    audioRef.current = audio;
    audio.onended = () => {
      setStatus('idle');
      onFinished?.();
    };
    audio.onerror = () => {
      startBrowserFallback();
    };
    audio.play()
      .then(() => {
        setStatus('playing');
      })
      .catch(() => {
        startBrowserFallback();
      });
  };

  const handlePlayOrToggle = async () => {
    setNotice('');
    if (status === 'playing' && audioRef.current) {
      audioRef.current.pause();
      setStatus('paused');
      return;
    }

    if (status === 'paused' && audioRef.current) {
      await audioRef.current.play().catch(() => startBrowserFallback());
      setStatus('playing');
      return;
    }

    if (status === 'fallback-playing') {
      stopAll();
      return;
    }

    const cacheKey = `${mode}:${preset}:${title}`;
    const cached = cacheRef.current[cacheKey];
    if (cached) {
      playWavBase64(cached);
      return;
    }

    setStatus('loading');
    try {
      const endpoint = mode === 'briefing' ? '/api/briefing-audio' : '/api/lesson-audio';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, text, preset, mode }),
      });

      if (!response.ok) {
        startBrowserFallback();
        return;
      }

      const data = (await response.json()) as { audioBase64?: string };
      if (!data.audioBase64) {
        startBrowserFallback();
        return;
      }

      cacheRef.current[cacheKey] = data.audioBase64;
      playWavBase64(data.audioBase64);
    } catch {
      startBrowserFallback();
    }
  };

  const handlePresetChange = (nextPreset: VoicePresetId) => {
    stopAll();
    setNotice('');
    setPreset(nextPreset);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-emerald-950/80 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Headphones className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Zipphora Voice Tutor
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PRESET_OPTIONS.find((p) => p.id === preset)?.tone}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayOrToggle}
            disabled={status === 'loading'}
            className="min-h-10 px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-2 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Synthesizing</span>
              </>
            ) : status === 'playing' || status === 'fallback-playing' ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : status === 'paused' ? (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen Now</span>
              </>
            )}
          </button>

          {(status === 'playing' || status === 'paused' || status === 'fallback-playing') && (
            <button
              type="button"
              onClick={stopAll}
              aria-label="Reset audio playback"
              className="min-h-10 min-w-10 p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors flex items-center justify-center"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Voice tutor preset">
        {PRESET_OPTIONS.map((option) => {
          const active = preset === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handlePresetChange(option.id)}
              className={`min-h-9 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                  : 'bg-white dark:bg-[#0D1512] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800/80 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {notice && (
        <p className="text-xs text-slate-500 dark:text-slate-400">{notice}</p>
      )}
    </div>
  );
}
