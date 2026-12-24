import '@fontsource/im-fell-english/latin-400.css';
import '@fontsource/im-fell-english/latin-400-italic.css';
import './style.css';
import { feeOf, Game, LIBRARY, type BookId, type Item, type Question, type State, type View } from './game';
import { bookView, broth, finger, lessonNote, pausePage, sides, spread, table } from './pages';
import { Sound, type Place, type Tune } from './sound';
import { PEOPLE } from './texts';
import { lesson } from './teach';
import { CHAPTERS, CITIES, guidePage, letterPage, tell } from './guide';
import { stopTurn, turnLeaf } from './turn';
import { lay, nextTable, TABLES } from './table';

const KEY = 'curo-save', stage = document.getElementById('stage')!, desk = document.getElementById('desk')!, sound = new Sound();
desk.innerHTML = table;
let game = new Game(), note = '', side: 'l' | 'r' = 'l', front: 'title' | 'about' | 'letter' | null = 'title', guide: number | null = null, waiting = false, back: 'l' | 'r' = 'l', pick = 'index', shown = -1;

/** The first evening is taught once, and again on request. */
let taught = (() => { try { return localStorage.getItem('curo-taught') === 'yes'; } catch { return false; } })();
function setTaught(on: boolean) { taught = on; try { localStorage.setItem('curo-taught', on ? 'yes' : 'no'); } catch { /* private window */ } }
function load(): State | undefined { try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as State | null; return s && s.view !== 'banished' && Array.isArray(s.cases) ? s : undefined; } catch { return undefined; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(game.s)); } catch { /* private window */ } }

/** Who knocked first in the last game, so that a new game begins with somebody else. */
function openers(now?: string[]): string[] {
  try { if (now) localStorage.setItem('curo-openers', now.join()); return (localStorage.getItem('curo-openers') ?? '').split(','); } catch { return []; }
}
const upright = () => innerWidth < innerHeight;
/**
 * A wide window shows the book lying on an older, larger one, with room for the menu on both sides.
 * A squarer window shows the two pages alone, an upright phone one page at a time.
 */
function fit() {
  const one = upright(), shape = innerWidth / innerHeight, wide = shape >= 1.6;
  let w = one ? 750 : 1500, t = document.body.classList.contains('teach') ? 140 : 0, h = (one ? 1190 : 1000) + t;
  if (wide) { w = Math.max(1960, 1120 * shape); h = w / shape; }
  const k = Math.min(innerWidth / w, innerHeight / h);
  document.body.classList.toggle('one', one); document.body.classList.toggle('desk', wide);
  const css = `width:${w}px;height:${h}px;transform:translate(${(innerWidth - w * k) / 2}px,${(innerHeight - h * k) / 2}px) scale(${k})`;
  stage.style.cssText = css; desk.style.cssText = css;
}

const NAV: [string, View[], string][] = [['go:door', ['door'], 'the patient'], ['go:books', ['books', 'cases', 'man', 'liber', 'causae'], 'the books'], ['go:pot', ['pot', 'bottle'], 'the cauldron']];
/** The order of the leaves: later views lie further on in the book. */
const LEAVES: View[] = ['title', 'about', 'door', 'books', 'cases', 'man', 'liber', 'causae', 'pot', 'bottle', 'morning', 'report', 'banished'];
const still = matchMedia('(prefers-reduced-motion: reduce)');

