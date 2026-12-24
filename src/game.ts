import { AGAIN, ANSWERS, BANISHED, CLUES, HEART, LAMENT, LETTER, PART, PEOPLE, RANK, SECOND, voice, type HeadCause, type Person } from './texts';
import { BOOK_IDS, CAUSES, ITEMS, LIBRARY, PAIRS, REMEDY, bookOf, both, type BookId, type Cause, type Item, type Pot } from './library';
import { ROAD } from './wheel';
import { gift, INSPECTED, NEWS, NEWS_EVERY, NEWS_FROM, NEWS_IDS, STALL, type Gift, type Stall, type NewsId } from './events';
export { BOOK_IDS, CAUSES, ITEMS, LIBRARY, PAIRS, REMEDY, bookOf, both, type BookId, type Cause, type Item, type Pot } from './library';

export const QUESTIONS = ['drink', 'sleep', 'look', 'quarrel'] as const;
export type Question = (typeof QUESTIONS)[number];
export type View = 'title' | 'about' | 'door' | 'books' | 'cases' | 'man' | 'liber' | 'causae' | 'pot' | 'bottle' | 'morning' | 'report' | 'banished' | 'wheel' | 'stone' | 'palace' | 'final' | 'fair';
export type Outcome = 'cured' | 'weak' | 'dry' | 'wrong' | 'mud' | 'sent';

export const PRICE: Record<Item, number> = { honey: 2, snow: 1, willow: 1, vinegar: 1, garlic: 1, pepper: 2, thyme: 1, salt: 1 };
export const FEE = 4, POT_MAX = 10, CANDLES = 3;
const FIRST = [1, 1, 2, 2, 2, 2, 3, 3, 3, 3];
/** How many knock: slowly more, and more again for a doctor with a name. The shop itself never closes. */
export const callers = (day: number, fame: number) => FIRST[day] ?? (fame >= 20 ? 4 : 3);
/** What the night costs. The lord takes rent, and a share of what lies idle; the guild takes its dues once a doctor has a name. */
export const DUES = { rentFrom: 2, rentMax: 8, guildName: 12, spared: 30, share: 8, chalk: 3 };
export interface Bill { rent: number; guild: number; tax: number; short: number }
export function dues(day: number, gold: number, fame: number, books: number, member: boolean): Bill {
  const rent = day < DUES.rentFrom ? 0 : Math.min(DUES.rentMax, 1 + Math.floor(day / 10)), guild = member || fame >= DUES.guildName ? Math.ceil(books / 2) : 0, left = gold - rent - guild;
  return { rent, guild, tax: Math.floor(Math.max(0, left - DUES.spared) / DUES.share), short: Math.max(0, -left) };
}
/** The city passes judgement after every ten evenings. */
export const TERM = 10;
/** When new things begin: misleading asides and the aged; pains of a book you do not own; laments that lie. */
export const FROM = { asides: 2, strangers: 3, lies: 5, rich: 5, twins: 10, manyLies: 15 };
export const RICH_NAME = 5;

export interface Case {
  person: string; book: BookId; cause: Cause; asked: Question[]; pick: number;
  /** Which lament and which clue of the common stock; heads have their own. */
  open: number; clue: number;
  /** The cause the lament pretends to. The answers are always true. */
  lie?: Cause;
  /** A second pain, from another book. One bottle must cure both. */
  twin?: Cause;
  /** Somebody of rank pays: double gold, and the whole city listens. */
  rich?: boolean;
  /** The barber looks on; or this is no patient at all, but the inspector of the Guild. */
  rival?: boolean; inspector?: boolean; day?: number;
  /** How the last visit ended, for those who come again. */
  back?: Outcome;
  given?: Pot; outcome?: Outcome; gold?: number;
}
export interface State {
  view: View; day: number; turn: number; gold: number; fame: number; stock: Record<Item, number>; pot: Pot; last?: Item;
  cases: Case[];
  /** This evening's callers, as places in `cases`. */
  from: number; to: number;
  /** The first case after the last judgement of the city. */
  term?: number;
  heart: number; spent: number;
  /** News of this morning, for the coming evening; and what is happening tonight, or happened last night. */
  omen?: NewsId; event?: NewsId; newsAt?: number; gift?: Gift; buttons?: number; freeUntil?: number;
  /** Stalls visited tonight, and what was said at the last one. */
  stalls?: Stall[]; heard?: string;
  /** The wheel: the road of the stone so far, how often it went wrong, the red notes already read, and whether he has called me to it. */
  path?: BookId[]; wrong?: number; told?: BookId[]; called?: boolean; stone?: boolean;
  /** The best score before this game ended. */
  before?: number;
  /** Where the shop stands. */
  city?: string;
  /** What was paid last night, whether the guild has my name, and the chalk marks of the lord's man on my door. */
  bill?: Bill; guild?: boolean; chalk?: number;
  books: BookId[]; open: BookId; fresh?: BookId;
  /** Shuffled bags: nothing is drawn twice before everything was drawn once. */
  bags: Record<string, string[]>;
}

