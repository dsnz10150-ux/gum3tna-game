import type {
  BoardColumn,
  BoardTile,
  Difficulty,
  DifficultyPreset,
  HuroofCell,
  HuroofQuestion,
  LifelineId,
  Question,
  Team,
} from '../types/game';

export const BOARD_POINT_ROWS: Array<200 | 400 | 600> = [200, 400, 600];

export const BOARD_SLOTS: Array<{ rowPoints: 200 | 400 | 600; side: 'right' | 'left' }> = [
  { rowPoints: 200, side: 'right' },
  { rowPoints: 400, side: 'right' },
  { rowPoints: 600, side: 'right' },
  { rowPoints: 200, side: 'left' },
  { rowPoints: 400, side: 'left' },
  { rowPoints: 600, side: 'left' },
];

export const ARABIC_LETTERS: string[] = [
  'أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص',
  'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'هـ', 'و', 'ي',
];

/**
 * Cryptographically-seeded random float in [0, 1) when Web Crypto is available,
 * so every game and reshuffle produces fresh unpredictable orders.
 */
export function secureRandom(): number {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buf);
    return buf[0] / 0x100000000;
  }
  return Math.random();
}

/**
 * Standard Fisher-Yates shuffle returning a new array without mutating input.
 * Accepts an optional RNG function returning [0, 1) for deterministic testing.
 */
export function shuffleArray<T>(
  items: readonly T[],
  rng: () => number = secureRandom
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createInitialLifelines(): Record<LifelineId, boolean> {
  return {
    double: true,
    extraTime: true,
    hint: true,
    consult: true,
    pass: true,
  };
}

export function createTeams(
  count: 2 | 3 | 4,
  names: string[],
  colors: string[]
): Team[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `team-${idx + 1}`,
    name: names[idx]?.trim() || `فريق ${idx + 1}`,
    color: colors[idx % colors.length],
    score: 0,
    correctCount: 0,
    lifelinesUsed: 0,
    lifelines: createInitialLifelines(),
  }));
}

export function getDesiredDifficultyForRow(
  rowPoints: 200 | 400 | 600 | 800 | 1000,
  preset: DifficultyPreset
): Difficulty[] {
  if (preset === 'expert-only') {
    if (rowPoints <= 200) return ['medium', 'hard', 'expert', 'easy'];
    if (rowPoints <= 400) return ['hard', 'expert', 'medium', 'easy'];
    return ['expert', 'hard', 'medium', 'easy'];
  }
  if (preset === 'medium-hard') {
    switch (rowPoints) {
      case 200:
        return ['medium', 'easy', 'hard', 'expert'];
      case 400:
        return ['hard', 'medium', 'expert', 'easy'];
      case 600:
        return ['expert', 'hard', 'medium', 'easy'];
      case 800:
        return ['hard', 'expert', 'medium', 'easy'];
      case 1000:
        return ['expert', 'hard', 'medium', 'easy'];
    }
  }
  // balanced: 200 = easy/medium, 400 = medium/hard, 600 = hard/expert
  switch (rowPoints) {
    case 200:
      return ['easy', 'medium', 'hard', 'expert'];
    case 400:
      return ['medium', 'hard', 'easy', 'expert'];
    case 600:
      return ['hard', 'expert', 'medium', 'easy'];
    case 800:
      return ['hard', 'expert', 'medium', 'easy'];
    case 1000:
      return ['expert', 'hard', 'medium', 'easy'];
  }
}

export function difficultyLabelArabic(diff: Difficulty): string {
  switch (diff) {
    case 'easy':
      return 'سهل';
    case 'medium':
      return 'متوسط';
    case 'hard':
      return 'صعب';
    case 'expert':
      return 'تحدي النخبة';
  }
}

/**
 * Builds a Seen-Jeem-style randomized quiz board with 6 paired slots per category
 * (200 / 400 / 600 on both right & left sides).
 * Strictly avoids previously asked IDs AND immediately preceding board IDs so every
 * new game or reshuffle serves fresh, non-repeating questions.
 */
