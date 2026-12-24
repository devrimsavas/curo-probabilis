import { BOOK_IDS, LIBRARY, type BookId, type Game } from './game';
import { head, img, mark, ribbon, rule, sign, type Spread } from './pages';
import { score, type Score } from './score';
import { BEGIN, CLUE, corner, MIDDLE, ROAD } from './wheel';

const INK = '#1d120a', RED = '#b3130c', GOLD = '#e0a100', PAP = '#f0ddb0', PART: Record<BookId, string> = { A: 'head', B: 'eyes', C: 'teeth', D: 'breath', E: 'belly', F: 'bones', G: 'skin' };
export const gem = (heat: number) => `<svg viewBox="-50 -50 100 100" stroke="${INK}" stroke-width="5" stroke-linejoin="round" aria-hidden="true"><path d="M-14-40L16-38L40-10L34 22L6 42L-28 32L-42 0Z" fill="${heat ? `color-mix(in srgb, #d8120a ${Math.round(heat * 100)}%, #7d8494)` : '#7d8494'}"/><path d="M-14-40L-10-8L-42 0M-10-8L16-38M-10-8L18 8L40-10M18 8L6 42M18 8L34 22M-10-8L-28 32L18 8" fill="none" stroke-width="3.5"/><path d="M-26-8L-18-26" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>`;

/** The wheel under the heart. The stone is drawn from sign to sign. */
export function wheelPage(g: Game, note: string): Spread {
  const path = g.s.path ?? [], on = (b: BookId) => path.includes(b), pt = (b: BookId) => corner(b).join(' '), here = path.length ? corner(path[path.length - 1]) : MIDDLE;
  const chords = ROAD.flatMap((a, i) => ROAD.slice(i + 1).map(b => `M${pt(a)}L${pt(b)}`)).join(''), road = path.length ? `M300 300L${path.map(pt).join('L')}` : '', told = g.s.told ?? [];
  const teeth = Array.from({ length: 56 }, (_, i) => { const a = i * Math.PI / 28; return `M${(300 + 276 * Math.cos(a)).toFixed(1)} ${(300 + 276 * Math.sin(a)).toFixed(1)}L${(300 + (i % 8 ? 286 : 294) * Math.cos(a)).toFixed(1)} ${(300 + (i % 8 ? 286 : 294) * Math.sin(a)).toFixed(1)}`; }).join('');
  return { nav: true, hud: true,
    left: `${head('Rota Cordis', 'the wheel under the heart')}<div class="rota" data-rota><svg viewBox="0 0 600 600" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="300" cy="300" r="294" fill="${RED}" stroke="${INK}" stroke-width="6"/><circle cx="300" cy="300" r="272" fill="${PAP}" stroke="${INK}" stroke-width="5"/><path d="${teeth}" stroke="${GOLD}" stroke-width="5"/><circle cx="300" cy="300" r="226" stroke="${INK}" stroke-width="2.5" stroke-dasharray="3 11"/><path d="${chords}" stroke="${INK}" stroke-width="2.6" opacity=".34"/>
<path class="road" d="${road}" stroke="${INK}" stroke-width="17"/><path class="road" d="${road}" stroke="${GOLD}" stroke-width="9"/><path class="pull-line" stroke="${RED}" stroke-width="7" stroke-dasharray="2 13"/>
<circle cx="300" cy="300" r="58" fill="#e0c893" stroke="${INK}" stroke-width="5"/><path d="M268 284l58-16M262 304l70-20M270 322l62-18M280 338l44-12" stroke="${INK}" stroke-width="2.5" opacity=".45"/>
${ROAD.map(b => { const [x, y] = corner(b); return `<circle cx="${x}" cy="${y}" r="44" fill="${on(b) ? GOLD : '#fff3cf'}" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="36" stroke="${on(b) ? RED : INK}" stroke-width="2.5"/>`; }).join('')}</svg>
${ROAD.map(b => { const [x, y] = corner(b); return `<button class="gate" data-act="lead:${b}" style="left:${x / 6}%;top:${y / 6}%" aria-label="the ${PART[b]}">${sign(MARK[b], 40)}<i>${PART[b]}</i></button>`; }).join('')}<button class="gate mid" data-act="lead:home" style="left:50%;top:50%" aria-label="the heart"></button><div class="stone" style="left:${here[0] / 6}%;top:${here[1] / 6}%">${gem(path.length / 7)}</div></div><p class="whisper" aria-live="polite">${note || (path.length ? 'It is warmer now.' : 'Draw the stone from the heart to the first sign, and on.')}</p>`,
    right: `${head('What He Wrote', 'the red notes are new. he must have a key', 48)}<div class="rule"></div><div class="note hand">${BEGIN}</div>${BOOK_IDS.map(b => `<div class="found ${told.includes(b) ? '' : 'far'}">${mark(b, told.includes(b), 'mk')}${told.includes(b) ? `<div class="hand">${CLUE[b]}</div>` : `<button data-act="note:${b}"><b>${LIBRARY[b].title}</b><i>there is a new note on its last page</i></button>`}${rule()}</div>`).join('')}` };
}
const MARK: Record<BookId, string> = { A: 'fire', B: 'envy', C: 'rage', D: 'wind', E: 'empty', F: 'dance', G: 'wool' };

export function stonePage(): Spread {
  const rays = Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, r = i % 2 ? 250 : 290, w = .07; return `<path d="M${(300 + 120 * Math.cos(a - w)).toFixed(0)} ${(300 + 120 * Math.sin(a - w)).toFixed(0)}L${(300 + r * Math.cos(a)).toFixed(0)} ${(300 + r * Math.sin(a)).toFixed(0)}L${(300 + 120 * Math.cos(a + w)).toFixed(0)} ${(300 + 120 * Math.sin(a + w)).toFixed(0)}Z" fill="${i % 2 ? RED : GOLD}"/>`; }).join('');
  return { left: `${head('Lapis', 'the thing itself', 60)}<div class="glow"><svg viewBox="0 0 600 600" stroke="${INK}" stroke-width="5" stroke-linejoin="round" aria-hidden="true"><g class="rays">${rays}</g><circle cx="300" cy="300" r="138" fill="#fff3cf"/></svg><div>${gem(1)}</div></div><p class="smell">It hums a little, like somebody who is pleased with himself.</p>`,
    right: `${head('Under the Heart', 'where nobody looks', 48)}<div class="rule"></div><p class="dare">The wheel turns once, without a sound, and something falls into your hand. It is red, and warm, and no bigger than a plum stone.</p><p class="dare">So this is what he was looking for. Three years, seven books, and all that red ink.</p><p class="dare">Then somebody knocks. It is not a patient. Patients do not bring <b class="red">trumpets.</b></p><div class="two one">${ribbon('Open the Door', 'palace', 'red')}</div><div class="hand lover">you found it, then.<br>give the King my regards. from a distance.</div>` };
}