export const sum = (p: Pot) => ITEMS.reduce((n, k) => n + (p[k] ?? 0), 0);
const same = (a: Pot, b: Pot) => ITEMS.every(k => (a[k] ?? 0) === (b[k] ?? 0));
const kinds = (p: Pot) => ITEMS.filter(k => k !== 'salt' && p[k]).join();
const unsalted = (p: Pot): Pot => ({ ...p, salt: 0 });

/** Which remedy lies in the pot, whatever salt was added. */
export const remedyIn = (p: Pot, causes: readonly Cause[] = CAUSES): Cause | undefined => causes.find(c => same(REMEDY[c], unsalted(p)));

/** Which two remedies lie in the pot together. */
export const pairIn = (p: Pot, causes: readonly Cause[] = CAUSES) => PAIRS.find(([a, b]) => causes.includes(a) && causes.includes(b) && same(both(a, b), unsalted(p)));

export function judge(cause: Cause, old: boolean, p: Pot, twin?: Cause): Outcome {
  const exact = remedyIn(p), salt = p.salt ?? 0;
  if (twin) {
    if (same(both(cause, twin), unsalted(p))) return old && salt === 0 ? 'dry' : salt === (old ? 1 : 0) ? 'cured' : 'weak';
    if (exact === twin || exact === cause || kinds(p) === kinds(both(cause, twin))) return 'weak';
    return exact || pairIn(p) ? 'wrong' : 'mud';
  }
  if (exact === cause) return old && salt === 0 ? 'dry' : salt === (old ? 1 : 0) ? 'cured' : 'weak';
  if (exact) return 'wrong';
  return kinds(p) === kinds(REMEDY[cause]) ? 'weak' : 'mud';
}

/** What the raven's news is worth: gold and name. */
export const REWARD: Record<Outcome, [gold: number, fame: number]> = {
  cured: [5, 1], weak: [1, 0], dry: [1, 0], wrong: [0, -1], mud: [-FEE, -1], sent: [0, 0],
};

/** The pains of the lost books are paid better, and two pains are paid twice. */
export const feeOf = (c: Case) => (FEE + (LIBRARY[c.book].found ? 2 : 0)) * (c.rich || c.twin ? 2 : 1);
export const rewardOf = (c: Case): [gold: number, fame: number] => {
  const [base, f] = REWARD[c.outcome!], g = base + (c.outcome === 'cured' && LIBRARY[c.book].found ? 2 : 0), gold = c.outcome === 'mud' ? -feeOf(c) : c.rich || c.twin ? g * 2 : g;
  if (c.rival) return [gold, c.outcome === 'sent' ? -1 : f < 0 ? f * 2 : f > 0 ? f + 1 : 0];
  return [gold, c.rich && f < 0 ? f * 3 : (c.rich || c.twin) && f > 0 ? f * 2 : f];
};

