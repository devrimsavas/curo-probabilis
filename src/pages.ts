import SIGNS from './signs.json';
import { BOOK_IDS, CANDLES, DUES, FROM, TERM, feeOf, ITEMS, LIBRARY, PRICE, QUESTIONS, REMEDY, POT_MAX, letter, pairIn, personOf, remedyIn, sum, type BookId, type Case, type Game, type Item, type Outcome, type Pot, type View } from './game';
import { CAUSAE, HOW } from './library';
import { finalPage, palacePage, stonePage, tally as points, wheelPage } from './ending';
import { score } from './score';
import { ICON as SIGNAL, NEWS, STALL, STALLS } from './events';
import { puppet, raven, strongest, tasteOf } from './puppet';
import { CLUE } from './wheel';
import { ASK, BANISHED, ITEM, POT, WARNING, voice } from './texts';
import { tableName } from './table';

const INK = '#1d120a', RED = '#b3130c', BLUE = '#1b3f9a', GOLD = '#e0a100', PAP = '#f0ddb0';
const signs = SIGNS as Record<string, string>;
export const sign = (k: string, w = 62) => `<svg class="s" viewBox="0 0 62 62" style="width:${w}px;height:${w}px" aria-hidden="true">${signs[k]}</svg>`;
export const ROMAN = ['', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];
export const WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen'];
const NTH = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'];
const nth = (n: number) => NTH[n] ?? `${n + 1}${n % 10 < 3 && Math.floor((n + 1) / 10) % 10 !== 1 ? ['st', 'nd', 'rd'][n % 10] : 'th'}`;
const TENS = ['', 'Ten', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety', 'A Hundred'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

let seed = 1;
const wob = (j: number) => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647 * 2 - 1) * j; };
const wave = (y: number, j: number) => { let d = `M4 ${y}`; for (let x = 76; x < 600; x += 72) d += `Q${x - 36} ${(y + wob(j)).toFixed(1)} ${x} ${(y + wob(j)).toFixed(1)}`; return d; };
export const rule = () => `<svg class="ln" viewBox="0 0 594 12" preserveAspectRatio="none" aria-hidden="true"><path d="${wave(6, 1.6)}" fill="none" stroke="${INK}" stroke-width="1.8" opacity=".55"/></svg>`;
const strike = () => `<svg class="strike" viewBox="0 0 594 30" preserveAspectRatio="none" aria-hidden="true"><path d="${wave(13, 5)}" fill="none" stroke="#14275f" stroke-width="4"/><path d="${wave(18, 6)}" fill="none" stroke="#14275f" stroke-width="2.5"/></svg>`;

export function ribbon(t: string, act: string, c: 'red' | 'blue', flip = false, off = false) {
  const f = c === 'red' ? RED : BLUE, d = c === 'red' ? '#6e0b07' : '#0f2563';
  return `<button class="rib" data-act="${act}" ${off ? 'disabled' : ''}><svg viewBox="0 0 300 96" stroke-linejoin="round"><g transform="translate(${flip ? 300 : 0} 0) scale(${flip ? -1 : 1} 1)"><path d="M34 34C22 30 12 30 2 36L16 54L4 76C18 70 34 72 48 78V44Z" fill="${d}" stroke="${INK}" stroke-width="4"/><path d="M266 22C278 18 288 20 298 26L284 44L296 64C284 58 270 58 254 62V30Z" fill="${d}" stroke="${INK}" stroke-width="4"/><path d="M24 22C70 2 120 6 160 14S240 26 276 8V60C240 78 196 68 160 62S74 54 24 74Z" fill="${f}" stroke="${INK}" stroke-width="4.5"/><path d="M31 28C74 10 120 13 160 21S236 33 269 18M31 66C76 48 120 47 160 55S234 69 269 54" fill="none" stroke="${GOLD}" stroke-width="2.4"/></g><text x="150" y="48" text-anchor="middle" font-family="B" font-size="${t.length > 15 ? 25 : 30}" fill="#f6e6c0" transform="rotate(${flip ? -2 : 2} 150 40)">${t}</text></svg></button>`;
}
const candle = (on: boolean) => `<svg class="candle" viewBox="0 0 30 62" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" aria-hidden="true">${on ? `<path class="flame" d="M15 24C6 17 11 10 15 2C19 10 24 17 15 24Z" fill="${RED}"/>` : '<path d="M15 24q-5-6 0-11t0-10" fill="none" stroke-width="2.5"/>'}<path d="M7 ${on ? 26 : 36}H23V56H7Z" fill="${PAP}"/><path d="M2 56H28" stroke-width="5"/></svg>`;
const tally = (n: number) => { let s = '', x = 0; for (let q = 0; q < n; q++) { if (q % 5 === 4) { s += `<path d="M${x - 30} 14L${x - 2} 3"/>`; x += 6; } else { s += `<path d="M${x} 1L${x - 1} 16"/>`; x += 7; } } return `<svg class="tally" viewBox="-4 0 ${Math.max(x, 8) + 4} 18" height="18" aria-label="${n} left"><g fill="none" stroke="#14275f" stroke-width="3">${s}</g></svg>`; };
export const img = (n: string, w: number, alt: string, c = '') => `<img class="${c}" src="./art/${n}.webp" style="width:${w}px${n.startsWith('who-') ? ';aspect-ratio:845/941' : n.startsWith('jar-') ? ';aspect-ratio:316/280' : ''}" alt="${alt}" draggable="false">`;
export const head = (t: string, sub: string, size = 50) => `<h1 style="font-size:${size}px">${t}</h1><h2>${sub}</h2>`;
const list = (p: Pot) => ITEMS.filter(k => p[k]).map(k => `${ITEM[k].name} ${WORDS[p[k]!]}`).join(', ');

export interface Spread { left: string; right: string; wide?: string; nav?: boolean; hud?: boolean }

export function spread(g: Game, note: string, saved: boolean, music: boolean, pick: string, best = '', talk = 0, mood: '' | 'no' | 'yes' = ''): Spread {
  seed = 1 + g.s.turn * 7 + g.s.day;
  switch (g.s.view) {
    case 'title': case 'about': return title(g.s.view === 'about', saved, music, best);
    case 'door': return door(g, talk);
    case 'books': return books(g, pick);
    case 'cases': return cases(g);
    case 'man': return man(g, note);
    case 'liber': return liber(g);
    case 'causae': return causae(g, note);
    case 'pot': return pot(g, mood);
    case 'bottle': return bottle(g);
    case 'morning': return morning(g);
    case 'report': return report(g);
    case 'banished': return banished(g);
    case 'wheel': return wheelPage(g, note);
    case 'stone': return stonePage();
    case 'palace': return palacePage(note);
    case 'final': return finalPage(g);
    case 'fair': return fair(g);
  }
}

