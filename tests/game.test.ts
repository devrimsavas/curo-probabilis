import { describe, expect, it } from 'vitest';
import { BOOK_IDS, CAUSES, FROM, PAIRS, bookOf, both, pairIn, remedyIn, RICH_NAME, TERM, callers, dues, Game, ITEMS, LIBRARY, rewardOf, PRICE, QUESTIONS, REMEDY, judge, letter, personOf, type Item, type Pot, type State } from '../src/game';
import { lesson } from '../src/teach';
import { ANSWERS, CLUES, LAMENT, LETTER, PEOPLE } from '../src/texts';
import { CHAPTERS, CITIES, PLAIN, guidePage, letterPage, tell } from '../src/guide';
import { NEWS, NEWS_FROM, NEWS_IDS } from '../src/events';
import { score } from '../src/score';
import { CLUE, corner, ROAD } from '../src/wheel';
import SIGNS from '../src/signs.json';

const seeded = (n: number) => () => { n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; };
const right = (g: Game): Pot => ({ ...(g.case.twin ? both(g.case.cause, g.case.twin) : REMEDY[g.case.cause]), ...(g.person.old ? { salt: 1 } : {}) });
const brew = (g: Game, p: Pot) => { for (const k of ITEMS) { g.s.stock[k] = Math.max(g.s.stock[k], p[k] ?? 0); for (let i = 0; i < (p[k] ?? 0); i++) expect(g.add(k)).toBe(true); } };

