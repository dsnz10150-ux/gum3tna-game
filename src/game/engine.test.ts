import test from 'node:test';
import assert from 'node:assert/strict';
import {
  adjustTeamScore,
  buildHuroofGrid,
  buildQuizBoard,
  calculateAwardPoints,
  checkHuroofWinner,
  computeStandings,
  consumeLifeline,
  createTeams,
  getEliminatedOptionIndexes,
  isBoardComplete,
  nextTurnIndex,
  pickHuroofQuestion,
} from './engine';
import type { HuroofQuestion, Question } from '../types/game';

function seededRng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeSampleQuestions(): Question[] {
  const diffs: Array<Question['difficulty']> = [
    'easy',
    'easy',
    'medium',
    'medium',
    'medium',
    'medium',
    'hard',
    'hard',
    'hard',
    'hard',
    'expert',
    'expert',
  ];
  const cats = ['history', 'saudi'];
  const list: Question[] = [];
  for (const cat of cats) {
    diffs.forEach((diff, i) => {
      list.push({
        id: `${cat}-q-${i}`,
        categoryId: cat,
        difficulty: diff,
        points: i < 2 ? 200 : i < 6 ? 400 : 600,
        prompt: `سؤال ${i} في ${cat}`,
        answer: `جواب ${i}`,
        hint: 'تلميح',
        funFact: 'معلومة',
        type: 'standard',
      });
    });
  }
  return list;
}

test('buildQuizBoard creates 6 unique paired Seen-Jeem tiles per category and skips asked/excluded IDs', () => {
  const questions = makeSampleQuestions();
  const asked = new Set<string>(['history-q-0', 'history-q-1']);
  const board1 = buildQuizBoard(['history', 'saudi'], questions, asked, 'balanced', seededRng(42));

  assert.equal(board1.length, 2);
  assert.equal(board1[0].tiles.length, 6);
  const historyIds = board1[0].tiles.map((t) => t.question.id);
  assert.equal(new Set(historyIds).size, 6, 'All 6 tiles in a category must be distinct');
  assert.equal(historyIds.includes('history-q-0'), false, 'Should avoid asked ID history-q-0');
  assert.equal(historyIds.includes('history-q-1'), false, 'Should avoid asked ID history-q-1');
  assert.deepEqual(
    board1[0].tiles.map((t) => `${t.side}-${t.rowPoints}`),
    ['right-200', 'right-400', 'right-600', 'left-200', 'left-400', 'left-600']
  );

  // Reshuffling while excluding board1 IDs should yield fresh non-repeating questions
  const board2 = buildQuizBoard(
    ['history'],
    questions,
    new Set(),
    'balanced',
    seededRng(99),
    new Set(historyIds)
  );
  const historyIds2 = board2[0].tiles.map((t) => t.question.id);
  const overlap = historyIds2.filter((id) => historyIds.includes(id));
  assert.equal(overlap.length, 0, 'Reshuffled board must avoid all 6 questions from board1');
});

test('buildQuizBoard gracefully recycles when unseen bank is smaller than 6', () => {
  const questions = makeSampleQuestions().filter((q) => q.categoryId === 'history');
  const asked = new Set<string>(questions.map((q) => q.id));
  const board = buildQuizBoard(['history'], questions, asked, 'medium-hard', seededRng(7));
  assert.equal(board[0].tiles.length, 6);
  assert.equal(new Set(board[0].tiles.map((t) => t.question.id)).size, 6);
});

test('calculateAwardPoints supports double lifeline and half awards', () => {
  assert.equal(calculateAwardPoints(600, false, false), 600);
  assert.equal(calculateAwardPoints(600, true, false), 1200);
  assert.equal(calculateAwardPoints(600, false, true), 300);
  assert.equal(calculateAwardPoints(600, true, true), 600);
});

test('adjustTeamScore, consumeLifeline, and turn rotation work accurately', () => {
  let teams = createTeams(3, ['أ', 'ب', 'ج'], ['#111', '#222', '#333']);
  teams = adjustTeamScore(teams, 'team-1', 400, true);
  teams = adjustTeamScore(teams, 'team-1', -100, false);
  assert.equal(teams[0].score, 300);
  assert.equal(teams[0].correctCount, 1);

  teams = consumeLifeline(teams, 'team-2', 'double');
  assert.equal(teams[1].lifelines.double, false);
  assert.equal(teams[1].lifelinesUsed, 1);
  // Consuming twice should not double-count
  teams = consumeLifeline(teams, 'team-2', 'double');
  assert.equal(teams[1].lifelinesUsed, 1);

  assert.equal(nextTurnIndex(0, 3), 1);
  assert.equal(nextTurnIndex(2, 3), 0);
});

