/** The learned books. Everything a chapter teaches is here: causes, remedies, and what the pages say. */
export const ITEMS = ['honey', 'snow', 'willow', 'vinegar', 'garlic', 'pepper', 'thyme', 'salt'] as const;
export type Item = (typeof ITEMS)[number];
export type Pot = Partial<Record<Item, number>>;
export const BOOK_IDS = ['A', 'B', 'C'] as const;
export type BookId = (typeof BOOK_IDS)[number];
export const CAUSES = ['fire', 'water', 'air', 'venus', 'worm', 'cold', 'rage', 'blood', 'smoke', 'script', 'moon', 'envy'] as const;
export type Cause = (typeof CAUSES)[number];

/** Every pair of things is used once, so a brew never belongs to two causes. The aged need one salt more. */
export const REMEDY: Record<Cause, Pot> = {
  fire: { willow: 2, vinegar: 1 }, water: { garlic: 3, pepper: 1 }, air: { honey: 1, snow: 4 }, venus: { honey: 2, thyme: 3 },
  worm: { garlic: 4, vinegar: 2 }, cold: { honey: 2, pepper: 2 }, rage: { willow: 3, thyme: 2 }, blood: { snow: 3, vinegar: 1 },
  smoke: { snow: 3, thyme: 1 }, script: { snow: 2, pepper: 1 }, moon: { garlic: 2, thyme: 2 }, envy: { honey: 1, vinegar: 3 },
};

export interface Tome {
  title: string; sub: string; price: number; part: string; emblem: string; alt: string; liber: string; causes: Cause[];
  /** The first paragraph loses its first letter to the painted initial. */
  initial: string; pages: string[]; hand: string;
}
export const LIBRARY: Record<BookId, Tome> = {
  A: { title: 'De Dolore Capitis', sub: 'of the Pains of the Head, and whence they rise', price: 0, part: 'The head is no better.', emblem: 'emblem',
    alt: 'A crowned serpent biting its tail around a head with three cells', liber: 'Liber Primus', causes: ['fire', 'water', 'air', 'venus'], initial: 'T',
    pages: ['he vulgar man saith only, <i>caput dolet,</i> and holdeth it. But the head is a chamber above a kitchen, and whatsoever is cooked below riseth into it as smoke.',
      'Three cells hath the head: <b class="red">F</b> for fancies, <b class="red">R</b> for reason, <b class="red">M</b> for memory. Where the smoke lodgeth, there it acheth.',
      'Ask therefore not <i>how</i> it acheth, for they will tell thee marvels. Ask what he eateth, how he sleepeth, and <i>whom he looketh upon.</i>',
      '<span class="red">¶</span> He that is hot shall be cooled. He that is wet shall be dried. He that is foolish shall be charged double.'],
    hand: 'I gave the vinegar to a lover once.<br>He wrote verses for a month. All of them bad.' },
  C: { title: 'De Dentibus', sub: 'of the Teeth, and of what dwelleth in them', price: 14, part: 'The tooth is no better.', emblem: 'emblem-c',
    alt: 'A crowned tooth, and a green worm looking out of it', liber: 'Liber Tertius', causes: ['worm', 'cold', 'rage', 'blood'], initial: 'M',
    pages: ['an hath two and thirty teeth, and woman the same, whatever Aristotle saith, who had two wives and never looked.',
      'The barber draweth the tooth and thinketh that he draweth the pain. But the pain is a <i>tenant.</i> Pull down the house, and he moveth next door.',
      'Enquire therefore after his hours. The worm walketh by night. The frost biteth him that talketh. The grinder knoweth not that he grindeth, <i>and will deny it.</i>',
      '<span class="red">¶</span> Hold not thy finger between the teeth of any man, be he never so grateful.'],
    hand: 'they lie, you know. not out of malice.<br>believe the answers before the lament.' },
  B: { title: 'De Oculis', sub: 'of the Eyes, and of what they should not see', price: 24, part: 'The eyes are no better.', emblem: 'emblem-b',
    alt: 'An open eye in a wheel of flames, weeping into a golden cup', liber: 'Liber Secundus', causes: ['smoke', 'script', 'moon', 'envy'], initial: 'T',
    pages: ['he eye is a window, and like every window it is dirty on the side that one cannot reach. Out of it goeth a fine spirit, which toucheth things and bringeth back their shapes.',
      'If the spirit be choked, he weepeth. If it be spent, he seeth near things swim. If it wander by night, it bringeth home <i>what was not there.</i>',
      'Ask what he looketh upon, and for how long, <i>and to whom it belongeth.</i>',
      '<span class="red">¶</span> Nobody ever confesseth the fourth cause. They confess it of their neighbour.'],
    hand: 'the stone was in his eye, he said, the red one.<br>I looked for three years. it was a figure of speech.' },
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
};
export const HOW: Record<Cause, string> = {
  fire: 'cold, before noon', water: 'hot, by the fire', air: 'slowly, in the dark', venus: 'warm, and alone',
  worm: 'gargled, at midnight', cold: 'hot, held in the cheek', rage: 'warm, at bedtime', blood: 'cold, after supper',
  smoke: 'cold, upon a cloth', script: 'in drops, by daylight', moon: 'at new moon', envy: 'all at once',
};
