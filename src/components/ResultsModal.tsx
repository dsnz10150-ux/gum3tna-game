import { useEffect } from 'react';
import { Award, Home, RotateCcw, Trophy } from 'lucide-react';
import { computeStandings } from '../game/engine';
import type { Team } from '../types/game';
import { soundEngine } from '../utils/audio';

interface ResultsModalProps {
  teams: Team[];
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export function ResultsModal({
  teams,
  onPlayAgain,
  onGoHome,
}: ResultsModalProps) {
  const { ranked, leaders, isTie } = computeStandings(teams);

  useEffect(() => {
    soundEngine.playVictory();
  }, []);

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[var(--bg-canvas)] p-6">
      {/* Subtle Golden Confetti */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 24 }, (_, idx) => (
          <span
            key={idx}
            className="absolute block h-3 w-2 rounded-sm"
            style={{
              left: `${(idx * 4.3) % 100}%`,
              backgroundColor:
                idx % 3 === 0
                  ? '#d4af37'
                  : idx % 3 === 1
                    ? '#2f9d7e'
                    : '#d95f4a',
              animation: `confettiFall ${3.2 + (idx % 5) * 0.5}s linear ${(idx % 7) * 0.25}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="animate-modal-enter relative z-10 flex w-full max-w-3xl flex-col gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center shadow-2xl lg:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--accent-soft)]">
          <Trophy className="h-10 w-10 text-[var(--accent)]" />
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)] lg:text-5xl">
            {isTie
              ? `تعادل بطولي بين ${leaders.map((l) => l.name).join(' و ')}!`
              : `مبروك الفوز لـ ${leaders[0]?.name}!`}
          </h1>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            نتائج جولة جمعتنا الذهبية النهائية
          </p>
        </div>

        {/* Ranked Team Cards */}
        <div className="flex flex-col gap-3">
          {ranked.map((team, idx) => (
            <div
              key={team.id}
              className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 ${
                idx === 0
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface-2)]'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span className="font-numeric flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-canvas)] text-lg font-bold text-[var(--accent)]">
                  {idx + 1}
                </span>
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: team.color }}
                  aria-hidden="true"
                />
                <div className="text-right">
                  <p className="text-lg font-bold text-[var(--text-primary)]">
                    {team.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    إجابات صحيحة: {team.correctCount} · وسائل مستخدمة: {team.lifelinesUsed}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {idx === 0 && <Award className="h-5 w-5 text-[var(--accent)]" />}
                <span className="font-numeric text-2xl font-bold text-[var(--accent)] lg:text-3xl">
                  {team.score}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            data-start="true"
            onClick={onPlayAgain}
            className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-8 py-3.5 text-base font-bold text-[var(--accent-ink)] shadow-lg transition-transform hover:scale-[1.02]"
          >
            <RotateCcw className="h-5 w-5" />
            جولة جديدة بأسئلة مختلفة
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-6 py-3.5 text-base font-bold text-[var(--text-primary)] hover:border-[var(--accent)]"
          >
            <Home className="h-5 w-5" />
            العودة للإعدادات
          </button>
        </div>
      </div>
    </main>
  );
}
