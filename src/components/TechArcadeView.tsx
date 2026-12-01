import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Gamepad2,
  RotateCcw,
  Shield,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  FILL_STACK_QUESTIONS,
  SKILL_SURF_GATES,
  TECH_BLITZ_QUESTIONS,
} from '../data/arcadeData';
import { playTone } from '../lib/soundFx';
import type {
  ArcadeGameId,
  BlitzQuestion,
  DifficultyTier,
  FillStackQuestion,
  SkillSurfGate,
} from '../types/academy';

interface TechArcadeViewProps {
  initialGame?: ArcadeGameId | null;
  onAwardXp: (amount: number, source: string) => void;
  totalXp: number;
}

const DIFFICULTIES: DifficultyTier[] = ['Beginner', 'Pro', 'Architect'];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function TechArcadeView({
  initialGame = null,
  onAwardXp,
  totalXp,
}: TechArcadeViewProps) {
  const [activeGame, setActiveGame] = useState<ArcadeGameId | null>(initialGame);
  const [muted, setMuted] = useState(false);

  const [bestScores, setBestScores] = useState<{
    fillStack: number;
    techBlitz: number;
    skillSurf: number;
  }>(() => {
    try {
      const raw = localStorage.getItem('intech_arcade_best');
      return raw
        ? (JSON.parse(raw) as { fillStack: number; techBlitz: number; skillSurf: number })
        : { fillStack: 0, techBlitz: 0, skillSurf: 0 };
    } catch {
      return { fillStack: 0, techBlitz: 0, skillSurf: 0 };
    }
  });

  const updateBestScore = useCallback(
    (key: 'fillStack' | 'techBlitz' | 'skillSurf', score: number) => {
      setBestScores((prev) => {
        if (score <= prev[key]) return prev;
        const next = { ...prev, [key]: score };
        try {
          localStorage.setItem('intech_arcade_best', JSON.stringify(next));
        } catch {
          // Ignore storage error
        }
        return next;
      });
    },
    []
  );

  useEffect(() => {
    if (initialGame) setActiveGame(initialGame);
  }, [initialGame]);

  return (
    <div className="space-y-8">
      {/* Arcade Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-slate-50">
            Tech Skill Arcade
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Sharpen engineering recall under pressure and earn XP toward your mastery rank.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold tabular-nums flex items-center gap-2">
            <Trophy className="w-4 h-4 text-emerald-500" />
            <span>{totalXp.toLocaleString()} XP</span>
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute arcade sound effects' : 'Mute arcade sound effects'}
            className="min-h-10 min-w-10 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-medium flex items-center gap-1.5 hover:border-emerald-500/50 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-500" />}
            <span>{muted ? 'Muted' : 'SFX On'}</span>
          </button>

          {activeGame && (
            <button
              type="button"
              onClick={() => setActiveGame(null)}
              className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              All Games
            </button>
          )}
        </div>
      </div>

      {/* Game Selector Grid */}
      {!activeGame && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Fill the Stack */}
          <article className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col">
            <div className="aspect-video w-full bg-slate-900 relative overflow-hidden">
              <img
                src="/src/assets/images/game_banner_code_completion_1796045092722.jpg"
                alt="Fill the Stack Code Completion Game Banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                <span className="font-semibold">Code &amp; Concept Puzzle</span>
                <span className="font-mono tabular-nums">Best: {bestScores.fillStack}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h2 className="text-lg font-bold font-display">Fill the Stack</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Complete missing syntax and architecture tokens across Beginner, Pro, and Architect tiers with combo multipliers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGame('fill-stack')}
                className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Play Fill the Stack</span>
              </button>
            </div>
          </article>

          {/* Card 2: 60-Second Tech Blitz */}
          <article className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col">
            <div className="aspect-video w-full bg-slate-900 relative overflow-hidden">
              <img
                src="/src/assets/images/game_banner_tech_blitz_1796045093341.jpg"
                alt="60-Second Tech Blitz Banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                <span className="font-semibold">60-Second Timed Sprint</span>
                <span className="font-mono tabular-nums">Best: {bestScores.techBlitz}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h2 className="text-lg font-bold font-display">60-Second Tech Blitz</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Race the 60-second clock through rapid-fire web, AI, cloud, and UI systems challenges. Build streaks for bonus XP.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGame('tech-blitz')}
                className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
              >
                <Timer className="w-4 h-4" />
                <span>Start 60s Blitz</span>
              </button>
            </div>
          </article>

          {/* Card 3: Skill Surf */}
          <article className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col">
            <div className="aspect-video w-full bg-slate-900 relative overflow-hidden">
              <img
                src="/src/assets/images/game_banner_skill_surf_1796045093907.jpg"
                alt="Skill Surf Endless Quiz Runner Banner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                <span className="font-semibold">3-Lane Quiz Runner</span>
                <span className="font-mono tabular-nums">Best: {bestScores.skillSurf}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h2 className="text-lg font-bold font-display">Skill Surf</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Steer your prism runner across 3 lanes into the correct answer gate before impact. Use Arrow keys, A/D, or lane taps.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGame('skill-surf')}
                className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" />
                <span>Launch Skill Surf</span>
              </button>
            </div>
          </article>
        </div>
      )}

      {activeGame === 'fill-stack' && (
        <FillStackGame
          muted={muted}
          onScoreUpdate={(score) => updateBestScore('fillStack', score)}
          onAwardXp={onAwardXp}
        />
      )}

      {activeGame === 'tech-blitz' && (
        <TechBlitzGame
          muted={muted}
          onScoreUpdate={(score) => updateBestScore('techBlitz', score)}
          onAwardXp={onAwardXp}
        />
      )}

      {activeGame === 'skill-surf' && (
        <SkillSurfGame
          muted={muted}
          onScoreUpdate={(score) => updateBestScore('skillSurf', score)}
          onAwardXp={onAwardXp}
        />
      )}
    </div>
  );
}

