import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  Lightbulb,
  Pause,
  Play,
  Repeat2,
  RotateCcw,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import {
  calculateAwardPoints,
  difficultyLabelArabic,
  getEliminatedOptionIndexes,
  shuffleArray,
} from '../game/engine';
import type {
  BoardTile,
  LifelineId,
  QuestionPhase,
  Team,
} from '../types/game';
import { soundEngine } from '../utils/audio';
import { ConceptIllustration } from './ConceptIllustration';
import { FlagClue } from './FlagClue';
import { AudioClue, LogoClue, VideoClue } from './MediaClues';

interface QuestionModalProps {
  tile: BoardTile;
  teams: Team[];
  activeTeamIndex: number;
  timerSeconds: number;
  stealSeconds: number;
  showMcqByDefault: boolean;
  onConsumeLifeline: (teamId: string, lifelineId: LifelineId) => void;
  onAward: (teamId: string | null, pointsEarned: number) => void;
  onCancel: () => void;
}

const LIFELINES: Array<{
  id: LifelineId;
  shortLabel: string;
  label: string;
  icon: typeof Sparkles;
}> = [
  { id: 'double', shortLabel: '×2', label: 'دبل ×2', icon: Sparkles },
  { id: 'extraTime', shortLabel: '+15ث', label: '+15 ثانية', icon: Clock },
  { id: 'hint', shortLabel: 'تلميح', label: 'تلميح / حذف', icon: Lightbulb },
  { id: 'consult', shortLabel: 'استشارة', label: 'استشارة', icon: Users },
  { id: 'pass', shortLabel: 'تمرير', label: 'تمرير', icon: Repeat2 },
];