export class Game {
  s: State;
  /** `before`: who opened the last game; they will not open this one. */
  constructor(private rnd: () => number = Math.random, saved?: State, before: string[] = []) {
    if (saved) { this.s = saved; this.mend(); return; }
    this.s = { view: 'door', day: 0, turn: 0, gold: 8, fame: 0, pot: {}, cases: [], from: 0, to: 0, heart: 0, spent: 0, books: ['A'], open: 'A', bags: {},
      stock: { honey: 3, snow: 5, willow: 4, vinegar: 2, garlic: 4, pepper: 2, thyme: 4, salt: 2 } };
    this.gather(before);
  }
  /** Games saved by earlier versions: one book only, or an end after ten evenings. */
  private mend() {
    const s = this.s;
    if (s.from === undefined) { s.from = FIRST.slice(0, s.day).reduce((x, y) => x + y, 0); s.to = s.from + callers(s.day, s.fame); }
    if ((s.view as string) === 'end') s.view = 'report';
    if (s.books) return;
    s.books = ['A']; s.open = 'A'; s.bags = {}; s.cases = s.cases.slice(0, s.to).map(c => ({ ...c, book: 'A', open: 0, clue: 0 }));
  }

  private draw(bag: string, all: readonly string[], avoid: (x: string) => boolean = () => false): string {
    let b = this.s.bags[bag];
    if (!b?.some(x => !avoid(x))) b = [...(b ?? []), ...this.shuffled(all.filter(x => !b?.includes(x)))];
    const i = Math.max(0, b.findIndex(x => !avoid(x))), x = b[i];
    this.s.bags[bag] = b.filter((_, j) => j !== i); return x;
  }
  private shuffled<T>(a: readonly T[]): T[] {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }

  /** Who knocks this evening, and with what. */
  private gather(before: string[] = []) {
    const s = this.s, news = s.event ? NEWS[s.event] : undefined, n = callers(s.day, s.fame) + (s.event === 'fair' ? 1 : 0), a = s.cases.length, recent = new Set(s.cases.slice(-4).map(c => c.person));
    const wanted = this.stall();
    const stranger = s.day >= FROM.strangers && s.event !== 'barber' && n > 1 && wanted.length && this.rnd() < .5 ? Math.floor(this.rnd() * n) : -1;
    const liar = s.day >= FROM.lies && this.rnd() < (s.event === 'moon' ? 1 : .65) ? Math.floor(this.rnd() * n) : -1, second = s.day >= (s.event === 'moon' ? FROM.lies : FROM.manyLies) && this.rnd() < (s.event === 'moon' ? .8 : .4) ? Math.floor(this.rnd() * n) : -1;
    const inspector = s.event === 'inspector' ? Math.floor(this.rnd() * n) : -1, pool = this.shuffled((news?.pool ?? []).filter(k => this.known.includes(k)));
    const rich = s.day >= FROM.rich && !news && s.fame >= RICH_NAME && this.rnd() < .4 ? Math.floor(this.rnd() * n) : -1;
    const twin = s.day >= FROM.twins && this.rnd() < .45 ? Math.floor(this.rnd() * n) : -1;
    const seen = new Set(s.cases.map(c => c.person)), again = s.day >= 5 && this.rnd() < .5 ? n - 1 : -1;
    for (let i = 0; i < n; i++) {
      const old = s.cases.filter(c => c.outcome && c.gold !== undefined);
      const id = this.draw('people', PEOPLE.map(p => p.id), x => recent.has(x) || before.includes(x) || (s.day < FROM.asides && !!PEOPLE.find(p => p.id === x)!.old) || (i === again && !seen.has(x) && seen.size > recent.size));
      recent.add(id); const last = old.filter(c => c.person === id).pop();
      // a new book is tried on the first caller of the evening
      const common = pool.length && i !== stranger && !(i === 0 && s.fresh) && (i < 2 || this.rnd() < .6) ? pool[i % pool.length] : undefined;
      const book = common ? bookOf(common) : i === stranger ? wanted[0] : i === 0 && s.fresh ? s.fresh : (this.draw('books' + s.books.join(''), s.books, b => b === last?.book && s.books.length > 1) as BookId);
      const causes = LIBRARY[book].causes, cause = common ?? (this.draw(book, causes) as Cause), say = i === liar || i === second ? this.shuffled(causes.filter(c => c !== cause))[0] : cause;
      const c: Case = { person: id, book, cause, asked: [], pick: Math.floor(this.rnd() * 2), open: 0, clue: 0, day: s.day };
      if (s.event === 'barber') c.rival = true;
      if (i === inspector && i !== stranger) c.inspector = true;
      if (book !== 'A') { c.open = +this.draw('open' + book, LAMENT[book].open.map((_, j) => '' + j)); c.clue = +this.draw('clue' + say, CLUES[say as Exclude<Cause, HeadCause>].map((_, j) => '' + j)); }
      if (say !== cause) c.lie = say;
      if (i === rich) c.rich = true;
      const other = i === twin && !c.lie && !c.rich && i !== stranger ? PAIRS.filter(p => p.includes(cause)).map(([x, y]) => (x === cause ? y : x)).filter(x => this.known.includes(x)) : [];
      if (other.length) c.twin = this.shuffled(other)[0];
      if (last && !c.twin && this.rnd() < .7) c.back = last.outcome;
      s.cases[a + i] = c;
    }
    s.from = a; s.to = a + n; s.fresh = undefined;
  }

