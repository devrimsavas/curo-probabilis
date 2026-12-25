import '@fontsource/im-fell-english/latin-400.css';
import '@fontsource/im-fell-english/latin-400-italic.css';
import './style.css';
import { feeOf, Game, LIBRARY, type BookId, type Item, type Question, type State, type View } from './game';
import { bookView, broth, finger, lessonNote, LIQUID, pausePage, sides, sip, spread, table } from './pages';
import { Sound, type Place, type Tune } from './sound';
import { ITEM, PEOPLE } from './texts';
import { lesson } from './teach';
import { ABOVE, wheelPage } from './ending';
import { score } from './score';
import { corner, MIDDLE, ROAD } from './wheel';
import type { Stall } from './events';
import { CHAPTERS, CITIES, guidePage, letterPage, PLAIN, tell } from './guide';
import { strongest } from './puppet';
import { stopTurn, turnLeaf } from './turn';
import { lay, nextTable, TABLES } from './table';
import { hideSlip } from './lens';

const KEY = 'curo-save', stage = document.getElementById('stage')!, desk = document.getElementById('desk')!, sound = new Sound();
desk.innerHTML = table;
let game = new Game(), note = '', side: 'l' | 'r' = 'l', front: 'title' | 'about' | 'letter' | null = 'title', guide: number | null = null, waiting = false, back: 'l' | 'r' = 'l', pick = 'index', shown = -1;

/** The first evening is taught once, and again on request. */
let taught = (() => { try { return localStorage.getItem('curo-taught') === 'yes'; } catch { return false; } })();
function setTaught(on: boolean) { taught = on; try { localStorage.setItem('curo-taught', on ? 'yes' : 'no'); } catch { /* private window */ } }
function load(): State | undefined { try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as State | null; return s && s.view !== 'banished' && s.view !== 'final' && Array.isArray(s.cases) ? s : undefined; } catch { return undefined; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(game.s)); } catch { /* private window */ } }

/** The best score of all games on this machine, with its title. */
function best(): { total: number; title: string } | undefined { try { return JSON.parse(localStorage.getItem('curo-best') ?? 'null') ?? undefined; } catch { return undefined; } }
function record() { const now = score(game), old = best(); game.s.before = old?.total ?? 0; if (now.total > (old?.total ?? 0)) try { localStorage.setItem('curo-best', JSON.stringify({ total: now.total, title: now.title })); } catch { /* private window */ } }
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

const NAV: [string, View[], string][] = [['go:door', ['door'], 'the patient'], ['go:books', ['books', 'cases', 'man', 'liber', 'causae', 'wheel'], 'the books'], ['go:pot', ['pot', 'bottle'], 'the cauldron']];
/** The order of the leaves: later views lie further on in the book. */
const LEAVES: View[] = ['title', 'about', 'fair', 'door', 'books', 'cases', 'man', 'wheel', 'liber', 'causae', 'pot', 'bottle', 'morning', 'report', 'banished', 'stone', 'palace', 'final'];
const still = matchMedia('(prefers-reduced-motion: reduce)');

