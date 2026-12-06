import { numbers, segments, newGame, throwDart, undo, submitTotal, possibleFinish, checkout, dartAtPoint } from './game.js';

const translations = {
  en: {
    tagline: 'THE DARTS SCOREBOARD', setupTitle: 'Ready to play?', setupIntro: 'Choose a game and add your players.',
    gameType: 'CHOOSE A GAME', around: 'Around the board', aroundDesc: 'Hit 1 through 20, in order.', countdown: 'Count down to zero.', finishRule: 'FINISH RULE',
    double: 'Double out', doubleDesc: 'Finish on a double or bull.', straight: 'Straight out', straightDesc: 'Finish on any segment.',
    players: 'PLAYERS', player: 'Player', playerCount: 'HOW MANY PLAYERS?', start: 'Start game', resume: 'Resume game',
    rules: 'Rules', language: 'Language', lightMode: 'Light', darkMode: 'Dark', switchLight: 'Switch to light mode', switchDark: 'Switch to dark mode', gameOn: 'GAME ON', turn: "'s turn", target: 'TARGET', left: 'LEFT', upNext: 'UP NEXT', throwing: 'THROWING',
    darts: 'THIS VISIT', dart: 'Dart', checkout: 'CHECKOUT', noCheckout: 'No checkout with darts remaining', noCheckoutCompact: 'No checkout', board: 'Dartboard', total: 'Enter total',
    boardHelp: 'Press, slide to aim, release to score', release: 'Release to score', cancelAim: 'Outside board · release to cancel', precision: 'Or choose a number and segment', number: 'Number', single: 'Single', doubleSegment: 'Double', triple: 'Triple', miss: 'Miss', outer: 'Outer bull', bull: 'Bull', undo: 'Undo', newGame: 'New game',
    totalLabel: 'Visit total', totalHelp: 'Enter the total of up to three darts.', save: 'Save score', finalDart: 'Final dart',
    chooseFinal: 'Select the final dart', finalHelp: 'Which segment did the last dart land in?', bust: 'Bust! The visit does not count.',
    won: 'wins!', soloWon: 'Completed!', playAgain: 'Play again', error: 'Enter a possible score and, for a checkout, a valid winning dart.',
    setupConfirm: 'Start a new game? The current game will be removed.', storageError: 'Your browser could not save this game. Progress may be lost.',
    rulesTitle: 'How to play', rules01: '01 games', rules01Body: 'Each player starts at the selected score and throws up to three darts per visit. Subtract the points scored. Reach exactly zero to win. With double out, the last dart must be a double or the inner bull (50). A visit is a bust if it goes below zero, or in double out leaves 1 or reaches zero without a double. The entire visit is cancelled.',
    rulesAround: 'Around the board', rulesAroundBody: 'Hit the numbers 1 to 20 in order. Any single, double or treble of the current number counts as one hit. Your target changes immediately, so you can advance several numbers in one visit. The first player to hit 20 wins.',
    rulesInput: 'Scoring', rulesInputBody: 'Tap each dart on the board, including misses, or enter a visit total in an 01 game. When a total wins the game, select the final dart. Use Undo to correct a mistake.',
    close: 'Close', sources: 'Official 501 rules reference', score: 'Score', roundComplete: 'Visit complete'
  },
  nl: {
    tagline: 'HET DARTS SCOREBORD', setupTitle: 'Klaar om te spelen?', setupIntro: 'Kies een spel en voeg spelers toe.',
    gameType: 'KIES EEN SPEL', around: 'Rond het bord', aroundDesc: 'Raak 1 tot en met 20, op volgorde.', countdown: 'Tel af naar nul.', finishRule: 'UITGOOIEN',
    double: 'Double out', doubleDesc: 'Eindig op een dubbel of bull.', straight: 'Straight out', straightDesc: 'Eindig op elk willekeurig vak.',
    players: 'SPELERS', player: 'Speler', playerCount: 'HOEVEEL SPELERS?', start: 'Start spel', resume: 'Spel hervatten',
    rules: 'Spelregels', language: 'Taal', lightMode: 'Licht', darkMode: 'Donker', switchLight: 'Schakel naar lichte weergave', switchDark: 'Schakel naar donkere weergave', gameOn: 'SPEL BEZIG', turn: ' is aan de beurt', target: 'DOEL', left: 'OVER', upNext: 'VOLGENDE', throwing: 'AAN DE BEURT',
    darts: 'DEZE BEURT', dart: 'Pijl', checkout: 'UITGOOIEN', noCheckout: 'Niet uit te gooien met resterende pijlen', noCheckoutCompact: 'Niet uit te gooien', board: 'Dartbord', total: 'Totaal invoeren',
    boardHelp: 'Druk, schuif om te richten, laat los voor je score', release: 'Laat los voor je score', cancelAim: 'Buiten bord · laat los om te annuleren', precision: 'Of kies een nummer en vak', number: 'Nummer', single: 'Enkel', doubleSegment: 'Dubbel', triple: 'Triple', miss: 'Mis', outer: 'Buitenste bull', bull: 'Bull', undo: 'Ongedaan maken', newGame: 'Nieuw spel',
    totalLabel: 'Beurttotaal', totalHelp: 'Voer het totaal van maximaal drie pijlen in.', save: 'Score opslaan', finalDart: 'Laatste pijl',
    chooseFinal: 'Kies de laatste pijl', finalHelp: 'In welk vak kwam de laatste pijl terecht?', bust: 'Bust! De beurt telt niet mee.',
    won: 'wint!', soloWon: 'Voltooid!', playAgain: 'Opnieuw spelen', error: 'Voer een mogelijke score in en kies bij uitgooien een geldige laatste pijl.',
    setupConfirm: 'Een nieuw spel starten? Het huidige spel wordt verwijderd.', storageError: 'Je browser kon dit spel niet opslaan. Voortgang kan verloren gaan.',
    rulesTitle: 'Spelregels', rules01: '01-spellen', rules01Body: 'Elke speler begint op de gekozen score en gooit maximaal drie pijlen per beurt. Trek de gegooide punten af. Bereik precies nul om te winnen. Bij double out moet de laatste pijl een dubbel of de binnenste bull (50) zijn. Een beurt is bust als je onder nul komt, of bij double out op 1 uitkomt of nul bereikt zonder dubbel. De hele beurt vervalt.',
    rulesAround: 'Rond het bord', rulesAroundBody: 'Raak de nummers 1 tot en met 20 op volgorde. Elk enkel, dubbel of triple vak van het huidige nummer telt als één treffer. Je doel verandert direct, zodat je meerdere nummers per beurt kunt raken. Wie als eerste 20 raakt, wint.',
    rulesInput: 'Score invoeren', rulesInputBody: 'Tik elke pijl aan op het bord, ook missers, of voer bij een 01-spel het beurttotaal in. Kies de laatste pijl als je met het totaal wint. Gebruik Ongedaan maken om een fout te herstellen.',
    close: 'Sluiten', sources: 'Bron: officiële 501-regels', score: 'Score', roundComplete: 'Beurt voltooid'
  }
};