function title(about: boolean, saved: boolean, music: boolean, best: string): Spread {
  const small = `<div class="small"><button data-act="music"><b class="red">¶</b> Music ${music ? 'on' : 'off'}</button><button data-act="table"><b class="red">¶</b> ${tableName()}</button><button data-act="guide"><b class="red">¶</b> Guide</button><button data-act="${about ? 'title' : 'about'}"><b class="red">¶</b> ${about ? 'Back' : 'About'}</button></div>`;
  const menu = about
    ? `<div class="about"><p>The sick come at night. Hear them, ask them, and look into a very old book. Then brew, and decide whether you dare to give it.</p><p>In the morning the raven tells you how it went.</p><p><i>For gold, and for good.</i></p><p><button class="again" data-act="teach"><b class="red">¶</b> Teach me the first evening again</button></p><p class="fine">A game by Devrim Savas Yilmaz. The shop never closes, unless the city closes it. Music played on recordings from the free VCSL and VSCO&nbsp;2 libraries. Nothing in this book is medicine.</p></div>${small}`
    : `<p class="sub"><i>sive Ars Curandi, plus minus</i><br>being the practice of a beaked doctor, his cauldron, and his raven</p><div class="stack">${ribbon('Open the Shop', 'new', 'red', true)}${ribbon('Return to It', 'resume', 'blue', false, !saved)}</div>${small}${best ? `<p class="crowned">Your best: <b class="red">${best}</b></p>` : '<div class="hand quote">he cured me, I think</div>'}`;
  return { left: '', right: '', wide: `${img('title', 914, 'A beaked doctor offers a bottle to a man with a bandaged head, who holds out a gold coin', 'mini')}
<div class="tmenu"><h1 class="name"><span class="red">Curo</span> <br><span class="blue">Probabilis</span></h1><svg class="orn" viewBox="0 0 462 44" fill="none" stroke="${INK}" stroke-width="4" aria-hidden="true"><path d="M40 22Q136 8 200 22M262 22Q330 36 422 22"/><circle cx="231" cy="22" r="19"/><path d="M231 3L247 32H215Z" fill="${GOLD}"/></svg>${menu}</div>` };
}

function past(g: Game) {
  const c = g.s.cases.slice(0, g.s.from); if (!c.length) return '';
  const l = c[c.length - 1]; return `<div class="past">Last: ${personOf(l).name}, ${l.given ? list(l.given) || 'an empty bottle' : 'sent home'}. ${({ cured: 'Cured.', weak: 'Half cured.', dry: 'Cured, but faint.', wrong: 'Not cured.', mud: 'Never again.', sent: 'Honest.' })[l.outcome!]}</div>`;
}
const rich = (g: Game) => (g.case.rich ? '<div class="n"><u>Purse.</u> Heavy. Somebody of rank pays, and will hear of it.</div>' : g.case.twin ? '<div class="n"><u>Two pains.</u> One bottle for both of them.</div>' : '');
const notes = (g: Game) => g.case.asked.map(q => `<div class="n"><u>${ASK[q].note}</u> ${g.answer(q)}</div>`).join('');

function door(g: Game, talk: number): Spread {
  const p = g.person, third = !!p.third, a = g.s.from, b = g.s.to, ev = nth(g.s.day);
  const [open, ...rest] = g.lament();
  // a page has room for seven lines; a long story is written smaller
  const full = [p.note, ...(g.case.rich ? ['x'.repeat(70)] : g.case.twin ? ['x'.repeat(45)] : []), ...g.case.asked.map(q => ASK[q].note + ' ' + g.answer(q))].reduce((n, t) => n + Math.ceil(t.length / 47), 0) > 7;
  return { nav: true, hud: true,
    left: `${head('A Knock at the Door', `the ${ev} evening${b - a > 1 ? `, the ${NTH[g.s.turn - a]} caller` : ''}${g.s.day === FROM.lies && g.s.turn === a ? '. some have begun to lie' : g.case.twin && !g.s.cases.slice(0, g.s.turn).some(c => c.twin) ? '. this one brings two pains' : g.s.event ? '. ' + NEWS[g.s.event].tonight : ''}`, 48)}${puppet(p.id, p.note, { cause: g.case.cause, lying: !!g.case.lie, talks: talk, event: g.s.event })}<div class="say"><b class="red">“${g.cry()}</b> ${open} ${rest.join(' ')}”</div>`,
    right: `${head('My Notebook', 'what they say, and what I think of it', 48)}<div class="rule"></div><div class="my ${full ? 'full' : ''}"><div class="n">${p.note}</div>${rich(g)}${notes(g)}${g.case.asked.length || g.case.rich || g.case.twin ? '' : past(g)}</div><div class="rule"></div>
<div class="askhead ${full ? 'full' : ''}"><h1>${third ? 'Ask her' : 'Ask'}</h1><div aria-label="${g.candles} candles left">${Array.from({ length: CANDLES }, (_, i) => candle(i < g.candles)).join('')}</div></div>
${QUESTIONS.map(q => { const used = g.case.asked.includes(q); return `<button class="ask ${used ? 'used' : ''}" data-act="ask:${q}" ${used || !g.candles ? 'disabled' : ''}><b class="red">¶</b><span>${voice(ASK[q].ask, third)}${used ? strike() : ''}</span>${rule()}</button>`; }).join('')}
<div class="two">${ribbon('To the Books', 'go:books', 'blue')}${ribbon('To the Cauldron', 'go:pot', 'red', true)}</div>` };
}

const PLACES: [letter: string, title: string, sub: string, x: number, y: number][] = [
  ['A', 'De Dolore Capitis', 'of pains in the head', 300, 66], ['B', 'De Oculis', 'of the eyes', 388, 150], ['C', 'De Dentibus', 'of the teeth', 214, 172], ['D', 'De Pectore', 'of the breast and breath', 226, 262],
  ['E', 'De Ventre', 'of the belly, the inner cauldron', 352, 362], ['F', 'De Ossibus', 'of bones and joints', 232, 498], ['G', 'De Cute', 'of the skin', 478, 340]];
export const mark = (l: string, on: boolean, c = 'mk') => `<svg class="${c}" viewBox="-20 -20 40 40" aria-hidden="true"><circle r="17" fill="${on ? RED : PAP}" stroke="${INK}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="B" font-size="25" fill="${on ? PAP : INK}">${l}</text></svg>`;

function man(g: Game, note: string): Spread {
  const own = (l: string) => (g.s.books as string[]).includes(l), act = (l: string) => (own(l) ? 'open:' : 'shut:') + l;
  // hot places over the picture: its drawing is 600 wide, shown at 592 with a margin of 14
  const spot = (x: number, y: number, r: number, a: string, label: string, inner = '') => `<button class="spot" style="left:${((x * 592 / 600 + 14 - r) / 6.2).toFixed(2)}%;top:${((y * 592 / 600 + 24 - r) / 7.286).toFixed(2)}%;width:${(r * 2 / 6.2).toFixed(2)}%;height:${(r * 2 / 7.286).toFixed(2)}%" data-act="${a}" aria-label="${label}">${inner}</button>`;
  return { nav: true, hud: true,
    left: `${head('The Marked Man', 'wherein every pain hath its place')}<div class="manbox">${img('man', 620, 'A man drawn in a wheel of signs, a letter at every part of the body')}${spot(300, 140, 62, 'open:A', 'the head')}${PLACES.map(([l, n, , x, y]) => spot(x, y, l !== 'A' && own(l) ? 22 : 26, act(l), n, l !== 'A' && own(l) ? mark(l, true, 'lit') : '')).join('')}${spot(318, 262, g.learned ? 34 : 24, 'heart', 'the heart', g.learned ? '<i class="beat"></i>' : '')}</div><div class="hand heartnote">${g.learned ? 'now touch it.' : 'why no letter upon the heart?'}</div>`,
    right: `${head('Where Does It Hurt?', 'touch the place, and its book will open')}<div class="rule"></div>${PLACES.map(([l, n, e]) => `<button class="ch ${own(l) ? 'on' : ''}" data-act="${act(l)}">${mark(l, own(l))}<span class="t"><b>${n}</b><i>${e}</i></span><em>${own(l) ? 'I own this book' : (g.stall() as string[]).includes(l) ? 'the bookseller has it' : 'not yet found'}</em>${rule()}</button>`).join('')}<p class="whisper" aria-live="polite">${note}</p>` };
}

