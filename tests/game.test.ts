import { describe, expect, it } from 'vitest';
import { BOOK_IDS, CAUSES, EVENINGS, FROM, Game, ITEMS, LIBRARY, PRICE, QUESTIONS, REMEDY, judge, letter, personOf, type Item, type Pot, type State } from '../src/game';
import { ANSWERS, CLUES, LAMENT, LETTER, PEOPLE } from '../src/texts';
import SIGNS from '../src/signs.json';

const seeded = (n: number) => () => { n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; };
const right = (g: Game): Pot => ({ ...REMEDY[g.case.cause], ...(g.person.old ? { salt: 1 } : {}) });
const brew = (g: Game, p: Pot) => { for (const k of ITEMS) { g.s.stock[k] = Math.max(g.s.stock[k], p[k] ?? 0); for (let i = 0; i < (p[k] ?? 0); i++) expect(g.add(k)).toBe(true); } };

/** A sensible doctor: knows the cause when he owns the book, keeps a stock for every remedy, buys books when he can. */
function play(seed: number) {
  const g = new Game(seeded(seed)); let guard = 0;
  while (g.s.view !== 'end' && guard++ < 200) {
    if (g.s.view === 'morning') {
      for (const b of ['C', 'B'] as const) if (!g.s.books.includes(b) && g.s.gold >= LIBRARY[b].price + 5) g.buyBook(b);
      const need = (k: Item) => (k === 'salt' ? 2 : Math.max(...g.known.map(c => REMEDY[c][k] ?? 0)));
      for (let r = 1; r <= 2; r++) for (const k of ITEMS) while (g.s.stock[k] < need(k) * (r === 1 ? 1 : 1.5) && g.buy(k));
      g.evening(); continue;
    }
    const p = right(g); if (!g.s.books.includes(g.case.book) || ITEMS.some(k => (p[k] ?? 0) > g.s.stock[k])) { g.send(); continue; }
    for (const k of ITEMS) for (let i = 0; i < (p[k] ?? 0); i++) g.add(k); g.give();
  }
  return g;
}

describe('the remedies', () => {
  it('are all different, down to the kinds of things in them', () => {
    const k = CAUSES.map(c => Object.keys(REMEDY[c]).sort().join()); expect(new Set(k).size).toBe(12);
    for (const c of CAUSES) expect(REMEDY[c].salt).toBeUndefined();
    expect(BOOK_IDS.flatMap(b => LIBRARY[b].causes).sort()).toEqual([...CAUSES].sort());
  });
  it('cure only the true cause', () => { for (const a of CAUSES) for (const b of CAUSES) expect(judge(a, false, REMEDY[b])).toBe(a === b ? 'cured' : 'wrong'); });
  it('know the salt of the aged', () => {
    expect(judge('fire', true, REMEDY.fire)).toBe('dry'); expect(judge('worm', true, { ...REMEDY.worm, salt: 1 })).toBe('cured'); expect(judge('fire', false, { ...REMEDY.fire, salt: 1 })).toBe('weak');
  });
  it('tell a wrong measure from mud', () => {
    expect(judge('air', false, { honey: 1, snow: 3 })).toBe('weak'); expect(judge('air', false, { honey: 1, pepper: 3 })).toBe('mud'); expect(judge('air', false, {})).toBe('mud');
  });
});

