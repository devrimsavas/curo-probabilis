/** The learned books. Everything a chapter teaches is here: causes, remedies, and what the pages say. */
export const ITEMS = ['honey', 'snow', 'willow', 'vinegar', 'garlic', 'pepper', 'thyme', 'salt'] as const;
export type Item = (typeof ITEMS)[number];
export type Pot = Partial<Record<Item, number>>;
export const BOOK_IDS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'] as const;
export type BookId = (typeof BOOK_IDS)[number];
export const CAUSES = ['fire', 'water', 'air', 'venus', 'worm', 'cold', 'rage', 'blood', 'smoke', 'script', 'moon', 'envy',
  'word', 'dust', 'fright', 'frog', 'empty', 'eel', 'wind', 'worry', 'idle', 'load', 'dance', 'storm', 'wool', 'lie', 'flea', 'scorch'] as const;
export type Cause = (typeof CAUSES)[number];

/** Every pair of things is used once, and in the lost books every three, so a brew never belongs to two causes. The aged need one salt more. */
export const REMEDY: Record<Cause, Pot> = {
  fire: { willow: 2, vinegar: 1 }, water: { garlic: 3, pepper: 1 }, air: { honey: 1, snow: 4 }, venus: { honey: 2, thyme: 3 },
  worm: { garlic: 4, vinegar: 2 }, cold: { honey: 2, pepper: 2 }, rage: { willow: 3, thyme: 2 }, blood: { snow: 3, vinegar: 1 },
  smoke: { snow: 3, thyme: 1 }, script: { snow: 2, pepper: 1 }, moon: { garlic: 2, thyme: 2 }, envy: { honey: 1, vinegar: 3 },
  word: { honey: 2, snow: 1, thyme: 1 }, dust: { honey: 1, snow: 2, vinegar: 1 }, fright: { honey: 1, willow: 2, thyme: 1 }, frog: { vinegar: 1, garlic: 2, pepper: 1 },
  empty: { honey: 2, garlic: 1, thyme: 1 }, eel: { snow: 1, vinegar: 2, pepper: 1 }, wind: { garlic: 1, pepper: 1, thyme: 2 }, worry: { snow: 1, willow: 2, thyme: 1 },
  idle: { honey: 1, willow: 1, pepper: 2 }, load: { honey: 1, willow: 3, garlic: 1 }, dance: { snow: 3, willow: 1, vinegar: 1 }, storm: { willow: 1, garlic: 2, pepper: 1 },
  wool: { honey: 1, snow: 2, garlic: 1 }, lie: { honey: 1, vinegar: 2, pepper: 1 }, flea: { vinegar: 1, garlic: 3, thyme: 1 }, scorch: { snow: 3, vinegar: 1, thyme: 1 },
};