/* ---- the shelf of books: choose a spine, and the book lies before you ---- */
interface Book { id: string; title: string; size: [w: number, h: number]; color: string; ink?: string; sign: string; sub: string; say: string; open?: View | 'guide'; tag?: string }
const GREEN = '#1f7a3a', PLUM = '#7a1a4f', OAK = '#6b3614';
const COVER: Record<BookId, string> = { A: RED, B: '#0d6573', C: '#c4511c', D: '#4a2a8a', E: '#d98a1e', F: '#e9dfc0', G: '#a01c5c' };
const SHELVES: Book[][] = [[
  { id: 'guide', title: 'Liber Discipuli', size: [80, 284], color: GREEN, sign: 'sun', sub: 'the apprentice’s book', say: 'Every sign, every rule, in plain words. The Guild sent it. Keep it by your bed.', open: 'guide' },
  { id: 'index', title: 'Homo Signatus', size: [90, 318], color: BLUE, sign: 'sun', sub: 'the marked man', say: 'Which pain belongs to which book. Begin here, if you do not know where to begin.', open: 'man' },
  { id: 'A', title: 'De Dolore Capitis', size: [88, 290], color: RED, sign: 'fire', sub: 'of the pains of the head', say: 'Four causes, four remedies, and somebody has written in it.', open: 'liber' },
  { id: 'B', title: 'De Oculis', size: [80, 276], color: COVER.B, sign: 'envy', sub: 'of the eyes', say: 'Bought dear. Whoever read it before you wept on it.', open: 'liber', tag: `${LIBRARY.B.price} gold` },
  { id: 'C', title: 'De Dentibus', size: [76, 262], color: COVER.C, sign: 'worm', sub: 'of the teeth', say: 'Four causes, four remedies. One corner has been bitten off.', open: 'liber', tag: `${LIBRARY.C.price} gold` },
  { id: 'D', title: 'De Pectore', size: [80, 300], color: COVER.D, sign: 'word', sub: 'of the breast and breath', say: 'It sighs when it is opened. A chapter has been cut out.', open: 'liber', tag: `${LIBRARY.D.price} gold` },
  { id: 'E', title: 'De Ventre', size: [84, 270], color: COVER.E, ink: INK, sign: 'eel', sub: 'of the belly, the inner cauldron', say: 'There is gravy on every page, and on some of them an opinion.', open: 'liber', tag: `${LIBRARY.E.price} gold` },
], [
  { id: 'F', title: 'De Ossibus', size: [76, 310], color: COVER.F, ink: INK, sign: 'dance', sub: 'of bones and joints', say: 'The spine cracks. It is the right book.', open: 'liber', tag: `${LIBRARY.F.price} gold` },
  { id: 'G', title: 'De Cute', size: [82, 280], color: COVER.G, sign: 'flea', sub: 'of the skin', say: 'Bound in leather. You do not ask whose.', open: 'liber', tag: `${LIBRARY.G.price} gold` },
  { id: 'cases', title: 'Liber Meus', size: [92, 270], color: OAK, sign: 'willow', sub: 'my own book', say: 'Everybody I have treated, and what became of them.', open: 'cases' },
  { id: 'herb', title: 'Herbarium', size: [80, 268], color: '#5a6b2a', sign: 'thyme', sub: 'of herbs', say: 'The mice have read it as far as thyme.' },
  { id: 'urin', title: 'De Urinis', size: [70, 300], color: GOLD, ink: INK, sign: 'water', sub: 'of waters, their colours and their tastes', say: 'The last chapter is stuck together. You leave it so.' },
  { id: 'mori', title: 'Ars Moriendi', size: [70, 306], color: '#2a2320', sign: 'salt', sub: 'the art of dying well', say: 'Returned by a customer.' },
  { id: 'vita', title: 'Vitae Sanctorum', size: [112, 296], color: PLUM, sign: 'venus', sub: 'the lives of the saints', say: 'It is hollow. There is a bottle inside, and it is empty.' },
]];
/** A book of the library that is not yet mine is only a gap in the row. */
const seen = (g: Game, b: Book): Book => (!b.tag || (g.s.books as string[]).includes(b.id) ? b : (g.stall() as string[]).includes(b.id) ? { ...b, color: '', open: undefined, say: 'There is only a gap. The bookseller has it. He comes to the market in the morning.' } : { ...b, color: '', open: undefined, tag: 'lost', say: 'The dust has kept its shape. Somebody took it long ago. But lost books come to light, one after the other.' });
export const bookView = (g: Game, id: string) => seen(g, SHELVES.flat().find(b => b.id === id)!).open;

