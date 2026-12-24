import '@fontsource/im-fell-english/latin-400.css';
import '@fontsource/im-fell-english/latin-400-italic.css';
import './style.css';
import { Game, type Item, type Question, type State, type View } from './game';
import { broth, pausePage, sides, spread, table } from './pages';
import { Sound, type Place, type Tune } from './sound';

const KEY = 'curo-save', stage = document.getElementById('stage')!, desk = document.getElementById('desk')!, sound = new Sound();
desk.innerHTML = table;
let game = new Game(), note = '', side: 'l' | 'r' = 'l', front: 'title' | 'about' | null = 'title', waiting = false;

function load(): State | undefined { try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as State | null; return s && s.view !== 'end' && Array.isArray(s.cases) ? s : undefined; } catch { return undefined; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(game.s)); } catch { /* private window */ } }

const upright = () => innerWidth < innerHeight;
/**
 * A wide window shows the book lying on an older, larger one, with room for the menu on both sides.
 * A squarer window shows the two pages alone, an upright phone one page at a time.
 */
function fit() {
  const one = upright(), shape = innerWidth / innerHeight, wide = shape >= 1.6;
  let w = one ? 750 : 1500, h = one ? 1190 : 1000;
  if (wide) { w = Math.max(1960, 1120 * shape); h = w / shape; }
  const k = Math.min(innerWidth / w, innerHeight / h);
  document.body.classList.toggle('one', one); document.body.classList.toggle('desk', wide);
  const css = `width:${w}px;height:${h}px;transform:translate(${(innerWidth - w * k) / 2}px,${(innerHeight - h * k) / 2}px) scale(${k})`;
  stage.style.cssText = css; desk.style.cssText = css;
}

const NAV: [string, View[], string][] = [['go:door', ['door'], 'the patient'], ['go:man', ['man', 'liber', 'causae'], 'the book'], ['go:pot', ['pot', 'bottle'], 'the cauldron']];
function draw(turn = false) {
  const real = game.s.view; if (front) game.s.view = front;
  const p = spread(game, note, !!load(), sound.music), v = game.s.view; game.s.view = real;
  const nav = p.nav ? `<nav>${NAV.map(([a, on, t]) => `<button data-act="${a}" class="${on.includes(v) ? 'here' : ''}">${t}</button>`).join('')}</nav>` : '';
  const hud = p.hud ? `<div class="hud"><span>evening ${game.s.day + 1}</span><span><b>${game.s.gold}</b> gold</span><span>good name <b>${game.s.fame}</b></span><button data-act="pause">menu</button></div>` : '';
  const m = sides(game, sound.music, sound.effects);
  stage.innerHTML = (p.wide ? `<div class="book wide ${v}">${p.wide}</div>`
    : `<div class="book ${v} side-${side} ${turn ? 'turn' : ''}"><section class="page l">${p.left}</section><section class="page r">${p.right}</section>${nav}${hud}<button class="leaf" data-act="leaf">${side === 'l' ? 'turn the page' : 'turn back'}</button></div>`)
    + (front ? '' : `<aside class="have" ${waiting ? 'inert' : ''}>${m.left}</aside><aside class="menu" ${waiting ? 'inert' : ''}>${m.right}</aside>`) + (waiting ? pausePage(sound.music, sound.effects) : '');
  const tune: Tune = v === 'pot' || v === 'bottle' ? 'cauldron-dance' : ['door', 'man', 'liber', 'causae'].includes(v) ? 'candle-hours' : 'the-beaked-doctor';
  const place: Place = v === 'pot' ? 'fire' : v === 'door' ? 'wind' : '';
  sound.scene(tune, place, waiting);
}

/** The bells of the city, then the first knock. */
const evening = () => { sound.play('evening', .55); sound.play('knock', .9, 2.6); };
const news = () => { const o = game.letters().map(c => c.outcome); sound.play(o.includes('cured') ? 'cured' : 'uncured', .7, .8); };

