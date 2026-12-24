import { BANISHED, ITEM } from './texts';
import { BOOK_IDS, DUES, FEE, FROM, ITEMS, LIBRARY, REMEDY, REWARD, TERM, type Cause, type Game, type Item } from './game';
import { NEWS_FROM } from './events';
import { head, img, mark, ribbon, ROMAN, rule, sign, WORDS, type Spread } from './pages';

/** Where a doctor may be sent. The first one is always Dolorberg; the others come after a banishment. */
export const CITIES = ['Dolorberg', 'Jammerstadt', 'Seufzingen', 'Hustenhausen'];

/** The learned books say it in Latin. The apprentice says what it means. */
export const PLAIN: Record<Cause, string> = {
  fire: 'anger', water: 'damp', air: 'wine', venus: 'love', smoke: 'smoke', script: 'small print', moon: 'the moon', envy: 'envy', worm: 'a worm', cold: 'cold air', rage: 'hidden anger', blood: 'too much food',
  word: 'a secret', dust: 'dust', fright: 'a fright', frog: 'a frog', empty: 'hunger', eel: 'a live eel', wind: 'wind', worry: 'counting', idle: 'sitting', load: 'heavy loads', dance: 'dancing', storm: 'weather',
  wool: 'the shirt', lie: 'a lie', flea: 'fleas', scorch: 'the sun',
};
const PLACE = { A: 'head', B: 'eyes', C: 'teeth', D: 'breath', E: 'belly', F: 'bones', G: 'skin' } as const;
const measures = (n: number) => `${WORDS[n]} measure${n > 1 ? 's' : ''}`;

/** What a sign says when it is touched. */
export function tell(x: string): string {
  const [k, n] = x.split('-');
  return n ? `${ITEM[k as Item].name}, ${measures(+n)}` : k === 'salt' ? 'salt, one measure, only for the old' : `this sign means: ${PLAIN[k as Cause]}`;
}

/** The letter that opens the game. */
export function letterPage(g: Game): Spread {
  const city = g.s.city ?? CITIES[0], again = city !== CITIES[0];
  return {
    left: `${head(city, again ? 'where nobody has heard of you yet' : 'a city of nine towers and one doctor', 60)}${img('city', 540, 'A city on a hill at night, with nine crooked towers and a raven on the wall', 'who')}`,
    right: `${head('To the New Doctor', 'greetings, and mind the step', 48)}<div class="rule"></div><div class="mail"><p>By leave of <b class="red">the King</b>, who was ill that day, and under the seal of <b class="red">the Guild</b>, you are made Doctor of ${city}. You begin tonight.</p><p>The last doctor left in the dark. Nobody says why. His shop is yours, with his cauldron, his raven, and his books, in which he has scribbled.</p><p>The sick come in the evening. Hear them, find the cause in your books, brew the remedy, and wait for the morning.</p><p>All else that you need is in <b class="red">The Apprentice’s Book</b>, which the Guild sends with this letter. <i>Every sign is explained there.</i> Touch <b>Guide</b> whenever you are lost.</p></div>
<div class="signed"><span class="hand">the Guild of ${city}</span>${seal}</div><div class="two">${ribbon('Begin', 'begin', 'red')}${ribbon('Read the Book', 'guide', 'blue', true)}</div>` };
}
const seal = '<svg class="seal" viewBox="0 0 120 130" stroke="#1d120a" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true"><path d="M40 78L26 124L46 114L56 128L64 84ZM78 78L96 122L76 114L66 128L58 84Z" fill="#1b3f9a"/><path d="M60 6C74 2 80 14 92 18C106 24 104 38 110 50C112 64 100 70 96 82C88 94 76 90 62 98C48 96 36 96 28 84C16 78 14 66 10 52C12 38 18 32 24 20C36 10 46 12 60 6Z" fill="#b3130c"/><circle cx="60" cy="51" r="32" stroke="#6e0b07"/><path d="M40 66L37 38L49 48L60 30L71 48L83 38L80 66Z" fill="#e0a100"/></svg>';

export const CHAPTERS = ['the evening', 'the signs', 'the evils', 'the rules'];
export const guidePage = (g: Game, i: number): Spread => [evening, signs, evils, rules][i](g);

function evening(g: Game): Spread {
  const step = (art: string, w: number, t: string, say: string) => `<div class="step"><div>${img(art, w, '')}</div><p><b class="red">${t}</b> ${say}</p></div>`;
  return {
    left: `${head('Liber Discipuli', 'the apprentice’s book', 60)}<div class="rule"></div><div class="plain"><p>I was the apprentice here. The learned books are written so that nobody understands them. This one is written so that I do.</p></div><h1 class="ask-h">What Do I Do Here?</h1>
<div class="plain"><p><b class="red">Cure people.</b> A cure brings gold, and a good name.</p><p><b class="red">Collect the seven books.</b> Each one teaches four new causes. You own ${WORDS[g.s.books.length]} now.</p><p><b class="red">Do not be driven out.</b> At a good name of −${-BANISHED} the city shuts its gate.</p><p><b class="red">Find what he was looking for.</b> ${g.learned ? 'You have all the books now. Touch the heart of the marked man, in <i>Homo Signatus.</i>' : 'The doctor before you wrote in red, all over the books. I think it is about a stone.'}</p></div>`,
    right: `${head('One Evening', 'from the first knock to the raven', 48)}<div class="rule"></div>${step('who-klaus', 92, 'A patient knocks.', 'Listen, then ask. Three candles, three questions.')}${step('emblem', 92, 'Open the book', 'of the part that hurts. It has four causes. Which one did you hear?')}${step('jar-honey', 104, 'Read its remedy.', 'It is written in signs. The same signs are on the jars.')}${step('pot', 96, 'Brew it.', 'One touch, one measure. A thin ring on the water means it is a true remedy.')}${step('bottle', 92, 'Dare, or do not.', 'You may always send them home. That costs nothing.')}${step('morning', 92, 'In the morning', 'the raven tells you who was cured. Then you may buy.')}` };
}

