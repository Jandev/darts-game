import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame, segments, throwDart, undo, submitTotal, checkout } from './game.js';

const dart = label => segments.find(segment => segment.label === label);

test('a visit bust restores its starting score and passes the turn', () => {
  const game = newGame('301', ['A', 'B']);
  game.players[0].score = game.startScore = 40;
  throwDart(game, dart('S20'));
  throwDart(game, dart('S19'));
  assert.equal(game.players[0].score, 40);
  assert.equal(game.current, 1);
  assert.equal(game.notice, 'bust');
  const previous = undo(game);
  assert.equal(previous.current, 0);
  assert.equal(previous.players[0].score, 20);
  assert.deepEqual(previous.darts, ['S20']);
});

test('double out accepts doubles and bull, but busts on singles and overscores', () => {
  for (const [label, expectedWinner] of [['D20', 0], ['S20', null], ['T20', null]]) {
    const game = newGame('301', ['A']);
    game.players[0].score = game.startScore = label === 'S20' ? 20 : 40;
    throwDart(game, dart(label));
    assert.equal(game.winner, expectedWinner);
    if (expectedWinner === null) assert.equal(game.players[0].score, game.startScore);
  }
  const bull = newGame('501', ['A']);
  bull.players[0].score = bull.startScore = 50;
  throwDart(bull, dart('BULL'));
  assert.equal(bull.winner, 0);
});

test('straight out permits one remaining and a single finish', () => {
  const game = newGame('301', ['A'], 'straight');
  game.players[0].score = game.startScore = 21;
  throwDart(game, dart('S20'));
  assert.equal(game.players[0].score, 1);
  throwDart(game, dart('S1'));
  assert.equal(game.winner, 0);
});

test('manual totals validate possible darts and the final segment', () => {
  const game = newGame('301', ['A', 'B']);
  assert.equal(submitTotal(game, 179), false);
  game.players[0].score = game.startScore = 40;
  assert.equal(submitTotal(game, 40), false);
  assert.equal(submitTotal(game, 40, 'S20'), true);
  assert.equal(game.players[0].score, 40);
  assert.equal(game.current, 1);
  const restored = undo(game);
  assert.equal(submitTotal(restored, 40, 'D20'), true);
  assert.equal(restored.winner, 0);
  assert.equal(restored.players[0].score, 0);
});

test('around the board progresses in order and ends at 20', () => {
  const game = newGame('around', ['A']);
  throwDart(game, dart('T2'));
  assert.equal(game.players[0].score, 1);
  throwDart(game, dart('D1'));
  throwDart(game, dart('T2'));
  assert.equal(game.players[0].score, 3);
  assert.equal(game.darts.length, 0);
  game.players[0].score = game.startScore = 20;
  throwDart(game, dart('S20'));
  assert.equal(game.winner, 0);
});

test('checkout suggestions respect remaining darts and finish rule', () => {
  assert.deepEqual(checkout(50, 1, 'double'), ['BULL']);
  assert.equal(checkout(169, 3, 'double'), null);
  assert.equal(checkout(40, 1, 'double').at(-1), 'D20');
  assert.deepEqual(checkout(1, 1, 'straight'), ['S1']);
  assert.equal(checkout(1, 3, 'double'), null);
});
