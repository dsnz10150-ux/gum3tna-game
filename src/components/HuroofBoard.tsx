import { useEffect, useState } from 'react';
import {
  Clock,
  Eye,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Trophy,
  X,
} from 'lucide-react';
import { HUROOF_QUESTIONS } from '../data/huroofQuestions';
import {
  buildHuroofGrid,
  checkHuroofWinner,
  difficultyLabelArabic,
  pickHuroofQuestion,
} from '../game/engine';
import type { HuroofCell, HuroofQuestion, Team } from '../types/game';
import { soundEngine } from '../utils/audio';

interface HuroofBoardProps {
  teams: Team[]; // uses first 2 teams
  size: 4 | 5;
  timerSeconds: number;
  askedHuroofIds: Set<string>;
  onMarkHuroofAsked: (id: string) => void;
  onAwardTeamScore: (teamId: string, delta: number) => void;
}

export function HuroofBoard({
  teams,
  size,
  timerSeconds,
  askedHuroofIds,
  onMarkHuroofAsked,
  onAwardTeamScore,
}: HuroofBoardProps) {
  const team1 = teams[0];
  const team2 = teams[1] ?? teams[0];

  const [cells, setCells] = useState<HuroofCell[]>(() => buildHuroofGrid(size));
  const [selectedCell, setSelectedCell] = useState<HuroofCell | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<HuroofQuestion | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timerSeconds);
  const [openToAll, setOpenToAll] = useState(false);
  const [winnerInfo, setWinnerInfo] = useState<{
    winnerTeamId: string;
    winningPath: string[];
  } | null>(null);

  useEffect(() => {
    setCells(buildHuroofGrid(size));
    setWinnerInfo(null);
    setSelectedCell(null);
    setCurrentQuestion(null);
  }, [size]);

  useEffect(() => {
    if (!selectedCell || revealed) return;
    if (timeLeft <= 0) {
      if (!openToAll) {
        soundEngine.playStealOpen();
        setOpenToAll(true);
        setTimeLeft(15);
      } else {
        soundEngine.playTimeout();
      }
      return;
    }
    const id = window.setTimeout(() => {
      const next = timeLeft - 1;
      if (next <= 5 && next > 0) soundEngine.playTick(next <= 3);
      setTimeLeft(next);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [selectedCell, revealed, timeLeft, openToAll]);

  const handleOpenCell = (cell: HuroofCell) => {
    if (winnerInfo) return;
    soundEngine.playTileSelect();
    const q = pickHuroofQuestion(cell.letter, HUROOF_QUESTIONS, askedHuroofIds);
    setSelectedCell(cell);
    setCurrentQuestion(q);
    setRevealed(false);
    setShowHint(false);
    setOpenToAll(false);
    setTimeLeft(timerSeconds);
    if (q) onMarkHuroofAsked(q.id);
  };

  const handleSwapQuestion = () => {
    if (!selectedCell) return;
    const q = pickHuroofQuestion(
      selectedCell.letter,
      HUROOF_QUESTIONS,
      askedHuroofIds,
      currentQuestion?.id
    );
    setCurrentQuestion(q);
    setRevealed(false);
    setShowHint(false);
    setOpenToAll(false);
    setTimeLeft(timerSeconds);
    if (q) onMarkHuroofAsked(q.id);
  };

  const handleAssignCell = (teamId: string | null) => {
    if (!selectedCell) return;
    soundEngine.playHexCapture();

    const updated = cells.map((c) =>
      c.id === selectedCell.id ? { ...c, ownerTeamId: teamId } : c
    );
    setCells(updated);

    if (teamId) {
      onAwardTeamScore(teamId, 200);
    }

    const win = checkHuroofWinner(updated, size, team1.id, team2.id);
    if (win) {
      setWinnerInfo(win);
      soundEngine.playVictory();
      onAwardTeamScore(win.winnerTeamId, 1000);
    }

    setSelectedCell(null);
    setCurrentQuestion(null);
  };

  const handleShuffleBoard = () => {
    soundEngine.playTileSelect();
    setCells(buildHuroofGrid(size));
    setWinnerInfo(null);
    setSelectedCell(null);
    setCurrentQuestion(null);
  };

  const winningTeam = winnerInfo
    ? [team1, team2].find((t) => t.id === winnerInfo.winnerTeamId)
    : null;

  const team1Count = cells.filter((c) => c.ownerTeamId === team1.id).length;
  const team2Count = cells.filter((c) => c.ownerTeamId === team2.id).length;

  const rows: HuroofCell[][] = Array.from({ length: size }, (_, r) =>
    cells.filter((c) => c.row === r).sort((a, b) => a.col - b.col)
  );

  const hexClass = size === 5 ? 'huroof-hex-5' : 'huroof-hex-4';
  const rowClass = size === 5 ? 'huroof-row-5' : 'huroof-row-4';

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-[1380px] flex-1 flex-col items-center justify-center gap-2 overflow-hidden px-3 py-1.5 sm:gap-4 sm:px-5 sm:py-3 [@media(max-height:540px)]:gap-1.5">
      {/* Compact Header & Legend */}
      <div className="flex w-full shrink-0 flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-3">
          <h1 className="font-display text-lg font-bold text-[var(--accent)] sm:text-2xl lg:text-3xl [@media(max-height:540px)]:text-base">
            حروف مع ذهبي
          </h1>
          <p className="hidden text-xs text-[var(--text-secondary)] md:block sm:text-sm [@media(max-height:540px)]:hidden">
            وصّل سلسلة متصلة بين جهتَي فريقك للفوز بالمسار الذهبي (+1000)
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-bold sm:gap-3 sm:rounded-xl sm:px-4 sm:py-1.5 sm:text-sm">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3" style={{ backgroundColor: team1.color }} />
              {team1.name}: <span className="font-numeric">{team1Count}</span>
              <span className="hidden text-[10px] font-normal text-[var(--text-muted)] sm:inline">(فوق↔تحت)</span>
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3" style={{ backgroundColor: team2.color }} />
              {team2.name}: <span className="font-numeric">{team2Count}</span>
              <span className="hidden text-[10px] font-normal text-[var(--text-muted)] sm:inline">(يمين↔يسار)</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleShuffleBoard}
            className="flex items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-2.5 py-1 text-[11px] font-bold text-[var(--text-primary)] hover:border-[var(--accent)] sm:gap-1.5 sm:rounded-xl sm:px-4 sm:py-2 sm:text-sm"
          >
            <Shuffle className="h-3.5 w-3.5 text-[var(--accent)] sm:h-4 sm:w-4" />
            لوحة جديدة
          </button>
        </div>
      </div>

      {/* Winner Celebration Banner */}
      {winningTeam && (
        <div
          className="animate-subtle-pop flex w-full max-w-2xl shrink-0 items-center justify-between gap-3 rounded-xl border-2 px-4 py-2 text-white shadow-xl sm:rounded-2xl sm:px-6 sm:py-3"
          style={{
            borderColor: '#f3d98b',
            backgroundColor: winningTeam.color,
          }}
        >
          <div className="flex items-center gap-2.5">
            <Trophy className="h-6 w-6 text-[#f3d98b] sm:h-8 sm:w-8" />
            <div>
              <p className="font-display text-base font-bold sm:text-2xl">
                مبروك! فاز {winningTeam.name} في حروف مع ذهبي!
              </p>
              <p className="hidden text-xs opacity-90 sm:block sm:text-sm">
                أكمل المسار المتصل بنجاح وحصل على مكافأة +1000 نقطة
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleShuffleBoard}
            className="shrink-0 rounded-lg bg-white/20 px-3 py-1.5 text-xs font-bold hover:bg-white/30 sm:rounded-xl sm:px-4 sm:py-2 sm:text-sm"
          >
            جولة جديدة
          </button>
        </div>
      )}

      {/* Honeycomb Frame Scaled for Zero-Scroll TV & Landscape Phone */}
      <div className="relative flex flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-10 py-3 shadow-[var(--shadow-card)] sm:rounded-3xl sm:px-16 sm:py-6 lg:px-20 lg:py-7 [@media(max-height:540px)]:px-10 [@media(max-height:540px)]:py-2.5">
        {/* Top Goal Edge (Team 1) */}
        <div
          className="mb-2 h-1.5 w-3/4 rounded-full sm:mb-3.5 sm:h-2.5 [@media(max-height:540px)]:mb-1.5"
          style={{ backgroundColor: team1.color }}
          aria-hidden="true"
        />

        {/* Right / Left Goal Edges (Team 2) */}
        <div
          className="pointer-events-none absolute inset-y-8 right-2.5 w-1.5 rounded-full sm:inset-y-12 sm:right-4 sm:w-2.5 [@media(max-height:540px)]:inset-y-6"
          style={{ backgroundColor: team2.color }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-8 left-2.5 w-1.5 rounded-full sm:inset-y-12 sm:left-4 sm:w-2.5 [@media(max-height:540px)]:inset-y-6"
          style={{ backgroundColor: team2.color }}
          aria-hidden="true"
        />

        {/* Hex Grid Rows */}
        <div dir="ltr" className="flex flex-col items-center px-3 select-none sm:px-4">
          {rows.map((rowCells, rIdx) => {
            const isOddRow = rIdx % 2 === 1;
            return (
              <div
                key={rIdx}
                className={`flex items-center justify-center gap-0.5 sm:gap-1 ${rowClass} ${
                  isOddRow ? 'is-odd' : 'is-even'
                }`}
              >
                {rowCells.map((cell) => {
                  const owner = cell.ownerTeamId
                    ? [team1, team2].find((t) => t.id === cell.ownerTeamId)
                    : null;
                  const isWinningHex = winnerInfo?.winningPath.includes(cell.id);

                  return (
                    <button
                      key={cell.id}
                      type="button"
                      onClick={() => handleOpenCell(cell)}
                      data-testid={`hex-${cell.row}-${cell.col}`}
                      aria-label={`حرف ${cell.letter}${owner ? ` — ملك ${owner.name}` : ''}`}
                      className={`group relative flex items-center justify-center font-display font-bold transition-transform duration-150 hover:z-20 hover:scale-105 ${hexClass} ${
                        isWinningHex ? 'animate-win-hex z-20' : ''
                      }`}
                    >
                      <svg
                        viewBox="0 0 100 112"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        aria-hidden="true"
                      >
                        <polygon
                          points="50,3 96,29 96,83 50,109 4,83 4,29"
                          fill={owner ? owner.color : 'var(--bg-surface-2)'}
                          stroke={
                            isWinningHex
                              ? '#f3d98b'
                              : owner
                                ? 'rgba(255,255,255,0.45)'
                                : 'var(--border-subtle)'
                          }
                          strokeWidth={isWinningHex ? '5' : '3'}
                          className="transition-colors duration-150 group-hover:stroke-[var(--accent)]"
                        />
                      </svg>
                      <span
                        className="relative z-10 drop-shadow"
                        style={{ color: owner ? '#ffffff' : 'var(--accent)' }}
                      >
                        {cell.letter}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Bottom Goal Edge (Team 1) */}
        <div
          className="mt-2 h-1.5 w-3/4 rounded-full sm:mt-3.5 sm:h-2.5 [@media(max-height:540px)]:mt-1.5"
          style={{ backgroundColor: team1.color }}
          aria-hidden="true"
        />
      </div>

      {/* Huroof Full-Screen Zero-Scroll Question Stage */}
      {selectedCell && currentQuestion && (
        <div
          className="fixed inset-0 z-50 flex h-[100dvh] max-h-[100dvh] w-full flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 sm:px-6 sm:py-2.5 [@media(max-height:540px)]:py-1.5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="hex-clip flex h-9 w-9 items-center justify-center bg-[var(--accent)] font-display text-lg font-bold text-[var(--accent-ink)] sm:h-12 sm:w-12 sm:text-2xl [@media(max-height:540px)]:h-8 [@media(max-height:540px)]:w-8 [@media(max-height:540px)]:text-base">
                {selectedCell.letter}
              </div>
              <div>
                <p className="text-xs font-bold text-[var(--accent)] sm:text-sm">
                  الإجابة تبدأ بحرف «{selectedCell.letter}»
                </p>
                <p className="text-[10px] text-[var(--text-muted)] sm:text-xs">
                  {difficultyLabelArabic(currentQuestion.difficulty)} · حروف مع ذهبي
                </p>
              </div>
            </div>

              <div className="flex items-center gap-2">
                <div
                  className={`font-numeric flex items-center gap-1.5 rounded-xl border px-3 py-1 text-base font-bold sm:py-1.5 sm:text-lg ${
                    timeLeft <= 5
                      ? 'border-[var(--danger)] text-[var(--danger)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--accent)]'
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  {String(timeLeft).padStart(2, '0')}ث
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCell(null)}
                  aria-label="إغلاق سؤال الحرف"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--text-secondary)] sm:h-9 sm:w-9"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden px-4 py-3 sm:gap-5 sm:px-8 [@media(max-height:540px)]:gap-2 [@media(max-height:540px)]:py-2">
            {openToAll && !revealed && (
              <div className="rounded-full border border-[var(--warning)]/50 bg-[var(--warning)]/15 px-4 py-1 text-center text-xs font-bold text-[var(--warning)] sm:text-sm">
                انتهى الوقت الأول — الجرس متاح الآن للجميع!
              </div>
            )}

            {!revealed ? (
              <>
                <div className="w-full max-w-3xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 text-center shadow-lg sm:px-8 sm:py-7 [@media(max-height:540px)]:px-5 [@media(max-height:540px)]:py-3">
                  <h2 className="text-lg font-bold leading-relaxed text-[var(--text-primary)] sm:text-2xl lg:text-4xl [@media(max-height:540px)]:text-base">
                    {currentQuestion.prompt}
                  </h2>
                </div>

                {showHint && (
                  <div className="w-full max-w-2xl rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-1.5 text-center text-xs text-[var(--text-primary)] sm:py-2 sm:text-sm">
                    <span className="font-bold text-[var(--accent)]">تلميح: </span>
                    {currentQuestion.hint}
                  </div>
                )}
              </>
            ) : (
              <div className="animate-subtle-pop flex w-full max-w-3xl flex-col items-center gap-2 sm:gap-3">
                <p className="line-clamp-2 text-center text-xs font-medium text-[var(--text-secondary)] sm:text-base">
                  {currentQuestion.prompt}
                </p>
                <div className="flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-[var(--accent)] bg-[var(--bg-surface)] px-5 py-4 text-center shadow-2xl sm:px-8 sm:py-7 [@media(max-height:540px)]:py-3">
                  <p className="font-display text-2xl font-bold text-[var(--accent)] sm:text-4xl lg:text-5xl [@media(max-height:540px)]:text-xl">
                    {currentQuestion.answer}
                  </p>
                  {currentQuestion.funFact && (
                    <p className="line-clamp-2 max-w-2xl text-xs text-[var(--text-secondary)] sm:text-base">
                      {currentQuestion.funFact}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 sm:px-6 sm:py-2.5 [@media(max-height:540px)]:py-1.5">
            {!revealed ? (
              <div className="mx-auto flex max-w-3xl items-center justify-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-10 sm:px-5 sm:text-sm"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-[var(--accent)] sm:h-4 sm:w-4" />
                  تلميح
                </button>
                <button
                  type="button"
                  onClick={handleSwapQuestion}
                  className="flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-3.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-10 sm:px-5 sm:text-sm"
                >
                  <RefreshCw className="h-3.5 w-3.5 text-[var(--accent)] sm:h-4 sm:w-4" />
                  سؤال آخر
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playReveal();
                    setRevealed(true);
                  }}
                  className="flex h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-xs font-bold text-[var(--accent-ink)] shadow-lg sm:h-11 sm:px-8 sm:text-base"
                >
                  <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                  إظهار الإجابة
                </button>
              </div>
            ) : (
              <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => handleAssignCell(team1.id)}
                  className="h-8 rounded-full px-4 text-xs font-bold text-white shadow transition-transform hover:scale-[1.03] sm:h-10 sm:px-6 sm:text-sm"
                  style={{ backgroundColor: team1.color }}
                >
                  لوّن لـ {team1.name} (+200)
                </button>
                <button
                  type="button"
                  onClick={() => handleAssignCell(team2.id)}
                  className="h-8 rounded-full px-4 text-xs font-bold text-white shadow transition-transform hover:scale-[1.03] sm:h-10 sm:px-6 sm:text-sm"
                  style={{ backgroundColor: team2.color }}
                >
                  لوّن لـ {team2.name} (+200)
                </button>
                <button
                  type="button"
                  onClick={() => handleAssignCell(null)}
                  className="flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 text-xs font-bold text-[var(--text-secondary)] sm:h-10 sm:px-5 sm:text-sm"
                >
                  <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  ترك فارغة
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
