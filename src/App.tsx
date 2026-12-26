/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { HuroofBoard } from './components/HuroofBoard';
import { QuestionModal } from './components/QuestionModal';
import { QuizBoard } from './components/QuizBoard';
import { ResultsModal } from './components/ResultsModal';
import { ScoreboardBar } from './components/ScoreboardBar';
import { TitleScreen } from './components/TitleScreen';
import { DEFAULT_SELECTED_CATEGORIES } from './data/categories';
import { ALL_QUESTIONS } from './data/questions';
import {
  DEFAULT_TEAM_NAMES,
  DEFAULT_THEME_ID,
  TEAM_COLORS,
  THEMES,
} from './data/themes';
import {
  adjustTeamScore,
  buildQuizBoard,
  consumeLifeline,
  createTeams,
  isBoardComplete,
  nextTurnIndex,
} from './game/engine';
import type {
  BoardColumn,
  BoardTile,
  GameMode,
  GameScreen,
  GameSettings,
  LifelineId,
  Team,
  ThemeId,
} from './types/game';
import { soundEngine } from './utils/audio';

const STORAGE_THEME_KEY = 'golden_gathering_theme_v1';
const STORAGE_ASKED_KEY = 'golden_gathering_asked_v1';
const STORAGE_LAST_BOARD_KEY = 'golden_gathering_last_board_v1';
const STORAGE_HUROOF_ASKED_KEY = 'golden_gathering_huroof_asked_v1';
const STORAGE_SETTINGS_KEY = 'golden_gathering_settings_v1';