function spine(b: Book, on: boolean) {
  const [w, h] = b.size, ink = b.ink ?? PAP;
  if (!b.color) return `<button class="spine gap ${on ? 'on' : ''}" data-act="pick:${b.id}" style="width:${w}px;height:${h}px" aria-label="${b.title}, missing"><svg viewBox="0 0 ${w} ${h}" fill="none"><path d="M4 ${h}V10Q${w / 2} -2 ${w - 4} 10V${h}Z" fill="#170b05"/><path d="M4 12Q${w * .5} ${h * .16} ${w - 4} 12M4 40Q${w * .3} ${h * .16} ${w * .55} 6M4 12L${w * .6} ${h * .3}M4 12L${w * .22} ${h * .36}" stroke="#b9a27a" stroke-width="1.6" opacity=".75"/><path d="M${w / 2} ${h * .42}v26" stroke="${PAP}" stroke-width="2.5"/><path d="M${w / 2 - 34} ${h * .42 + 26}q34-8 68 0l-3 42q-31 7-62 0Z" fill="${PAP}" stroke="${INK}" stroke-width="3"/><text x="${w / 2}" y="${h * .42 + 55}" text-anchor="middle" font-family="B" font-size="21" fill="${RED}">${b.tag}</text></svg></button>`;
  const band = (y: number) => `<path d="M2 ${y}Q${w / 2} ${y + 7} ${w - 2} ${y}V${y + 11}Q${w / 2} ${y + 18} 2 ${y + 11}Z" fill="${b.ink ? '#b57f00' : '#0003'}" stroke="${INK}" stroke-width="3"/><path d="M4 ${y - 5}Q${w / 2} ${y + 2} ${w - 4} ${y - 5}M4 ${y + 17}Q${w / 2} ${y + 24} ${w - 4} ${y + 17}" stroke="${b.ink ? RED : GOLD}" stroke-width="2.5"/>`;
  return `<button class="spine ${on ? 'on' : ''}" data-act="pick:${b.id}" style="width:${w}px;height:${h}px" aria-label="${b.title}"><svg viewBox="0 0 ${w} ${h}" fill="none" stroke-linejoin="round"><path d="M3 ${h - 2}V14Q${w / 2} -4 ${w - 3} 14V${h - 2}Q${w / 2} ${h + 4} 3 ${h - 2}Z" fill="${b.color}" stroke="${INK}" stroke-width="5"/><path d="M${w * .2} 16V${h - 6}" stroke="#fff" stroke-width="${w * .1}" opacity=".13"/><path d="M${w * .86} 16V${h - 6}" stroke="#000" stroke-width="${w * .16}" opacity=".2"/>${band(30)}${band(h - 86)}${band(h - 30)}<g transform="translate(${w / 2 - 17} ${h - 66}) scale(.55)" fill="none" stroke="${ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${signs[b.sign].split(INK).join(ink)}</g><text transform="translate(${w / 2 + (w > 90 ? 13 : 11)} ${h - 98}) rotate(-90)" font-family="B" font-size="${w > 90 ? 34 : 29}" textLength="${Math.min(h - 158, b.title.length * (w > 90 ? 17 : 15))}" lengthAdjust="spacingAndGlyphs" fill="${ink}">${b.title}</text></svg></button>`;
}
function cover(b: Book) {
  const c = b.color || '#3a2210', ink = b.ink ?? PAP, gold = b.ink ? RED : GOLD, words = b.title.split(' ');
  return `<svg class="cover ${b.color ? '' : 'lost'}" viewBox="0 0 400 500" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M30 24L386 16L392 486L36 494Z" fill="${PAP}" stroke="${INK}" stroke-width="6"/><path d="M384 40v430M378 40v430" stroke="${INK}" stroke-width="2"/><path d="M12 14Q190 4 372 10L376 484Q190 494 14 488Z" fill="${c}" stroke="${INK}" stroke-width="7"/><path d="M46 12V488" stroke="${INK}" stroke-width="4"/><path d="M66 34L352 30L354 464L68 468Z" stroke="${gold}" stroke-width="6"/><path d="M78 46L340 42L342 452L80 456Z" stroke="${gold}" stroke-width="2"/>${[[66, 34, 0], [352, 30, 90], [354, 464, 180], [68, 468, 270]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-10-10H50Q46 26 26 28Q24 46-10 50Z" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>`).join('')}
${b.color ? words.map((t, i) => `<text x="210" y="${(words.length > 2 ? 104 : 118) + i * 50}" text-anchor="middle" font-family="B" font-size="50" fill="${ink}">${t}</text>`).join('') : '<text x="210" y="140" text-anchor="middle" font-family="B" font-size="70" fill="#8a7450">?</text>'}<circle cx="210" cy="334" r="78" fill="${b.color ? PAP : '#1d0f06'}" stroke="${INK}" stroke-width="6"/><circle cx="210" cy="334" r="67" stroke="${gold}" stroke-width="4"/><g transform="translate(163 287) scale(1.52)" fill="none" stroke="${b.color ? INK : '#8a7450'}" stroke-width="5">${b.color ? signs[b.sign] : signs[b.sign].split(INK).join('#8a7450')}</g><path d="M366 120h26v40h-26zM368 330h26v40h-26z" fill="${GOLD}" stroke="${INK}" stroke-width="4"/></svg>`;
}
const cabinet = () => { let g = ''; for (let x = 60; x < 670; x += 61) g += `<path d="M${x} 116V846" stroke="#170b05" stroke-width="3"/><path d="M${x + 22} 130Q${x + 26} 480 ${x + 20} 840" stroke="#5a3417" stroke-width="1.6" opacity=".7"/>`;
  const board = (y: number) => `<path d="M22 ${y}H688V${y + 30}H22Z" fill="#7a4319" stroke="${INK}" stroke-width="6"/><path d="M34 ${y + 9}Q200 ${y + 5} 360 ${y + 10}T676 ${y + 8}M34 ${y + 20}Q240 ${y + 24} 420 ${y + 19}T676 ${y + 21}" stroke="${INK}" stroke-width="2" opacity=".6"/><path d="M22 ${y + 34}H688" stroke="${GOLD}" stroke-width="4"/>`;
  return `<svg class="cabinet" viewBox="0 0 710 930" fill="none" aria-hidden="true"><path d="M0 0H710V930H0Z" fill="#7a4319"/><path d="M36 100H674V850H36Z" fill="#33190b" stroke="${INK}" stroke-width="7"/>${g}<path d="M36 100H674V190C630 120 560 128 514 176C480 124 400 120 355 172C310 120 230 124 196 176C150 128 80 120 36 190Z" fill="#7a4319" stroke="${INK}" stroke-width="6"/><path d="M50 158C90 110 150 114 196 160C234 108 312 108 355 156C398 108 476 108 514 160C560 114 620 110 660 158" stroke="${GOLD}" stroke-width="4"/><path d="M8 8H702V922H8Z" stroke="${INK}" stroke-width="8"/><path d="M20 20H690V910H20Z" stroke="${GOLD}" stroke-width="4"/>${board(476)}${board(832)}</svg>`; };

function books(g: Game, pick: string): Spread {
  const b = seen(g, SHELVES.flat().find(x => x.id === pick)!), row = (r: Book[], y: number) => `<div class="row" style="bottom:${930 - y}px">${r.map(x => seen(g, x)).map(x => spine(x, x.id === pick)).join('')}</div>`;
  return { nav: true, hud: true,
    left: `${cabinet()}<h1 class="sill">My Books</h1>${row(SHELVES[0], 478)}${row(SHELVES[1], 834)}`,
    right: `${head(b.color ? b.title : 'An Empty Place', b.sub, 48)}${cover(b)}<p class="dare blurb">${b.say}</p>${b.open ? `<div class="two one">${ribbon('Open It', 'open:' + b.id, 'blue')}</div>` : ''}` };
}

const FATE: Record<Outcome, string> = { cured: '✚ cured', weak: '◐ half', dry: '◐ faint', wrong: '✕ not cured', mud: '✕ green', sent: '– sent home' };
function cases(g: Game): Spread {
  const all = g.past(), p = all.slice(-8), k = g.proved(), left = g.known.length - k.length;
  return { nav: true, hud: true,
    left: `${head('Liber Meus', 'whom I have treated, and what became of them')}<div class="rule"></div>${p.map(c => `<div class="tale old"><b>${personOf(c).name}</b>${mark(c.book, true, 'mk tiny')}<i>${c.given ? list(c.given) || 'an empty bottle' : 'nothing, and the truth'}</i><em>${FATE[c.outcome!]}</em>${rule()}</div>`).join('') || '<p class="dare">Nobody yet. The pages are very clean.</p>'}${all.length > 8 ? `<p class="sub"><i>and ${WORDS[all.length - 8] ?? all.length - 8} before them</i></p>` : ''}`,
    right: `${head('What I Have Proved', 'by my own hand, and at their risk')}<div class="rule"></div>${k.length > 10 ? `<div class="many">${k.map(x => `<div>${sign(x.cause, 36)}<span class="proof">${ITEMS.filter(i => x.pot[i]).map(i => sign(i, 30) + `<b>${ROMAN[x.pot[i]!]}</b>`).join('')}</span></div>`).join('')}</div>` : ''}${(k.length > 10 ? [] : k).map(x => `<div class="q ${k.length > 5 ? 'close' : ''}">${sign(x.cause, k.length > 5 ? 40 : 58)}<p><b class="red">${CAUSAE[x.cause][0]}</b> <span class="proof">${cap(list(x.pot))}.</span></p></div>`).join('') || (k.length ? '' : '<p class="dare">Nothing. The books say much, and I have proved none of it.</p>')}${k.length && left ? `<p class="smell">${cap(WORDS[left])} more to prove.</p>` : ''}` };
}

const initial = (l: string) => `<svg class="dc" viewBox="0 0 120 120" aria-hidden="true"><path d="M4 5L117 3L116 117L3 115Z" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><path d="M12 13L109 11L108 109L11 107Z" fill="none" stroke="${GOLD}" stroke-width="3"/><g fill="${RED}" stroke="${GOLD}" stroke-width="2"><circle cx="22" cy="22" r="6"/><circle cx="98" cy="22" r="6"/><circle cx="22" cy="97" r="6"/><circle cx="98" cy="97" r="6"/></g><text x="60" y="94" text-anchor="middle" font-family="B" font-size="104" fill="${GOLD}" stroke="${INK}" stroke-width="2.5">${l}</text></svg>`;

function liber(g: Game): Spread {
  const t = LIBRARY[g.s.open];
  return { nav: true, hud: true,
    left: `${head(t.title, t.sub, 60)}${img(t.emblem, 540, t.alt, 'emb')}`,
    right: `${head(t.liber, 'wherein the learned reader is instructed', 46)}<div class="rule"></div><div class="lib">${t.pages.map((p, i) => `<p>${i ? '' : initial(t.initial)}${p}</p>`).join('')}</div><div class="two one">${ribbon('Turn the Leaf', 'go:causae', 'blue')}</div>` };
}

/** A sign that says its name when touched. */
const touch = (k: string, inner: string) => `<button class="tell" data-act="tell:${k}" aria-label="what is this sign?">${inner}</button>`;
function causae(g: Game, note: string): Spread {
  const t = LIBRARY[g.s.open];
  return { nav: true, hud: true,
    left: `${head('Causae', `${t.title}: four are the fountains of this evil`, 46)}<div class="rule"></div>${t.causes.map(c => `<div class="q">${touch(c, sign(c, 66))}<p><b class="red">${CAUSAE[c][0]}</b> ${CAUSAE[c][1]}</p></div>`).join('')}`,
    right: `${head('Remedia', 'let each evil be driven out by its contrary', 46)}<div class="rule"></div><table class="rem">${t.causes.map(c => { const r = Object.entries(REMEDY[c]) as [Item, number][], w = r.length > 2 ? 54 : 68; return `<tr class="n${r.length}"><td>${touch(c, sign(c, 56))}</td>${r.map(([k, n]) => `<td class="e">${touch(`${k}-${n}`, `${sign(k, w)}<b>${ROMAN[n]}</b>`)}</td>`).join('<td class="pl">+</td>')}<td><i>${HOW[c]}</i></td></tr>`; }).join('')}</table>