export interface Tome {
  title: string; sub: string; price: number;
  /** The evening from which the bookseller has it. The lost books come to light one by one. */
  found: number; part: string; emblem: string; alt: string; liber: string; causes: Cause[];
  /** The first paragraph loses its first letter to the painted initial. */
  initial: string; pages: string[]; hand: string;
}
export const LIBRARY: Record<BookId, Tome> = {
  A: { title: 'De Dolore Capitis', sub: 'of the Pains of the Head, and whence they rise', price: 0, found: 0, part: 'The head is no better.', emblem: 'emblem',
    alt: 'A crowned serpent biting its tail around a head with three cells', liber: 'Liber Primus', causes: ['fire', 'water', 'air', 'venus'], initial: 'T',
    pages: ['he vulgar man saith only, <i>caput dolet,</i> and holdeth it. But the head is a chamber above a kitchen, and whatsoever is cooked below riseth into it as smoke.',
      'Three cells hath the head: <b class="red">F</b> for fancies, <b class="red">R</b> for reason, <b class="red">M</b> for memory. Where the smoke lodgeth, there it acheth.',
      'Ask therefore not <i>how</i> it acheth, for they will tell thee marvels. Ask what he eateth, how he sleepeth, and <i>whom he looketh upon.</i>',
      '<span class="red">¶</span> He that is hot shall be cooled. He that is wet shall be dried. He that is foolish shall be charged double.'],
    hand: 'I gave the vinegar to a lover once.<br>He wrote verses for a month. All of them bad.' },
  C: { title: 'De Dentibus', sub: 'of the Teeth, and of what dwelleth in them', price: 14, found: 0, part: 'The tooth is no better.', emblem: 'emblem-c',
    alt: 'A crowned tooth, and a green worm looking out of it', liber: 'Liber Tertius', causes: ['worm', 'cold', 'rage', 'blood'], initial: 'M',
    pages: ['an hath two and thirty teeth, and woman the same, whatever Aristotle saith, who had two wives and never looked.',
      'The barber draweth the tooth and thinketh that he draweth the pain. But the pain is a <i>tenant.</i> Pull down the house, and he moveth next door.',
      'Enquire therefore after his hours. The worm walketh by night. The frost biteth him that talketh. The grinder knoweth not that he grindeth, <i>and will deny it.</i>',
      '<span class="red">¶</span> Hold not thy finger between the teeth of any man, be he never so grateful.'],
    hand: 'they lie, you know. not out of malice.<br>believe the answers before the lament.' },
  B: { title: 'De Oculis', sub: 'of the Eyes, and of what they should not see', price: 18, found: 0, part: 'The eyes are no better.', emblem: 'emblem-b',
    alt: 'An open eye in a wheel of flames, weeping into a golden cup', liber: 'Liber Secundus', causes: ['smoke', 'script', 'moon', 'envy'], initial: 'T',
    pages: ['he eye is a window, and like every window it is dirty on the side that one cannot reach. Out of it goeth a fine spirit, which toucheth things and bringeth back their shapes.',
      'If the spirit be choked, he weepeth. If it be spent, he seeth near things swim. If it wander by night, it bringeth home <i>what was not there.</i>',
      'Ask what he looketh upon, and for how long, <i>and to whom it belongeth.</i>',
      '<span class="red">¶</span> Nobody ever confesseth the fourth cause. They confess it of their neighbour.'],
    hand: 'the stone was in his eye, he said, the red one.<br>I looked for three years. it was a figure of speech.' },
  D: { title: 'De Pectore', sub: 'of the Breast, and of what is locked in it', price: 22, found: 8, part: 'The breath is no better.', emblem: 'emblem-d',
    alt: 'A crowned bird sitting in a cage of ribs', liber: 'Liber Quartus', causes: ['word', 'dust', 'fright', 'frog'], initial: 'T',
    pages: ['he breast is a cage of four and twenty bars, and the breath is the bird therein. It goeth out in the morning, and at night it cometh home. One day it doth not.',
      'If the bird be dusty, it cougheth. If it be startled, it beateth upon the bars. If it hath somewhat to say and may not, it <i>sitteth upon the heart.</i>',
      'Ask therefore whom he looketh upon, and what he hath drunk, <i>and from which pond.</i>',
      '<span class="red">¶</span> Of the heart itself this book saith nothing. There was a chapter. It hath been cut out, and with a good knife.'],
    hand: 'it was my knife.<br>nobody should find the heart by reading.' },
  E: { title: 'De Ventre', sub: 'of the Belly, which is the inner Cauldron', price: 26, found: 12, part: 'The belly is no better.', emblem: 'emblem-e',
    alt: 'A crowned cauldron with a face, a spoon and a fork crossed behind it', liber: 'Liber Quintus', causes: ['empty', 'eel', 'wind', 'worry'], initial: 'N',
    pages: ['ature hath given to every man a cauldron, and to no man a lid. Whatsoever he throweth in, it cooketh, be it goose, or grief, <i>or a button.</i>',
      'If there be nothing in it, it cooketh itself. If the meat be not dead, it goeth for a walk. If the fire be numbers, it burneth all night and <i>nothing groweth done.</i>',
      'Lay thine ear upon it and listen. It is the only part of him that cannot lie.',
      '<span class="red">¶</span> He that saith “I have eaten” before he is asked, hath not.'],
    hand: 'seven books, seven corners.<br>I counted them on the wheel, when it was too late.' },
  F: { title: 'De Ossibus', sub: 'of Bones, and of the Hinges between them', price: 30, found: 17, part: 'The bones are no better.', emblem: 'emblem-f',
    alt: 'A crowned skeleton, dancing', liber: 'Liber Sextus', causes: ['idle', 'load', 'dance', 'storm'], initial: 'W',
    pages: ['ithin every man there is another, who is thinner, and smileth. He carrieth thee all thy life, and at the end <i>thou must carry him.</i>',
      'A hinge that never moveth will set. A hinge that ever moveth will wear. And some there be that carry what is not theirs, and wonder at the weight.',
      'Certain bones hear the weather before it speaketh. <i>Such a knee is worth more than an almanac,</i> and should not be healed without asking the harvest.',
      '<span class="red">¶</span> Let the bill be paid before he can walk.'],
    hand: 'the stone is not made. it is led.<br>from sign to sign, and never twice by one road.' },
  G: { title: 'De Cute', sub: 'of the Skin, wherein everything cometh to light', price: 35, found: 23, part: 'The skin is no better.', emblem: 'emblem-g',
    alt: 'An open hand with red spots, and a crowned flea upon the finger', liber: 'Liber Ultimus', causes: ['wool', 'lie', 'flea', 'scorch'], initial: 'T',
    pages: ['he skin is the last page of a man, and he hath written it himself. What the tongue concealeth, the neck <i>publisheth in red.</i>',
      'Some itch from without, for the shirt is holy or the guests are small. Some burn, having slept where the sun could see them. And one there is that itcheth <i>from within,</i> and hath an answer for everything.',
      'Count the spots. Ask a question. <i>Count them again.</i>',
      '<span class="red">¶</span> Here endeth the seventh book. He that hath all seven hath read everything except the wheel.'],
    hand: 'if you hold this one, you hold them all.<br>go home. or touch the heart.' },
};