/** A sensible doctor: knows the cause when he owns the book, keeps a stock for every remedy, buys books when he can. */
function play(seed: number, days = 10) {
  const g = new Game(seeded(seed)); let guard = 0;
  while (guard++ < 1000 && !(g.s.view === 'report' && g.s.day + 1 >= days)) {
    if (g.s.view === 'report') { g.evening(); continue; }
    if (g.s.view === 'morning') {
      for (const b of g.stall()) if (g.s.gold >= LIBRARY[b].price + 5) g.buyBook(b);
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
    const k = CAUSES.map(c => Object.keys(REMEDY[c]).sort().join()); expect(new Set(k).size).toBe(28);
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

describe('two pains in one body', () => {
  it('have one bottle, which means nothing else', () => {
    expect(PAIRS.length).toBeGreaterThan(100); console.log('pairs of pains', PAIRS.length);
    for (const [a, b] of PAIRS) { const p = both(a, b); expect(bookOf(a)).not.toBe(bookOf(b)); expect(remedyIn(p)).toBeUndefined(); expect(pairIn(p)).toEqual([a, b]); expect(judge(a, false, p, b)).toBe('cured'); expect(judge(b, true, { ...p, salt: 1 }, a)).toBe('cured'); expect(judge(a, false, REMEDY[a], b)).toBe('weak'); expect(judge(a, false, REMEDY[b], b)).toBe('weak'); }
    for (const c of CAUSES) expect(PAIRS.some(p => p.includes(c))).toBe(true);
  });
  it('come late, from books the doctor owns, and speak of both', () => {
    let twins = 0;
    for (let n = 1; n < 60; n++) play(n, 40).s.cases.forEach((c, i) => { if (c.twin) { twins++; expect(i).toBeGreaterThanOrEqual(22); expect(c.lie).toBeUndefined(); expect(c.outcome).not.toBe('mud'); } });
    expect(twins / 59).toBeGreaterThan(5);
    const g = new Game(seeded(3)); Object.assign(g.case, { cause: 'fire', book: 'A', twin: 'eel', pick: 0 }); expect(g.lament().join(' ')).toContain('the belly'); expect(ANSWERS.fire.drink.join()).toContain(g.answer('drink').slice(3, 12)); expect(g.answer('sleep')).toMatch(/turns|river/);
  });
});

describe('the lost books', () => {
  it('come to light one by one, and a good doctor ends with all seven', () => {
    const g = new Game(seeded(1)); expect(g.stall()).toEqual(['C', 'B']); expect(g.buyBook('D')).toBe(false); const day: number[] = [];
    for (let n = 1; n < 60; n++) { const e = play(n, 50); expect(e.s.books).toEqual([...BOOK_IDS]); expect(e.stall()).toEqual([]); day.push(e.s.gold); }
    console.log('gold after fifty evenings', Math.min(...day), Math.max(...day));
  });
});

describe('ten evenings', () => {
  it('can be won by a sensible doctor, books and all', () => {
    let fame = 0, worst = 99, late = 0;
    for (let n = 1; n <= 400; n++) {
      const g = play(n); expect(g.s.view).toBe('report'); expect([22, 23]).toContain(g.s.cases.length);
      expect(g.s.cases.every(c => c.outcome === 'cured' || c.outcome === 'sent')).toBe(true); expect(g.s.books).toEqual(expect.arrayContaining(['A', 'B', 'C']));
      fame += g.s.fame; worst = Math.min(worst, g.s.fame); if (g.s.cases.some(c => c.outcome === 'sent')) late++;
    }
    console.log('mean name', fame / 400, 'worst', worst, 'games with somebody sent home', late); expect(fame / 400).toBeGreaterThan(17); expect(worst).toBeGreaterThan(10);
  });
  it('mix the callers: no two alike in an evening, nobody twice in a row, the aged and the liars in their time', () => {
    const pairs = new Set<string>(); let lies = 0, back = 0, strangers = 0;
    for (let n = 1; n <= 300; n++) {
      const g = play(n), c = g.s.cases;
      let at = 0, prev = 0;
      Array.from({ length: 10 }).forEach((_, d) => {
        const a = at, b = at + c.filter(x => x.day === d).length, now = c.slice(a, b).map(x => x.person), was = c.slice(prev, a).map(x => x.person); prev = a; at = b;
        expect(new Set(now).size).toBe(now.length); for (const p of now) expect(was).not.toContain(p);
        for (const x of c.slice(a, b)) { if (d < FROM.asides) expect(personOf(x).old).toBeFalsy(); if (x.lie) { lies++; expect(d).toBeGreaterThanOrEqual(FROM.lies); expect(LIBRARY[x.book].causes).toContain(x.lie); expect(x.lie).not.toBe(x.cause); } if (x.back) back++; if (x.outcome === 'sent') strangers++; pairs.add(x.person + x.cause); }
      });
      expect(new Set(c.map(x => x.person)).size).toBeGreaterThan(10); if (n < 60) for (const x of play(n, 60).s.cases) pairs.add(x.person + x.cause);
    }
    console.log('person and cause pairs met', pairs.size, 'of', 16 * 28, '· per game: lies', lies / 300, 'returns', back / 300, 'sent', strangers / 300);
    expect(pairs.size).toBeGreaterThan(16 * 27); expect(back).toBeGreaterThan(300); expect(lies).toBeGreaterThan(300);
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

describe('a shop that never closes', () => {
  it('goes on for a hundred evenings, judged every tenth', () => {
    const g = play(5, 100); expect(g.s.day).toBe(99); expect(g.s.view).toBe('report'); expect(g.s.cases.length).toBeGreaterThan(300);
    expect(g.term().length).toBeGreaterThanOrEqual(40); expect(g.s.cases.slice(0, g.s.to).every(c => c.outcome)).toBe(true); expect(g.rank).toBe('a legend with a beak');
  });
  it('judges only the evenings since the last time', () => {
    const g = play(9, 20); expect(g.term().length).toBe(g.s.cases.filter(c => c.day! >= 10).length); g.evening(); expect(g.s.view).toBe('door'); expect(g.s.day).toBe(20); expect(g.term()).toHaveLength(0);
  });
  it('sends rich callers only to a doctor with a name, for double gold and more than double shame', () => {
    let rich = 0;
    for (let n = 1; n < 60; n++) { const g = play(n, 30); g.s.cases.forEach((c, i) => { if (c.rich) { rich++; expect(i).toBeGreaterThanOrEqual(8); } }); }
    expect(rich / 60).toBeGreaterThan(6);
    const g = new Game(seeded(2)); g.case.rich = true; g.give(); expect(g.s.fame).toBe(-3); expect(RICH_NAME).toBeGreaterThan(0);
  });
  it('drives a quack out, after a warning', () => {
    const g = new Game(seeded(4)); let mornings = 0;
    while (g.s.view !== 'banished' && mornings < 40) { if (g.s.view === 'morning') { mornings++; g.evening(); } else { g.s.stock.salt = 9; g.add('salt'); g.give(); } }
    expect(g.s.view).toBe('banished'); expect(mornings).toBeGreaterThan(2); expect(mornings).toBeLessThan(6);
  });
  it('lets a game that had ended go on', () => {
    const o = play(3); const { from: _a, to: _b, term: _c, ...old } = o.s; const g = new Game(seeded(8), { ...old, view: 'end' } as unknown as State);
    expect(g.s.view).toBe('report'); expect(g.term()).toHaveLength(o.s.cases.length); g.evening(); expect(g.s.day).toBe(TERM); expect(g.s.view).toBe('door'); expect(g.case.outcome).toBeUndefined();
  });
});

describe('the night', () => {
  it('costs nothing at first, then rent, dues of the guild, and a share of idle gold', () => {
    expect(dues(1, 50, 0, 1, false)).toMatchObject({ rent: 0, guild: 0, tax: 2 }); expect(dues(2, 9, 0, 1, false)).toEqual({ rent: 1, guild: 0, tax: 0, short: 0 });
    expect(dues(12, 100, 12, 3, false)).toEqual({ rent: 2, guild: 2, tax: 8, short: 0 }); expect(dues(400, 5, 0, 1, true)).toEqual({ rent: 8, guild: 1, tax: 0, short: 4 });
  });
  it('is chalked on the door when unpaid, and told in the street the third time', () => {
    const g = new Game(seeded(6)); const fame: number[] = [];
    while (g.s.day < 5) { if (g.s.view === 'morning') { fame.push(g.s.fame); expect(g.s.gold).toBe(0); g.evening(); } else { g.s.gold = 0; g.send(); } }
    expect(fame).toEqual([0, 0, 0, 0, -1]); expect(g.s.chalk).toBe(0);
  });
  it('keeps a rich doctor from drowning in gold', () => { for (let n = 1; n < 30; n++) expect(play(n, 40).s.gold).toBeLessThan(190); });
});

describe('the first lesson', () => {
  it('leads from the door to the morning without naming the cause', () => {
    const g = new Game(seeded(2)); const said: string[] = [], hear = (pick = 'index') => { const l = lesson(g, pick)!; said.push(l.say); return l.at; };
    expect(hear()).toContain('.ask'); g.ask('drink'); expect(hear()).toContain('go:books'); g.s.view = 'books'; expect(hear()).toContain('pick:A'); expect(hear('A')).toContain('open:A');
    g.s.view = 'liber'; expect(hear()).toContain('causae'); g.s.view = 'causae'; expect(hear()).toContain('go:pot'); g.s.view = 'pot'; expect(hear()).toContain('jar'); g.add('salt'); expect(hear()).toBeUndefined(); g.pour();
    brew(g, REMEDY[g.case.cause]); expect(hear()).toContain('go:bottle'); g.s.view = 'bottle'; expect(hear()).toContain('give'); g.give(); expect(hear()).toContain('evening'); g.evening(); expect(hear()).toBeUndefined();
    g.ask('look'); expect(lesson(g, 'A')).toBeUndefined(); for (const t of said) expect(t).not.toMatch(/bile|wine|phlegm|love|river/i);
  });
});

describe('texts', () => {
  it('are complete, and the two voices leave no marks', () => {
    for (const p of PEOPLE) for (const c of LIBRARY.A.causes) expect(p.clue[c as 'fire'].length).toBeGreaterThan(18);
    for (const c of CAUSES) { for (const q of QUESTIONS) expect(ANSWERS[c][q]).toHaveLength(2); expect(LETTER.cured[c]).toBeTruthy(); expect(LETTER.wrong[c]).toBeTruthy(); expect(SIGNS).toHaveProperty(c); }
    for (const l of Object.values(CLUES)) expect(l).toHaveLength(4); for (const b of Object.values(LAMENT)) expect(b.open).toHaveLength(6);
    for (let n = 1; n < 200; n++) { const g = new Game(seeded(n)); for (const book of BOOK_IDS) for (const cause of LIBRARY[book].causes) { Object.assign(g.case, { book, cause, back: 'cured', open: n % 6, clue: n % 4 }); for (const t of [g.cry(), ...g.lament(), ...QUESTIONS.map(q => g.answer(q))]) { expect(t).toBeTruthy(); expect(t).not.toMatch(/[[\]|]/); } } }
    expect(Object.keys(PRICE)).toEqual([...ITEMS]);
  });
});

describe('news in the city', () => {
  /** Plays, and looks at every morning and every evening. */
  const watch = (seed: number, days: number, see: (g: Game) => void) => {
    const g = new Game(seeded(seed)); let guard = 0;
    while (guard++ < 900 && g.s.day < days) {
      if (g.s.view === 'report') { g.evening(); continue; }
      if (g.s.view === 'morning') { see(g); for (const b of g.stall()) if (g.s.gold >= LIBRARY[b].price + 5) g.buyBook(b); g.evening(); see(g); continue; }
      brewFree(g, right(g)); g.give();
    }
    return g;
  };
  const brewFree = (g: Game, p: Pot) => { for (const k of ITEMS) { g.s.stock[k] = 9; for (let i = 0; i < (p[k] ?? 0); i++) g.add(k); } };
  it('begins on the sixth evening, comes every third or fourth, and nothing twice before everything once', () => {
    for (let n = 1; n < 40; n++) {
      const seen: [number, string][] = []; watch(n, 45, g => { if (g.s.view === 'morning' && g.s.omen) seen.push([g.s.day + 1, g.s.omen]); });
      expect(seen[0][0]).toBe(NEWS_FROM); seen.slice(1).forEach(([d], i) => expect([3, 4]).toContain(d - seen[i][0])); expect(new Set(seen.map(x => x[1])).size).toBe(NEWS_IDS.length);
    }
  });
  it('changes the evening as it said', () => {
    const count: Record<string, [number, number]> = {}; let spies = 0, geese = 0;
    for (let n = 1; n < 60; n++) watch(n, 45, g => {
      const e = g.s.event; if (g.s.view === 'morning') { if (g.shut) { geese++; const was = g.s.gold; expect(g.buy('salt')).toBe(false); expect(g.s.gold).toBe(was); } if (g.s.omen === 'rain') expect(g.price('garlic')).toBe(2); if (g.s.omen === 'fair') expect(g.price('honey')).toBe(1); return; }
      const c = g.letters(); if (e && NEWS[e].pool) { const t = (count[e] ??= [0, 0]); t[0] += c.filter(x => NEWS[e].pool!.includes(x.cause)).length; t[1] += c.length; for (const x of c) expect(LIBRARY[x.book].causes).toContain(x.cause); }
      if (e === 'fair') expect(c.length).toBe(callers(g.s.day, g.s.fame) + 1); if (e === 'inspector') { expect(c.filter(x => x.inspector)).toHaveLength(1); spies++; } if (e === 'barber') expect(c.every(x => x.rival && g.s.books.includes(x.book))).toBe(true);
    });
    console.log('callers from the news', count, 'inspectors', spies, 'geese', geese); for (const [a, b] of Object.values(count)) expect(a / b).toBeGreaterThan(.5); expect(geese).toBeGreaterThan(20);
  });
  it('opens the fair for one walk: the cards are true, the jar is full, and every stall is visited once', () => {
    for (let n = 1; n < 40; n++) {
      const g = new Game(seeded(n)); while (g.s.view !== 'morning') g.send(); g.s.omen = 'fair'; g.s.gold = 20; g.evening(); expect(g.s.view).toBe('fair');
      const name = g.s.fame, all = ITEMS.reduce((x, k) => x + g.s.stock[k], 0), go = (k: 'cards' | 'jar' | 'eel') => g.visit(k, c => c, i => i);
      expect(go('cards')).toBe(true); expect(g.s.heard).toContain(g.s.cases[g.s.from].cause); expect(go('cards')).toBe(false); expect(go('jar')).toBe(true); expect(ITEMS.reduce((x, k) => x + g.s.stock[k], 0)).toBe(all + 3); expect(go('eel')).toBe(true); expect(g.s.fame).toBe(name + 1); expect(g.s.gold).toBe(15);
      g.s.view = 'door'; expect(go('eel')).toBe(false);
    }
  });
  it('pays and punishes twice under the eyes of the barber, and frees the friend of the inspector from dues', () => {
    const g = new Game(seeded(2)); Object.assign(g.case, { rival: true, outcome: 'cured' }); expect(rewardOf(g.case)[1]).toBe(2); g.case.outcome = 'wrong'; expect(rewardOf(g.case)[1]).toBe(-2); g.case.outcome = 'sent'; expect(rewardOf(g.case)[1]).toBe(-1);
    const h = new Game(seeded(3)); h.s.guild = true; h.case.inspector = true; brew(h, REMEDY[h.case.cause]); h.give(); expect(h.s.bill!.guild).toBe(0); expect(h.s.freeUntil).toBe(7); expect(letter(h.s.cases[0])).toContain('inspector');
  });
});

describe('the wheel and the King', () => {
  const learned = () => { const g = new Game(seeded(4)); g.s.books = [...BOOK_IDS]; return g; };
  it('is a road through all seven signs, drawn as a star, and told by the notes', () => {
    expect([...ROAD].sort()).toEqual([...BOOK_IDS]); const at = (b: (typeof ROAD)[number]) => corner(b), d = (a: number[], b: number[]) => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]) / 10);
    const steps = ROAD.slice(1).map((b, i) => d(at(b), at(ROAD[i]))); expect(new Set(steps).size).toBe(1); expect(new Set(ROAD.map(b => at(b).join())).size).toBe(7);
    const next = ['head', 'teeth', 'belly', 'breath', 'bones', 'skin', 'heart']; ROAD.forEach((b, i) => expect(CLUE[b]).toContain(next[i]));
  });
  it('lets the stone home only by the right road', () => {
    const g = learned(); expect(g.lead('home')).toBe('stay'); expect(g.lead('A')).toBe('cold'); expect(g.lead('B')).toBe('on'); expect(g.lead('B')).toBe('stay'); expect(g.lead('A')).toBe('on'); expect(g.lead('G')).toBe('cold'); expect(g.s.path).toEqual([]); expect(g.s.wrong).toBe(2);
    for (const b of ROAD) expect(g.lead(b)).toBe('on'); expect(g.lead('home')).toBe('open'); expect(g.s.view).toBe('stone');
  });
  it('keeps the red notes until all books are there', () => { const g = new Game(seeded(4)); g.read('A'); expect(g.s.told).toEqual([]); const h = learned(); h.read('A'); h.read('A'); expect(h.s.told).toEqual(['A']); });
  it('counts more for the palace, and a good career more than a bad one', () => {
    const totals: number[] = []; for (let n = 1; n < 80; n++) { const g = play(n, 30), a = score(g); g.s.stone = true; const b = score(g); expect(b.total).toBeGreaterThan(a.total + 500); expect(b.total).toBe(b.rows.reduce((x, r) => x + r[2], 0)); totals.push(b.total); }
    totals.sort((a, b) => a - b); console.log('palace after thirty perfect evenings', totals[0], totals[40], totals[78]); const bad = new Game(seeded(9)); bad.s.fame = -5; expect(score(bad).title).toBe('a warning to others');
  });
});

describe('the apprentice\u2019s book', () => {
  it('explains every sign, and grows with the shelf', () => {
    const g = new Game(seeded(1)); for (const c of CAUSES) { expect(PLAIN[c]).toBeTruthy(); expect(tell(c)).toContain(PLAIN[c]); }
    expect(tell('willow-2')).toBe('willow bark, two measures'); expect(tell('vinegar-1')).toBe('vinegar, one measure'); expect(new Set(Object.values(PLAIN)).size).toBe(28);
    for (const books of [['A'], [...BOOK_IDS]] as const) { g.s.books = [...books]; CHAPTERS.forEach((_, i) => { const p = guidePage(g, i); expect(p.left + p.right).not.toMatch(/undefined|NaN|null/); }); }
    expect(guidePage(g, 2).right).toContain('fleas'); expect(letterPage(g).right).toContain(CITIES[0]);
  });
});

describe('my own book', () => {
  it('knows only what has come true', () => {
    const g = new Game(seeded(11)); expect(g.past()).toHaveLength(0); expect(g.proved()).toHaveLength(0);
    const cause = g.case.cause; brew(g, REMEDY[cause]); g.give(); expect(g.past()).toHaveLength(1); expect(g.proved().map(x => x.cause)).toEqual([cause]);
  });
});