  get case(): Case { return this.s.cases[this.s.turn]; }
  get person(): Person { return personOf(this.case); }
  get candles() { return CANDLES - this.case.asked.length; }
  get rank() { return [...RANK].reverse().find(([n]) => this.s.fame >= n)![1]; }
  /** What the bookseller has to offer: two books at most, the cheaper first. */
  stall(): BookId[] { return BOOK_IDS.filter(b => !this.s.books.includes(b) && this.s.day + 1 >= LIBRARY[b].found).sort((x, y) => LIBRARY[x].price - LIBRARY[y].price).slice(0, 2); }
  /** All seven books are mine: the red notes change, and the heart opens. */
  get learned() { return this.s.books.length === BOOK_IDS.length; }
  read(b: BookId) { const t = (this.s.told ??= []); if (this.learned && !t.includes(b)) t.push(b); }
  /** Draw the stone to a sign. One wrong sign, and it lies upon the heart again. */
  lead(b: BookId | 'home'): 'on' | 'cold' | 'open' | 'stay' {
    const p = (this.s.path ??= []);
    if (b === 'home') { if (p.length < ROAD.length) return 'stay'; this.s.stone = true; this.s.view = 'stone'; return 'open'; }
    if (b === p[p.length - 1]) return 'stay';
    if (ROAD[p.length] === b) { p.push(b); return 'on'; }
    this.s.path = []; this.s.wrong = (this.s.wrong ?? 0) + 1; return 'cold';
  }
  /** All the causes in the books of this shelf. */
  get known(): Cause[] { return this.s.books.flatMap(b => LIBRARY[b].causes); }

  cry(): string { const c = this.case, p = this.person; return c.book === 'A' || p.third ? p.cry : LAMENT[c.book].cry[c.open % LAMENT[c.book].cry.length]; }
  /** The lament. From the third evening on, a sentence that may mislead is mixed in; from the sixth, some of it is untrue. */
  lament(): string[] {
    const p = this.person, c = this.case, t = !!p.third, say = c.lie ?? c.cause;
    const open = c.book === 'A' ? p.open : voice(LAMENT[c.book].open[c.open], t), hint = (k: Cause) => (bookOf(k) === 'A' ? p.clue[k as HeadCause] : voice(CLUES[k as Exclude<Cause, HeadCause>][c.clue], t)), clue = hint(say);
    if (c.twin) return [open, clue, SECOND[this.s.turn % SECOND.length].replace('{part}', PART[bookOf(c.twin)]), hint(c.twin), p.close];
    return [...(c.back ? [voice(AGAIN[c.back][this.s.turn % AGAIN[c.back].length], t)] : []), open, ...(!c.back && (this.s.day >= FROM.asides || (t && c.book === 'A')) ? [p.aside] : []), clue, p.close];
  }
  /** With two pains, every other question brings up the second one. */
  answer(q: Question) { const c = this.case, a = ANSWERS[c.twin && QUESTIONS.indexOf(q) % 2 ? c.twin : c.cause][q]; return voice(a[(this.case.pick + QUESTIONS.indexOf(q)) % a.length], !!this.person.third); }
  ask(q: Question) { if (this.candles > 0 && !this.case.asked.includes(q)) { this.case.asked.push(q); return true; } return false; }