<p class="whisper told ${note ? 'loud' : ''}" aria-live="polite">${note || 'touch a sign, and it says its name'}</p><div class="q salt">${touch('salt', sign('salt', 58))}<p>To the aged add of this <b class="red">i</b>, whatever the evil, lest the heart run dry.</p></div><div class="hand lover">${g.learned ? CLUE[g.s.open] : t.hand}</div>` };
}

export const LIQUID: Record<Item, string> = { honey: '#e0a100', snow: '#2f74d8', willow: '#7a3d12', vinegar: '#b3130c', garlic: '#efe2b8', pepper: '#4a3a20', thyme: '#1f7a3a', salt: '#cfe0ea' };
export function broth(g: Game) {
  const n = sum(g.s.pot), last = g.s.last, two = g.case.twin && pairIn(g.s.pot, g.known), r = two || remedyIn(g.s.pot, g.known);
  const line = !n ? POT.empty : r ? (g.s.pot.salt === 1 ? POT.salted : two ? POT.rings : g.case.twin ? POT.half : POT.ring) : n >= POT_MAX ? POT.full : ITEM[last!].smell;
  return { line, two: !!two, ring: !!r && (g.s.pot.salt ?? 0) <= 1, color: last ? LIQUID[last] : '#5f86a8' };
}
function brew(g: Game) {
  const b = broth(g), sw = (d: string, i: number) => `<g class="steam s${i}"><path d="${d}" stroke="${INK}" stroke-width="18"/><path d="${d}" stroke="${PAP}" stroke-width="9"/></g>`;
  return `<svg class="brew" viewBox="0 0 600 680" fill="none" stroke-linecap="round" aria-hidden="true"><ellipse cx="300" cy="338" rx="154" ry="25" fill="${b.color}" stroke="${INK}" stroke-width="5"/>${b.ring ? `<ellipse class="ring" cx="300" cy="338" rx="104" ry="14" stroke="${INK}" stroke-width="11"/><ellipse class="ring" cx="300" cy="338" rx="104" ry="14" stroke="#fff3c8" stroke-width="5"/>${b.two ? `<ellipse class="ring" cx="300" cy="338" rx="52" ry="6" stroke="${INK}" stroke-width="9"/><ellipse class="ring" cx="300" cy="338" rx="52" ry="6" stroke="#fff3c8" stroke-width="4"/>` : ''}` : [[230, 336, 12], [256, 346, 7], [352, 332, 14], [384, 342, 8], [306, 344, 9]].map(([x, y, r], i) => `<circle class="bub b${i}" cx="${x}" cy="${y}" r="${r}" fill="${PAP}" stroke="${INK}" stroke-width="4"/>`).join('')}
