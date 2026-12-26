import { useState } from 'react';
import {
  Check,
  Grid3x3,
  Hexagon,
  Home,
  Minus,
  Palette,
  Plus,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { THEMES } from '../data/themes';
import type { GameMode, Team, ThemeId } from '../types/game';

interface ScoreboardBarProps {
  teams: Team[];
  activeTeamIndex: number;
  mode: GameMode;
  themeId: ThemeId;
  muted: boolean;
  onAdjustScore: (teamId: string, delta: number) => void;
  onSetActiveTeam: (idx: number) => void;
  onSwitchMode: (mode: GameMode) => void;
  onChangeTheme: (id: ThemeId) => void;
  onToggleMute: () => void;
  onShowResults: () => void;
  onGoHome: () => void;
}

export function ScoreboardBar({
  teams,
  activeTeamIndex,
  mode,
  themeId,
  muted,
  onAdjustScore,
  onSetActiveTeam,
  onSwitchMode,
  onChangeTheme,
  onToggleMute,
  onShowResults,
  onGoHome,
}: ScoreboardBarProps) {
  const [themeOpen, setThemeOpen] = useState(false);

  return (
    <header className="relative z-30 flex shrink-0 items-center justify-between gap-1.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1.5 sm:gap-2 sm:px-4 sm:py-2 [@media(max-height:540px)]:gap-1.5 [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:py-1">
      {/* Brand Mark */}
      <button
        type="button"
        onClick={onGoHome}
        className="font-display shrink-0 whitespace-nowrap text-sm font-bold text-[var(--accent)] hover:opacity-85 sm:text-xl [@media(max-height:540px)]:text-[13px]"
      >
        جمعتنا الذهبية
      </button>

      {/* Live Team Scoreboard with Manual +/- Controls */}
      <div
        className="flex min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto sm:gap-2.5 [@media(max-height:540px)]:gap-1.5"
        role="group"
        aria-label="لوحة نقاط الفرق"
      >
        {teams.map((team, idx) => {
          const isTurn = idx === activeTeamIndex;
          return (
            <div
              key={team.id}
              className={`flex min-w-0 shrink items-center gap-1 rounded-lg border px-1.5 py-0.5 transition-all sm:gap-2 sm:rounded-xl sm:px-3 sm:py-1.5 [@media(max-height:540px)]:gap-1 [@media(max-height:540px)]:rounded-lg [@media(max-height:540px)]:px-1.5 [@media(max-height:540px)]:py-0.5 ${
                isTurn
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface-2)]'
              }`}
            >
              <button
                type="button"
                onClick={() => onSetActiveTeam(idx)}
                title={`تحويل الدور إلى ${team.name}`}
                className="flex min-w-0 items-center gap-1 text-right sm:gap-1.5"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5"
                  style={{ backgroundColor: team.color }}
                  aria-hidden="true"
                />
                <span className="max-w-[74px] truncate text-[11px] font-bold text-[var(--text-primary)] sm:max-w-[116px] sm:text-sm [@media(max-height:540px)]:max-w-[72px] [@media(max-height:540px)]:text-[11px]">
                  {team.name}
                </span>
              </button>

              <span
                className="font-numeric shrink-0 min-w-[26px] text-center text-xs font-bold text-[var(--text-primary)] sm:min-w-[54px] sm:text-lg [@media(max-height:540px)]:min-w-[28px] [@media(max-height:540px)]:text-xs"
                data-testid={`score-${team.id}`}
              >
                {team.score}
              </span>

              <div className="flex shrink-0 items-center gap-0.5 border-r border-[var(--border-hairline)] pr-1 sm:gap-1 sm:pr-2 [@media(max-height:540px)]:gap-0.5 [@media(max-height:540px)]:pr-1">
                <button
                  type="button"
                  onClick={() => onAdjustScore(team.id, 100)}
                  aria-label={`إضافة 100 نقطة لـ ${team.name}`}
                  className="flex h-5 w-5 items-center justify-center rounded-md bg-[var(--bg-elevated)] text-[var(--success)] hover:brightness-125 sm:h-7 sm:w-7 sm:rounded-lg [@media(max-height:540px)]:h-5 [@media(max-height:540px)]:w-5 [@media(max-height:540px)]:rounded-md"
                >
                  <Plus className="h-3 w-3 stroke-[2.5] sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onAdjustScore(team.id, -100)}
                  aria-label={`خصم 100 نقطة من ${team.name}`}
                  className="flex h-5 w-5 items-center justify-center rounded-md bg-[var(--bg-elevated)] text-[var(--danger)] hover:brightness-125 sm:h-7 sm:w-7 sm:rounded-lg [@media(max-height:540px)]:h-5 [@media(max-height:540px)]:w-5 [@media(max-height:540px)]:rounded-md"
                >
                  <Minus className="h-3 w-3 stroke-[2.5] sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact Utility Controls */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5 [@media(max-height:540px)]:gap-1">
        <button
          type="button"
          onClick={() => onSwitchMode(mode === 'board' ? 'huroof' : 'board')}
          className="flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-2 text-[11px] font-bold text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-9 sm:gap-1.5 sm:px-3 sm:text-xs [@media(max-height:540px)]:h-7 [@media(max-height:540px)]:gap-1 [@media(max-height:540px)]:px-2 [@media(max-height:540px)]:text-[10px]"
        >
          {mode === 'board' ? (
            <>
              <Hexagon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)] sm:h-4 sm:w-4 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
              حروف مع ذهبي
            </>
          ) : (
            <>
              <Grid3x3 className="h-3.5 w-3.5 shrink-0 text-[var(--accent)] sm:h-4 sm:w-4 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
              لوحة الأسئلة
            </>
          )}
        </button>

        {/* Live Theme Picker Popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setThemeOpen((v) => !v)}
            aria-label="تغيير ألوان اللعبة"
            aria-expanded={themeOpen}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-9 sm:w-9 [@media(max-height:540px)]:h-7 [@media(max-height:540px)]:w-7"
          >
            <Palette className="h-3.5 w-3.5 sm:h-4 sm:w-4 [@media(max-height:540px)]:h-3.5 [@media(max-height:540px)]:w-3.5" />
          </button>
          {themeOpen && (
            <div className="absolute left-0 top-9 z-50 w-52 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-2xl sm:top-11 [@media(max-height:540px)]:top-8">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onChangeTheme(t.id);
                    setThemeOpen(false);
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-right text-sm font-bold text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-4 w-4 rounded-full border border-white/30"
                      style={{
                        background: `linear-gradient(135deg, ${t.swatches[0]} 45%, ${t.swatches[2]} 100%)`,
                      }}
                    />
                    {t.name}
                  </span>
                  {themeId === t.id && <Check className="h-4 w-4 text-[var(--accent)]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-9 sm:w-9 [@media(max-height:540px)]:h-7 [@media(max-height:540px)]:w-7"
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5 text-[var(--danger)] sm:h-4 sm:w-4 [@media(max-height:540px)]:h-3.5 [@media(max-height:540px)]:w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 [@media(max-height:540px)]:h-3.5 [@media(max-height:540px)]:w-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onShowResults}
          aria-label="عرض النتائج النهائية"
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--accent)] hover:border-[var(--accent)] sm:h-9 sm:w-9 [@media(max-height:540px)]:h-7 [@media(max-height:540px)]:w-7"
        >
          <Trophy className="h-3.5 w-3.5 sm:h-4 sm:w-4 [@media(max-height:540px)]:h-3.5 [@media(max-height:540px)]:w-3.5" />
        </button>

        <button
          type="button"
          onClick={onGoHome}
          aria-label="العودة للإعدادات"
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:h-9 sm:w-9 [@media(max-height:540px)]:h-7 [@media(max-height:540px)]:w-7"
        >
          <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4 [@media(max-height:540px)]:h-3.5 [@media(max-height:540px)]:w-3.5" />
        </button>
      </div>
    </header>
  );
}
