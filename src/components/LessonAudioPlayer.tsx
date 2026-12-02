import { useEffect, useState } from 'react';
import { Headphones, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';

interface LessonAudioPlayerProps {
  title: string;
  text: string;
}

export function LessonAudioPlayer({ title, text }: LessonAudioPlayerProps) {
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [notice, setNotice] = useState('');

  const stopPlayback = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
  };

  useEffect(() => {
    stopPlayback();
    setNotice('');
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text, title]);

  const handlePlayToggle = () => {
    setNotice('');

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setNotice('Audio playback is not available in this browser.');
      return;
    }

    if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
      return;
    }

    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${title}. ${text}`.slice(0, 3200));
    utterance.rate = 0.96;
    utterance.pitch = 1.0;
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => {
      setStatus('idle');
      setNotice('Could not start device audio playback.');
    };
    window.speechSynthesis.speak(utterance);
    setStatus('playing');
  };

  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-[#0D1613] p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
          {status === 'playing' ? (
            <Volume2 className="w-4 h-4 text-emerald-500" />
          ) : (
            <Headphones className="w-4 h-4 text-emerald-500" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold font-display text-slate-900 dark:text-slate-100">
            Audio Lesson
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
            {notice || 'Built-in audio playback for hands-free revision.'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handlePlayToggle}
          className="min-h-11 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5"
        >
          {status === 'playing' ? (
            <>
              <Pause className="w-4 h-4" />
              <span>Pause</span>
            </>
          ) : status === 'paused' ? (
            <>
              <Play className="w-4 h-4" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Listen</span>
            </>
          )}
        </button>

        {status !== 'idle' && (
          <button
            type="button"
            onClick={stopPlayback}
            aria-label="Stop audio playback"
            className="min-h-11 min-w-11 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-600 dark:text-slate-300 hover:border-emerald-500/60 transition-colors flex items-center justify-center"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