function signs(): Spread {
  const row = (k: Item) => `<div class="thing">${sign(k, 70)}<b>${ITEM[k].name}</b>${img('jar-' + k, 104, '')}${rule()}</div>`, eg = Object.entries(REMEDY.fire) as [Item, number][];
  return {
    left: `${head('The Signs of Things', 'eight jars, eight signs', 48)}<div class="rule"></div>${ITEMS.map(row).join('')}`,
    right: `${head('How to Read a Remedy', 'it took me a year', 48)}<div class="rule"></div><div class="plain"><p>On the page <i>Remedia</i> it looks like this:</p></div><div class="sample">${sign('fire', 74)}<i></i>${eg.map(([k, n]) => `<span>${sign(k, 84)}<b>${ROMAN[n]}</b></span>`).join('<em>+</em>')}</div>
<div class="plain"><p>The first sign is <b class="red">the evil</b>. Here it is ${PLAIN.fire}.</p><p>The others are <b class="red">what goes into the pot</b>. The red number says how many measures.</p><p>So this one says: against ${PLAIN.fire}, take <b>${eg.map(([k, n]) => `${ITEM[k].name}, ${measures(n)}`).join('</b>, and <b>')}</b>. Touch those jars ${eg.map(([, n]) => ['', 'once', 'twice', 'three times'][n]).join(' and ')}, and the ring appears.</p><p><b class="red">I</b> is one, <b class="red">II</b> two, <b class="red">III</b> three, <b class="red">IV</b> four.</p></div><div class="hand lover">forgot one? touch the sign in the book.<br>it says its name.</div>` };
}

function evils(g: Game): Spread {
  const row = (b: (typeof BOOK_IDS)[number]) => { const own = g.s.books.includes(b), t = LIBRARY[b]; return `<div class="evil ${own ? '' : 'far'}"><h3>${mark(b, own)}<b>${t.title}</b><i>the ${PLACE[b]}</i></h3>${own ? `<div>${t.causes.map(c => `<span>${sign(c, 50)}${PLAIN[c]}</span>`).join('')}</div>` : `<p>${g.stall().includes(b) ? `The bookseller has it, for ${t.price} gold.` : 'Lost. The bookseller is looking.'}</p>`}${rule()}</div>`; };
  return {
    left: `${head('The Signs of Evils', 'what the Latin means', 48)}<div class="rule"></div>${BOOK_IDS.slice(0, 4).map(row).join('')}`,
    right: `${head('And the Rest of Them', 'seven books, one for each part', 48)}<div class="rule"></div>${BOOK_IDS.slice(4).map(row).join('')}<div class="plain"><p>Every evil has <b class="red">its own sign</b>. It stands beside the cause, and again beside its remedy.</p><p>If a pain belongs to a book that you do not own, send the patient home. It is no shame.</p></div>` };
}

function rules(): Spread {
  const cured = FEE + REWARD.cured[0], line = (t: string, say: string) => `<p><b class="red">${t}</b> ${say}</p>`;
  return {
    left: `${head('Gold and Good Name', 'who pays, and whom you pay', 48)}<div class="rule"></div><div class="plain">${line('The fee', `is ${WORDS[FEE]} gold when you hand over the bottle. A cure brings ${WORDS[cured - FEE]} more, and one good name.`)}${line('The wrong remedy', 'costs one good name. A brew that is no remedy at all, and they want the fee back, too.')}${line('The rent', `goes to the lord every night, from the ${['first', 'second', 'third', 'fourth'][DUES.rentFrom]} evening on. It rises slowly.`)}${line('The lord’s share', `is taken from gold that lies about: over ${DUES.spared}, one piece in ${WORDS[DUES.share]}. Buy books.`)}${line('The Guild', `wants its dues once your good name is ${DUES.guildName}.`)}${line('Cannot pay?', `A chalk mark on the door. ${['', 'One', 'Two', 'Three'][DUES.chalk]} marks, and you lose a good name.`)}${line(`Every ${WORDS[TERM]} evenings`, 'the city says what it thinks of you.')}</div>`,
    right: `${head('Beware', 'I learned these the hard way', 48)}<div class="rule"></div><div class="plain">${line('The old', 'need one salt more, whatever the evil, or the heart runs dry. Nobody else gets salt.')}${line('Some lie.', `From the ${['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'][FROM.lies + 1]} evening on, the lament may be false. The answers to your questions are always true.`)}${line('Rich callers', 'pay double. If it goes wrong, three times the shame.')}${line('Two pains', 'at once come later. Put both remedies into one pot. Two rings, and it is right.')}${line('News in the city', `comes from the ${['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth'][NEWS_FROM + 1]} evening on. Read it before you buy: it tells you who will knock.`)}${line('An almost right brew', 'cures by half. Count again before you bottle it.')}${line('The mandrake.', 'Do not pull it.')}</div><div class="hand lover">that is all he taught me.<br>then he took his coat, and the light went out.</div>` };
}