export function buildQuizBoard(
  selectedCategoryIds: string[],
  allQuestions: Question[],
  askedIds: Set<string>,
  preset: DifficultyPreset = 'balanced',
  rng: () => number = secureRandom,
  excludeIds: Set<string> = new Set()
): BoardColumn[] {
  return selectedCategoryIds.map((categoryId) => {
    const categoryPool = allQuestions.filter((q) => q.categoryId === categoryId);
    const usedInBoard = new Set<string>();
    const chosenMap = new Map<string, Question>();

    // Randomize the order in which slots pick candidates so even recycling shuffles across rows
    const pickOrder = shuffleArray(BOARD_SLOTS, rng);

    for (const slot of pickOrder) {
      const slotKey = `${slot.side}-${slot.rowPoints}`;
      const preferredOrder = getDesiredDifficultyForRow(slot.rowPoints, preset);
      let chosen: Question | undefined;

      // Pass 1: completely unseen & not on previous board, matching preferred difficulty
      for (const diff of preferredOrder) {
        const candidates = shuffleArray(
          categoryPool.filter(
            (q) =>
              q.difficulty === diff &&
              !askedIds.has(q.id) &&
              !excludeIds.has(q.id) &&
              !usedInBoard.has(q.id)
          ),
          rng
        );
        if (candidates.length > 0) {
          chosen = candidates[0];
          break;
        }
      }

      // Pass 2: completely unseen & not on previous board, any difficulty
      if (!chosen) {
        const fallbackUnseen = shuffleArray(
          categoryPool.filter(
            (q) =>
              !askedIds.has(q.id) &&
              !excludeIds.has(q.id) &&
              !usedInBoard.has(q.id)
          ),
          rng
        );
        chosen = fallbackUnseen[0];
      }

      // Pass 3: unseen (may overlap previous board only if bank is very small)
      if (!chosen) {
        const anyUnseen = shuffleArray(
          categoryPool.filter(
            (q) => !askedIds.has(q.id) && !usedInBoard.has(q.id)
          ),
          rng
        );
        chosen = anyUnseen[0];
      }

      // Pass 4: recycle seen questions NOT on previous board, matching difficulty
      if (!chosen) {
        for (const diff of preferredOrder) {
          const recycled = shuffleArray(
            categoryPool.filter(
              (q) =>
                q.difficulty === diff &&
                !excludeIds.has(q.id) &&
                !usedInBoard.has(q.id)
            ),
            rng
          );
          if (recycled.length > 0) {
            chosen = recycled[0];
            break;
          }
        }
      }

      // Pass 5: recycle any question not on previous board
      if (!chosen) {
        const recycledAny = shuffleArray(
          categoryPool.filter(
            (q) => !excludeIds.has(q.id) && !usedInBoard.has(q.id)
          ),
          rng
        );
        chosen = recycledAny[0];
      }

      // Pass 6: last resort (any unused in current board)
      if (!chosen) {
        const lastResort = shuffleArray(
          categoryPool.filter((q) => !usedInBoard.has(q.id)),
          rng
        );
        chosen = lastResort[0] ?? categoryPool[0];
      }

      if (chosen) {
        usedInBoard.add(chosen.id);
        chosenMap.set(slotKey, chosen);
      }
    }

    // Emit tiles in deterministic Seen-Jeem order: right 200/400/600, then left 200/400/600
    const tiles: BoardTile[] = [];
    for (const slot of BOARD_SLOTS) {
      const slotKey = `${slot.side}-${slot.rowPoints}`;
      const question = chosenMap.get(slotKey);
      if (question) {
        tiles.push({
          id: `${categoryId}-${slot.side}-${slot.rowPoints}-${question.id}`,
          categoryId,
          rowPoints: slot.rowPoints,
          side: slot.side,
          question,
          answered: false,
          awardedTeamId: null,
          skipped: false,
        });
      }
    }

    return { categoryId, tiles };
  });
}

export function calculateAwardPoints(
  basePoints: number,
  isDoubleActive: boolean,
  isHalfAward: boolean = false
): number {
  const multiplied = isDoubleActive ? basePoints * 2 : basePoints;
  return isHalfAward ? Math.round(multiplied / 2) : multiplied;
}

export function adjustTeamScore(
  teams: Team[],
  teamId: string,
  delta: number,
  incrementCorrect: boolean = false
): Team[] {
  return teams.map((team) => {
    if (team.id !== teamId) return team;
    return {
      ...team,
      score: Math.max(-2000, team.score + delta),
      correctCount: incrementCorrect ? team.correctCount + 1 : team.correctCount,
    };
  });
}