export function palacePage(note: string): Spread {
  return { left: `${head('The Last Patient', 'he has been ill since your letter', 52)}${img('king', 470, 'A king with a very red face, under a very small crown', 'who')}<div class="say"><b class="red">“You are the tenth doctor.</b> It is my head. It begins in the morning, when they dress me. It ends at night, when they undress me. Thirty years!”</div>`,
    right: `${head('At the Palace', 'forty people are watching, and one raven', 48)}<div class="rule"></div><p class="dare">Nine doctors have looked at him. Some bled him, some prayed, and the last one left by the window.</p><p class="dare">None of your books knows this pain. But the stone grows warm in your hand, and pulls. It does not pull toward the King. It pulls toward something <b class="red">a little above him.</b></p><button class="ask" data-act="look"><b class="red">¶</b><span>Look again, a little above him</span>${rule()}</button><p class="whisper">${note}</p><div class="two one">${ribbon('Take Off the Crown', 'crown', 'red')}</div>` };
}
export const ABOVE = 'It was his father’s crown. His father had a very small head.';

export const tally = (s: Score, before: number, late = false) => `<div class="score ${late ? 'late' : ''}">${s.rows.map(([w, n, p], i) => `<div style="--i:${i}"><span>${w}</span><i>${n}</i><b>${p}</b></div>`).join('')}<div class="sum" style="--i:${s.rows.length}"><span>All together</span><b>${s.total}</b></div></div><p class="best" style="--i:${s.rows.length + 1}">${s.total > before ? (before ? `<b class="red">Better than ever.</b> It was ${before} before.` : '') : before ? `Your best is still ${before}.` : ''}</p>`;

export function finalPage(g: Game): Spread {
  const s = score(g);
  return { left: `${head('The King Is Well', `and ${g.s.city ?? 'Dolorberg'} has bells to ring`, 56)}${img('royal', 560, 'The beaked doctor on a red carpet with a golden chain, two trumpets, a raven with a medal, and gold falling from above', 'who')}<p class="smell">“Oh,” said the King, and then nothing for a while. “It was <i>too small.</i>” For thirty years nobody had dared to say so.</p>`,
    right: `${head('You Are', '')}<h1 class="rank red royal">${s.title}</h1><div class="rule"></div>${tally(s, g.s.before ?? 0, true)}<div class="two">${ribbon('Another City', 'new', 'red')}${ribbon('Close the Book', 'title', 'blue', true)}</div><div class="hand lover">I would have told him, too.<br>but the window was open.</div>` };
}