const app = document.querySelector('#app');
const key = 'oche-game-v1';
let saved;
try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch { saved = {}; }
let language = saved.language === 'nl' ? 'nl' : 'en';
let theme = saved.theme === 'light' || saved.theme === 'dark' ? saved.theme : null;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let game = saved.game || null;
let screen = game ? 'game' : 'setup';
let mode = '501';
let finish = 'double';
let count = 2;
let names = ['', '', '', ''];
let inputMode = 'board';
let error = '';
let storageError = false;
let manualTotal = '';
let selectedNumber = 20;
const t = name => translations[language][name];
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function persist() {
  try { localStorage.setItem(key, JSON.stringify({ language, game, theme })); storageError = false; }
  catch { storageError = true; }
}

function currentTheme() {
  return theme || (systemTheme.matches ? 'dark' : 'light');
}

function applyTheme() {
  const dark = currentTheme() === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#243b32' : '#f2ead8';
  const button = document.querySelector('[data-action="theme"]');
  if (button) {
    const label = t(dark ? 'switchLight' : 'switchDark');
    button.setAttribute('aria-label', label);
    button.title = label;
    button.innerHTML = `<span aria-hidden="true">${dark ? '☀' : '☾'}</span><span class="theme-label">${t(dark ? 'lightMode' : 'darkMode')}</span>`;
  }
}