function go(v: View) { if (v !== game.s.view) { game.s.view = v; note = ''; side = 'l'; sound.play('page'); draw(true); save(); } }
function act(a: string) {
  const [k, x] = a.split(':');
  switch (k) {
    case 'new': game = new Game(); front = null; side = 'l'; save(); draw(true); evening(); return;
    case 'resume': { const s = load(); if (s) { game = new Game(Math.random, s); front = null; side = 'l'; draw(true); sound.play('page'); } return; }
    case 'title': case 'menu': front = 'title'; waiting = false; sound.play('page'); draw(); return;
    case 'pause': waiting = !waiting; sound.play('charm'); draw(); return;
    case 'about': front = 'about'; draw(); return;
    case 'music': case 'effects': sound.toggle(k); sound.play('charm'); draw(); return;
    case 'leaf': side = side === 'l' ? 'r' : 'l'; sound.play('page'); draw(true); return;
    case 'go': go(x as View); return;
    case 'ask': if (game.ask(x as Question)) sound.play('note-salt', .35); break;
    case 'heart': note = game.touchHeart(); sound.play('note-willow', .4); side = 'r'; break;
    case 'shut': note = 'BC'.includes(x) ? 'The bookseller keeps it. He opens another day.' : 'The place is dark. Nobody has told you of such a book.'; break;
    case 'add': { const was = broth(game).ring; if (game.add(x as Item)) { sound.play('note-' + x); if (!was && broth(game).ring) sound.play('ring', .8, .25); } break; }
    case 'pour': game.pour(); sound.play('page'); break;
    case 'pourback': game.pour(); go('pot'); return;
    case 'buy': if (game.buy(x as Item)) sound.play('coin', .5); break;
    case 'give': case 'send': { game[k](); side = 'l'; const door = game.s.view === 'door'; sound.play(k === 'give' ? 'coin' : 'page', .6); draw(true); save(); if (door) sound.play('knock', .8, .9); else news(); return; }
    case 'evening': game.evening(); side = 'l'; draw(true); save(); if (game.s.view === 'door') evening(); else sound.play('page'); return;
  }
  draw(); save();
}

/** A few golden sparks where a ribbon or a scroll was touched. */
function sparks(b: Element) {
  const r = b.getBoundingClientRect(), box = document.createElement('div'); box.className = 'sparks'; box.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px`;
  for (let i = 0; i < 9; i++) { const a = i * .7 + Math.random() * .5, d = r.width * (.3 + Math.random() * .3), s = document.createElement('i'); s.style.cssText = `--x:${(Math.cos(a) * d).toFixed(0)}px;--y:${(Math.sin(a) * d * .55 - 14).toFixed(0)}px;animation-delay:${i * 18}ms`; box.append(s); }
  document.body.append(box); setTimeout(() => box.remove(), 1000);
}
stage.addEventListener('click', e => {
  const b = (e.target as Element).closest<HTMLElement>('[data-act]'); if (!b || (b as HTMLButtonElement).disabled) return;
  const a = b.dataset.act!, key = e.detail === 0; if (b.matches('.rib,.scroll')) { sparks(b); if (a !== 'pause' && a !== 'music' && a !== 'effects') sound.play('charm', .5); }
  act(a);
  if (key) stage.querySelector<HTMLElement>(`[data-act="${a}"]:not([disabled])`)?.focus();   // keep the place for keyboard players
});
// a soft bell under the pointer
stage.addEventListener('pointerover', e => { const b = (e.target as Element).closest('.rib:not(:disabled),.scroll'); if (b && e.pointerType === 'mouse' && !b.contains(e.relatedTarget as Node | null)) sound.play('charm', .14); });
for (const t of ['pointerdown', 'keydown'] as const) addEventListener(t, () => sound.start(), { capture: true });
addEventListener('keydown', e => { if (e.key === 'Escape' && !front) act('pause'); });
document.addEventListener('visibilitychange', () => sound.hidden(document.hidden));
addEventListener('resize', fit);
fit(); draw();
// the pictures of the next pages, fetched ahead
for (const n of ['page-l', 'page-r', 'who-marthe', 'man', 'emblem', 'pot', 'bottle', 'morning', ...['honey', 'snow', 'willow', 'vinegar', 'garlic', 'pepper', 'thyme', 'salt'].map(k => 'jar-' + k)]) new Image().src = `./art/${n}.webp`;