export const CAUSAE: Record<Cause, [name: string, text: string]> = {
  fire: ['Ex Bile Flava.', 'The yellow bile boileth over. Os amarum, a bitter mouth; he is hot of brow and quick to quarrel, <i>etiam cum cane.</i>'],
  water: ['Ex Phlegmate.', 'A cold slime sitteth in the skull. The head is heavy at dawn, and worse where the air is damp or the river high.'],
  air: ['Ex Vapore Vini.', 'Fumes climb from the belly. He drinketh the well dry, and remembereth little, and that little he denieth.'],
  venus: ['Ex Phantasmate Amantium.', 'A face hath entered by the eye and will not leave. He sigheth, he eateth not; <i>pulsus saltat</i> when a certain name is spoken.'],
  worm: ['Ex Verme Dentario.', 'A worm sitteth in the root. By day he sleepeth. At midnight he riseth and <i>changeth his lodging,</i> and he loveth sweet things.'],
  cold: ['Ex Frigore Intrante.', 'Cold hath entered by an open mouth. So suffer singers, preachers, and all that talk upon bridges. Warm things comfort it.'],
  rage: ['Ex Ira Devorata.', 'He hath swallowed an anger and cheweth on it asleep. The jaw is weary at dawn; <i>and he smileth too much.</i>'],
  blood: ['Ex Sanguine Pleno.', 'Feasting hath thickened the blood. The cheek is round and hot, and it beateth like a drum when he lieth down.'],
  smoke: ['Ex Fumo.', 'Smoke hath choked the window. He weepeth without sorrow, and sitteth ever nearest to the fire.'],
  script: ['Ex Litteris Minutis.', 'Small things, looked at long and by candle, have spent the spirit. The near swimmeth, the far is clear.'],
  moon: ['Ex Luna.', 'The moon hath shone into him. He seeth double at dusk, and walketh by night, and boweth <i>arboribus.</i>'],
  envy: ['Ex Invidia.', 'The eye hath gone sideways to another man’s goods, and stayed there. It turneth yellow, and worst in good company.'],
  word: ['Ex Verbo Retento.', 'A word would out, and he hath locked the door upon it. He sigheth, and beginneth, and speaketh <i>of the weather.</i>'],
  dust: ['Ex Pulvere.', 'He hath breathed his trade: flour, feathers, or old paper. He cougheth by day at his work, and <i>on holy days not at all.</i>'],
  fright: ['Ex Pavore.', 'A fright leapt in, and hath not leapt out. The heart runneth while he sitteth. He looketh <i>behind the door,</i> and then again.'],
  frog: ['Ex Rana.', 'He hath drunk of standing water in the dark. Something sitteth in the pipe, and <i>answereth,</i> chiefly before rain.'],
  empty: ['Ex Vacuo.', 'There is nothing in it, and it eateth the walls. He will say that he hath dined. <i>He looketh at thy bread.</i>'],
  eel: ['Ex Anguilla Viva.', 'He swallowed in haste a thing not wholly dead. It turneth about at night, and it goeth <i>toward the river.</i>'],
  wind: ['Ex Vento Incluso.', 'A wind is shut in without a window. Beans were there, and cabbage. It speaketh in church, <i>in the quiet part.</i>'],
  worry: ['Ex Numeris.', 'He counteth by night, and the sum is never the same. The belly is tied in a knot, <i>and it is tighter on rent day.</i>'],
  idle: ['Ex Otio.', 'The hinge hath not been moved, and is set like glue. He sitteth, and he hath sat, <i>and he riseth in three parts.</i>'],
  load: ['Ex Onere Alieno.', 'He carrieth what belongeth to others: their sacks, their children, their Mondays. <i>He cannot say no.</i> It is a small word, and heavy.'],
  dance: ['Ex Saltatione.', 'The feast is over, and the leg knoweth it not. It twitcheth to every drum, and <i>the shoes are worn through.</i>'],
  storm: ['Ex Tempestate Ventura.', 'The bone heareth the storm a day before the ear. In fair weather he leapeth; <i>and the neighbours take in their washing when he sitteth down.</i>'],
  wool: ['Ex Lana Nova.', 'The shirt is new, or holy, or was a gift. He itcheth where it toucheth, and <i>nowhere else,</i> and he is too polite to take it off.'],
  lie: ['Ex Mendacio.', 'He hath told an untruth, and it cometh out at the neck. <i>For every question one spot more.</i> He is well dressed about the collar.'],
  flea: ['Ex Hospitibus Parvis.', 'He hath small guests, and they dine at night. They came with a dog, or an inn, or a cousin. <i>He sitteth never still.</i>'],
  scorch: ['Ex Sole.', 'He slept at noon where the sun could see him. He is red on one side only, <i>and cometh off in leaves,</i> like an onion.'],
};
export const HOW: Record<Cause, string> = {
  fire: 'cold, before noon', water: 'hot, by the fire', air: 'slowly, in the dark', venus: 'warm, and alone',
  worm: 'gargled, at midnight', cold: 'hot, held in the cheek', rage: 'warm, at bedtime', blood: 'cold, after supper',
  smoke: 'cold, upon a cloth', script: 'in drops, by daylight', moon: 'at new moon', envy: 'all at once',
  word: 'warm, before speaking', dust: 'cold, with the window open', fright: 'warm, sitting down', frog: 'hot, all at once',
  empty: 'after bread', eel: 'sharp, upon one leg', wind: 'hot, out of doors', worry: 'cool, without counting',
  idle: 'hot, then walk', load: 'warm, lying down', dance: 'cold, about the ankle', storm: 'hot, before the thunder',
  wool: 'cool, without the shirt', lie: 'sharp, before witnesses', flea: 'rubbed in, and the dog too', scorch: 'cold, with a feather',
};