function header() {
  return `<header class="topbar"><a class="brand" href="./" aria-label="Oche"><span class="brand-mark">◎</span><span>OCHE</span></a>
    <span class="tagline">${t('tagline')}</span><div class="top-actions">
    <button class="text-button" data-action="rules">${t('rules')}</button>
    <button class="language" data-action="language" aria-label="${t('language')}">${language.toUpperCase()}</button>
    <button class="theme-toggle" data-action="theme"></button></div></header>`;
}

function rules() {
  return `<dialog id="rules-dialog" aria-labelledby="rules-title"><div class="dialog-head"><div><span class="eyebrow">${t('rules')}</span><h2 id="rules-title">${t('rulesTitle')}</h2></div><button class="close" data-action="close-rules" aria-label="${t('close')}">×</button></div>
    <h3>${t('rules01')}</h3><p>${t('rules01Body')}</p><h3>${t('rulesAround')}</h3><p>${t('rulesAroundBody')}</p><h3>${t('rulesInput')}</h3><p>${t('rulesInputBody')}</p>
    <a class="source" href="https://www.flameappsdevelopment.com/darts/501-darts-rules" target="_blank" rel="noopener noreferrer">${t('sources')} ↗</a></dialog>`;
}

function setup() {
  const gameOptions = ['301', '501', '701', 'around'].map(value => `<button type="button" class="game-option ${mode === value ? 'selected' : ''}" data-mode="${value}" aria-pressed="${mode === value}"><span class="option-icon">${value === 'around' ? '↗' : '◎'}</span><strong>${value === 'around' ? t('around') : value}</strong><small>${value === 'around' ? t('aroundDesc') : t('countdown')}</small></button>`).join('');
  return `<main class="setup"><div class="intro"><span class="eyebrow"><span class="status-dot"></span> ${t('tagline')}</span><h1>${t('setupTitle')}</h1><p>${t('setupIntro')}</p></div>
    <section class="setup-card"><div class="section-label"><span>01</span> ${t('gameType')}</div><div class="game-options">${gameOptions}</div>
    ${mode !== 'around' ? `<div class="section-label space"><span>02</span> ${t('finishRule')}</div><div class="finish-options">${['double', 'straight'].map(value => `<button class="finish-option ${finish === value ? 'selected' : ''}" data-finish="${value}" aria-pressed="${finish === value}"><span class="radio"></span><span><strong>${t(value)}</strong><small>${t(value + 'Desc')}</small></span></button>`).join('')}</div>` : ''}
    <div class="section-label space"><span>${mode === 'around' ? '02' : '03'}</span> ${t('players')}</div><div class="players-top"><strong>${t('playerCount')}</strong><div class="count-picker">${[1, 2, 3, 4].map(n => `<button data-count="${n}" class="${count === n ? 'active' : ''}" aria-label="${n} ${t('players')}" aria-pressed="${count === n}">${n}</button>`).join('')}</div></div>
    <div class="name-grid">${Array.from({ length: count }, (_, i) => `<label><span>${t('player')} ${i + 1}</span><input data-name="${i}" maxlength="24" placeholder="${t('player')} ${i + 1}" value="${escape(names[i])}"></label>`).join('')}</div>
    <button class="primary start" data-action="start">${t('start')} <span>→</span></button>
    ${game ? `<button class="resume" data-action="resume">${t('resume')} →</button>` : ''}</section></main>`;
}