/* ---------------- Game 1: Fill the Stack ---------------- */
function FillStackGame({
  muted,
  onScoreUpdate,
  onAwardXp,
}: {
  muted: boolean;
  onScoreUpdate: (score: number) => void;
  onAwardXp: (xp: number, source: string) => void;
}) {
  const [difficulty, setDifficulty] = useState<DifficultyTier>('Beginner');
  const [questions, setQuestions] = useState<FillStackQuestion[]>(() =>
    shuffleArray(FILL_STACK_QUESTIONS.filter((q) => q.difficulty === 'Beginner'))
  );
  const [idx, setIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const startRound = (tier: DifficultyTier) => {
    setDifficulty(tier);
    setQuestions(shuffleArray(FILL_STACK_QUESTIONS.filter((q) => q.difficulty === tier)));
    setIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  };

  const current = questions[idx];

  const handleChoose = (optIdx: number) => {
    if (selectedOpt !== null || !current) return;
    setSelectedOpt(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    if (isCorrect) {
      playTone('success', muted);
      const nextStreak = streak + 1;
      const tierMult = difficulty === 'Architect' ? 3 : difficulty === 'Pro' ? 2 : 1;
      const earned = (40 + nextStreak * 15) * tierMult;
      const nextScore = score + earned;
      setStreak(nextStreak);
      setScore(nextScore);
      onScoreUpdate(nextScore);
      onAwardXp(earned, `Fill the Stack (${difficulty})`);
    } else {
      playTone('error', muted);
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-display">Fill the Stack</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Select the missing syntax or architectural keyword
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DIFFICULTIES.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => startRound(tier)}
              className={`min-h-9 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                difficulty === tier
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-100 dark:bg-[#080D0B] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 text-sm tabular-nums border-y border-slate-200 dark:border-slate-800/80 py-3">
        <span>
          Round: <strong>{Math.min(idx + 1, questions.length)}/{questions.length}</strong>
        </span>
        <span>
          Score: <strong className="text-emerald-600 dark:text-emerald-400">{score}</strong>
        </span>
        <span className="inline-flex items-center gap-1">
          <Flame className="w-4 h-4 text-amber-500" />
          Combo: <strong>{streak}x</strong>
        </span>
      </div>

      {finished || !current ? (
        <div className="py-10 text-center space-y-4">
          <h3 className="text-2xl font-bold font-display">
            {difficulty} Tier Complete
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Final score: <strong className="tabular-nums text-emerald-500">{score} XP</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => startRound(difficulty)}
              className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
            {difficulty !== 'Architect' && (
              <button
                type="button"
                onClick={() =>
                  startRound(difficulty === 'Beginner' ? 'Pro' : 'Architect')
                }
                className="min-h-11 px-5 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold text-sm"
              >
                Advance to {difficulty === 'Beginner' ? 'Pro' : 'Architect'} Tier
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {current.topic} · {current.difficulty}
            </p>
            <p className="text-base font-medium text-slate-900 dark:text-slate-100">
              {current.prompt}
            </p>
          </div>

          <pre className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-4 text-xs md:text-sm font-mono overflow-x-auto leading-relaxed">
            <code>
              {current.codeBefore}
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/50">
                {selectedOpt !== null
                  ? current.options[selectedOpt]
                  : `[[ ${current.blankLabel} ]]`}
              </span>
              {current.codeAfter}
            </code>
          </pre>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.options.map((opt, optIdx) => {
              const chosen = selectedOpt === optIdx;
              const isCorrect = optIdx === current.correctIndex;
              let btnClass =
                'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] hover:border-emerald-500/50';
              if (selectedOpt !== null) {
                if (isCorrect) {
                  btnClass =
                    'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
                } else if (chosen) {
                  btnClass =
                    'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selectedOpt !== null}
                  onClick={() => handleChoose(optIdx)}
                  className={`min-h-12 px-4 py-3 rounded-xl border text-left font-mono text-sm transition-colors flex items-center justify-between gap-2 ${btnClass}`}
                >
                  <span>{opt}</span>
                  {selectedOpt !== null && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                  {selectedOpt !== null && chosen && !isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-700 dark:text-slate-300 flex-1">
                {current.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-10 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 shrink-0"
              >
                {idx + 1 >= questions.length ? 'View Results' : 'Next Challenge'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------- Game 2: 60-Second Tech Blitz ---------------- */
function TechBlitzGame({
  muted,
  onScoreUpdate,
  onAwardXp,
}: {
  muted: boolean;
  onScoreUpdate: (score: number) => void;
  onAwardXp: (xp: number, source: string) => void;
}) {
  const [phase, setPhase] = useState<'menu' | 'playing' | 'done'>('menu');
  const [timeLeft, setTimeLeft] = useState(60);
  const [questions, setQuestions] = useState<BlitzQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<string>('');

  const startGame = () => {
    setQuestions(shuffleArray(TECH_BLITZ_QUESTIONS));
    setQIdx(0);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setTimeLeft(60);
    setFeedback('');
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setPhase('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const current = questions[qIdx % Math.max(questions.length, 1)];

  const handleAnswer = (optIdx: number) => {
    if (phase !== 'playing' || !current) return;
    if (optIdx === current.correctIndex) {
      playTone('success', muted);
      const nextStreak = streak + 1;
      const pts = 30 + nextStreak * 10;
      const nextScore = score + pts;
      setStreak(nextStreak);
      setScore(nextScore);
      setCorrectCount((c) => c + 1);
      setFeedback(`Correct! +${pts} XP`);
      onScoreUpdate(nextScore);
      onAwardXp(pts, '60-Second Tech Blitz');
    } else {
      playTone('error', muted);
      setStreak(0);
      setFeedback(`Missed — Answer: ${current.options[current.correctIndex]}`);
    }
    setQIdx((i) => i + 1);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-display">60-Second Tech Blitz</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Answer as many technical architecture questions as possible in 60 seconds
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm tabular-nums">
          <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#080D0B] border border-slate-200 dark:border-slate-800 font-bold">
            {timeLeft}s
          </span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {score} XP
          </span>
        </div>
      </div>

      {phase === 'menu' && (
        <div className="py-10 text-center space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Each correct answer boosts your combo multiplier. Ready for a 60-second sprint?
          </p>
          <button
            type="button"
            onClick={startGame}
            className="min-h-11 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400"
          >
            Start 60-Second Blitz
          </button>
        </div>
      )}

      {phase === 'playing' && current && (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{current.category}</span>
            <span className="tabular-nums">
              Streak: {streak}x · {feedback || 'Keep moving'}
            </span>
          </div>

          <h3 className="text-lg font-bold font-display text-slate-900 dark:text-slate-50">
            {current.question}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.options.map((opt, i) => (
              <button
                key={`${current.id}-${i}`}
                type="button"
                onClick={() => handleAnswer(i)}
                className="min-h-12 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-left text-sm font-medium hover:border-emerald-500/60 hover:bg-emerald-500/5 transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="py-10 text-center space-y-4">
          <h3 className="text-2xl font-bold font-display">Time&apos;s Up!</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
            You answered <strong>{correctCount}</strong> questions accurately for{' '}
            <strong className="text-emerald-500">{score} XP</strong>.
          </p>
          <button
            type="button"
            onClick={startGame}
            className="min-h-11 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Game 3: Skill Surf (3-Lane Quiz Runner) ---------------- */
function SkillSurfGame({
  muted,
  onScoreUpdate,
  onAwardXp,
}: {
  muted: boolean;
  onScoreUpdate: (score: number) => void;
  onAwardXp: (xp: number, source: string) => void;
}) {
  const [phase, setPhase] = useState<'menu' | 'playing' | 'gameover'>('menu');
  const [lane, setLane] = useState<0 | 1 | 2>(1);
  const [shields, setShields] = useState(3);
  const [score, setScore] = useState(0);
  const [gateIndex, setGateIndex] = useState(0);
  const [gateProgress, setGateProgress] = useState(0); // 0 to 100
  const [gates, setGates] = useState<SkillSurfGate[]>(() => shuffleArray(SKILL_SURF_GATES));
  const [lastOutcome, setLastOutcome] = useState<string>('');

  const laneRef = useRef<0 | 1 | 2>(1);
  laneRef.current = lane;

  const startSurf = () => {
    setGates(shuffleArray(SKILL_SURF_GATES));
    setLane(1);
    laneRef.current = 1;
    setShields(3);
    setScore(0);
    setGateIndex(0);
    setGateProgress(0);
    setLastOutcome('');
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setLane((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2) : 0));
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setLane((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 2));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'playing') return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      setGateProgress((prev) => {
        const speed = 22 + Math.min(gateIndex * 2.5, 22);
        const next = prev + speed * dt;
        if (next >= 86) {
          const currentGate = gates[gateIndex % gates.length];
          if (currentGate) {
            if (laneRef.current === currentGate.correctLane) {
              playTone('success', muted);
              setScore((s) => {
                const updated = s + 60;
                onScoreUpdate(updated);
                return updated;
              });
              onAwardXp(60, 'Skill Surf Gate');
              setLastOutcome(`Cleared: ${currentGate.lanes[currentGate.correctLane]} (+60 XP)`);
            } else {
              playTone('error', muted);
              setLastOutcome(`Missed! Correct lane was ${currentGate.lanes[currentGate.correctLane]}`);
              setShields((sh) => {
                const remaining = sh - 1;
                if (remaining <= 0) {
                  setPhase('gameover');
                }
                return remaining;
              });
            }
          }
          setGateIndex((g) => g + 1);
          return 0;
        }
        return next;
      });

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [phase, gateIndex, gates, muted, onScoreUpdate, onAwardXp]);

  const currentGate = gates[gateIndex % Math.max(gates.length, 1)];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-display">Skill Surf</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Steer into the correct answer lane before the data gate arrives
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm tabular-nums">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Shield className="w-4 h-4 text-emerald-500" />
            Shields: {shields}/3
          </span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {score} XP
          </span>
        </div>
      </div>

      {phase === 'menu' && (
        <div className="py-10 text-center space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Use Arrow Left/Right, A/D keys, or tap the lane controls below to surf through correct engineering gates.
          </p>
          <button
            type="button"
            onClick={startSurf}
            className="min-h-11 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400"
          >
            Start Skill Surf
          </button>
        </div>
      )}

      {phase === 'playing' && currentGate && (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold font-display text-slate-900 dark:text-slate-50">
              Gate Prompt: {currentGate.question}
            </span>
            <span className="text-xs text-emerald-700 dark:text-emerald-300">
              {lastOutcome || currentGate.topic}
            </span>
          </div>

          {/* 3-Lane Track */}
          <div className="relative h-72 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#050807] overflow-hidden grid grid-cols-3">
            {[0, 1, 2].map((laneIdx) => (
              <div
                key={laneIdx}
                onClick={() => setLane(laneIdx as 0 | 1 | 2)}
                className={`relative border-r last:border-r-0 border-slate-800/80 cursor-pointer transition-colors ${
                  lane === laneIdx ? 'bg-emerald-500/5' : ''
                }`}
              >
                {/* Approaching Gate */}
                <div
                  style={{ transform: `translateY(${gateProgress * 2.4}px)` }}
                  className="absolute top-3 left-2 right-2 rounded-lg border border-emerald-400/50 bg-[#0D1A15] px-2 py-2.5 text-center shadow-lg"
                >
                  <span className="text-xs font-mono font-semibold text-emerald-200 break-words">
                    {currentGate.lanes[laneIdx]}
                  </span>
                </div>

                {/* Runner Prism */}
                {lane === laneIdx && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/30 font-bold text-xs">
                    YOU
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Touch & Click Controls */}
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setLane((p) => (p > 0 ? ((p - 1) as 0 | 1 | 2) : 0))}
              className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Left</span>
            </button>
            <div className="flex items-center justify-center text-xs text-slate-500 font-medium">
              Tap Lane or Use A / D
            </div>
            <button
              type="button"
              onClick={() => setLane((p) => (p < 2 ? ((p + 1) as 0 | 1 | 2) : 2))}
              className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <span>Right</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {phase === 'gameover' && (
        <div className="py-10 text-center space-y-4">
          <h3 className="text-2xl font-bold font-display">Run Complete</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
            Total XP earned this run: <strong className="text-emerald-500">{score} XP</strong>
          </p>
          <button
            type="button"
            onClick={startSurf}
            className="min-h-11 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Surf Again</span>
          </button>
        </div>
      )}
    </div>
  );
}