/** `turn`: 1 on, -1 back, 'leaf' by the order of the views, 0 at once. */
function draw(turn: 0 | 1 | -1 | 'leaf' = 0) {
  const old = stage.querySelector<HTMLElement>('.book'); stopTurn();
  const real = game.s.view; if (front && front !== 'letter') game.s.view = front;
  const p = guide !== null ? guidePage(game, guide) : front === 'letter' ? letterPage(game) : spread(game, note, !!load(), sound.music, pick), v = guide !== null ? 'guide' : front === 'letter' ? 'letter' : game.s.view; game.s.view = real;
  const last = guide === null || guide === CHAPTERS.length - 1;
  const nav = guide !== null ? `<nav>${CHAPTERS.map((t, i) => `<button data-act="chapter:${i}" class="${i === guide ? 'here' : ''}">${t}</button>`).join('')}</nav>` : p.nav ? `<nav>${NAV.map(([a, on, t]) => `<button data-act="${a}" class="${on.includes(v as View) ? 'here' : ''}">${t}</button>`).join('')}</nav>` : '';
  const hud = guide !== null ? '<div class="hud shut"><button data-act="guide">close the book</button></div>' : p.hud ? `<div class="hud"><span>evening ${game.s.day + 1}</span><span class="g"><b>${game.s.gold}</b> gold</span><span>good name <b>${game.s.fame}</b></span><button data-act="guide">guide</button><button data-act="pause">menu</button></div>` : '';
  const m = sides(game, sound.music, sound.effects);
  stage.innerHTML = (p.wide ? `<div class="book wide ${v}">${p.wide}</div>`
    : `<div class="book ${v} side-${side}"><section class="page l">${p.left}</section><section class="page r">${p.right}</section>${nav}${hud}<button class="leaf" data-act="leaf">${side === 'l' || !last ? 'turn the page' : 'turn back'}</button></div>`)
    + (front ? '' : `<aside class="have" ${waiting ? 'inert' : ''}>${m.left}</aside><aside class="menu" ${waiting ? 'inert' : ''}>${m.right}</aside>`) + (waiting ? pausePage(sound.music, sound.effects) : '');
  teach();
  const tune: Tune = v === 'pot' || v === 'bottle' ? 'cauldron-dance' : ['door', 'man', 'liber', 'causae', 'guide', 'letter'].includes(v) ? 'candle-hours' : 'the-beaked-doctor';
  const place: Place = v === 'pot' ? 'fire' : '';
  sound.scene(tune, place, waiting);

  const at = game.s.day * 100 + LEAVES.indexOf(v as View), dir = turn === 'leaf' ? (at < shown ? -1 : 1) : turn; shown = at;
  if (dir && old && !still.matches) turnLeaf(stage, old, stage.querySelector<HTMLElement>('.book')!, dir, upright());
}
/** Puts the red note on the page, and the finger beside the thing it speaks of. */
function teach() {
  const l = front || waiting || taught || guide !== null ? undefined : lesson(game, pick), was = document.body.classList.contains('teach'); document.body.classList.toggle('teach', !!l);
  if (was !== !!l) fit();
  if (!l) return;
  stage.insertAdjacentHTML('beforeend', lessonNote(l.say)); if (!l.at) return;
  let t = [...stage.querySelectorAll<HTMLElement>(l.at)].find(e => e.getClientRects().length);
  if (!t && upright()) t = stage.querySelector<HTMLElement>('.leaf') ?? undefined;
  if (!t) return;
  if (t.matches('.jars')) { stage.querySelectorAll('.jars').forEach(e => e.classList.add('hint')); return; }   // which jar, the player must know
  t.classList.add('hint'); stage.insertAdjacentHTML('beforeend', finger); point();
}
function point() {
  const f = stage.querySelector<HTMLElement>('.finger'), t = stage.querySelector('.hint'); if (!f || !t) return;
  const b = stage.getBoundingClientRect(), k = b.width / stage.offsetWidth, r = t.getBoundingClientRect(), left = (r.left - b.left) / k - 118;
  f.style.left = Math.max(-10, left) + 'px'; f.style.top = (r.top + r.height / 2 - b.top) / k - 30 + 'px';
}
const place = (b: Element) => { const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
/** Gold flies into the purse, or out of it. */
function coins(n: number, other: number[], into: boolean, wait = 0) {
  const p = [...stage.querySelectorAll('.purse, .hud .g')].find(e => e.getClientRects().length); if (!p || !n) return;
  sound.play(n > 1 ? 'coins' : 'coin', n > 1 ? .75 : .6, wait + (into ? .38 : 0));
  if (still.matches) return;
  const home = place(p), [a, b] = into ? [other, home] : [home, other], size = Math.max(16, p.getBoundingClientRect().height * .2);
  for (let i = 0; i < Math.min(n, 9); i++) {
    const c = document.createElement('i'); c.className = 'coin'; c.style.cssText = `left:${a[0]}px;top:${a[1]}px;width:${size}px;height:${size}px`; document.body.append(c);
    const sx = (Math.random() - .5) * 70, up = -60 - Math.random() * 90, dx = b[0] - a[0], dy = b[1] - a[1];
    c.animate([{ transform: `translate(${sx * .4}px,0) rotateY(0)`, opacity: 0 }, { opacity: 1, offset: .08 }, { transform: `translate(${dx * .5 + sx}px,${dy * .5 + up}px) rotateY(540deg)`, opacity: 1, offset: .55 }, { transform: `translate(${dx}px,${dy}px) rotateY(1080deg) scale(.8)`, opacity: 1 }], { duration: 560 + Math.random() * 120, delay: wait * 1000 + i * 70, easing: 'cubic-bezier(.35,0,.7,1)', fill: 'both' }).finished.then(() => c.remove(), () => c.remove());
  }
  if (into) p.animate([{ transform: 'none' }, { transform: 'scale(1.12,.92)' }, { transform: 'scale(.95,1.08) rotate(3deg)' }, { transform: 'none' }], { duration: 260, iterations: 3, delay: wait * 1000 + 480 });
}
let touched = [innerWidth / 2, innerHeight / 2];

/** The bells of the city, then the first knock. */
const evening = () => { sound.play('evening', .55); sound.play('knock', .9, 2.6); };
const news = () => { const o = game.letters().map(c => c.outcome); sound.play(o.includes('cured') ? 'cured' : 'uncured', .7, .9); const won = game.letters().reduce((n, c) => n + Math.max(0, c.gold ?? 0), 0); coins(won, [innerWidth * (upright() ? .5 : .32), innerHeight * .4], true, 1.7); };

function go(v: View) { if (v !== game.s.view) { game.s.view = v; note = ''; side = 'l'; sound.play('page'); draw('leaf'); save(); } }
function act(a: string) {
  const [k, x] = a.split(':');
  switch (k) {
    case 'new': { const from = CITIES.indexOf(game.s.city ?? CITIES[0]), city = game.s.view === 'banished' && !front ? CITIES[(from + 1) % CITIES.length] : CITIES[0]; game = new Game(Math.random, undefined, openers()); game.s.city = city; openers(game.s.cases.slice(0, 2).map(c => c.person)); front = 'letter'; side = upright() ? 'r' : 'l'; save(); sound.play('page'); draw(1); return; }
    case 'begin': front = null; side = 'l'; sound.play('page'); draw(1); evening(); return;
    case 'guide': if (guide === null) { back = side; guide = !front && ['causae', 'pot', 'bottle'].includes(game.s.view) ? 1 : 0;   // at the cauldron one looks for a sign
      side = 'l'; waiting = false; sound.play('book', .8); draw(1); } else { guide = null; side = back; sound.play('book', .8); draw(-1); } return;
    case 'chapter': { const to = +x; if (to === guide) { if (side === 'r') act('leaf'); return; } const on = to > guide!; guide = to; side = 'l'; sound.play('page'); draw(on ? 1 : -1); return; }
    case 'tell': note = tell(x); sound.play('note-' + (x.split('-')[1] ? x.split('-')[0] : 'salt'), .4); break;
    case 'resume': { const s = load(); if (s) { game = new Game(Math.random, s); front = null; side = 'l'; draw('leaf'); sound.play('page'); } return; }
    case 'title': case 'menu': front = 'title'; waiting = false; sound.play('page'); draw(); return;
    case 'pause': waiting = !waiting; sound.play('charm'); draw(); return;
    case 'taught': setTaught(true); sound.play('charm'); draw(); return;
    case 'teach': setTaught(false); act('new'); return;
    case 'about': front = 'about'; draw(); return;
    case 'music': case 'effects': sound.toggle(k); sound.play('charm'); draw(); return;
    case 'table': nextTable(); sound.play('page', .5); draw(); return;
    case 'leaf': if (guide !== null && side === 'r' && guide < CHAPTERS.length - 1) { act('chapter:' + (guide + 1)); return; } side = side === 'l' ? 'r' : 'l'; sound.play('page'); draw(side === 'r' ? 1 : -1); return;
    case 'go': go(x as View); return;
    case 'pick': { const same = pick === x; pick = x; if (same && bookView(game, x) && !upright()) { act('open:' + x); return; } sound.play('book', .7); if (upright()) { side = 'r'; draw(1); return; } break; }
    case 'open': if (x === 'guide') { act('guide'); return; } if (x in LIBRARY) game.s.open = x as BookId; go(bookView(game, x) as View); return;
    case 'tome': if (game.buyBook(x as BookId)) { draw(); save(); sound.play('book'); coins(LIBRARY[x as BookId].price, touched, false); return; } break;
    case 'ask': if (game.ask(x as Question)) sound.play('note-salt', .35); break;
    case 'heart': note = game.touchHeart(); sound.play('note-willow', .4); side = 'r'; break;
    case 'shut': note = game.stall().includes(x as BookId) ? 'The bookseller has it. He comes to the market in the morning.' : 'The place is dark. The book is lost, but lost books come to light.'; break;
    case 'add': { const was = broth(game).ring; if (game.add(x as Item)) { sound.play('note-' + x); if (!was && broth(game).ring) sound.play('ring', .8, .25); } break; }
    case 'pour': game.pour(); sound.play('page'); break;
    case 'pourback': game.pour(); go('pot'); return;
    case 'buy': if (game.buy(x as Item)) { draw(); save(); coins(1, touched, false); return; } break;
    case 'give': case 'send': { const fee = feeOf(game.case); game[k](); side = 'l'; const door = game.s.view === 'door'; sound.play('page'); draw('leaf'); save(); if (k === 'give') coins(fee, touched, true, .1); if (door) sound.play('knock', .8, .9); else news(); return; }
    case 'evening': if (!taught && game.s.day >= 1) setTaught(true); game.evening(); side = 'l'; draw('leaf'); save(); if (game.s.view === 'door') evening(); else { sound.play('page'); if (game.s.view === 'banished') sound.play('evening', .7, .5); } return;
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
  const a = b.dataset.act!, key = e.detail === 0; if (b.matches('.rib,.scroll')) { sparks(b); if (a !== 'pause' && a !== 'music' && a !== 'effects' && a !== 'table') sound.play('charm', .35); }
  touched = place(b); act(a);
  if (key) stage.querySelector<HTMLElement>(`[data-act="${a}"]:not([disabled])`)?.focus();   // keep the place for keyboard players
});
// a soft bell under the pointer
stage.addEventListener('pointerover', e => { const b = (e.target as Element).closest('.rib:not(:disabled),.scroll'); if (b && !still.matches && e.pointerType === 'mouse' && !b.contains(e.relatedTarget as Node | null)) sound.play('charm', .14); });
for (const t of ['pointerdown', 'keydown'] as const) addEventListener(t, () => sound.start(), { capture: true });
addEventListener('keydown', e => { if (e.key === 'Escape' && guide !== null) act('guide'); else if (e.key === 'Escape' && !front) act('pause'); });
document.addEventListener('visibilitychange', () => sound.hidden(document.hidden));
stage.addEventListener('load', point, true);   // a late picture moves the page under the finger
addEventListener('resize', () => { fit(); draw(); });
lay(); fit(); draw();
// the pictures of the next pages, fetched ahead
for (const n of ['page-l', 'page-r', 'city', 'man', 'emblem', 'emblem-b', 'emblem-c', 'pot', 'bottle', 'morning', 'banished', ...['honey', 'snow', 'willow', 'vinegar', 'garlic', 'pepper', 'thyme', 'salt'].map(k => 'jar-' + k)]) new Image().src = `./art/${n}.webp`;
setTimeout(() => { for (const n of [...PEOPLE.map(p => 'who-' + p.id), ...TABLES.map(t => 'table-' + t[0]), 'wheel-l-gold', 'wheel-r-gold']) new Image().src = `./art/${n}.webp`; }, 4000);
