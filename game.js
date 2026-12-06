export const numbers = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

export const segments = [
  ...Array.from({ length: 20 }, (_, i) => [1, 2, 3].map(multiplier => ({
    number: i + 1, multiplier, score: (i + 1) * multiplier,
    label: `${['', 'S', 'D', 'T'][multiplier]}${i + 1}`
  }))).flat(),
  { number: 25, multiplier: 1, score: 25, label: '25' },
  { number: 25, multiplier: 2, score: 50, label: 'BULL' },
  { number: 0, multiplier: 0, score: 0, label: 'MISS' }
];

export function dartAtPoint(x, y) {
  const dx = x - 200, dy = y - 200;
  const radius = Math.hypot(dx, dy);
  if (!Number.isFinite(radius) || radius > 164) return null;
  if (radius <= 8) return segments.find(dart => dart.label === 'BULL');
  if (radius <= 16) return segments.find(dart => dart.label === '25');
  const angle = Math.atan2(dx, -dy) * 180 / Math.PI;
  const number = numbers[(Math.floor((angle + 9) / 18) + 20) % 20];
  const multiplier = radius >= 151 ? 2 : radius >= 86 && radius < 99 ? 3 : 1;
  return segments.find(dart => dart.number === number && dart.multiplier === multiplier);
}

export function newGame(mode, names, finish = 'double') {
  return {
    mode, finish,
    players: names.map(name => ({ name, score: mode === 'around' ? 1 : Number(mode) })),
    current: 0, darts: [], startScore: mode === 'around' ? 1 : Number(mode),
    winner: null, notice: '', history: []
  };
}

function snapshot(game) {
  const { history, ...state } = game;
  game.history.push(JSON.stringify(state));
}

export function undo(game) {
  if (!game.history.length) return game;
  const history = game.history.slice(0, -1);
  return { ...JSON.parse(game.history.at(-1)), history };
}

function nextPlayer(game) {
  game.current = (game.current + 1) % game.players.length;
  game.darts = [];
  game.startScore = game.players[game.current].score;
}

export function throwDart(game, dart) {
  if (game.winner !== null || !segments.some(segment => segment.label === dart.label)) return;
  snapshot(game);
  const player = game.players[game.current];
  game.notice = '';
  game.darts.push(dart.label);
  if (game.mode === 'around') {
    if (dart.number === player.score) {
      if (player.score === 20) {
        game.winner = game.current;
        return;
      }
      player.score++;
    }
  } else {
    const remaining = player.score - dart.score;
    if (remaining < 0 || (game.finish === 'double' && (remaining === 1 || (remaining === 0 && dart.multiplier !== 2)))) {
      player.score = game.startScore;
      game.notice = 'bust';
      nextPlayer(game);
      return;
    }
    player.score = remaining;
    if (remaining === 0) {
      game.winner = game.current;
      return;
    }
  }
  if (game.darts.length === 3) nextPlayer(game);
}

const scoringSegments = segments.filter(segment => segment.score > 0);

export function possibleTotal(total, count = 3) {
  if (total === 0) return true;
  if (count === 0) return false;
  return scoringSegments.some(dart => dart.score <= total && possibleTotal(total - dart.score, count - 1));
}

export function possibleFinish(total, finalLabel, finish) {
  const dart = segments.find(segment => segment.label === finalLabel);
  return !!dart && dart.score > 0 && (finish !== 'double' || dart.multiplier === 2) &&
    dart.score <= total && possibleTotal(total - dart.score, 2);
}

export function submitTotal(game, total, finalLabel) {
  if (game.winner !== null || game.mode === 'around' || game.darts.length || !Number.isInteger(total) || total < 0 || total > 180 || !possibleTotal(total)) return false;
  const player = game.players[game.current];
  if (total === player.score && !possibleFinish(total, finalLabel, 'straight')) return false;
  snapshot(game);
  game.notice = '';
  const remaining = player.score - total;
  const finalDart = segments.find(segment => segment.label === finalLabel);
  if (remaining < 0 || (game.finish === 'double' && (remaining === 1 || (remaining === 0 && finalDart.multiplier !== 2)))) {
    game.notice = 'bust';
  } else if (remaining === 0) {
    player.score = 0;
    game.darts = [String(total)];
    game.winner = game.current;
    return true;
  } else {
    player.score = remaining;
  }
  nextPlayer(game);
  return true;
}

export function checkout(score, dartsLeft, finish) {
  if (score <= 0 || dartsLeft <= 0) return null;
  const candidates = scoringSegments.slice().sort((a, b) => b.score - a.score || b.multiplier - a.multiplier);
  function search(remaining, darts) {
    for (const dart of candidates) {
      const next = remaining - dart.score;
      if (next === 0 && (finish !== 'double' || dart.multiplier === 2)) return [dart.label];
      if (next > (finish === 'double' ? 1 : 0) && darts > 1) {
        const rest = search(next, darts - 1);
        if (rest) return [dart.label, ...rest];
      }
    }
    return null;
  }
  return search(score, dartsLeft);
}