function point(radius, angle) {
  const radians = (angle - 90) * Math.PI / 180;
  return [200 + radius * Math.cos(radians), 200 + radius * Math.sin(radians)];
}
function wedge(inner, outer, start, end) {
  const [a, b] = point(outer, start), [c, d] = point(outer, end);
  const [e, f] = point(inner, end), [g, h] = point(inner, start);
  return `M ${a} ${b} A ${outer} ${outer} 0 0 1 ${c} ${d} L ${e} ${f} A ${inner} ${inner} 0 0 0 ${g} ${h} Z`;
}
function dartboard() {
  const paths = numbers.map((number, i) => {
    const start = i * 18 - 9, end = start + 18;
    const [x, y] = point(180, i * 18);
    const section = (inner, outer, multiplier, color) => `<path d="${wedge(inner, outer, start, end)}" class="${color} board-segment" data-dart="${['', 'S', 'D', 'T'][multiplier]}${number}" role="button" tabindex="0" aria-label="${['', 'Single', 'Double', 'Triple'][multiplier]} ${number}"/>`;
    return section(16, 86, 1, i % 2 ? 'cream' : 'black') + section(86, 99, 3, i % 2 ? 'green' : 'red') +
      section(99, 151, 1, i % 2 ? 'cream' : 'black') + section(151, 164, 2, i % 2 ? 'green' : 'red') +
      `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${number}</text>`;
  }).join('');
  return `<svg class="dartboard" viewBox="0 0 400 400" aria-label="${t('board')}"><circle cx="200" cy="200" r="197" fill="#192722"/><circle cx="200" cy="200" r="166" fill="#dbd0b6"/>${paths}<circle cx="200" cy="200" r="16" class="green board-segment" data-dart="25" role="button" tabindex="0" aria-label="${t('outer')}"/><circle cx="200" cy="200" r="8" class="red board-segment" data-dart="BULL" role="button" tabindex="0" aria-label="${t('bull')}"/></svg>`;
}