describe('ten evenings', () => {
  it('can be won by a sensible doctor, books and all', () => {
    let fame = 0, worst = 99, late = 0;
    for (let n = 1; n <= 400; n++) {
      const g = play(n); expect(g.s.view).toBe('end'); expect(g.s.cases).toHaveLength(EVENINGS.reduce((a, b) => a + b));
      expect(g.s.cases.every(c => c.outcome === 'cured' || c.outcome === 'sent')).toBe(true); expect(g.s.books).toHaveLength(3);
      fame += g.s.fame; worst = Math.min(worst, g.s.fame); if (g.s.cases.some(c => c.outcome === 'sent')) late++;
    }
    console.log('mean name', fame / 400, 'worst', worst, 'games with somebody sent home', late); expect(fame / 400).toBeGreaterThan(17); expect(worst).toBeGreaterThan(12);
  });
  it('mix the callers: no two alike in an evening, nobody twice in a row, the aged and the liars in their time', () => {
    const pairs = new Set<string>(); let lies = 0, back = 0, strangers = 0;
    for (let n = 1; n <= 300; n++) {
      const g = play(n), c = g.s.cases;
      EVENINGS.forEach((_, d) => {
        const [a, b] = g.span(d), now = c.slice(a, b).map(x => x.person), was = d ? c.slice(...g.span(d - 1)).map(x => x.person) : [];
        expect(new Set(now).size).toBe(now.length); for (const p of now) expect(was).not.toContain(p);
        for (const x of c.slice(a, b)) { if (d < FROM.asides) expect(personOf(x).old).toBeFalsy(); if (x.lie) { lies++; expect(d).toBeGreaterThanOrEqual(FROM.lies); expect(LIBRARY[x.book].causes).toContain(x.lie); expect(x.lie).not.toBe(x.cause); } if (x.back) back++; if (x.outcome === 'sent') strangers++; pairs.add(x.person + x.cause); }
      });
      expect(new Set(c.map(x => x.person)).size).toBeGreaterThan(10);
    }
    console.log('person and cause pairs met', pairs.size, 'of', 16 * 12, '· per game: lies', lies / 300, 'returns', back / 300, 'sent', strangers / 300);
    expect(pairs.size).toBe(16 * 12); expect(back).toBeGreaterThan(300); expect(lies).toBeGreaterThan(300);
  });
  it('open with anybody of the easy level, and never with those who opened the last game', () => {
    const seen = new Set<string>(); let last: string[] = [];
    for (let n = 1; n < 400; n++) {
      const g = new Game(seeded(n), undefined, last), one = g.case.person; expect(last).not.toContain(one); seen.add(one); last = [one];
    }
    expect([...seen].sort()).toEqual(PEOPLE.filter(p => !p.old).map(p => p.id).sort());
  });
  it('bring the pain of a new book on the very next evening', () => {
    for (let n = 1; n < 80; n++) { const g = new Game(seeded(n)); g.s.gold = 30; g.give(); expect(g.buyBook('C')).toBe(true); expect(g.buyBook('C')).toBe(false); g.evening(); expect(g.case.book).toBe('C'); }
  });
  it('never fall below zero gold, and write a letter for every fate', () => {
    const g = new Game(seeded(7)); g.s.gold = 0; g.add('pepper'); g.give(); expect(g.s.gold).toBe(0); expect(g.s.fame).toBe(-1);
    for (let n = 1; n < 60; n++) for (const c of play(n).s.cases) expect(letter(c)).not.toMatch(/[{}]/);
  });
  it('empty the cauldron when a caller is sent home', () => {
    const g = new Game(seeded(5)); g.add('honey'); g.send(); expect(g.s.pot).toEqual({}); expect(g.s.cases[0].outcome).toBe('sent'); expect(g.s.gold).toBe(8);
  });
  it('burn three candles and no more', () => { const g = new Game(seeded(3)); expect(QUESTIONS.map(q => g.ask(q))).toEqual([true, true, true, false]); });
  it('go on from a game saved before the new books', () => {
    const cases = ['marthe', 'klaus', 'veit', 'ilse', 'jost', 'lutz', 'ursel', 'anselm'].map((person, i) => ({ person, cause: CAUSES[i % 4], asked: [], pick: 0, ...(i < 2 ? { outcome: 'cured', gold: 5, given: {} } : {}) }));
    const g = new Game(seeded(1), { view: 'door', day: 2, turn: 2, gold: 20, fame: 2, pot: {}, cases, heart: 0, spent: 0, stock: { honey: 3, snow: 5, willow: 4, vinegar: 2, garlic: 4, pepper: 2, thyme: 4, salt: 2 } } as unknown as State);
    expect(g.lament().join(' ')).toContain('plank'); g.send(); g.send(); g.evening(); expect(g.s.day).toBe(3); expect(g.case).toBeTruthy();
  });
});

describe('texts', () => {
  it('are complete, and the two voices leave no marks', () => {
    for (const p of PEOPLE) for (const c of LIBRARY.A.causes) expect(p.clue[c as 'fire'].length).toBeGreaterThan(18);
    for (const c of CAUSES) { for (const q of QUESTIONS) expect(ANSWERS[c][q]).toHaveLength(2); expect(LETTER.cured[c]).toBeTruthy(); expect(LETTER.wrong[c]).toBeTruthy(); expect(SIGNS).toHaveProperty(c); }
    for (const l of Object.values(CLUES)) expect(l).toHaveLength(4); for (const b of Object.values(LAMENT)) expect(b.open).toHaveLength(6);
    for (let n = 1; n < 200; n++) { const g = new Game(seeded(n)); for (const book of ['A', 'B', 'C'] as const) for (const cause of LIBRARY[book].causes) { Object.assign(g.case, { book, cause, back: 'cured', open: n % 6, clue: n % 4 }); for (const t of [g.cry(), ...g.lament(), ...QUESTIONS.map(q => g.answer(q))]) { expect(t).toBeTruthy(); expect(t).not.toMatch(/[[\]|]/); } } }
    expect(Object.keys(PRICE)).toEqual([...ITEMS]);
  });
});

describe('my own book', () => {
  it('knows only what has come true', () => {
    const g = new Game(seeded(11)); expect(g.past()).toHaveLength(0); expect(g.proved()).toHaveLength(0);
    const cause = g.case.cause; brew(g, REMEDY[cause]); g.give(); expect(g.past()).toHaveLength(1); expect(g.proved().map(x => x.cause)).toEqual([cause]);
  });
});