  add(k: Item) {
    if (!this.s.stock[k] || sum(this.s.pot) >= POT_MAX) return false;
    this.s.stock[k]--; this.s.pot[k] = (this.s.pot[k] ?? 0) + 1; this.s.last = k; return true;
  }
  /** Can this pot still become a remedy of my books? */
  get hopeful() {
    const p = this.s.pot, within = (r: Pot) => ITEMS.every(k => k === 'salt' || (p[k] ?? 0) <= (r[k] ?? 0)), mine = this.known;
    return mine.some(c => within(REMEDY[c])) || (!!this.case.twin && PAIRS.some(([a, b]) => mine.includes(a) && mine.includes(b) && within(both(a, b))));
  }
  pour() { this.s.pot = {}; this.s.last = undefined; }
  private pay(n: number) { if (this.s.gold < n) return false; this.s.gold -= n; this.s.spent += n; return true; }
  /** Today's price. News in the city moves the stalls. */
  price(k: Item) { return PRICE[k] + (this.s.omen && NEWS[this.s.omen].price?.[k] || 0); }
  /** Nobody sells anything between nine hundred geese. */
  get shut() { return this.s.event === 'geese'; }
  buy(k: Item) { if (this.shut || !this.pay(this.price(k))) return false; this.s.stock[k]++; return true; }
  buyBook(b: BookId) { if (!this.stall().includes(b) || !this.pay(LIBRARY[b].price)) return false; this.s.books = BOOK_IDS.filter(x => x === b || this.s.books.includes(x)); this.s.fresh = b; return true; }

  /** Hand the bottle over and take the fee. */
  give() { this.case.given = { ...this.s.pot }; this.s.gold += feeOf(this.case); this.next(); }
  /** No bottle, no fee, no blame. */
  send() { this.case.given = undefined; this.case.outcome = 'sent'; this.next(); }