export function QuestionModal({
  tile,
  teams,
  activeTeamIndex,
  timerSeconds,
  stealSeconds,
  showMcqByDefault,
  onConsumeLifeline,
  onAward,
  onCancel,
}: QuestionModalProps) {
  const { question } = tile;
  const category = CATEGORIES.find((c) => c.id === tile.categoryId);

  const [answeringTeamIdx, setAnsweringTeamIdx] = useState(activeTeamIndex);
  const answeringTeam = teams[answeringTeamIdx] ?? teams[0];

  const [phase, setPhase] = useState<QuestionPhase>('active');
  const [timeLeft, setTimeLeft] = useState(timerSeconds);
  const [maxTime, setMaxTime] = useState(timerSeconds);
  const [paused, setPaused] = useState(false);

  const [isDoubleActive, setIsDoubleActive] = useState(false);
  const [hintShown, setHintShown] = useState(false);
  const [consultBanner, setConsultBanner] = useState(false);
  const [showMcq, setShowMcq] = useState(showMcqByDefault);
  const [eliminatedIndexes, setEliminatedIndexes] = useState<number[]>([]);
  const [awardMode, setAwardMode] = useState<'full' | 'half'>('full');

  const shuffledOptions = useMemo(() => {
    if (!question.options) return [];
    return shuffleArray(question.options);
  }, [question.id, question.options]);

  const hasMedia =
    (question.type === 'logo' && Boolean(question.logoId)) ||
    (question.type === 'audio' && Boolean(question.audioClipId)) ||
    (question.type === 'video' && Boolean(question.videoSceneId)) ||
    (question.type === 'illustration' && Boolean(question.illustrationId)) ||
    (question.type === 'flag' && Boolean(question.flagId));

  // Countdown effect
  useEffect(() => {
    if (paused || phase === 'revealed') return;
    if (timeLeft <= 0) {
      if (phase === 'active') {
        soundEngine.playStealOpen();
        setPhase('open_to_all');
        setTimeLeft(stealSeconds);
        setMaxTime(stealSeconds);
      } else {
        soundEngine.playTimeout();
      }
      return;
    }

    const timer = window.setTimeout(() => {
      const next = timeLeft - 1;
      if (next <= 5 && next > 0) {
        soundEngine.playTick(next <= 3);
      }
      setTimeLeft(next);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [timeLeft, paused, phase, stealSeconds]);

  const handleOpenToAllNow = () => {
    soundEngine.playStealOpen();
    setPhase('open_to_all');
    setTimeLeft(stealSeconds);
    setMaxTime(stealSeconds);
    setPaused(false);
  };

  const handleReveal = () => {
    soundEngine.stopClip();
    soundEngine.playReveal();
    setPhase('revealed');
    setPaused(true);
  };

  const handleUseLifeline = (lifelineId: LifelineId) => {
    if (!answeringTeam.lifelines[lifelineId] || phase === 'revealed') return;
    soundEngine.playLifeline();
    onConsumeLifeline(answeringTeam.id, lifelineId);

    switch (lifelineId) {
      case 'double':
        setIsDoubleActive(true);
        break;
      case 'extraTime':
        setTimeLeft((t) => t + 15);
        setMaxTime((m) => Math.max(m, timeLeft + 15));
        break;
      case 'hint':
        setHintShown(true);
        if (shuffledOptions.length >= 3) {
          setShowMcq(true);
          setEliminatedIndexes(
            getEliminatedOptionIndexes(shuffledOptions, question.answer, 2)
          );
        }
        break;
      case 'consult':
        setConsultBanner(true);
        setTimeLeft((t) => Math.max(t, 30));
        setMaxTime((m) => Math.max(m, 30));
        break;
      case 'pass': {
        const nextIdx = (answeringTeamIdx + 1) % teams.length;
        setAnsweringTeamIdx(nextIdx);
        setTimeLeft(timerSeconds);
        setMaxTime(timerSeconds);
        setIsDoubleActive(false);
        break;
      }
    }
  };

  const progressPct = maxTime > 0 ? Math.max(0, (timeLeft / maxTime) * 100) : 0;
  const effectivePoints = calculateAwardPoints(
    tile.rowPoints,
    isDoubleActive,
    awardMode === 'half'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex h-[100dvh] max-h-[100dvh] w-full flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="active-question-title"
    >
      {/* Top Ribbon — mirrors Seen-Jeem Board Header */}
      <header
        className="relative shrink-0 border-b border-[var(--border-subtle)] px-2.5 py-1.5 sm:px-5 sm:py-2 [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:py-1"
        style={{
          background:
            'linear-gradient(90deg, var(--bg-surface) 0%, var(--accent-soft) 50%, var(--bg-surface) 100%)',
        }}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2">
          {/* RTL Start: Category + Points + Difficulty */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
            <span
              className="font-display shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold sm:px-3.5 sm:py-1 sm:text-sm [@media(max-height:540px)]:text-[11px]"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
                color: 'var(--accent-ink)',
              }}
            >
              {category?.name}
            </span>
            <span className="font-numeric shrink-0 whitespace-nowrap text-xs font-extrabold text-[var(--text-primary)] sm:text-base [@media(max-height:540px)]:text-xs">
              {tile.rowPoints} نقطة
              {isDoubleActive && (
                <span className="mr-1 text-[var(--accent)]"> (×2!)</span>
              )}
            </span>
            <span className="hidden whitespace-nowrap text-xs text-[var(--text-secondary)] sm:inline [@media(max-height:540px)]:hidden">
              · {difficultyLabelArabic(question.difficulty)}
            </span>
          </div>

          {/* Center: Live Timer + Pause/Reset */}
          {phase !== 'revealed' ? (
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <div
                className={`font-numeric flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-extrabold sm:gap-1.5 sm:px-4 sm:py-1 sm:text-lg [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:py-0.5 [@media(max-height:540px)]:text-sm ${
                  timeLeft <= 5
                    ? 'border-[var(--danger)] bg-[var(--danger)]/15 text-[var(--danger)]'
                    : phase === 'open_to_all'
                      ? 'border-[var(--warning)] bg-[var(--warning)]/15 text-[var(--warning)]'
                      : 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--accent)]'
                }`}
                data-testid="question-timer"
              >
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {String(timeLeft).padStart(2, '0')}ث
              </div>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'استئناف الوقت' : 'إيقاف الوقت مؤقتاً'}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-8 sm:w-8 [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:w-6"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
                ) : (
                  <Pause className="h-3.5 w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimeLeft(phase === 'open_to_all' ? stealSeconds : timerSeconds);
                  setMaxTime(phase === 'open_to_all' ? stealSeconds : timerSeconds);
                  setPaused(false);
                }}
                aria-label="إعادة ضبط الوقت"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-8 sm:w-8 [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:w-6"
              >
                <RotateCcw className="h-3.5 w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
              </button>
            </div>
          ) : (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--success)]/15 px-3 py-0.5 text-xs font-bold text-[var(--success)] sm:text-sm">
              <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              الإجابة الصحيحة
            </span>
          )}

          {/* RTL End: Team / Steal Status + Close */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {phase === 'open_to_all' ? (
              <span className="whitespace-nowrap rounded-full bg-[var(--warning)]/20 px-2.5 py-0.5 text-[11px] font-bold text-[var(--warning)] sm:px-3 sm:py-1 sm:text-xs">
                متاح لجميع الفرق!
              </span>
            ) : (
              <span
                className="hidden items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white sm:flex sm:px-3 sm:py-1 sm:text-xs [@media(max-height:540px)]:flex"
                style={{ backgroundColor: answeringTeam.color }}
              >
                {answeringTeam.name}
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.stopClip();
                onCancel();
              }}
              aria-label="إغلاق السؤال بدون احتساب"
              className="flex h-7 items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-[11px] font-bold text-[var(--text-secondary)] hover:border-[var(--danger)] hover:text-[var(--danger)] sm:h-8 sm:px-3 sm:text-xs [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:px-2"
            >
              <span className="hidden sm:inline [@media(max-height:540px)]:inline">رجوع</span>
              <X className="h-3.5 w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
            </button>
          </div>
        </div>

        {/* Flush Linear Countdown Progress Bar */}
        {phase !== 'revealed' && (
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--bg-canvas)]">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                backgroundColor:
                  timeLeft <= 5
                    ? 'var(--danger)'
                    : phase === 'open_to_all'
                      ? 'var(--warning)'
                      : 'var(--accent)',
              }}
            />
          </div>
        )}
      </header>

      {/* Main Zero-Scroll Single-Screen Stage */}
      <main className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col items-center justify-center gap-2 overflow-hidden px-3 py-2 sm:gap-4 sm:px-6 sm:py-4 lg:gap-5 lg:px-10 [@media(max-height:540px)]:gap-1.5 [@media(max-height:540px)]:px-3 [@media(max-height:540px)]:py-1.5">
        {/* Compact Status Pill Row (only shown when active) */}
        {(phase === 'open_to_all' || (consultBanner && phase !== 'revealed')) && (
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-2">
            {phase === 'open_to_all' && (
              <span className="rounded-full border border-[var(--warning)]/50 bg-[var(--warning)]/15 px-3 py-0.5 text-[11px] font-bold text-[var(--warning)] sm:px-4 sm:py-1 sm:text-sm">
                انتهى الوقت — السؤال متاح الآن لجميع الفرق للمنافسة!
              </span>
            )}
            {consultBanner && (
              <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-0.5 text-[11px] font-bold text-[var(--accent)] sm:px-4 sm:py-1 sm:text-sm">
                الاستشارة العائلية مفعّلة — مسموح التشاور مع الفريق!
              </span>
            )}
          </div>
        )}

        {/* Question + Optional Side-by-Side Media Clue */}
        {phase !== 'revealed' ? (
          <div
            className={`grid min-h-0 w-full items-center gap-3 sm:gap-5 ${
              hasMedia
                ? 'max-w-5xl grid-cols-1 md:grid-cols-[1.15fr_0.85fr] [@media(max-height:540px)]:grid-cols-[1.1fr_0.9fr]'
                : 'max-w-4xl grid-cols-1'
            }`}
          >
            {/* Question Prompt + MCQ + Hint Column */}
            <div className="flex min-h-0 flex-col items-center justify-center gap-2.5 sm:gap-4 [@media(max-height:540px)]:gap-1.5">
              <div className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-center shadow-lg sm:px-8 sm:py-6 lg:py-8 [@media(max-height:540px)]:rounded-xl [@media(max-height:540px)]:px-4 [@media(max-height:540px)]:py-2.5">
                <h2
                  id="active-question-title"
                  className={`font-bold leading-snug text-[var(--text-primary)] ${
                    hasMedia
                      ? 'text-base sm:text-xl lg:text-2xl [@media(max-height:540px)]:text-sm'
                      : 'text-lg sm:text-2xl lg:text-4xl [@media(max-height:540px)]:text-base'
                  }`}
                  style={{ textWrap: 'balance' }}
                >
                  {question.prompt}
                </h2>
              </div>

              {/* Compact 2x2 MCQ Options */}
              {showMcq && shuffledOptions.length > 0 && (
                <div className="grid w-full grid-cols-2 gap-1.5 sm:gap-2.5 [@media(max-height:540px)]:gap-1.5">
                  {shuffledOptions.map((opt, idx) => {
                    const removed = eliminatedIndexes.includes(idx);
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-opacity sm:px-4 sm:py-2.5 sm:text-base [@media(max-height:540px)]:rounded-lg [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:py-1 [@media(max-height:540px)]:text-xs ${
                          removed
                            ? 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] line-through opacity-50'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="font-numeric flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[11px] text-[var(--accent)] sm:h-7 sm:w-7 sm:text-sm [@media(max-height:540px)]:h-5 [@media(max-height:540px)]:w-5 [@media(max-height:540px)]:text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="line-clamp-2 leading-tight">{opt}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Compact Smart Hint Strip */}
              {hintShown && (
                <div className="w-full rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1.5 text-center text-xs font-medium text-[var(--text-primary)] sm:px-4 sm:py-2 sm:text-sm [@media(max-height:540px)]:py-1 [@media(max-height:540px)]:text-[11px]">
                  <span className="font-bold text-[var(--accent)]">تلميح ذكي: </span>
                  {question.hint}
                </div>
              )}
            </div>

            {/* Media Clue Column (Logo / Audio / Animated Video / Concept Illustration) */}
            {hasMedia && (
              <div className="flex min-h-0 w-full items-center justify-center">
                {question.type === 'logo' && question.logoId && (
                  <LogoClue logoId={question.logoId} />
                )}
                {question.type === 'audio' && question.audioClipId && (
                  <AudioClue clipId={question.audioClipId} title={question.audioTitle} />
                )}
                {question.type === 'video' && question.videoSceneId && (
                  <VideoClue sceneId={question.videoSceneId} title={question.videoTitle} />
                )}
                {question.type === 'illustration' && question.illustrationId && (
                  <ConceptIllustration
                    illustrationId={question.illustrationId}
                    title={question.illustrationTitle}
                  />
                )}
                {question.type === 'flag' && question.flagId && (
                  <FlagClue
                    flagId={question.flagId}
                    label={question.flagLabel}
                  />
                )}
              </div>
            )}
          </div>
        ) : (
          /* Revealed Single-Screen Answer Card */
          <div className="animate-subtle-pop flex w-full max-w-4xl flex-col items-center gap-2.5 sm:gap-4 [@media(max-height:540px)]:gap-2">
            {/* Compact Question Reminder */}
            <h2
              id="active-question-title"
              className="line-clamp-2 max-w-3xl text-center text-xs font-medium text-[var(--text-secondary)] sm:text-base [@media(max-height:540px)]:text-[11px]"
            >
              {question.prompt}
            </h2>

            {/* Bold Answer Showcase */}
            <div className="flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-[var(--accent)] bg-[var(--bg-surface)] px-5 py-4 text-center shadow-2xl sm:gap-3 sm:px-8 sm:py-7 lg:py-9 [@media(max-height:540px)]:rounded-xl [@media(max-height:540px)]:px-5 [@media(max-height:540px)]:py-3">
              <p className="font-display text-2xl font-bold leading-snug text-[var(--accent)] sm:text-4xl lg:text-5xl [@media(max-height:540px)]:text-xl">
                {question.answer}
              </p>
              {question.funFact && (
                <p className="line-clamp-3 max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-base [@media(max-height:540px)]:line-clamp-2 [@media(max-height:540px)]:text-[11px]">
                  {question.funFact}
                </p>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Anchored Action Dock — mirrors Seen-Jeem Footer Dock */}
      <footer className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 sm:px-5 sm:py-2.5 [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:py-1.5">
        {phase !== 'revealed' ? (
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-3">
            {/* RTL Start: Active Team Lifelines */}
            <div className="flex min-w-0 items-center gap-1 overflow-x-auto sm:gap-1.5">
              {LIFELINES.map((ll) => {
                const available = answeringTeam.lifelines[ll.id];
                const Icon = ll.icon;
                return (
                  <button
                    key={ll.id}
                    type="button"
                    disabled={!available}
                    onClick={() => handleUseLifeline(ll.id)}
                    title={ll.label}
                    className={`flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 text-[11px] font-bold transition-all sm:h-9 sm:gap-1.5 sm:px-3 sm:text-xs [@media(max-height:540px)]:h-7 [@media(max-height:540px)]:px-2 [@media(max-height:540px)]:text-[10px] ${
                      available
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                        : 'cursor-not-allowed border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] opacity-35 line-through'
                    }`}
                  >
                    <Icon className="h-3 w-3 shrink-0 text-[var(--accent)] sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
                    <span className="hidden lg:inline">{ll.label}</span>
                    <span className="lg:hidden">{ll.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Center: Primary Reveal Answer Button */}
            <button
              type="button"
              onClick={handleReveal}
              className="flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-[var(--accent-ink)] shadow-lg transition-transform hover:scale-[1.03] hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:h-11 sm:gap-2 sm:px-7 sm:text-base [@media(max-height:540px)]:h-8 [@media(max-height:540px)]:px-4 [@media(max-height:540px)]:text-xs"
            >
              <Eye className="h-4 w-4 sm:h-5 sm:w-5 [@media(max-height:540px)]:h-3.5 [@media(max-height:540px)]:w-3.5" />
              إظهار الإجابة الصحيحة
            </button>

            {/* RTL End: MCQ Toggle & Steal Button */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              {question.options && question.options.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowMcq((s) => !s)}
                  className={`flex h-8 items-center whitespace-nowrap rounded-full border px-2.5 text-[11px] font-bold transition-colors sm:h-9 sm:px-3.5 sm:text-xs [@media(max-height:540px)]:h-7 [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:text-[10px] ${
                    showMcq
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {showMcq ? 'إخفاء الخيارات' : 'خيارات'}
                </button>
              )}
              {phase === 'active' && (
                <button
                  type="button"
                  onClick={handleOpenToAllNow}
                  className="flex h-8 items-center whitespace-nowrap rounded-full border border-[var(--warning)]/40 bg-[var(--warning)]/15 px-2.5 text-[11px] font-bold text-[var(--warning)] hover:bg-[var(--warning)]/25 sm:h-9 sm:px-3.5 sm:text-xs [@media(max-height:540px)]:h-7 [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:text-[10px]"
                >
                  للجميع الآن
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Revealed Award Dock */
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-3">
            {/* Full / Half Switcher */}
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden text-xs font-bold text-[var(--text-secondary)] sm:inline [@media(max-height:540px)]:inline [@media(max-height:540px)]:text-[11px]">
                لمَن النقاط؟
              </span>
              <div className="flex items-center gap-1 rounded-full bg-[var(--bg-canvas)] p-0.5 text-[11px] font-bold sm:text-xs">
                <button
                  type="button"
                  onClick={() => setAwardMode('full')}
                  className={`rounded-full px-2.5 py-1 transition-colors sm:px-3.5 [@media(max-height:540px)]:py-0.5 [@media(max-height:540px)]:text-[10px] ${
                    awardMode === 'full'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  كامل ({calculateAwardPoints(tile.rowPoints, isDoubleActive, false)})
                </button>
                <button
                  type="button"
                  onClick={() => setAwardMode('half')}
                  className={`rounded-full px-2.5 py-1 transition-colors sm:px-3.5 [@media(max-height:540px)]:py-0.5 [@media(max-height:540px)]:text-[10px] ${
                    awardMode === 'half'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  نصف ({calculateAwardPoints(tile.rowPoints, isDoubleActive, true)})
                </button>
              </div>
            </div>

            {/* Team Award Buttons + None */}
            <div className="flex flex-1 items-center justify-end gap-1.5 overflow-x-auto sm:gap-2.5">
              {teams.map((team) => (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => onAward(team.id, effectivePoints)}
                  data-testid={`award-${team.id}`}
                  className="flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-bold text-white shadow transition-transform hover:scale-[1.03] active:scale-[0.98] sm:h-10 sm:gap-2 sm:px-6 sm:text-sm [@media(max-height:540px)]:h-8 [@media(max-height:540px)]:px-4 [@media(max-height:540px)]:text-xs"
                  style={{ backgroundColor: team.color }}
                >
                  <span>{team.name}</span>
                  <span className="font-numeric">+{effectivePoints}</span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => onAward(null, 0)}
                data-testid="award-none"
                className="flex h-9 shrink-0 items-center whitespace-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:h-10 sm:px-5 sm:text-sm [@media(max-height:540px)]:h-8 [@media(max-height:540px)]:px-3 [@media(max-height:540px)]:text-xs"
              >
                لا أحد (0)
              </button>
            </div>
          </div>
        )}
      </footer>
    </div>
  );
}