test('computeStandings identifies winner and ties cleanly', () => {
  let teams = createTeams(2, ['الصقور', 'النخبة'], ['#111', '#222']);
  teams = adjustTeamScore(teams, 'team-1', 500, true);
  teams = adjustTeamScore(teams, 'team-2', 500, true);
  const tieResult = computeStandings(teams);
  assert.equal(tieResult.isTie, true);
  assert.equal(tieResult.leaders.length, 2);

  teams = adjustTeamScore(teams, 'team-2', 200, true);
  const winResult = computeStandings(teams);
  assert.equal(winResult.isTie, false);
  assert.equal(winResult.leaders[0].id, 'team-2');
});

test('isBoardComplete detects unfinished and completed boards', () => {
  const board = buildQuizBoard(['history'], makeSampleQuestions(), new Set(), 'balanced', seededRng(3));
  assert.equal(isBoardComplete(board), false);
  board[0].tiles.forEach((t) => {
    t.answered = true;
  });
  assert.equal(isBoardComplete(board), true);
});

test('getEliminatedOptionIndexes never removes the correct answer', () => {
  const options = ['الرياض', 'جدة', 'الدمام', 'مكة'];
  const removed = getEliminatedOptionIndexes(options, 'الرياض', 2, seededRng(9));
  assert.equal(removed.length, 2);
  assert.equal(removed.includes(0), false);

  const aiOptions = ['الشبكات الالتفافية (CNN)', 'المحولات (Transformer)', 'الشبكات المتكررة (RNN)', 'شجرة القرار'];
  const aiRemoved = getEliminatedOptionIndexes(aiOptions, 'معمارية المحوّلات (Transformer)', 2, seededRng(4));
  assert.equal(aiRemoved.length, 2);
  assert.equal(aiRemoved.includes(1), false);
});

test('Huroof grid builds distinct Arabic letters and detects vertical/horizontal BFS wins', () => {
  const grid = buildHuroofGrid(4, seededRng(15));
  assert.equal(grid.length, 16);
  assert.equal(new Set(grid.map((c) => c.letter)).size, 16);

  // Team 1 connects top row to bottom row down col 1
  const vGrid = grid.map((c) =>
    c.col === 1 ? { ...c, ownerTeamId: 'team-1' } : c
  );
  const vWin = checkHuroofWinner(vGrid, 4, 'team-1', 'team-2');
  assert.ok(vWin);
  assert.equal(vWin.winnerTeamId, 'team-1');
  assert.equal(vWin.winningPath.length, 4);

  // Team 2 connects left col to right col across row 2
  const hGrid = grid.map((c) =>
    c.row === 2 ? { ...c, ownerTeamId: 'team-2' } : c
  );
  const hWin = checkHuroofWinner(hGrid, 4, 'team-1', 'team-2');
  assert.ok(hWin);
  assert.equal(hWin.winnerTeamId, 'team-2');
  assert.equal(hWin.winningPath.length, 4);

  // Incomplete path should return null
  const partialGrid = grid.map((c) =>
    c.row === 2 && c.col < 3 ? { ...c, ownerTeamId: 'team-2' } : c
  );
  assert.equal(checkHuroofWinner(partialGrid, 4, 'team-1', 'team-2'), null);
});

test('Huroof BFS recognizes diagonal offset hex connections', () => {
  const grid = buildHuroofGrid(4, seededRng(21));
  // Odd-r offset diagonal chain top->bottom: (0,1)->(1,1)->(2,2)->(3,2)
  const coords = new Set(['0,1', '1,1', '2,2', '3,2']);
  const diagGrid = grid.map((c) =>
    coords.has(`${c.row},${c.col}`) ? { ...c, ownerTeamId: 'team-1' } : c
  );
  const win = checkHuroofWinner(diagGrid, 4, 'team-1', 'team-2');
  assert.ok(win);
  assert.equal(win.winnerTeamId, 'team-1');
});

test('pickHuroofQuestion prefers unseen question for the same letter', () => {
  const bank: HuroofQuestion[] = [
    {
      id: 'h-1',
      letter: 'م',
      prompt: 'عاصمة مصر؟',
      answer: 'القاهرة',
      difficulty: 'easy',
      hint: '',
      funFact: '',
    },
    {
      id: 'h-2',
      letter: 'م',
      prompt: 'أطول جدار؟',
      answer: 'مصر',
      difficulty: 'medium',
      hint: '',
      funFact: '',
    },
  ];
  const picked = pickHuroofQuestion('م', bank, new Set(['h-1']), null, seededRng(1));
  assert.equal(picked?.id, 'h-2');
});