${sw('M236 318C196 284 262 262 230 226C214 206 224 186 244 190C256 194 252 208 242 206', 0)}${b.ring ? '' : sw('M300 312C340 272 270 246 304 206C326 178 300 156 284 170C276 180 286 190 294 184', 1)}${sw('M366 318C404 288 346 268 372 236', 2)}</svg>`;
}
const shelf = `<svg class="plank" viewBox="0 0 606 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 3Q150 0 300 4T603 3L599 20Q300 23 7 20Z" fill="#6b3614" stroke="${INK}" stroke-width="5"/><path d="M30 12Q120 9 210 12M330 12Q420 15 560 11" fill="none" stroke="${INK}" stroke-width="2.5"/></svg>`;

/** The bottle is empty in four seconds. The left page shows how it went down. */
export function sip(g: Game): string {
  const p = g.person, k = strongest(g.s.pot);
  return `${head('The Bottle', `for ${p.name}`)}${puppet(p.id, p.note, { taste: k, glass: LIQUID[k], event: g.s.event })}<div class="gulp"><p class="smell">${p.third ? 'His mother tastes it first. One never knows.' : `${p.name} looks at it, and then at you. Down it goes.`}</p><p class="smell">${tasteOf(k)}</p></div>`;
}
function pot(g: Game, mood: '' | 'no' | 'yes'): Spread {
  const n = sum(g.s.pot), jar = (k: Item) => `<button class="jar" data-act="add:${k}" ${g.s.stock[k] && n < POT_MAX ? '' : 'disabled'} aria-label="${ITEM[k].name}, ${g.s.stock[k]} left">${img('jar-' + k, 146, '')}</button>`;
  const label = (k: Item) => `<div>${ITEM[k].name}${g.s.stock[k] ? tally(g.s.stock[k]) : '<span class="none">none left</span>'}</div>`;
  const row = (r: readonly Item[]) => `<div class="jars">${r.map(jar).join('')}</div>${shelf}<div class="names">${r.map(label).join('')}</div>`;
  return { nav: true, hud: true,
    left: `${head('The Cauldron', `for ${g.person.name}${g.person.old ? ', who is old' : ''}`)}<div class="potbox">${img('pot-bare', 548, 'A cauldron over a fire, a raven on the iron bar above it')}${raven(mood)}${brew(g)}</div><p class="smell" aria-live="polite">${broth(g).line}</p>`,
    right: `${head('My Shelf', 'one touch, one measure')}<div class="rule"></div>${row(ITEMS.slice(0, 4))}${row(ITEMS.slice(4))}<div class="rule"></div><div class="my"><div class="n">${n ? 'In the pot: ' + list(g.s.pot) + '.' : 'Nothing in the pot yet.'}</div></div>
<div class="two">${ribbon('Bottle It', 'go:bottle', 'blue', false, !n)}${!n && (g.s.day || !ITEMS.some(k => g.s.stock[k])) ? ribbon('Send Them Home', 'send', 'red', true) : ribbon('Pour It Out', 'pour', 'red', true, !n)}</div>` };
}

function bottle(g: Game): Spread {
  const p = g.person, one = remedyIn(g.s.pot, g.known), sure = g.case.twin ? pairIn(g.s.pot, g.known) : one;
  return { nav: true, hud: true,
    left: `${head('The Bottle', `for ${p.name}`)}${img('bottle', 480, 'A round bottle, corked and labelled', 'who')}<p class="smell">${sure ? 'It is a remedy of the book. Whether it is the right one, the book does not say.' : one ? 'It is a remedy of the book, for one half of the trouble.' : 'No book of mine has ever heard of this.'}</p>`,
    right: `${head('Do I Dare?', 'the raven looks elsewhere')}<div class="rule"></div><div class="my"><div class="n">${p.note}</div>${rich(g)}${notes(g)}<div class="n"><u>Bottle.</u> ${cap(list(g.s.pot))}.</div></div><div class="rule"></div>