/** For the next drawing only: how many words the caller speaks, and what the raven thinks of the brew. */
let talk = 0, mood: '' | 'no' | 'yes' = '', spoken = '';
/** `turn`: 1 on, -1 back, 'leaf' by the order of the views, 0 at once. */
function draw(turn: 0 | 1 | -1 | 'leaf' = 0) {
  const old = stage.querySelector<HTMLElement>('.book'); stopTurn(); hideSlip();
  if (game.s.view === 'door' && !front && guide === null) { const now = `${game.s.day}.${game.s.turn}`; if (now !== spoken) { spoken = now; talk = 9; } }
  const real = game.s.view; if (front && front !== 'letter') game.s.view = front;
  const p = guide !== null ? guidePage(game, guide) : front === 'letter' ? letterPage(game) : spread(game, note, !!load(), sound.music, pick, best() && `${best()!.total}, ${best()!.title}`, talk, mood), v = guide !== null ? 'guide' : front === 'letter' ? 'letter' : game.s.view; game.s.view = real;
  const last = guide === null || guide === CHAPTERS.length - 1;
  const nav = guide !== null ? `<nav>${CHAPTERS.map((t, i) => `<button data-act="chapter:${i}" class="${i === guide ? 'here' : ''}">${t}</button>`).join('')}</nav>` : p.nav ? `<nav>${NAV.map(([a, on, t]) => `<button data-act="${a}" class="${on.includes(v as View) ? 'here' : ''}">${t}</button>`).join('')}</nav>` : '';
  const hud = guide !== null ? '<div class="hud shut"><button data-act="guide">close the book</button></div>' : p.hud ? `<div class="hud"><span>evening ${game.s.day + 1}</span><span class="g"><b>${game.s.gold}</b> gold</span><span>good name <b>${game.s.fame}</b></span><button data-act="guide">guide</button><button data-act="pause">menu</button></div>` : '';
  const m = sides(game, sound.music, sound.effects);
  stage.innerHTML = (p.wide ? `<div class="book wide ${v}">${p.wide}</div>`
    : `<div class="book ${v === 'wheel' || v === 'stone' ? 'at-' + v : v} side-${side}"><section class="page l">${p.left}</section><section class="page r">${p.right}</section>${nav}${hud}<button class="leaf" data-act="leaf">${side === 'l' || !last ? 'turn the page' : 'turn back'}</button></div>`)
    + (front ? '' : `<aside class="have" ${waiting ? 'inert' : ''}>${m.left}</aside><aside class="menu" ${waiting ? 'inert' : ''}>${m.right}</aside>`) + (waiting ? pausePage(sound.music, sound.effects) : '');
  talk = 0; mood = ''; teach();
  const tune: Tune = v === 'pot' || v === 'bottle' || v === 'fair' ? 'cauldron-dance' : ['door', 'man', 'liber', 'causae', 'guide', 'letter', 'wheel', 'stone'].includes(v) ? 'candle-hours' : 'the-beaked-doctor';
  const place: Place = v === 'pot' ? 'fire' : '';
  sound.scene(tune, place, waiting);

  const at = game.s.day * 100 + LEAVES.indexOf(v as View), dir = turn === 'leaf' ? (at < shown ? -1 : 1) : turn; shown = at;
  if (dir && old && !still.matches) turnLeaf(stage, old, stage.querySelector<HTMLElement>('.book')!, dir, upright());
}
/** Puts the red note on the page, and the finger beside the thing it speaks of. */
function teach() {
  const call = !game.s.called && game.learned && game.s.view === 'door' ? { say: 'seven books. now go to the marked man,<br>and touch his heart. I changed my notes.', at: 'nav [data-act="go:books"]' } : undefined;
  const l = front || waiting || guide !== null ? undefined : call ?? (taught ? undefined : lesson(game, pick)), was = document.body.classList.contains('teach'); document.body.classList.toggle('teach', !!l);
  if (was !== !!l) fit();
  if (!l) return;
  stage.insertAdjacentHTML('beforeend', call ? lessonNote(l.say, 'called', 'I will') : lessonNote(l.say)); if (!l.at) return;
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

function go(v: View) { if (v === 'causae') game.read(game.s.open); if (v !== game.s.view) { game.s.view = v; note = ''; side = 'l'; sound.play('page'); draw('leaf'); save(); } }
function act(a: string) {
  const [k, x] = a.split(':');
  switch (k) {
    case 'new': { const from = CITIES.indexOf(game.s.city ?? CITIES[0]), city = ['banished', 'final'].includes(game.s.view) && !front ? CITIES[(from + 1) % CITIES.length] : CITIES[0]; game = new Game(Math.random, undefined, openers()); game.s.city = city; openers(game.s.cases.slice(0, 2).map(c => c.person)); front = 'letter'; side = upright() ? 'r' : 'l'; save(); sound.play('page'); draw(1); return; }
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
    case 'ask': if (game.ask(x as Question)) { sound.play('note-salt', .35); talk = 5; } break;
    case 'heart': if (game.learned) { game.s.called = true; go('wheel'); return; } note = game.touchHeart(); sound.play('note-willow', .4); side = 'r'; break;
    case 'note': game.s.open = x as BookId; go('causae'); if (upright()) { side = 'r'; draw(); } return;
    case 'visit': { const was = game.s.gold; if (game.visit(x as Stall, c => PLAIN[c], i => ITEM[i].name)) { side = 'r'; draw(); save(); coins(was - game.s.gold, touched, false); sound.play(x === 'eel' ? 'charm' : 'ring', .5, .4); } return; }
    case 'home': side = 'l'; game.s.view = 'door'; draw('leaf'); save(); evening(); return;
    case 'called': game.s.called = true; sound.play('charm'); break;
    case 'lead': lead(x as BookId | 'home'); return;
    case 'palace': game.s.view = 'palace'; note = ''; side = 'l'; sound.play('page'); draw(1); save(); return;
    case 'look': note = ABOVE; sound.play('note-salt', .4); break;
    case 'crown': record(); game.s.view = 'final'; note = ''; side = 'l'; draw(1); save(); triumph(); return;
    case 'shut': note = game.stall().includes(x as BookId) ? 'The bookseller has it. He comes to the market in the morning.' : 'The place is dark. The book is lost, but lost books come to light.'; break;
    case 'add': {
      const was = broth(game).ring, hope = game.hopeful, from = stage.querySelector<HTMLElement>(`[data-act="add:${x}"] img`)?.getBoundingClientRect(); if (!game.add(x as Item)) return;
      const now = broth(game).ring; mood = now && !was ? 'yes' : hope && !game.hopeful ? 'no' : ''; draw(); save(); tip(x as Item, from); sound.play('note-' + x, 1, still.matches ? 0 : .3); if (!was && now) sound.play('ring', .8, .55); return;
    }
    case 'pour': game.pour(); sound.play('page'); break;
    case 'pourback': game.pour(); go('pot'); return;
    case 'buy': if (game.buy(x as Item)) { draw(); save(); coins(1, touched, false); return; } break;
    case 'give': if (!still.matches && !drinking) { drink(); return; }   // falls through, when the bottle is empty
    case 'send': { const fee = feeOf(game.case); game[k](); side = 'l'; const door = game.s.view === 'door'; sound.play('page'); draw('leaf'); save(); if (k === 'give') coins(fee, touched, true, .1); if (door) sound.play('knock', .8, .9); else news(); return; }
    case 'evening': if (!taught && game.s.day >= 1) setTaught(true); game.evening(); if (game.s.view === 'banished') record(); side = 'l'; draw('leaf'); save(); if (game.s.view === 'door') evening(); else { sound.play('page'); if (game.s.view === 'banished') sound.play('evening', .7, .5); } return;
  }
  draw(); save();
}

/** The stone goes to a sign, by touch or by hand. False when the hand must let go. */
const HINT: Record<BookId, string> = { A: 'the head', B: 'the eyes', C: 'the teeth', D: 'the breath', E: 'the belly', F: 'the bones', G: 'the skin' };
function lead(b: BookId | 'home'): boolean {
  const r = game.lead(b); if (r === 'stay') return true;
  if (r === 'open') { note = ''; side = 'l'; sound.play('ring', .9); draw(1); save(); return false; }
  if (r === 'on') { const n = game.s.path!.length; note = n === ROAD.length ? 'It is hot. Bring it home.' : ''; sound.play('note-' + ['garlic', 'thyme', 'honey', 'salt', 'vinegar', 'snow', 'pepper'][n - 1], .7); if (held) warm(); else draw(); save(); return true; }
  note = (game.s.wrong ?? 0) % 3 ? 'The stone is cold again, and lies upon the heart.' : `The raven coughs. It sounds like: begin with ${HINT[ROAD[0]]}, then ${HINT[ROAD[1]]}.`;
  sound.play('uncured', .6); draw(); save(); stage.querySelector('.stone')?.animate([{ transform: 'translate(-50%,-50%) scale(1.5) rotate(40deg)' }, { transform: 'translate(-50%,-50%) rotate(-12deg)' }, { transform: 'translate(-50%,-50%)' }], 420); return false;
}
let held = false;
/** Redraw the wheel around the stone: a finger loses a thing that is replaced under it. */
function warm() {
  const box = stage.querySelector('[data-rota]'), t = document.createElement('div'); if (!box) return;
  t.innerHTML = wheelPage(game, note).left; box.querySelector(':scope > svg')!.replaceWith(t.querySelector('[data-rota] > svg')!); box.querySelector('.stone')!.innerHTML = t.querySelector('.stone')!.innerHTML; stage.querySelector('.whisper')!.textContent = t.querySelector('.whisper')!.textContent;
}
stage.addEventListener('pointerdown', e => { if ((e.target as Element).closest('.stone')) { held = true; e.preventDefault(); } });
addEventListener('pointermove', e => {
  const box = held ? stage.querySelector<HTMLElement>('[data-rota]') : null; if (!box) { held = false; return; }
  const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 600, y = (e.clientY - r.top) / r.height * 600, p = game.s.path ?? [], from = p.length ? corner(p[p.length - 1]) : MIDDLE;
  const near = ([a, b]: [number, number], d: number) => Math.hypot(a - x, b - y) < d, hit = ROAD.find(b => b !== p[p.length - 1] && near(corner(b), 40));
  if (hit) { if (!lead(hit)) { held = false; return; } } else if (p.length === ROAD.length && near(MIDDLE, 46)) { held = false; lead('home'); return; }
  const s = stage.querySelector<HTMLElement>('.stone'), l = stage.querySelector('.pull-line'); if (!s) return;
  const now = hit ? corner(hit) : from; s.style.left = Math.min(98, Math.max(2, x / 6)) + '%'; s.style.top = Math.min(98, Math.max(2, y / 6)) + '%'; l?.setAttribute('d', `M${now}L${x} ${y}`);
});
for (const t of ['pointerup', 'pointercancel'] as const) addEventListener(t, () => { if (held) { held = false; if (stage.querySelector('[data-rota]')) draw(); } });

/** Trumpets, and gold from the ceiling of the palace. */
function triumph() {
  sound.play('fanfare', .9); for (let i = 0; i < 7; i++) sound.play('coin', .35, 1 + i * .55);
  if (still.matches) return;
  for (let i = 0; i < 90; i++) {
    const c = document.createElement('i'), size = 14 + Math.random() * 18; c.className = 'coin'; c.style.cssText = `left:${Math.random() * innerWidth}px;top:-40px;width:${size}px;height:${size}px`; document.body.append(c);
    c.animate([{ transform: 'rotateY(0)' }, { transform: `translate(${(Math.random() - .5) * 120}px,${innerHeight + 80}px) rotateY(${900 + Math.random() * 900}deg)` }], { duration: 1900 + Math.random() * 1700, delay: Math.random() * 4600, easing: 'cubic-bezier(.4,0,.9,.8)', fill: 'both' }).finished.then(() => c.remove(), () => c.remove());
  }
}

/** A jar flies over the cauldron, and tips. On a phone the cauldron is on the other page: there it tips where it stands. */
function tip(k: Item, from?: DOMRect) {
  if (still.matches || !from) return;
  const to = [...stage.querySelectorAll('.brew ellipse')].map(e => e.getBoundingClientRect()).find(r => r.width), size = from.width, jar = document.createElement('img'); jar.src = `./art/jar-${k}.webp`; jar.className = 'flying';
  jar.style.cssText = `left:${from.left}px;top:${from.top}px;width:${size}px`; document.body.append(jar);
  const x = to ? to.left + to.width * (.42 + Math.random() * .16) - from.left - size / 2 : 0, y = to ? to.top - size * .95 - from.top : -size * .4, turn = to ? -118 : -100, ms = to ? 760 : 520;
  jar.animate([{ transform: 'none' }, { transform: `translate(${x * .55}px,${y - 60}px) rotate(-14deg)`, offset: .28 }, { transform: `translate(${x}px,${y}px) rotate(-20deg)`, offset: .46 }, { transform: `translate(${x}px,${y}px) rotate(${turn}deg)`, offset: .6 }, { transform: `translate(${x}px,${y}px) rotate(${turn}deg)`, offset: .8, opacity: 1 }, { transform: `translate(${x}px,${y - 30}px) rotate(-40deg)`, opacity: 0 }], { duration: ms, easing: 'steps(14)', fill: 'both' }).finished.then(() => jar.remove(), () => jar.remove());
  if (to) splash(to.left + to.width / 2, to.top + to.height * .4, to.width, LIQUID[k], ms * .6);
}
function splash(x: number, y: number, w: number, c: string, wait: number) {
  for (let i = 0; i < 9; i++) {
    const d = document.createElement('i'), s = w * (.03 + Math.random() * .035), dx = (Math.random() - .5) * w * .8, up = w * (.12 + Math.random() * .26); d.className = 'drop'; d.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s * 1.25}px;background:${c}`; document.body.append(d);
    d.animate([{ transform: 'translate(0,0) scale(.3)', opacity: 0 }, { transform: `translate(${dx * .6}px,${-up}px)`, opacity: 1, offset: .45 }, { transform: `translate(${dx}px,${w * .02}px) scale(.8)`, opacity: 1, offset: .95 }, { transform: `translate(${dx}px,${w * .03}px) scale(1.5,.2)`, opacity: 0 }], { duration: 430 + Math.random() * 170, delay: wait + i * 14, easing: 'steps(9)', fill: 'both' }).finished.then(() => d.remove(), () => d.remove());
  }
}
/** The caller drinks. The page waits for it; a touch anywhere is a doctor in a hurry. */
let drinking = 0;
function drink() {
  const b = stage.querySelector<HTMLElement>('.book.bottle'), l = b?.querySelector<HTMLElement>('.page.l'); if (!b || !l) return;
  l.innerHTML = sip(game); b.classList.remove('side-r'); b.classList.add('side-l', 'drinking'); sound.play('page', .5); sound.play('note-' + strongest(game.s.pot), .8, 2.05);
  drinking = window.setTimeout(swallowed, 4300);
}
function swallowed() { if (!drinking) return; clearTimeout(drinking); act('give'); drinking = 0; }

/** A few golden sparks where a ribbon or a scroll was touched. */
function sparks(b: Element) {
  const r = b.getBoundingClientRect(), box = document.createElement('div'); box.className = 'sparks'; box.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px`;
  for (let i = 0; i < 9; i++) { const a = i * .7 + Math.random() * .5, d = r.width * (.3 + Math.random() * .3), s = document.createElement('i'); s.style.cssText = `--x:${(Math.cos(a) * d).toFixed(0)}px;--y:${(Math.sin(a) * d * .55 - 14).toFixed(0)}px;animation-delay:${i * 18}ms`; box.append(s); }
  document.body.append(box); setTimeout(() => box.remove(), 1000);
}
stage.addEventListener('click', e => {
  if (drinking) { swallowed(); return; }
  const b = (e.target as Element).closest<HTMLElement>('[data-act]'); if (!b || (b as HTMLButtonElement).disabled) return;
  const a = b.dataset.act!, key = e.detail === 0; if (b.matches('.rib,.scroll')) { sparks(b); if (a !== 'pause' && a !== 'music' && a !== 'effects' && a !== 'table') sound.play('charm', .35); }
  touched = place(b); act(a);
  if (key) stage.querySelector<HTMLElement>(`[data-act="${a}"]:not([disabled])`)?.focus();   // keep the place for keyboard players
});
// a soft bell under the pointer
stage.addEventListener('pointerover', e => { const b = (e.target as Element).closest('.rib:not(:disabled),.scroll'); if (b && !still.matches && e.pointerType === 'mouse' && !b.contains(e.relatedTarget as Node | null)) sound.play('charm', .14); });
for (const t of ['pointerdown', 'keydown'] as const) addEventListener(t, () => sound.start(), { capture: true });
addEventListener('keydown', e => { if (drinking) { swallowed(); return; } if (e.key === 'Escape' && guide !== null) act('guide'); else if (e.key === 'Escape' && !front) act('pause'); });
document.addEventListener('visibilitychange', () => sound.hidden(document.hidden));
stage.addEventListener('load', point, true);   // a late picture moves the page under the finger
addEventListener('resize', () => { fit(); draw(); });
lay(); fit(); draw();
// the pictures of the next pages, fetched ahead
for (const n of ['page-l', 'page-r', 'city', 'man', 'emblem', 'emblem-b', 'emblem-c', 'emblem-d', 'emblem-e', 'emblem-f', 'emblem-g', 'king', 'royal', 'fair', 'window', 'pot-bare', 'raven-body', 'raven-head', 'bottle', 'morning', 'banished', ...['honey', 'snow', 'willow', 'vinegar', 'garlic', 'pepper', 'thyme', 'salt'].map(k => 'jar-' + k)]) new Image().src = `./art/${n}.webp`;
setTimeout(() => { for (const n of [...PEOPLE.flatMap(p => ['body-' + p.id, 'head-' + p.id]), ...TABLES.map(t => 'table-' + t[0]), 'wheel-l-gold', 'wheel-r-gold']) new Image().src = `./art/${n}.webp`; }, 4000);