export function consumeLifeline(
  teams: Team[],
  teamId: string,
  lifelineId: LifelineId
): Team[] {
  return teams.map((team) => {
    if (team.id !== teamId) return team;
    if (!team.lifelines[lifelineId]) return team;
    return {
      ...team,
      lifelinesUsed: team.lifelinesUsed + 1,
      lifelines: {
        ...team.lifelines,
        [lifelineId]: false,
      },
    };
  });
}

export function nextTurnIndex(currentIdx: number, teamCount: number): number {
  if (teamCount <= 0) return 0;
  return (currentIdx + 1) % teamCount;
}

export function isBoardComplete(columns: BoardColumn[]): boolean {
  if (columns.length === 0) return false;
  return columns.every((col) => col.tiles.every((t) => t.answered));
}

export function computeStandings(teams: Team[]): {
  ranked: Team[];
  leaders: Team[];
  isTie: boolean;
} {
  const ranked = [...teams].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.correctCount - a.correctCount;
  });
  const topScore = ranked[0]?.score ?? 0;
  const leaders = ranked.filter((t) => t.score === topScore);
  return {
    ranked,
    leaders,
    isTie: leaders.length > 1,
  };
}

const ARABIC_DIACRITICS_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g;

function normalizeArabicText(text: string): string {
  return text
    .toLowerCase()
    .replace(ARABIC_DIACRITICS_RE, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Identifies the correct option index even when `answer` includes parenthetical
 * clarifications or fuller phrasing than the short MCQ label.
 */
export function findCorrectOptionIndex(
  options: string[],
  answer: string
): number {
  const trimmedAnswer = answer.trim();
  const exactIdx = options.findIndex((opt) => opt.trim() === trimmedAnswer);
  if (exactIdx !== -1) return exactIdx;

  const normAnswer = normalizeArabicText(answer);
  const normOptions = options.map(normalizeArabicText);

  const normExactIdx = normOptions.findIndex((opt) => opt === normAnswer);
  if (normExactIdx !== -1) return normExactIdx;

  // Prefer the longest option contained in the answer (or vice versa)
  let bestSubIdx = -1;
  let bestSubLen = 0;
  normOptions.forEach((opt, idx) => {
    if (!opt) return;
    if (normAnswer.includes(opt) || opt.includes(normAnswer)) {
      if (opt.length > bestSubLen) {
        bestSubLen = opt.length;
        bestSubIdx = idx;
      }
    }
  });
  if (bestSubIdx !== -1) return bestSubIdx;

  // Token overlap fallback (ignoring 1-character tokens and short partial matches)
  const answerTokens = new Set(
    normAnswer.split(' ').filter((t) => t.length >= 2)
  );
  let bestOverlapIdx = -1;
  let bestScore = 0;
  normOptions.forEach((opt, idx) => {
    const optTokens = opt.split(' ').filter((t) => t.length >= 2);
    const hits = optTokens.filter(
      (t) =>
        answerTokens.has(t) ||
        (t.length >= 4 &&
          [...answerTokens].some(
            (a) => a.length >= 4 && (a.includes(t) || t.includes(a))
          ))
    ).length;
    const score = optTokens.length > 0 ? hits / optTokens.length : 0;
    if (hits > 0 && score > bestScore) {
      bestScore = score;
      bestOverlapIdx = idx;
    }
  });

  return bestOverlapIdx;
}

/**
 * Picks 2 wrong MCQ options to eliminate for the hint lifeline.
 */
export function getEliminatedOptionIndexes(
  options: string[] | undefined,
  answer: string,
  count: number = 2,
  rng: () => number = secureRandom
): number[] {
  if (!options || options.length < 3) return [];
  const correctIdx = findCorrectOptionIndex(options, answer);
  const wrongIndexes = options
    .map((_, idx) => (idx !== correctIdx ? idx : -1))
    .filter((idx) => idx !== -1);
  return shuffleArray(wrongIndexes, rng).slice(0, Math.min(count, wrongIndexes.length));
}

// ======================================================
// Huroof (حروف مع ذهبي) Hexagonal Grid & Win Detection
// ======================================================

export function buildHuroofGrid(
  size: 4 | 5,
  rng: () => number = secureRandom
): HuroofCell[] {
  const chosenLetters = shuffleArray(ARABIC_LETTERS, rng).slice(0, size * size);
  const cells: HuroofCell[] = [];
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      cells.push({
        id: `hex-${row}-${col}`,
        row,
        col,
        letter: chosenLetters[row * size + col],
        ownerTeamId: null,
        questionId: null,
      });
    }
  }
  return cells;
}