<p class="dare">${p.third ? 'She holds out her hand.' : `${p.name} holds out a hand.`} In the other there are ${WORDS[feeOf(g.case)]} gold pieces. If the cure holds, there will be more. If it does not, ${g.case.rich ? 'the whole city' : 'the street'} will hear of it.</p>
<div class="two">${ribbon('Give It', 'give', 'blue')}${ribbon('Pour It Away', 'pourback', 'red', true)}</div><button class="ask" data-act="send"><b class="red">¶</b><span>“I do not know. Go to the barber.”</span>${rule()}</button>` };
}

/** The night's bill, in one breath. */
function toll(g: Game) {
  const b = g.s.bill; if (!b || !(b.rent + b.guild + b.tax)) return '';
  const parts = [b.rent && `rent ${b.rent}`, b.tax && `the lord’s share ${b.tax}`, b.guild && `the guild ${b.guild}`].filter(Boolean).join(', ');
  const word = b.short === -1 ? '<b class="red">Three chalk marks. The whole street knows you do not pay.</b>' : b.short ? `<b class="red">It was not enough. Chalk mark ${WORDS[g.s.chalk ?? 1]} of ${WORDS[DUES.chalk]} on your door.</b>` : g.s.day === DUES.rentFrom ? '<i>The lord’s man has found the door. He will come every night.</i>' : '';
  return `<p class="toll"><svg viewBox="0 0 40 40" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="M4 32L2 12L12 20L20 6L28 20L38 12L36 32Z" fill="${GOLD}"/><path d="M4 37H36" stroke-width="5"/></svg><span>Paid in the night: ${parts}. ${word}</span></p>`;
}

function morning(g: Game): Spread {
  const gold = (c: Case) => (c.gold ? `<em>${c.gold > 0 ? '+' : '−'}${Math.abs(c.gold)} gold</em>` : '');
  const n = g.letters().length, f = g.s.fame, judged = (g.s.day + 1) % TERM === 0;
  const sell = g.stall(), late = BOOK_IDS.filter(b => !g.s.books.includes(b)).length, news = sell.find(b => LIBRARY[b].found === g.s.day + 1);
  const tome = (b: BookId) => `<button class="tome" data-act="tome:${b}" ${g.s.gold < LIBRARY[b].price ? 'disabled' : ''}><svg viewBox="0 0 60 74" stroke="${INK}" stroke-width="4" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="M10 8L56 4V66L10 70Z" fill="${PAP}"/><path d="M4 6L50 2V64L4 68Z" fill="${COVER[b]}"/><path d="M12 6V67"/><circle cx="31" cy="34" r="11" fill="${GOLD}"/></svg><span><b>${LIBRARY[b].title}</b><i>${LIBRARY[b].price} gold</i></span></button>`;
  const stall = `<div class="stall"><h2>${g.s.fresh ? 'the bookseller counts it twice, and bows' : news ? 'the bookseller has found a lost book' : sell.length ? 'the bookseller has put up his table' : late ? 'the bookseller is still looking for the lost ones' : 'the bookseller has nothing left, and looks at you with respect'}</h2>${sell.map(tome).join('')}</div>`;
  return { hud: true,
    left: `${head('Morning', 'the raven has been through the streets', 52)}${img('morning', n > 4 ? 118 : n > 3 ? 170 : n > 2 ? (g.s.omen ? 220 : 290) : g.s.omen ? 290 : 380, 'A raven on the window sill with a sealed letter, the sun behind the towers', 'who')}${g.letters().map(c => `<div class="q news"><b class="mark">${({ cured: '✚', weak: '◐', dry: '◐', wrong: '✕', mud: '✕', sent: '–' })[c.outcome!]}</b><p>${letter(c)} ${gold(c)}</p></div>`).join('')}<p class="sub"><i>You are ${g.rank}.</i>${f <= BANISHED + 2 && f > BANISHED ? `<br><b class="red">${f <= BANISHED + 1 ? WARNING.worse : WARNING.warn}</b> <i>At ${('' + BANISHED).replace('-', '−')} they will drive you out.</i>` : ''}</p>${g.s.omen && !g.banished ? `<div class="gossip">${SIGNAL[g.s.omen]}<p><b class="red">${NEWS[g.s.omen].title}</b>${g.gossip}</p></div>` : ''}`,
    right: g.banished ? `${head('Voices at the Door', 'a great many of them')}<div class="rule"></div><p class="dare">There are torches in the street, and somebody has brought a ladder. The raven is packed already.</p><p class="dare">You take the purse, the bird’s perch, and one book. There is no time to choose which.</p><div class="two one">${ribbon('By the Back Door', 'evening', 'red', true)}</div>`
      : `${head('The Market', g.shut ? 'nine hundred geese, and nobody who sells anything' : `you carry ${g.s.gold} gold${g.s.omen ? '. there is news: ' + NEWS[g.s.omen].title.toLowerCase() : ''}`)}${toll(g)}<div class="rule"></div>${ITEMS.map(k => `<button class="buy" data-act="buy:${k}" ${g.shut || g.s.gold < g.price(k) ? 'disabled' : ''}>${sign(k, 44)}<span>${ITEM[k].name}</span>${g.s.stock[k] ? tally(g.s.stock[k]) : '<i>none left</i>'}<em>${g.price(k) > PRICE[k] ? '▲ ' : g.price(k) < PRICE[k] ? '▼ ' : ''}${g.price(k)} gold</em>${rule()}</button>`).join('')}${stall}<div class="two one">${ribbon(judged ? 'Hear the City' : 'Let Evening Come', 'evening', judged ? 'red' : 'blue')}</div>` };
}

/** On the way home, once in a while. */
function fair(g: Game): Spread {
  const been = g.s.stalls ?? [];
  return { hud: true,
    left: `${head('The Fair', 'before the walls, for one evening', 56)}${img('fair', 560, 'Tents and lanterns at night, a drummer, two dancers, Walpurga behind her beer, and a man swallowing a green eel', 'who')}<p class="smell">It smells of wine, wet dog, and honey.</p>`,
    right: `${head('On the Way Home', 'your patients can wait. they are here, too', 48)}<div class="rule"></div>${STALLS.map(k => { const s = STALL[k], used = been.includes(k); return `<button class="booth" data-act="visit:${k}" ${used || g.s.gold < s.price ? 'disabled' : ''}><span><b>${s.title}</b><i>${used ? 'You have been there.' : s.say}</i></span><em>${s.price} gold</em>${rule()}</button>`; }).join('')}<p class="dare heard" aria-live="polite">${g.s.heard ?? 'The drummer knows one song. He is very sure of it.'}</p><div class="two one">${ribbon('Go Home', 'home', 'blue')}</div>` };
}

const ways = (n: number, all: number) => (n === all ? 'Not one of them is ill. The barber has asked who taught you.' : n >= all * .75 ? 'The others have moved to another parish, some of them on foot.' : n >= all * .4 ? 'The others tell it differently.' : 'Most of them cross the street when they see the beak.');
const marks = (n: number, all: number) => `<span class="marks">${'✚'.repeat(Math.min(n, 7))}${n > 7 ? '…' : ''}</span><em>${n} of ${all}</em>`;

/** Every ten evenings the city says what it thinks. */
function report(g: Game): Spread {
  const c = g.term(), cured = c.filter(x => x.outcome === 'cured').length, all = g.past(), total = all.filter(x => x.outcome === 'cured').length, tens = (g.s.day + 1) / TERM;
  const byBook = new Set(c.map(x => x.cause)).size > 9 ? g.s.books.map(b => { const m = c.filter(x => x.book === b); return m.length ? `<div class="tale kind">${mark(b, true, 'mk tiny')}<b>${LIBRARY[b].title}</b>${marks(m.filter(x => x.outcome === 'cured').length, m.length)}${rule()}</div>` : ''; }).join('') : '';
  const rows = byBook || g.known.map(k => { const m = c.filter(x => x.cause === k); return m.length ? `<div class="tale kind">${sign(k, 40)}<b>${CAUSAE[k][0].replace('.', '')}</b>${marks(m.filter(x => x.outcome === 'cured').length, m.length)}${rule()}</div>` : ''; }).join('');
  const other = c.filter(x => !g.known.includes(x.cause)).length;
  return { hud: true,
    left: `${head(`${TENS[tens] ?? g.s.day + 1} Evenings`, 'as the city tells it, of the last ten', 52)}<div class="rule"></div>${rows}${other ? `<p class="sub"><i>${cap(WORDS[other] ?? '' + other)} came with a pain that no book of yours knows.</i></p>` : ''}`,
    right: `${head('You Are', '')}<h1 class="rank red">${g.rank}</h1><div class="rule"></div><p class="dare">${cured} of ${c.length} were cured. ${ways(cured, c.length)}</p>${tens > 1 ? `<p class="dare">Since you opened the shop: ${total} of ${all.length}.</p>` : ''}<p class="dare">There are <b>${g.s.gold} gold</b> in the purse, and ${WORDS[g.s.books.length]} learned book${g.s.books.length > 1 ? 's' : ''} on the shelf.</p><div class="hand lover">${g.s.books.length === BOOK_IDS.length ? 'seven books, and you are still here.<br>go to the marked man, and touch his heart.' : tens % 2 ? 'you know the head now, and perhaps the teeth.<br>and still you have not asked about the heart.' : 'they praise you, and you believe them.<br>I did, too. look at the wheel.'}</div><div class="two one">${ribbon('Go On', 'evening', 'blue')}</div>` };
}

function banished(g: Game): Spread {
  const all = g.past(), n = all.filter(x => x.outcome === 'cured').length;
  return {
    left: `${head('Driven Out', `on the ${nth(g.s.day)} morning`, 56)}${img('banished', 500, 'The doctor with his sack before the shut gate of the city, torches and forks above the wall', 'who')}<p class="smell">The gate is shut. It has never been shut so quickly.</p>`,
    right: `${head('What Is Left', 'told on the road')}<div class="rule"></div><p class="dare">${n ? `${n} of ${all.length} were cured, and not one of them has come to the wall to say so.` : `${cap(WORDS[all.length] ?? '' + all.length)} came, and nobody was cured. It is a kind of record.`}</p><p class="dare">For the record, you were <b class="red">${score(g).title}</b>.</p>${points(score(g), g.s.before ?? 0)}<div class="hand lover">it happened to me in four cities.<br>the fifth one was this.</div><div class="two">${ribbon('Another City', 'new', 'red')}${ribbon('Close the Book', 'title', 'blue', true)}</div>` };
}

/* ---- the old book under the game: what I have on the left, the menu on the right ---- */

const ICON: Record<string, string> = {
  guide: `<path d="M20 12C14 6 8 5 2 7V37C8 35 14 36 20 42C26 36 32 35 38 37V7C32 5 26 6 20 12Z" fill="${GOLD}"/><path d="M20 12V42"/><path d="M7 15l8 2M7 23l8 2M33 15l-8 2M33 23l-8 2" stroke-width="2.6"/>`,
  pause: `<path d="M8 4H30M8 40H30M11 5C11 16 17 18 18 22C17 26 11 28 11 39M27 5C27 16 21 18 20 22C21 26 27 28 27 39"/><path d="M13 12H25L19 20ZM12 38C13 32 18 31 19 28C20 31 25 32 26 38Z" fill="${RED}" stroke="none"/>`,
  music: `<path d="M16 24C6 22 0 30 4 38C10 46 22 42 21 31Z" fill="${GOLD}"/><path d="M17 27L34 6M30 4L38 12M10 36L16 30"/><circle cx="13" cy="33" r="2.5" fill="${INK}"/>`,
  effects: `<path d="M19 6C8 8 10 26 4 34H34C28 26 30 8 19 6Z" fill="${GOLD}"/><path d="M19 2V6M14 34C14 42 24 42 24 34"/>`,
  table: `<path d="M2 14L8 6H32L38 14Z" fill="${GOLD}"/><path d="M2 14H38V20H2ZM7 20V42M33 20V42M7 32H33"/>`,
  menu: `<path d="M5 42V20C5 8 14 4 19 2C24 4 33 8 33 20V42Z" fill="${BLUE}"/><path d="M19 3V42M5 42H33"/><circle cx="24" cy="26" r="2" fill="${GOLD}"/>` };
const strikeOut = `<path d="M2 40L36 4" stroke="${RED}" stroke-width="6"/>`;

/** A little parchment scroll with a sign on it. */
export function scroll(t: string, act: string, icon: string, edge: 'red' | 'blue', off = false) {
  const c = edge === 'red' ? RED : BLUE;
  return `<button class="scroll" data-act="${act}"><svg viewBox="0 0 250 84" stroke-linejoin="round" stroke-linecap="round" stroke="${INK}" fill="none" stroke-width="3.6"><path d="M226 24C228 8 246 6 244 18C242 28 230 26 226 24Z" fill="#b98a4a"/><path d="M24 62C22 78 4 80 6 68C8 58 20 60 24 62Z" fill="#b98a4a"/><path d="M8 20Q70 6 128 15T244 14L240 64Q182 76 122 67T6 70Z" fill="${PAP}"/><path d="M12 26Q70 12 128 21T240 20M10 64Q70 52 124 61T237 58" stroke="${c}" stroke-width="5"/><g transform="translate(24 20)" stroke-width="3.4">${ICON[icon]}${off ? strikeOut : ''}</g><text x="72" y="52" font-family="B" font-size="${t.length > 10 ? 27 : 31}" fill="${INK}" stroke="none">${t}</text></svg></button>`;
}
const medal = (n: number | string, label: string, k: string) => `<div class="medal"><svg viewBox="0 0 84 84" stroke="${INK}" stroke-width="4" stroke-linejoin="round" fill="none" aria-hidden="true">${k}</svg><span><b>${n}</b>${label}</span></div>`;

const purse = (n: number) => `<div class="purse" aria-label="${n} gold"><svg viewBox="0 0 200 210" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${n > 0 ? `<g fill="${GOLD}" stroke-width="4.5"><circle cx="78" cy="40" r="20"/><circle cx="122" cy="38" r="20"/><circle cx="100" cy="28" r="21"/><path d="M100 18V38M91 28H109" stroke-width="4"/></g>` : ''}<path d="M62 62C40 44 60 34 76 48Q88 38 100 50Q112 38 124 48C140 34 160 44 138 62Z" fill="#8a4a1c"/><path d="M62 66C16 100 4 152 24 180C40 202 160 202 176 180C196 152 184 100 138 66Z" fill="#8a4a1c"/><path d="M50 92Q28 124 34 160M150 92Q172 124 166 160M78 76Q70 90 68 104M122 76Q130 90 132 104" stroke-width="3.5"/><path d="M58 64Q100 76 142 64" stroke="${RED}" stroke-width="12"/><path d="M140 66q26 4 22 26M140 66q14 14 6 34" stroke="${RED}" stroke-width="6"/>${n > 14 ? `<g fill="${GOLD}" stroke-width="4"><ellipse cx="30" cy="196" rx="18" ry="9"/><ellipse cx="172" cy="198" rx="18" ry="9"/>${n > 28 ? '<ellipse cx="184" cy="186" rx="16" ry="8"/><ellipse cx="18" cy="184" rx="16" ry="8"/>' : ''}</g>` : ''}</svg><b>${n}</b></div>`;

export function sides(g: Game, music: boolean, effects: boolean) {
  const left = medal(g.s.day + 1, 'evening', `<circle cx="42" cy="42" r="38" fill="#14275f"/><path d="M52 14A30 30 0 1 0 52 70A36 36 0 0 1 52 14Z" fill="${GOLD}"/><path d="M62 34v12M56 40h12" stroke="${PAP}" stroke-width="3"/>`)
    + medal(g.s.fame, 'good name', `<path d="M10 66L6 26L26 42L42 12L58 42L78 26L74 66Z" fill="${RED}"/><path d="M10 74H74" stroke-width="8"/><circle cx="42" cy="50" r="6" fill="${GOLD}"/>`) + purse(g.s.gold);
  const right = scroll('Guide', 'guide', 'guide', 'red') + scroll('Pause', 'pause', 'pause', 'red') + scroll(music ? 'Music on' : 'Music off', 'music', 'music', 'blue', !music)
    + scroll(effects ? 'Sounds on' : 'Sounds off', 'effects', 'effects', 'blue', !effects) + scroll(tableName(), 'table', 'table', 'blue') + scroll('To the Menu', 'menu', 'menu', 'red');
  return { left, right };
}
/** The game waits. The same menu for every screen, small ones too. */
export const pausePage = (music: boolean, effects: boolean) => `<div class="veil"><div class="wait" role="dialog" aria-label="Pause"><h1>The Candle Waits</h1><h2>nobody grows sicker meanwhile</h2><div class="pair">${scroll(music ? 'Music on' : 'Music off', 'music', 'music', 'blue', !music)}${scroll(effects ? 'Sounds on' : 'Sounds off', 'effects', 'effects', 'blue', !effects)}</div><div class="pair">${scroll(tableName(), 'table', 'table', 'blue')}${scroll('Guide', 'guide', 'guide', 'red')}</div><div class="two">${ribbon('Go On', 'pause', 'blue')}${ribbon('To the Menu', 'menu', 'red', true)}</div></div></div>`;
/** The red hand of the man before you, and his finger. */
export const lessonNote = (say: string, act = 'taught', t = 'I know all this') => `<div class="lesson"><div class="hand">${say}</div><button data-act="${act}"><b class="red">¶</b> ${t}</button></div>`;
export const finger = `<svg class="finger" viewBox="0 0 130 64" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true"><path d="M4 12L34 8V58L4 54Z" fill="${RED}"/><path d="M34 6L46 8V58L34 60Z" fill="${GOLD}"/><path d="M46 14C58 6 72 8 80 14H122Q128 20 122 26H88C96 26 96 36 88 37C94 38 93 47 85 47C89 50 86 57 78 57C66 58 56 57 46 54Z" fill="#f0c492"/><path d="M88 26H70M88 37H72M85 47H72M62 14Q70 20 80 18" stroke-width="3"/><path d="M4 22H34M4 44H34" stroke="${GOLD}" stroke-width="3"/></svg>`;
export const table = `<div class="wheel wl"></div><div class="wheel wr"></div><i class="frame"></i><img class="mandrake" src="./art/mandrake.webp" alt="" draggable="false"><img class="hourglass" src="./art/hourglass.webp" alt="" draggable="false"><div class="hand pull">do not pull</div><div class="hand first">pay first</div>`;
