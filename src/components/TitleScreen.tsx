import { useState } from 'react';
import {
  Check,
  Grid3x3,
  Hexagon,
  Palette,
  Play,
  RotateCcw,
  Users,
} from 'lucide-react';
import { CATEGORIES, TITLE_BG_IMAGE } from '../data/categories';
import { DEFAULT_TEAM_NAMES, TEAM_COLORS, THEMES } from '../data/themes';
import type {
  DifficultyPreset,
  GameMode,
  GameSettings,
  ThemeId,
} from '../types/game';
import { CategoryArt } from './CategoryArt';

interface TitleScreenProps {
  settings: GameSettings;
  themeId: ThemeId;
  askedCount: number;
  totalQuestions: number;
  onChangeTheme: (id: ThemeId) => void;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onResetHistory: () => void;
  onStart: () => void;
}

export function TitleScreen({
  settings,
  themeId,
  askedCount,
  totalQuestions,
  onChangeTheme,
  onUpdateSettings,
  onResetHistory,
  onStart,
}: TitleScreenProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const toggleCategory = (catId: string) => {
    const exists = settings.selectedCategoryIds.includes(catId);
    if (exists) {
      if (settings.selectedCategoryIds.length <= 2) return;
      onUpdateSettings({
        selectedCategoryIds: settings.selectedCategoryIds.filter((id) => id !== catId),
      });
    } else {
      if (settings.selectedCategoryIds.length >= 6) return;
      onUpdateSettings({
        selectedCategoryIds: [...settings.selectedCategoryIds, catId],
      });
    }
  };

  const setTeamName = (idx: number, val: string) => {
    const copy = [...settings.teamNames];
    copy[idx] = val;
    onUpdateSettings({ teamNames: copy });
  };

  const difficultyOptions: Array<{ id: DifficultyPreset; label: string }> = [
    { id: 'balanced', label: 'متوازن' },
    { id: 'medium-hard', label: 'متوسط وصعب' },
    { id: 'expert-only', label: 'تحدي النخبة' },
  ];

  const timerOptions: Array<20 | 30 | 45 | 60> = [20, 30, 45, 60];

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Full-bleed luxury Majlis backdrop */}
      {!imgFailed && (
        <div className="pointer-events-none fixed inset-0 z-0">
          <img
            src={TITLE_BG_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,10,15,0.68) 0%, var(--bg-canvas) 62%, var(--bg-canvas) 100%)',
            }}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-6 lg:px-10 lg:py-8">
        {/* Top Hero Lockup — Compact Widescreen TV Presence */}
        <section className="flex flex-col items-center justify-between gap-6 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-end">
          <div className="flex items-center gap-5">
            {/* Bespoke Golden Gathering Emblem */}
            <svg
              viewBox="0 0 80 80"
              className="h-16 w-16 shrink-0 lg:h-20 lg:w-20"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="goldEmblem" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f3d98b" />
                  <stop offset="50%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#8d6b18" />
                </linearGradient>
              </defs>
              <polygon
                points="40,4 72,22 72,58 40,76 8,58 8,22"
                fill="none"
                stroke="url(#goldEmblem)"
                strokeWidth="2.8"
              />
              <polygon
                points="40,14 63,27 63,53 40,66 17,53 17,27"
                fill="url(#goldEmblem)"
                fillOpacity="0.14"
                stroke="url(#goldEmblem)"
                strokeWidth="1.2"
              />
              <path
                d="M40 22 L45 34 L58 35 L48 44 L51 57 L40 50 L29 57 L32 44 L22 35 L35 34 Z"
                fill="url(#goldEmblem)"
              />
            </svg>

            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] lg:text-5xl">
                جمعتنا الذهبية
              </h1>
              <p className="mt-1.5 text-base text-[var(--text-secondary)] lg:text-lg">
                مسابقة ثقافية فاخرة لشاشة العائلة · أسئلة ذكية ومقاطع صوتية وبصرية ولعبة الحروف
              </p>
            </div>
          </div>

          {/* Primary Start Action & Theme Picker Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-end">
            <div
              className="flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2"
              role="group"
              aria-label="ألوان اللعبة"
            >
              <Palette className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {THEMES.map((t) => {
                const active = t.id === themeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onChangeTheme(t.id)}
                    title={`${t.name} — ${t.subtitle}`}
                    aria-label={`ثيم ${t.name}`}
                    aria-pressed={active}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-transform hover:scale-110 ${
                      active
                        ? 'scale-110 border-[var(--text-primary)]'
                        : 'border-transparent opacity-80'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${t.swatches[0]} 45%, ${t.swatches[2]} 100%)`,
                    }}
                  >
                    {active && <Check className="h-3.5 w-3.5 text-white drop-shadow" />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-xl bg-[var(--accent)] px-8 py-3.5 text-lg font-bold text-[var(--accent-ink)] shadow-lg transition-transform hover:scale-[1.02] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              <Play className="h-5 w-5 fill-current" />
              {settings.mode === 'huroof' ? 'ابدأ حروف مع ذهبي' : 'ابدأ المسابقة'}
            </button>
          </div>
        </section>

        {/* Landscape Setup Split: Left Controls / Right Category Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Setup Controls Column */}
          <section className="flex flex-col gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] lg:col-span-4">
            {/* Game Mode Toggle */}
            <div>
              <h2 className="mb-2.5 text-sm font-bold text-[var(--text-secondary)]">
                نمط اللعب
              </h2>
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-[var(--bg-canvas)] p-1.5">
                {(
                  [
                    { id: 'board', label: 'لوحة المسابقة', icon: Grid3x3 },
                    { id: 'huroof', label: 'حروف مع ذهبي', icon: Hexagon },
                  ] as Array<{ id: GameMode; label: string; icon: typeof Grid3x3 }>
                ).map((modeItem) => {
                  const Icon = modeItem.icon;
                  const active = settings.mode === modeItem.id;
                  return (
                    <button
                      key={modeItem.id}
                      type="button"
                      onClick={() => onUpdateSettings({ mode: modeItem.id })}
                      aria-pressed={active}
                      className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-bold transition-colors ${
                        active
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {modeItem.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Teams Setup */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <h2 className="flex items-center gap-1.5 text-sm font-bold text-[var(--text-secondary)]">
                  <Users className="h-4 w-4 text-[var(--accent)]" />
                  الفرق المشاركة
                </h2>
                {settings.mode === 'board' && (
                  <div className="flex items-center gap-1 rounded-lg bg-[var(--bg-canvas)] p-1">
                    {([2, 3, 4] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => onUpdateSettings({ teamCount: cnt })}
                        className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                          settings.teamCount === cnt
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {Array.from(
                  { length: settings.mode === 'huroof' ? 2 : settings.teamCount },
                  (_, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-2"
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full"
                        style={{ backgroundColor: TEAM_COLORS[idx] }}
                        aria-hidden="true"
                      />
                      <label htmlFor={`team-name-${idx}`} className="sr-only">
                        اسم الفريق {idx + 1}
                      </label>
                      <input
                        id={`team-name-${idx}`}
                        type="text"
                        value={settings.teamNames[idx] ?? DEFAULT_TEAM_NAMES[idx]}
                        onChange={(e) => setTeamName(idx, e.target.value)}
                        placeholder={DEFAULT_TEAM_NAMES[idx]}
                        maxLength={22}
                        className="w-full bg-transparent text-sm font-bold text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                      />
                      {settings.mode === 'huroof' && (
                        <span className="shrink-0 text-xs text-[var(--text-muted)]">
                          {idx === 0 ? 'فوق ↔ تحت' : 'يمين ↔ يسار'}
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Difficulty & Timer Options */}
            <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-4">
              {settings.mode === 'board' ? (
                <div>
                  <h2 className="mb-2 text-sm font-bold text-[var(--text-secondary)]">
                    مستوى الصعوبة
                  </h2>
                  <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--bg-canvas)] p-1">
                    {difficultyOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onUpdateSettings({ difficultyPreset: opt.id })}
                        className={`rounded-lg px-2 py-2 text-xs font-bold transition-colors ${
                          settings.difficultyPreset === opt.id
                            ? 'bg-[var(--bg-elevated)] text-[var(--accent)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <h2 className="mb-2 text-sm font-bold text-[var(--text-secondary)]">
                    حجم شبكة الحروف
                  </h2>
                  <div className="grid grid-cols-2 gap-2 rounded-xl bg-[var(--bg-canvas)] p-1">
                    {([4, 5] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onUpdateSettings({ huroofSize: sz })}
                        className={`rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                          settings.huroofSize === sz
                            ? 'bg-[var(--bg-elevated)] text-[var(--accent)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {sz} × {sz} ({sz * sz} حرف)
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h2 className="mb-2 text-sm font-bold text-[var(--text-secondary)]">
                  وقت الإجابة لكل سؤال
                </h2>
                <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-[var(--bg-canvas)] p-1">
                  {timerOptions.map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => onUpdateSettings({ timerSeconds: sec })}
                      className={`font-numeric rounded-lg py-1.5 text-sm font-bold transition-colors ${
                        settings.timerSeconds === sec
                          ? 'bg-[var(--bg-elevated)] text-[var(--accent)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {sec}ث
                    </button>
                  ))}
                </div>
              </div>

              {settings.mode === 'board' && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.showMcqByDefault}
                  onClick={() =>
                    onUpdateSettings({
                      showMcqByDefault: !settings.showMcqByDefault,
                    })
                  }
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-subtle)]"
                >
                  <span>إظهار خيارات متعددة مع السؤال</span>
                  <span
                    className={`relative flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                      settings.showMcqByDefault
                        ? 'bg-[var(--accent)]'
                        : 'bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                        settings.showMcqByDefault
                          ? '-translate-x-5'
                          : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>
              )}
            </div>

            {/* Non-repeating Question Bank Tracker */}
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-muted)]">
              <span className="font-numeric">
                بنك الأسئلة: {totalQuestions - askedCount} غير مستخدم من {totalQuestions}
              </span>
              {askedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetHistory}
                  className="flex items-center gap-1 whitespace-nowrap font-bold text-[var(--accent)] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  تصفير السجل
                </button>
              )}
            </div>
          </section>

          {/* Right: Rich Visual Category Grid (24 Categories!) */}
          <section className="flex flex-col gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {settings.mode === 'huroof'
                    ? 'معاينة فئات اللعبة (الوضع المختار: حروف مع ذهبي)'
                    : `اختر الفئات المشاركة (${settings.selectedCategoryIds.length} من 6)`}
                </h2>
                <p className="text-sm text-[var(--text-muted)]">
                  {settings.mode === 'huroof'
                    ? 'في حروف مع ذهبي يتنافس فريقان لتوصيل الجهتين المتقابلتين عبر ٢٥ خلية عربية.'
                    : 'الأسئلة تتغير عشوائياً بدون تكرار في كل مرة تبدأ فيها جولة جديدة.'}
                </p>
              </div>
              {settings.mode === 'board' && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({
                        selectedCategoryIds: [
                          'language_meanings',
                          'general_knowledge',
                          'flags_countries',
                          'cars_brands',
                          'cinema_movies',
                          'true_false',
                        ],
                      })
                    }
                    className="whitespace-nowrap rounded-lg border border-[var(--accent)] bg-[var(--accent)] px-3 py-1.5 text-xs font-bold text-[var(--accent-ink)] hover:brightness-105"
                  >
                    فئات سين جيم
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({
                        selectedCategoryIds: [
                          'ai_science_tech',
                          'tech_internet',
                          'anime_cartoons',
                          'saudi_heritage',
                          'riddles_numbers',
                          'video',
                        ],
                      })
                    }
                    className="whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-bold text-[var(--accent)] hover:brightness-110"
                  >
                    فئات جديدة ومبتكرة
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({
                        selectedCategoryIds: [
                          'islamic',
                          'saudi',
                          'football',
                          'logos',
                          'audio',
                          'video',
                        ],
                      })
                    }
                    className="whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    مختارات السهرة
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({
                        selectedCategoryIds: [
                          'history',
                          'geography',
                          'science',
                          'proverbs',
                          'series',
                          'cuisine',
                        ],
                      })
                    }
                    className="whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    ثقافة ومنوعات
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {CATEGORIES.map((cat) => {
                const selected = settings.selectedCategoryIds.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    aria-pressed={selected}
                    disabled={settings.mode === 'huroof'}
                    className={`group relative flex flex-col overflow-hidden rounded-xl border text-right transition-all ${
                      settings.mode === 'huroof'
                        ? 'cursor-default border-[var(--border-hairline)] opacity-75'
                        : selected
                          ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                          : 'border-[var(--border-hairline)] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <CategoryArt category={cat} className="h-24 w-full" />
                    <div className="absolute right-2 top-2">
                      {selected && settings.mode === 'board' && (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between bg-[var(--bg-surface-2)] px-3 py-2.5">
                      <span className="text-sm font-bold text-[var(--text-primary)]">
                        {cat.name}
                      </span>
                      <span className="mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)]">
                        {cat.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Quiet Control Hint Footer */}
        <p className="text-center text-xs text-[var(--text-muted)]">
          Enter للبدء · M لكتم الصوت · Esc للعودة · صُممت للعرض بالعرض الكامل على شاشة التلفاز
        </p>
      </div>
    </main>
  );
}