/**
 * Returns valid neighbor coordinates for an odd-r offset horizontal pointy-top hex grid.
 */
export function getHexNeighbors(
  row: number,
  col: number,
  size: number
): Array<[number, number]> {
  const isOddRow = row % 2 === 1;
  const offsets: Array<[number, number]> = isOddRow
    ? [
        [0, -1],
        [0, 1],
        [-1, 0],
        [-1, 1],
        [1, 0],
        [1, 1],
      ]
    : [
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 0],
        [1, -1],
        [1, 0],
      ];

  return offsets
    .map(([dr, dc]) => [row + dr, col + dc] as [number, number])
    .filter(([nr, nc]) => nr >= 0 && nr < size && nc >= 0 && nc < size);
}

/**
 * Checks whether a team has connected opposite edges of the hex grid.
 * - `team-1` (vertical): connects top row (row === 0) to bottom row (row === size - 1)
 * - `team-2` (horizontal): connects col === 0 to col === size - 1
 * Returns the winning path of cell IDs if won, or null otherwise.
 */
export function checkHuroofWinner(
  cells: HuroofCell[],
  size: number,
  team1Id: string,
  team2Id: string
): { winnerTeamId: string; winningPath: string[] } | null {
  const map = new Map<string, HuroofCell>();
  for (const c of cells) {
    map.set(`${c.row},${c.col}`, c);
  }

  const findPath = (
    teamId: string,
    mode: 'vertical' | 'horizontal'
  ): string[] | null => {
    const queue: HuroofCell[] = [];
    const visited = new Set<string>();
    const parent = new Map<string, string | null>();

    for (let i = 0; i < size; i += 1) {
      const start = mode === 'vertical' ? map.get(`0,${i}`) : map.get(`${i},0`);
      if (start && start.ownerTeamId === teamId) {
        queue.push(start);
        visited.add(start.id);
        parent.set(start.id, null);
      }
    }

    while (queue.length > 0) {
      const current = queue.shift()!;
      const reachedGoal =
        mode === 'vertical' ? current.row === size - 1 : current.col === size - 1;

      if (reachedGoal) {
        const path: string[] = [];
        let cursor: string | null = current.id;
        while (cursor) {
          path.push(cursor);
          cursor = parent.get(cursor) ?? null;
        }
        return path.reverse();
      }

      for (const [nr, nc] of getHexNeighbors(current.row, current.col, size)) {
        const next = map.get(`${nr},${nc}`);
        if (next && next.ownerTeamId === teamId && !visited.has(next.id)) {
          visited.add(next.id);
          parent.set(next.id, current.id);
          queue.push(next);
        }
      }
    }

    return null;
  };

  const verticalWin = findPath(team1Id, 'vertical');
  if (verticalWin) return { winnerTeamId: team1Id, winningPath: verticalWin };

  const horizontalWin = findPath(team2Id, 'horizontal');
  if (horizontalWin) return { winnerTeamId: team2Id, winningPath: horizontalWin };

  return null;
}

/**
 * Picks a randomized question for a given Arabic letter, avoiding previously asked IDs first.
 */
export function pickHuroofQuestion(
  letter: string,
  allHuroofQuestions: HuroofQuestion[],
  askedIds: Set<string>,
  excludeId?: string | null,
  rng: () => number = secureRandom
): HuroofQuestion | null {
  const pool = allHuroofQuestions.filter((q) => q.letter === letter);
  if (pool.length === 0) return null;

  const unseen = shuffleArray(
    pool.filter((q) => !askedIds.has(q.id) && q.id !== excludeId),
    rng
  );
  if (unseen.length > 0) return unseen[0];

  const other = shuffleArray(
    pool.filter((q) => q.id !== excludeId),
    rng
  );
  return other[0] ?? pool[0];
}