/** Two remedies in one cauldron, for a caller with two pains. */
export const both = (a: Cause, b: Cause): Pot => { const p: Pot = { ...REMEDY[a] }; for (const k of ITEMS) if (REMEDY[b][k]) p[k] = (p[k] ?? 0) + REMEDY[b][k]!; return p; };
const key = (p: Pot) => ITEMS.map(k => p[k] ?? 0).join('');
const size = (p: Pot) => ITEMS.reduce((n, k) => n + (p[k] ?? 0), 0);
export const bookOf = (c: Cause) => BOOK_IDS.find(b => LIBRARY[b].causes.includes(c))!;
/** The pairs of pains that may come together: from two books, small enough for the cauldron, and no brew that means anything else. */
export const PAIRS: [Cause, Cause][] = (() => {
  const all = CAUSES.flatMap((a, i) => CAUSES.slice(i + 1).filter(b => bookOf(a) !== bookOf(b) && size(both(a, b)) <= 9).map(b => [a, b] as [Cause, Cause])), count = new Map<string, number>();
  for (const c of CAUSES) count.set(key(REMEDY[c]), 2);
  for (const [a, b] of all) { const k = key(both(a, b)); count.set(k, (count.get(k) ?? 0) + 1); }
  return all.filter(([a, b]) => count.get(key(both(a, b))) === 1);
})();
