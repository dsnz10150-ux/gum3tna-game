import { useState } from 'react';
import {
  Check,
  Clock,
  Film,
  Flag,
  Headphones,
  Hexagon,
  Image as ImageIcon,
  Lightbulb,
  LogOut,
  Minus,
  Palette,
  Plus,
  Repeat2,
  Shuffle,
  Sparkles,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { THEMES } from '../data/themes';
import { difficultyLabelArabic } from '../game/engine';
import type {
  BoardColumn,
  BoardTile,
  LifelineId,
  Team,
  ThemeId,
} from '../types/game';
import { CategoryArt } from './CategoryArt';

interface QuizBoardProps {
  columns: BoardColumn[];
  teams: Team[];
  activeTeamIndex: number;
  themeId: ThemeId;
  muted: boolean;
  onSelectTile: (tile: BoardTile) => void;
  onReshuffleBoard: () => void;
  onAdjustScore: (teamId: string, delta: number) => void;
  onSetActiveTeam: (idx: number) => void;
  onSwitchToHuroof: () => void;
  onChangeTheme: (id: ThemeId) => void;
  onToggleMute: () => void;
  onShowResults: () => void;
  onGoHome: () => void;
}

const LIFELINE_META: Array<{
  id: LifelineId;
  label: string;
  Icon: typeof Sparkles;
}> = [
  { id: 'double', label: 'دبل ×2', Icon: Sparkles },
  { id: 'extraTime', label: '+15ث', Icon: Clock },
  { id: 'hint', label: 'تلميح', Icon: Lightbulb },
  { id: 'consult', label: 'استشارة', Icon: Users },
  { id: 'pass', label: 'تمرير', Icon: Repeat2 },
];

export function QuizBoard({
  columns,
  teams,
  activeTeamIndex,
  themeId,
  muted,
  onSelectTile,
  onReshuffleBoard,
  onAdjustScore,
  onSetActiveTeam,
  onSwitchToHuroof,
  onChangeTheme,
  onToggleMute,
  onShowResults,
  onGoHome,
}: QuizBoardProps) {
  const [themeOpen, setThemeOpen] = useState(false);

  const activeTeam = teams[activeTeamIndex] ?? teams[0];
  const totalTiles = columns.reduce((sum, c) => sum + c.tiles.length, 0);
  const doneTiles = columns.reduce(
    (sum, c) => sum + c.tiles.filter((t) => t.answered).length,
    0
  );

  // Classic Seen-Jeem 3x2 grid for 5-6 categories; responsive symmetry for 2-4
  const gridLayoutClass =
    columns.length <= 2
      ? 'grid-cols-2 grid-rows-1'
      : columns.length === 3
        ? 'grid-cols-3 grid-rows-1'
        : columns.length === 4
          ? 'grid-cols-2 grid-rows-2'
          : 'grid-cols-3 grid-rows-2';

  const renderCapsule = (tile: BoardTile, side: 'right' | 'left', catId: string) => {
    const winnerTeam = tile.awardedTeamId
      ? teams.find((t) => t.id === tile.awardedTeamId)
      : null;

    const roundClass =
      side === 'right'
        ? 'rounded-r-full rounded-l-[4px]'
        : 'rounded-l-full rounded-r-[4px]';

    const mediaTitle =
      tile.question.type === 'logo'
        ? 'سؤال شعار'
        : tile.question.type === 'audio'
          ? 'سؤال صوتي'
          : tile.question.type === 'video'
            ? 'مشهد متحرك'
            : tile.question.type === 'illustration'
              ? 'صورة تعبيرية'
              : tile.question.type === 'flag'
                ? 'علم دولة'
                : undefined;

    return (
      <button
        key={tile.id}
        type="button"
        disabled={tile.answered}
        onClick={() => onSelectTile(tile)}
        data-testid={`tile-${catId}-${side}-${tile.rowPoints}`}
        title={
          tile.answered
            ? winnerTeam
              ? `أُجيب بواسطة ${winnerTeam.name}`
              : 'تم تخطي السؤال'
            : `${tile.rowPoints} نقطة · ${difficultyLabelArabic(tile.question.difficulty)}${
                mediaTitle ? ` · ${mediaTitle}` : ''
              }`
        }
        className={`group relative flex min-h-0 flex-1 items-center justify-center border transition-all duration-150 ${roundClass} ${
          tile.answered
            ? 'cursor-default border-[var(--border-hairline)] bg-[var(--bg-surface)] opacity-45'
            : 'border-[var(--border-subtle)] bg-[var(--bg-surface-2)] hover:z-10 hover:scale-[1.03] hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)] hover:shadow-lg'
        }`}
      >
        {tile.answered ? (
          <div className="flex flex-col items-center justify-center leading-none">
            <span className="font-numeric text-xs font-bold text-[var(--text-muted)] line-through sm:text-base lg:text-lg [@media(max-height:540px)]:text-xs">
              {tile.rowPoints}
            </span>
            {winnerTeam && (
              <span
                className="mt-0.5 h-1.5 w-6 rounded-full sm:h-2 sm:w-8 [@media(max-height:540px)]:h-1 [@media(max-height:540px)]:w-5"
                style={{ backgroundColor: winnerTeam.color }}
                aria-label={winnerTeam.name}
              />
            )}
          </div>
        ) : (
          <div className="relative flex w-full items-center justify-center px-1">
            <span className="font-numeric text-base font-extrabold leading-none tracking-tight text-[var(--accent)] transition-transform duration-150 group-hover:scale-105 sm:text-2xl lg:text-[28px] [@media(max-height:540px)]:text-[15px]">
              {tile.rowPoints}
            </span>
            {tile.question.type === 'logo' && (
              <ImageIcon
                className={`absolute ${side === 'right' ? 'left-2 sm:left-2.5' : 'right-2 sm:right-2.5'} h-2.5 w-2.5 text-[var(--text-muted)] opacity-75 group-hover:text-[var(--accent)] sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5`}
                aria-label="سؤال شعار"
              />
            )}
            {tile.question.type === 'audio' && (
              <Headphones
                className={`absolute ${side === 'right' ? 'left-2 sm:left-2.5' : 'right-2 sm:right-2.5'} h-2.5 w-2.5 text-[var(--text-muted)] opacity-75 group-hover:text-[var(--accent)] sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5`}
                aria-label="سؤال صوتي"
              />
            )}
            {tile.question.type === 'video' && (
              <Film
                className={`absolute ${side === 'right' ? 'left-2 sm:left-2.5' : 'right-2 sm:right-2.5'} h-2.5 w-2.5 text-[var(--text-muted)] opacity-75 group-hover:text-[var(--accent)] sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5`}
                aria-label="مشهد متحرك"
              />
            )}
            {tile.question.type === 'illustration' && (
              <Sparkles
                className={`absolute ${side === 'right' ? 'left-2 sm:left-2.5' : 'right-2 sm:right-2.5'} h-2.5 w-2.5 text-[var(--text-muted)] opacity-75 group-hover:text-[var(--accent)] sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5`}
                aria-label="صورة تعبيرية"
              />
            )}
            {tile.question.type === 'flag' && (
              <Flag
                className={`absolute ${side === 'right' ? 'left-2 sm:left-2.5' : 'right-2 sm:right-2.5'} h-2.5 w-2.5 text-[var(--text-muted)] opacity-75 group-hover:text-[var(--accent)] sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5`}
                aria-label="علم دولة"
              />
            )}
          </div>
        )}
      </button>
    );
  };

  const renderTeamControlCard = (team: Team, idx: number, compact: boolean) => {
    const isTurn = idx === activeTeamIndex;
    return (
      <div
        className={`flex shrink-0 flex-col items-center justify-center gap-1 [@media(max-height:540px)]:gap-0.5 ${
          compact ? 'min-w-[100px] sm:min-w-[128px]' : 'min-w-[112px] sm:min-w-[152px]'
        }`}
      >
        <button
          type="button"
          onClick={() => onSetActiveTeam(idx)}
          title={`تحويل الدور إلى ${team.name}`}
          className={`flex w-full items-center justify-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm transition-all sm:px-3.5 sm:py-1 sm:text-xs [@media(max-height:540px)]:px-2 [@media(max-height:540px)]:py-[2px] [@media(max-height:540px)]:text-[10px] ${
            isTurn ? 'ring-2 ring-[var(--accent)] ring-offset-1 ring-offset-[var(--bg-surface)]' : 'opacity-85 hover:opacity-100'
          }`}
          style={{ backgroundColor: team.color }}
        >
          <span className="truncate max-w-[96px] sm:max-w-[130px]">{team.name}</span>
        </button>

        <div className="flex w-full items-center justify-between gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-1 py-0.5 [@media(max-height:540px)]:py-[1px]">
          <button
            type="button"
            onClick={() => onAdjustScore(team.id, 100)}
            aria-label={`إضافة 100 نقطة لـ ${team.name}`}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white transition-transform hover:scale-110 active:scale-95 sm:h-6 sm:w-6 [@media(max-height:540px)]:h-4 [@media(max-height:540px)]:w-4"
            style={{ backgroundColor: 'var(--success)' }}
          >
            <Plus className="h-3 w-3 stroke-[3] [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5" />
          </button>
          <span
            className="font-numeric min-w-[34px] text-center text-xs font-extrabold text-[var(--text-primary)] sm:min-w-[46px] sm:text-base [@media(max-height:540px)]:text-xs"
            data-testid={`score-${team.id}`}
          >
            {team.score}
          </span>
          <button
            type="button"
            onClick={() => onAdjustScore(team.id, -100)}
            aria-label={`خصم 100 نقطة من ${team.name}`}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white transition-transform hover:scale-110 active:scale-95 sm:h-6 sm:w-6 [@media(max-height:540px)]:h-4 [@media(max-height:540px)]:w-4"
            style={{ backgroundColor: 'var(--danger)' }}
          >
            <Minus className="h-3 w-3 stroke-[3] [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5" />
          </button>
        </div>
      </div>
    );
  };

  const renderTeamLifelines = (team: Team, alignEnd: boolean) => (
    <div
      className={`flex flex-col gap-0.5 ${alignEnd ? 'items-end' : 'items-start'}`}
    >
      <span className="text-[10px] font-bold text-[var(--text-secondary)] sm:text-[11px] [@media(max-height:540px)]:text-[9px]">
        مساعدات
      </span>
      <div className="flex items-center gap-1 sm:gap-1.5 [@media(max-height:540px)]:gap-1">
        {LIFELINE_META.map(({ id, label, Icon }) => {
          const available = team.lifelines[id];
          return (
            <span
              key={id}
              title={available ? `${label} متاحة` : `${label} مُستخدمة`}
              className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all sm:h-8 sm:w-8 [@media(max-height:540px)]:h-5 [@media(max-height:540px)]:w-5 ${
                available
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] opacity-35 line-through'
              }`}
            >
              <Icon className="h-3 w-3 sm:h-4 sm:w-4 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5" />
            </span>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-[var(--bg-canvas)]">
      {/* Seen-Jeem Luxury Top Accent Ribbon */}
      <header
        className="relative z-30 flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-2.5 py-1.5 sm:px-5 sm:py-2 [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:py-1"
        style={{
          background:
            'linear-gradient(90deg, var(--bg-surface) 0%, var(--accent-soft) 50%, var(--bg-surface) 100%)',
        }}
      >
        {/* RTL Start (Right): Active Team Turn Pill */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => onSetActiveTeam((activeTeamIndex + 1) % teams.length)}
            title="اضغط للتبديل إلى الفريق التالي"
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[11px] font-bold text-white shadow-sm transition-transform hover:scale-[1.02] sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:py-0.5 [@media(max-height:540px)]:text-[11px]"
            style={{ backgroundColor: activeTeam.color }}
          >
            <span className="whitespace-nowrap">دور فريق : {activeTeam.name}</span>
          </button>

          <button
            type="button"
            onClick={onSwitchToHuroof}
            className="flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-[11px] font-bold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] sm:h-8 sm:gap-1.5 sm:px-3 sm:text-xs [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:px-2 [@media(max-height:540px)]:text-[10px]"
          >
            <Hexagon className="h-3.5 w-3.5 text-[var(--accent)] [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
            حروف مع ذهبي
          </button>
        </div>

        {/* Center: Progress + New Random Questions */}
        <div className="hidden items-center gap-2 sm:flex [@media(max-height:540px)]:flex [@media(max-height:540px)]:gap-1.5">
          <span className="font-numeric whitespace-nowrap rounded-full bg-[var(--bg-surface)]/80 px-2.5 py-0.5 text-[11px] font-bold text-[var(--text-secondary)] sm:text-xs [@media(max-height:540px)]:px-2 [@media(max-height:540px)]:text-[10px]">
            {doneTiles} / {totalTiles}
          </span>
          <button
            type="button"
            onClick={onReshuffleBoard}
            className="flex h-7 items-center gap-1 whitespace-nowrap rounded-full border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-2.5 text-[11px] font-bold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] sm:h-8 sm:gap-1.5 sm:px-3 sm:text-xs [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:px-2 [@media(max-height:540px)]:text-[10px]"
          >
            <Shuffle className="h-3 w-3 sm:h-3.5 sm:w-3.5 [@media(max-height:540px)]:h-2.5 [@media(max-height:540px)]:w-2.5" />
            أسئلة جديدة
          </button>
        </div>

        {/* RTL End (Left): Theme, Mute, Results & Exit */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          {/* Compact shuffle for very narrow screens */}
          <button
            type="button"
            onClick={onReshuffleBoard}
            aria-label="أسئلة جديدة عشوائية"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent)] sm:hidden [@media(max-height:540px)]:hidden"
          >
            <Shuffle className="h-3.5 w-3.5" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeOpen((v) => !v)}
              aria-label="تغيير ألوان اللعبة"
              aria-expanded={themeOpen}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-8 sm:w-8 [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:w-6"
            >
              <Palette className="h-3.5 w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
            </button>
            {themeOpen && (
              <div className="absolute left-0 top-9 z-50 w-52 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-2xl">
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
                    {themeId === t.id && (
                      <Check className="h-4 w-4 text-[var(--accent)]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] sm:h-8 sm:w-8 [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:w-6"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-[var(--danger)] [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
            )}
          </button>

          <button
            type="button"
            onClick={onShowResults}
            aria-label="عرض النتائج النهائية"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent)] hover:border-[var(--accent)] sm:h-8 sm:w-8 [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:w-6"
          >
            <Trophy className="h-3.5 w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            aria-label="الخروج للإعدادات"
            className="flex h-7 items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-[11px] font-bold text-[var(--text-secondary)] hover:border-[var(--danger)] hover:text-[var(--danger)] sm:h-8 sm:px-3 sm:text-xs [@media(max-height:540px)]:h-6 [@media(max-height:540px)]:px-2 [@media(max-height:540px)]:text-[10px]"
          >
            <span className="hidden sm:inline [@media(max-height:540px)]:inline">الخروج</span>
            <LogOut className="h-3.5 w-3.5 [@media(max-height:540px)]:h-3 [@media(max-height:540px)]:w-3" />
          </button>
        </div>
      </header>

      {/* Main Iconic Seen-Jeem 3x2 Category Pod Grid */}
      <main className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col overflow-hidden px-2 py-2 sm:px-4 sm:py-3 lg:px-6 lg:py-4 [@media(max-height:540px)]:px-2 [@media(max-height:540px)]:py-1.5">
        <div
          className={`grid min-h-0 flex-1 gap-x-3 gap-y-2 sm:gap-x-5 sm:gap-y-3.5 lg:gap-x-7 lg:gap-y-5 [@media(max-height:540px)]:gap-x-2.5 [@media(max-height:540px)]:gap-y-2 ${gridLayoutClass}`}
        >
          {columns.map((col) => {
            const cat = CATEGORIES.find((c) => c.id === col.categoryId);
            if (!cat) return null;

            const rightTiles = col.tiles.filter(
              (t) => t.side === 'right' || !t.side
            );
            const leftTiles = col.tiles.filter((t) => t.side === 'left');

            return (
              <div
                key={col.categoryId}
                className="grid min-h-0 grid-cols-[1fr_1.28fr_1fr] items-stretch gap-1 sm:gap-1.5 [@media(max-height:540px)]:gap-[3px]"
              >
                {/* Right Side (RTL first): 200 / 400 / 600 outer-right rounded capsules */}
                <div className="flex min-h-0 flex-col gap-1 sm:gap-1.5 [@media(max-height:540px)]:gap-[3px]">
                  {rightTiles.map((tile) => renderCapsule(tile, 'right', cat.id))}
                </div>

                {/* Center Tall Category Art Card with Signature Bottom Title Ribbon */}
                <div className="relative flex min-h-0 flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-md sm:rounded-xl">
                  <div className="relative min-h-0 flex-1 overflow-hidden">
                    <CategoryArt category={cat} className="h-full w-full" />
                  </div>
                  <div
                    className="flex shrink-0 items-center justify-center px-1.5 py-1 text-center sm:px-2 sm:py-1.5 [@media(max-height:540px)]:py-[3px]"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <h2 className="font-display text-center text-[9.5px] font-bold leading-tight sm:text-[11px] lg:text-[13px] xl:text-[15px] [@media(max-height:540px)]:text-[9.5px]">
                      {cat.name}
                    </h2>
                  </div>
                </div>

                {/* Left Side (RTL third): 200 / 400 / 600 outer-left rounded capsules */}
                <div className="flex min-h-0 flex-col gap-1 sm:gap-1.5 [@media(max-height:540px)]:gap-[3px]">
                  {leftTiles.map((tile) => renderCapsule(tile, 'left', cat.id))}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Iconic Seen-Jeem Bottom Teams & Lifelines Dock */}
      <footer className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 sm:px-5 sm:py-2 [@media(max-height:540px)]:px-2.5 [@media(max-height:540px)]:py-1">
        {teams.length === 2 ? (
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-4">
            {/* RTL Start (Right): Team 1 + Lifelines */}
            <div className="flex items-center gap-2 sm:gap-4">
              {renderTeamControlCard(teams[0], 0, false)}
              {renderTeamLifelines(teams[0], false)}
            </div>

            {/* Subtle Center Brand Watermark */}
            <div className="hidden flex-col items-center justify-center opacity-40 select-none md:flex [@media(max-height:540px)]:hidden">
              <span className="font-display text-xl font-bold tracking-wide text-[var(--accent)] lg:text-2xl">
                جمعتنا الذهبية
              </span>
            </div>
            <span className="font-display hidden text-xs font-bold text-[var(--accent)] opacity-45 select-none [@media(max-height:540px)]:inline">
              جمعتنا الذهبية
            </span>

            {/* RTL End (Left): Team 2 Lifelines + Team 2 */}
            <div className="flex items-center gap-2 sm:gap-4">
              {renderTeamLifelines(teams[1], true)}
              {renderTeamControlCard(teams[1], 1, false)}
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-[1440px] items-center justify-around gap-2 overflow-x-auto sm:gap-3">
            {teams.map((team, idx) => {
              const remaining = Object.values(team.lifelines).filter(Boolean).length;
              return (
                <div key={team.id} className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
                  {renderTeamControlCard(team, idx, true)}
                  <span
                    className="font-numeric rounded-full border border-[var(--border-subtle)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent)] sm:text-xs"
                    title="وسائل المساعدة المتبقية"
                  >
                    {remaining}/5
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </footer>
    </div>
  );
}