const DEFAULT_SETTINGS: GameSettings = {
  mode: 'board',
  teamCount: 2,
  teamNames: [...DEFAULT_TEAM_NAMES],
  selectedCategoryIds: [...DEFAULT_SELECTED_CATEGORIES],
  difficultyPreset: 'balanced',
  timerSeconds: 30,
  stealSeconds: 15,
  showMcqByDefault: false,
  huroofSize: 5,
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = loadJson<ThemeId>(STORAGE_THEME_KEY, DEFAULT_THEME_ID);
    return THEMES.some((t) => t.id === saved) ? saved : DEFAULT_THEME_ID;
  });

  const [settings, setSettings] = useState<GameSettings>(() => ({
    ...DEFAULT_SETTINGS,
    ...loadJson<Partial<GameSettings>>(STORAGE_SETTINGS_KEY, {}),
  }));

  const [askedIds, setAskedIds] = useState<Set<string>>(
    () => new Set(loadJson<string[]>(STORAGE_ASKED_KEY, []))
  );
  const [lastBoardIds, setLastBoardIds] = useState<Set<string>>(
    () => new Set(loadJson<string[]>(STORAGE_LAST_BOARD_KEY, []))
  );
  const [askedHuroofIds, setAskedHuroofIds] = useState<Set<string>>(
    () => new Set(loadJson<string[]>(STORAGE_HUROOF_ASKED_KEY, []))
  );

  const [screen, setScreen] = useState<GameScreen>('title');
  const [teams, setTeams] = useState<Team[]>(() =>
    createTeams(settings.teamCount, settings.teamNames, TEAM_COLORS)
  );
  const [activeTeamIndex, setActiveTeamIndex] = useState(0);
  const [columns, setColumns] = useState<BoardColumn[]>([]);
  const [activeTile, setActiveTile] = useState<BoardTile | null>(null);
  const [muted, setMuted] = useState(false);

  // Apply theme attribute to root element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
    const themeObj = THEMES.find((t) => t.id === themeId);
    if (themeObj?.isLight) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, JSON.stringify(themeId));
    } catch {
      // Ignore storage quota errors
    }
  }, [themeId]);

  // Persist settings & asked histories
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore
    }
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ASKED_KEY, JSON.stringify([...askedIds]));
    } catch {
      // Ignore
    }
  }, [askedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_LAST_BOARD_KEY,
        JSON.stringify([...lastBoardIds])
      );
    } catch {
      // Ignore
    }
  }, [lastBoardIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_HUROOF_ASKED_KEY,
        JSON.stringify([...askedHuroofIds])
      );
    } catch {
      // Ignore
    }
  }, [askedHuroofIds]);

  // Mirror screen state for accessibility / verification
  useEffect(() => {
    const mapped =
      screen === 'title'
        ? 'title'
        : screen === 'results'
          ? 'gameover'
          : 'playing';
    document.body.dataset.state = mapped;
  }, [screen]);

  const buildFreshBoard = useCallback(
    (excludeCurrent: BoardColumn[] = []) => {
      const excludeSet = new Set<string>(lastBoardIds);
      for (const col of excludeCurrent) {
        for (const tile of col.tiles) {
          excludeSet.add(tile.question.id);
        }
      }
      const board = buildQuizBoard(
        settings.selectedCategoryIds,
        ALL_QUESTIONS,
        askedIds,
        settings.difficultyPreset,
        undefined,
        excludeSet
      );
      const nextLast = new Set<string>();
      for (const col of board) {
        for (const tile of col.tiles) {
          nextLast.add(tile.question.id);
        }
      }
      setLastBoardIds(nextLast);
      return board;
    },
    [askedIds, lastBoardIds, settings.difficultyPreset, settings.selectedCategoryIds]
  );

  const startGame = useCallback(
    (overrideMode?: GameMode) => {
      const targetMode = overrideMode ?? settings.mode;
      const effectiveCount: 2 | 3 | 4 =
        targetMode === 'huroof' ? 2 : settings.teamCount;
      const freshTeams = createTeams(
        effectiveCount,
        settings.teamNames,
        TEAM_COLORS
      );
      setTeams(freshTeams);
      setActiveTeamIndex(0);
      setActiveTile(null);

      if (targetMode === 'board') {
        setColumns(buildFreshBoard(columns));
        setScreen('board');
      } else {
        setScreen('huroof');
      }
      soundEngine.playTileSelect();
    },
    [buildFreshBoard, columns, settings]
  );

  // Support ?autostart=1 and ?mode=huroof query params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const modeParam = params.get('mode') === 'huroof' ? 'huroof' : 'board';
      setSettings((s) => ({ ...s, mode: modeParam }));
      startGame(modeParam);
    }
    // Run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key.toLowerCase() === 'm') {
        setMuted((prev) => {
          soundEngine.setMuted(!prev);
          return !prev;
        });
      }
      if (screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        startGame();
      }
      if (e.key === 'Escape' && activeTile) {
        soundEngine.stopClip();
        setActiveTile(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, activeTile, startGame]);

  const handleUpdateSettings = (patch: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectTile = (tile: BoardTile) => {
    soundEngine.playTileSelect();
    setActiveTile(tile);
    setAskedIds((prev) => {
      const next = new Set(prev);
      next.add(tile.question.id);
      return next;
    });
  };

  const handleConsumeLifeline = (teamId: string, lifelineId: LifelineId) => {
    setTeams((prev) => consumeLifeline(prev, teamId, lifelineId));
  };

  const handleAwardQuestion = (teamId: string | null, pointsEarned: number) => {
    if (!activeTile) return;
    if (teamId && pointsEarned > 0) {
      soundEngine.playAward();
      setTeams((prev) => adjustTeamScore(prev, teamId, pointsEarned, true));
    }

    const updatedCols = columns.map((col) => {
      if (col.categoryId !== activeTile.categoryId) return col;
      return {
        ...col,
        tiles: col.tiles.map((t) =>
          t.id === activeTile.id
            ? {
                ...t,
                answered: true,
                awardedTeamId: teamId,
                skipped: !teamId,
              }
            : t
        ),
      };
    });

    setColumns(updatedCols);
    setActiveTile(null);
    setActiveTeamIndex((idx) => nextTurnIndex(idx, teams.length));

    if (isBoardComplete(updatedCols)) {
      window.setTimeout(() => setScreen('results'), 450);
    }
  };

  const handleReshuffleBoard = () => {
    soundEngine.playTileSelect();
    setColumns(buildFreshBoard(columns));
  };

  const handleSwitchMode = (targetMode: GameMode) => {
    soundEngine.stopClip();
    setActiveTile(null);
    setSettings((prev) => ({ ...prev, mode: targetMode }));
    if (targetMode === 'board' && columns.length === 0) {
      setColumns(buildFreshBoard());
    }
    setScreen(targetMode);
  };

  const handleToggleMute = () => {
    setMuted((prev) => {
      soundEngine.setMuted(!prev);
      return !prev;
    });
  };

  const handleMarkHuroofAsked = (id: string) => {
    setAskedHuroofIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  if (screen === 'title') {
    return (
      <TitleScreen
        settings={settings}
        themeId={themeId}
        askedCount={askedIds.size}
        totalQuestions={ALL_QUESTIONS.length}
        onChangeTheme={setThemeId}
        onUpdateSettings={handleUpdateSettings}
        onResetHistory={() => {
          setAskedIds(new Set());
          setLastBoardIds(new Set());
          setAskedHuroofIds(new Set());
        }}
        onStart={() => startGame()}
      />
    );
  }

  if (screen === 'results') {
    return (
      <ResultsModal
        teams={teams}
        onPlayAgain={() => startGame(settings.mode)}
        onGoHome={() => setScreen('title')}
      />
    );
  }

  return (
    <div className="play-shell flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {screen === 'huroof' && (
        <ScoreboardBar
          teams={teams}
          activeTeamIndex={activeTeamIndex}
          mode="huroof"
          themeId={themeId}
          muted={muted}
          onAdjustScore={(teamId, delta) =>
            setTeams((prev) => adjustTeamScore(prev, teamId, delta))
          }
          onSetActiveTeam={setActiveTeamIndex}
          onSwitchMode={handleSwitchMode}
          onChangeTheme={setThemeId}
          onToggleMute={handleToggleMute}
          onShowResults={() => {
            soundEngine.stopClip();
            setScreen('results');
          }}
          onGoHome={() => {
            soundEngine.stopClip();
            setActiveTile(null);
            setScreen('title');
          }}
        />
      )}

      {screen === 'board' && (
        <QuizBoard
          columns={columns}
          teams={teams}
          activeTeamIndex={activeTeamIndex}
          themeId={themeId}
          muted={muted}
          onSelectTile={handleSelectTile}
          onReshuffleBoard={handleReshuffleBoard}
          onAdjustScore={(teamId, delta) =>
            setTeams((prev) => adjustTeamScore(prev, teamId, delta))
          }
          onSetActiveTeam={setActiveTeamIndex}
          onSwitchToHuroof={() => handleSwitchMode('huroof')}
          onChangeTheme={setThemeId}
          onToggleMute={handleToggleMute}
          onShowResults={() => {
            soundEngine.stopClip();
            setScreen('results');
          }}
          onGoHome={() => {
            soundEngine.stopClip();
            setActiveTile(null);
            setScreen('title');
          }}
        />
      )}

      {screen === 'huroof' && (
        <HuroofBoard
          teams={teams}
          size={settings.huroofSize}
          timerSeconds={settings.timerSeconds}
          askedHuroofIds={askedHuroofIds}
          onMarkHuroofAsked={handleMarkHuroofAsked}
          onAwardTeamScore={(teamId, delta) =>
            setTeams((prev) => adjustTeamScore(prev, teamId, delta, delta > 0))
          }
        />
      )}

      {activeTile && (
        <QuestionModal
          tile={activeTile}
          teams={teams}
          activeTeamIndex={activeTeamIndex}
          timerSeconds={settings.timerSeconds}
          stealSeconds={settings.stealSeconds}
          showMcqByDefault={settings.showMcqByDefault}
          onConsumeLifeline={handleConsumeLifeline}
          onAward={handleAwardQuestion}
          onCancel={() => setActiveTile(null)}
        />
      )}
    </div>
  );
}
