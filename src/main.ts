import '@fontsource/im-fell-english/latin-400.css';
import '@fontsource/im-fell-english/latin-400-italic.css';
import './style.css';
import { Game, type Item, type Question, type State, type View } from './game';
import { spread } from './pages';
import { Sound } from './sound';

const KEY = 'curo-save', stage = document.getElementById('stage')!, sound = new Sound();
let game = new Game(), note = '', side: 'l' | 'r' = 'l', front: 'title' | 'about' | null = 'title';

function load(): State | undefined { try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as State | null; return s && s.view !== 'end' && Array.isArray(s.cases) ? s : undefined; } catch { return undefined; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(game.s)); } catch { /* private window */ } }

const upright = () => innerWidth < innerHeight;
/** Two pages side by side, or one page at a time on an upright phone. */
function fit() {
  const one = upright(), w = one ? 750 : 1500, h = one ? 1190 : 1000, k = Math.min(innerWidth / w, innerHeight / h);
  document.body.classList.toggle('one', one);
  stage.style.cssText = `width:${w}px;height:${h}px;transform:translate(${(innerWidth - w * k) / 2}px,${(innerHeight - h * k) / 2}px) scale(${k})`;
}

const NAV: [string, View[], string][] = [['go:door', ['door'], 'the patient'], ['go:man', ['man', 'liber', 'causae'], 'the book'], ['go:pot', ['pot', 'bottle'], 'the cauldron']];
function draw(turn = false) {
  const real = game.s.view; if (front) game.s.view = front;
  const p = spread(game, note, !!load(), sound.on), v = game.s.view; game.s.view = real;
  const nav = p.nav ? `<nav>${NAV.map(([a, on, t]) => `<button data-act="${a}" class="${on.includes(v) ? 'here' : ''}">${t}</button>`).join('')}</nav>` : '';
  const hud = p.hud ? `<div class="hud"><span>evening ${game.s.day + 1}</span><span><b>${game.s.gold}</b> gold</span><span>good name <b>${game.s.fame}</b></span><button data-act="menu">close</button></div>` : '';
  stage.innerHTML = p.wide ? `<div class="book wide ${v}">${p.wide}</div>`
    : `<div class="book ${v} side-${side} ${turn ? 'turn' : ''}"><section class="page l">${p.left}</section><section class="page r">${p.right}</section>${nav}${hud}<button class="leaf" data-act="leaf">${side === 'l' ? 'turn the page' : 'turn back'}</button></div>`;
}

function go(v: View) { if (v !== game.s.view) { game.s.view = v; note = ''; side = 'l'; sound.play('page'); draw(true); save(); } }
function act(a: string) {
  const [k, x] = a.split(':');
  switch (k) {
    case 'new': game = new Game(); front = null; side = 'l'; save(); draw(true); sound.play('knock'); return;
    case 'resume': { const s = load(); if (s) { game = new Game(Math.random, s); front = null; side = 'l'; draw(true); sound.play('page'); } return; }
    case 'title': case 'menu': front = 'title'; draw(); return;
    case 'about': front = 'about'; draw(); return;
    case 'sound': sound.toggle(); draw(); return;
    case 'leaf': side = side === 'l' ? 'r' : 'l'; sound.play('page'); draw(true); return;
    case 'go': go(x as View); return;
    case 'ask': if (game.ask(x as Question)) sound.play('note-salt', .35); break;
    case 'heart': note = game.touchHeart(); sound.play('note-willow', .4); side = 'r'; break;
    case 'shut': note = 'BC'.includes(x) ? 'The bookseller keeps it. He opens another day.' : 'The place is dark. Nobody has told you of such a book.'; break;
    case 'add': if (game.add(x as Item)) sound.play('note-' + x, .7); break;
    case 'pour': game.pour(); sound.play('page'); break;
    case 'pourback': game.pour(); go('pot'); return;
    case 'buy': if (game.buy(x as Item)) sound.play('coin', .5); break;
    case 'give': case 'send': { game[k](); side = 'l'; const door = game.s.view === 'door'; sound.play(k === 'give' ? 'coin' : 'page', .6); draw(true); save(); if (door) setTimeout(() => sound.play('knock'), 700); return; }
    case 'evening': game.evening(); side = 'l'; draw(true); save(); sound.play(game.s.view === 'door' ? 'knock' : 'page'); return;
  }
  draw(); save();
}

stage.addEventListener('click', e => {
  const b = (e.target as Element).closest<HTMLElement>('[data-act]'); if (!b || (b as HTMLButtonElement).disabled) return;
  sound.start(); const a = b.dataset.act!, key = e.detail === 0; act(a);
  if (key) stage.querySelector<HTMLElement>(`[data-act="${a}"]:not([disabled])`)?.focus();   // keep the place for keyboard players
});
document.addEventListener('visibilitychange', () => sound.hidden(document.hidden));
addEventListener('resize', fit);
fit(); draw();
// the pictures of the next pages, fetched ahead
for (const n of ['page-l', 'page-r', 'who-marthe', 'man', 'emblem', 'pot', 'bottle', 'morning', ...['honey', 'snow', 'willow', 'vinegar', 'garlic', 'pepper', 'thyme', 'salt'].map(k => 'jar-' + k)]) new Image().src = `./art/${n}.webp`;