function gameView() {
  const current = game.players[game.current];
  const finished = game.winner !== null;
  const route = !finished && game.mode !== 'around' ? checkout(current.score, 3 - game.darts.length, game.finish) : null;
  const scoreCards = game.players.map((player, index) => `<div class="score-card ${index === game.current && !finished ? 'current' : ''}"><div class="score-top"><span class="avatar">${index + 1}</span><span class="player-name">${escape(player.name)}</span>${index === game.current && !finished ? `<span class="playing-dot"></span>` : ''}</div><div class="score-value">${player.score}</div><div class="score-caption">${game.mode === 'around' ? t('target') : t('left')} ${index === game.current && !finished ? `<span> · ${t('throwing')}</span>` : ''}</div></div>`).join('');
  const finalOptions = segments.filter(segment => segment.score > 0 && possibleFinish(Number(manualTotal), segment.label, 'straight')).map(segment => `<option value="${segment.label}">${segment.label}</option>`).join('');
  return `<main class="game"><div class="game-heading"><div><span class="eyebrow"><span class="status-dot"></span> ${t('gameOn')} · ${game.mode === 'around' ? t('around') : game.mode}</span><h1>${finished ? `${escape(game.players[game.winner].name)} ${game.players.length === 1 ? t('soloWon') : t('won')}` : `${escape(current.name)}${t('turn')}`}</h1></div><div class="game-actions"><button class="outline" data-action="undo" ${game.history.length ? '' : 'disabled'}>↶ <span>${t('undo')}</span></button><button class="outline" data-action="new">${t('newGame')}</button></div></div>
    <div class="game-summary"><div class="score-grid" style="--players:${game.players.length}">${scoreCards}</div>
    ${!finished ? `<div class="panel-top" aria-live="polite"><div class="visit"><span class="section-label">${t('darts')}</span><div class="dart-slots">${[0, 1, 2].map(i => `<div class="dart-slot ${game.darts[i] ? 'filled' : ''}" aria-label="${t('dart')} ${i + 1}: ${escape(game.darts[i] || '—')}"><strong>${escape(game.darts[i] || '—')}</strong></div>`).join('')}</div></div>
      ${game.mode !== 'around' ? `<div class="checkout"><span class="section-label">${t('checkout')}</span><strong>${route ? route.join(' · ') : '—'}</strong>${!route ? `<small title="${t('noCheckout')}">${t('noCheckoutCompact')}</small>` : ''}</div>` : `<div class="checkout"><span class="section-label">${t('target')}</span><strong>${current.score}</strong></div>`}</div>` : ''}</div>
    ${game.notice === 'bust' ? `<div class="notice" role="status">${t('bust')}</div>` : ''}
    ${finished ? `<div class="winner-panel"><span>✳</span><h2>${escape(game.players[game.winner].name)} ${game.players.length === 1 ? t('soloWon') : t('won')}</h2><button class="primary" data-action="new">${t('playAgain')} →</button></div>` : `<div class="play-layout"><section class="throw-panel">
      <div class="input-tabs"><button data-input="board" class="${inputMode === 'board' ? 'active' : ''}">${t('board')}</button>${game.mode !== 'around' && game.darts.length === 0 ? `<button data-input="total" class="${inputMode === 'total' ? 'active' : ''}">${t('total')}</button>` : ''}</div>
      ${inputMode === 'total' && game.mode !== 'around' && game.darts.length === 0 ? `<form id="total-form" class="manual"><label for="total">${t('totalLabel')}</label><p>${t('totalHelp')}</p><input id="total" type="number" inputmode="numeric" min="0" max="180" step="1" required value="${escape(manualTotal)}" placeholder="0–180">
      ${manualTotal !== '' && Number(manualTotal) === current.score ? `<label for="final">${t('finalDart')}</label><p>${t('finalHelp')}</p><select id="final" required><option value="">${t('chooseFinal')}</option>${finalOptions}</select>` : ''}
      ${error ? `<p class="error" role="alert">${error}</p>` : ''}<button class="primary" type="submit">${t('save')} →</button></form>` : `<div class="board-area"><div class="board-stage">${dartboard()}<p>${t('boardHelp')}</p></div><div class="board-controls"><div class="board-buttons"><button data-dart="MISS">${t('miss')}</button><button data-dart="25">${t('outer')} · 25</button><button data-dart="BULL">${t('bull')} · 50</button></div><p>${t('precision')}</p><div class="precision"><select id="segment-number" aria-label="${t('number')}">${Array.from({length: 20}, (_, i) => `<option value="${i + 1}" ${selectedNumber === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select><button data-dart="S${selectedNumber}">${t('single')}</button><button data-dart="D${selectedNumber}">${t('doubleSegment')}</button><button data-dart="T${selectedNumber}">${t('triple')}</button></div></div></div>`}</section></div>`}</main>`;
}

function render() {
  clearAim();
  document.documentElement.lang = language;
  document.body.classList.toggle('playing', screen === 'game' && game.winner === null);
  app.innerHTML = `${header()}${storageError ? `<div class="storage-warning" role="alert">${t('storageError')}</div>` : ''}${screen === 'setup' ? setup() : gameView()}${rules()}`;
  applyTheme();
}

app.addEventListener('input', event => {
  if (event.target.matches('[data-name]')) names[Number(event.target.dataset.name)] = event.target.value;
  if (event.target.id === 'total') {
    const wasCheckout = manualTotal !== '' && Number(manualTotal) === game.players[game.current].score;
    manualTotal = event.target.value;
    const isCheckout = manualTotal !== '' && Number(manualTotal) === game.players[game.current].score;
    if (wasCheckout !== isCheckout) {
      render();
      const input = document.querySelector('#total');
      input.focus();
    }
  }
});

app.addEventListener('change', event => {
  if (event.target.id === 'segment-number') {
    selectedNumber = Number(event.target.value);
    for (const [index, prefix] of ['S', 'D', 'T'].entries()) {
      document.querySelectorAll('.precision button')[index].dataset.dart = `${prefix}${selectedNumber}`;
    }
  }
});

app.addEventListener('submit', event => {
  if (event.target.id !== 'total-form') return;
  event.preventDefault();
  const input = event.target.querySelector('#total');
  if (input.value === '' || !submitTotal(game, Number(input.value), event.target.querySelector('#final')?.value)) {
    error = t('error');
  } else {
    error = '';
    manualTotal = '';
    inputMode = 'board';
    persist();
  }
  render();
});

function activate(target) {
  const element = target.closest('[data-action], [data-mode], [data-finish], [data-count], [data-input], [data-dart]');
  if (!element || element.disabled) return;
  if (element.dataset.mode) mode = element.dataset.mode;
  if (element.dataset.finish) finish = element.dataset.finish;
  if (element.dataset.count) count = Number(element.dataset.count);
  if (element.dataset.input) { inputMode = element.dataset.input; error = ''; manualTotal = ''; }
  if (element.dataset.dart && game) {
    const dart = segments.find(item => item.label === element.dataset.dart);
    if (dart) { throwDart(game, dart); persist(); }
  }
  switch (element.dataset.action) {
    case 'language': language = language === 'en' ? 'nl' : 'en'; persist(); break;
    case 'theme':
      theme = currentTheme() === 'dark' ? 'light' : 'dark';
      persist();
      applyTheme();
      if (storageError) render();
      return;
    case 'rules': document.querySelector('#rules-dialog').showModal(); return;
    case 'close-rules': document.querySelector('#rules-dialog').close(); return;
    case 'start':
      game = newGame(mode, names.slice(0, count).map((name, i) => name.trim() || `${t('player')} ${i + 1}`), finish);
      screen = 'game'; inputMode = 'board'; manualTotal = ''; error = ''; persist(); break;
    case 'resume': screen = 'game'; break;
    case 'undo': game = undo(game); inputMode = 'board'; manualTotal = ''; persist(); break;
    case 'new':
      if (!confirm(t('setupConfirm'))) return;
      game = null; screen = 'setup'; error = ''; persist(); break;
  }
  render();
}
let aim = null;

function clearAim() {
  if (!aim) return;
  aim.preview.remove();
  aim.board.querySelectorAll('.aimed').forEach(segment => segment.classList.remove('aimed'));
  const { board, pointerId } = aim;
  aim = null;
  if (board.hasPointerCapture(pointerId)) board.releasePointerCapture(pointerId);
}

function updateAim(event) {
  const matrix = aim.board.getScreenCTM();
  if (!matrix) { clearAim(); return; }
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  aim.dart = dartAtPoint(point.x, point.y);
  aim.board.querySelectorAll('[data-dart]').forEach(segment => segment.classList.toggle('aimed', segment.dataset.dart === aim.dart?.label));
  aim.lens.setAttribute('viewBox', `${point.x - 25} ${point.y - 25} 50 50`);
  aim.label.textContent = aim.dart ? `${aim.dart.label} · ${aim.dart.score}` : '—';
  aim.hint.textContent = t(aim.dart ? 'release' : 'cancelAim');
  const width = aim.preview.offsetWidth;
  const height = aim.preview.offsetHeight;
  const left = Math.max(8, Math.min(event.clientX - width / 2, innerWidth - width - 8));
  // Keep the magnifier above the finger, or beside it near the top edge.
  const above = event.clientY - height - 35;
  const top = above >= 8 ? above : Math.max(8, Math.min(event.clientY + 35, innerHeight - height - 8));
  aim.preview.style.left = `${left}px`;
  aim.preview.style.top = `${top}px`;
}

app.addEventListener('pointerdown', event => {
  const board = event.target.closest('.board-stage .dartboard');
  if (!board || aim || !event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  const preview = document.createElement('div');
  preview.className = 'aim-preview';
  preview.setAttribute('aria-hidden', 'true');
  const lens = board.cloneNode(true);
  lens.removeAttribute('class');
  lens.querySelectorAll('[data-dart]').forEach(segment => {
    segment.removeAttribute('data-dart');
    segment.removeAttribute('tabindex');
    segment.removeAttribute('role');
  });
  preview.append(lens);
  const label = document.createElement('strong');
  const hint = document.createElement('small');
  preview.append(label, hint);
  document.body.append(preview);
  aim = { board, pointerId: event.pointerId, preview, lens, label, hint, dart: null };
  board.setPointerCapture(event.pointerId);
  updateAim(event);
});

app.addEventListener('pointermove', event => {
  if (aim && event.pointerId === aim.pointerId) updateAim(event);
});
app.addEventListener('pointerup', event => {
  if (!aim || event.pointerId !== aim.pointerId) return;
  updateAim(event);
  const dart = aim?.dart;
  clearAim();
  if (dart) { throwDart(game, dart); persist(); render(); }
});
app.addEventListener('pointercancel', event => {
  if (aim && event.pointerId === aim.pointerId) clearAim();
});
app.addEventListener('lostpointercapture', event => {
  if (aim && event.pointerId === aim.pointerId) clearAim();
});
window.addEventListener('resize', clearAim);
app.addEventListener('click', event => {
  if (!event.target.closest('.board-stage .dartboard')) activate(event.target);
});
app.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('svg [data-dart]')) {
    event.preventDefault();
    activate(event.target);
  }
});

render();
systemTheme.addEventListener('change', () => { if (!theme) applyTheme(); });
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => console.error('Service worker registration failed:', error));
}