  private next() {
    this.pour();   // the next caller finds a clean cauldron
    this.s.turn++;
    if (this.s.turn < this.s.to) { this.s.view = 'door'; return; }
    for (const c of this.letters()) {
      c.outcome ??= judge(c.cause, !!personOf(c).old, c.given ?? {}, c.twin);
      const [g, f] = rewardOf(c), before = this.s.gold;
      this.s.gold = Math.max(0, before + g); c.gold = this.s.gold - before; this.s.fame += f;
    }
    this.night(); this.news();
    this.s.view = 'morning';
  }
  /** What the raven has heard in the streets. */
  private news() {
    const s = this.s, next = s.day + 1; s.omen = s.gift = undefined;
    if (next < (s.newsAt ?? NEWS_FROM)) return;
    s.omen = this.draw('news', NEWS_IDS, x => (x === 'inspector' && !s.guild) || (x === 'raven' && s.newsAt === undefined)) as NewsId;
    s.newsAt = next + NEWS_EVERY[Math.floor(this.rnd() * NEWS_EVERY.length)];
    if (s.omen === 'raven') { const r = this.rnd(), gold = r < .2 ? 12 : r < .6 ? 3 + Math.floor(this.rnd() * 6) : 0; if (!gold) s.buttons = (s.buttons ?? 0) + 1; s.gold += gold; s.gift = { gold, buttons: s.buttons ?? 0 }; }
  }
  /** The lord's man comes before the sun. Three nights unpaid, and he tells the whole street. */
  private night() {
    const s = this.s, spy = this.letters().find(c => c.inspector), good = spy?.outcome === 'cured'; if (good) s.freeUntil = s.day + INSPECTED;
    const free = s.day < (s.freeUntil ?? 0), b = s.bill = dues(s.day, s.gold, s.fame, free ? 0 : s.books.length, !!s.guild);
    if (b.guild) s.guild = true;
    s.gold = Math.max(0, s.gold - b.rent - b.guild - b.tax);
    if (b.short) { s.chalk = (s.chalk ?? 0) + 1; if (s.chalk >= DUES.chalk) { s.fame--; s.chalk = 0; b.short = -1; } }
  }
  letters() { return this.s.cases.slice(this.s.from, this.s.to); }
  get banished() { return this.s.fame <= BANISHED; }
  get gossip() { const s = this.s; return s.gift ? gift(s.gift) : s.omen ? NEWS[s.omen].say.replace('{city}', s.city ?? 'Dolorberg') : ''; }
  /** From the morning on: the gate, the judgement of the city, or simply the next knock. */
  evening() {
    if (this.banished) { this.s.view = 'banished'; return; }
    if (this.s.view === 'morning' && (this.s.day + 1) % TERM === 0) { this.s.view = 'report'; return; }
    if (this.s.view === 'report') this.s.term = this.s.to;
    this.s.event = this.s.omen === 'raven' ? undefined : this.s.omen; this.s.omen = this.s.gift = undefined;
    this.s.day++; this.gather(); this.s.view = this.s.event === 'fair' ? 'fair' : 'door'; this.s.stalls = this.s.heard = undefined;
  }
  /** A stall at the fair. The cards are always true. */
  visit(k: Stall, plain: (c: Cause) => string, name: (i: Item) => string) {
    const s = this.s, been = (s.stalls ??= []); if (s.view !== 'fair' || been.includes(k) || !this.pay(STALL[k].price)) return false;
    been.push(k); const c = s.cases[s.from];
    if (k === 'cards') s.heard = `“Tonight ${personOf(c).name} will knock first. I see <b class="red">${plain(c.cause)}</b>${c.twin ? `, and <b class="red">${plain(c.twin)}</b>` : ''}. Whatever you hear at the door, I see ${c.twin ? 'both of them' : 'it'}.”`;
    else if (k === 'jar') { const i = ITEMS[Math.floor(this.rnd() * ITEMS.length)]; s.stock[i] += 3; s.heard = `You open it under the lantern. It is <b class="red">${name(i)},</b> three measures. The man says that he is as surprised as you are.`; }
    else { s.fame++; s.heard = 'The eel goes down. The man bows. Then both of them wave. You laugh, and people see you laugh. <b class="red">Your good name grows by one.</b>'; }
    return true;
  }
  /** The callers since the last judgement. */
  term() { return this.s.cases.slice(this.s.term ?? 0, this.s.to).filter(c => c.outcome); }
  /** Everybody whose fate is known. */
  past() { return this.s.cases.filter(c => c.outcome && c.gold !== undefined); }
  /** The causes this doctor has proved with a cure, and the bottle that did it. */
  proved() { return CAUSES.flatMap(k => { const c = this.past().find(x => x.outcome === 'cured' && (x.cause === k || x.twin === k)); return c ? [{ cause: k, pot: REMEDY[k] }] : []; }); }
  touchHeart() { return HEART[this.s.heart++ % HEART.length]; }
}

export const personOf = (c: Case) => PEOPLE.find(p => p.id === c.person)!;
export function letter(c: Case): string {
  const o = c.outcome!, t = c.twin && (o === 'cured' || o === 'weak') ? LETTER[o === 'cured' ? 'both' : 'half'] : o === 'cured' ? LETTER.cured[c.cause][0] : o === 'wrong' ? LETTER.wrong[remedyIn(c.given!) ?? pairIn(c.given!)![0]] : LETTER[o];
  const more = c.inspector ? (o === 'cured' ? ' And that was the inspector! No dues for seven nights.' : ' And that was the inspector. The Guild has made a note.') : c.rival && o !== 'cured' && o !== 'weak' && o !== 'dry' ? ' The barber sends his thanks.' : '';
  return t.replace('{n}', personOf(c).name).replace('{part}', LIBRARY[c.book].part) + more;
}
