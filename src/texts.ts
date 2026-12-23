import type { Cause, Item, Question } from './game';

/** [first person|third person]: Marthe speaks for her son, all the others for themselves. */
export const voice = (s: string, third: boolean) => s.replace(/\[([^|\]]*)\|([^\]]*)\]/g, third ? '$2' : '$1');

export interface Person {
  id: string; name: string; note: string; third?: boolean; old?: boolean;
  cry: string; open: string; aside: string; close: string; clue: Record<Cause, string>;
}

// The book never says what the people say. Folk talk lives here, learned talk in BOOK.
export const PEOPLE: Person[] = [
  { id: 'marthe', name: 'Tomas', note: 'Tomas, son of the cooper. His mother speaks.', third: true,
    cry: 'Master, I beg you!', open: 'My son, my only son! There is a smith in his head, he says, and he hammers without pay.',
    aside: 'Greta next door said evil eye, the priest said sin, and I paid them both!', close: 'Save him, Master!',
    clue: { fire: 'He threw his porridge at the wall this morning, and called it bitter.',
      water: 'Each morning I must lift his head from the straw like a wet sack.',
      air: 'And he danced so finely at the wedding, what he can recall of it…',
      venus: 'He left his dinner again, and sits at the window that looks on the miller’s house.' } },
  { id: 'klaus', name: 'Klaus', note: 'Klaus, watchman at the East Gate.',
    cry: 'Are you the doctor?', open: 'Nineteen years I have watched that gate, and now the bell has moved inside my skull.',
    aside: 'The sergeant says I am lazy. The sergeant may say it to my halberd.', close: 'Make it stop ringing.',
    clue: { fire: 'My soup tastes of old copper, and yesterday I arrested a goat for its manner.',
      water: 'The mist sits on the moat all night, and by dawn it sits in me.',
      air: 'Someone gave the watch a cask on Saint Martin’s night. I am told that I sang.',
      venus: 'A baker’s girl passes at six with her basket. I have let in two armies of geese, looking.' } },
  { id: 'anselm', name: 'Brother Anselm', note: 'Brother Anselm, of the Grey Friars.',
    cry: 'Peace be with you, and quickly.', open: 'The whole choir is singing in my head, Master, and not one brother is in tune.',
    aside: 'I drink only what the Rule allows. The Rule is generous.', close: 'I shall pray for you, and also pay.',
    clue: { fire: 'At matins I struck Brother Paul with the psalter. A small psalter.',
      water: 'My cell lies under the cistern, and the wall weeps on my pillow.',
      air: 'We blessed the new vintage on Thursday. We blessed it barrel by barrel.',
      venus: 'There is a face in the painted window, and I have begun to pray only on that side.' } },
  { id: 'jost', name: 'Master Jost', note: 'Master Jost, who sells cloth.',
    cry: 'I have no time to be ill!', open: 'A cart full of iron pots goes round and round behind my eyes, and it is I who pay the toll!',
    aside: 'My wife says it is a judgement. My wife says that of everything.', close: 'Name your price. Then name a lower one.',
    clue: { fire: 'I dismissed three clerks before breakfast. Then I tasted the breakfast, and dismissed the cook.',
      water: 'My warehouse stands in the river to its knees, and I count the bales there at first light.',
      air: 'I closed a bargain at the Golden Boar. With whom, and for what, I hope to learn.',
      venus: 'I sold nine ells of blue silk for a smile, and forgot to ask for the rest.' } },
  { id: 'ilse', name: 'Lady Ilse', note: 'Lady Ilse, niece of the mayor. She came by the back door.',
    cry: 'Nobody must know I am here.', open: 'They have laced my head as tight as my gown, and nobody can find the knot.',
    aside: 'My aunt says I must marry before Lent, which cures everything.', close: 'Be quick, and be silent.',
    clue: { fire: 'I have slapped the lute master. He was playing well, which made it worse.',
      water: 'My chamber looks on the mill pond, and when it climbs, I cannot climb out of bed.',
      air: 'At my uncle’s table they fill the cup whenever one blinks, and I blink a great deal.',
      venus: 'The lute master has such hands. I have learned no tunes whatever.' } },
  { id: 'lutz', name: 'Lutz', note: 'Lutz, a student. Of what, he cannot say.',
    cry: 'Learned colleague!', open: 'Some devil is turning a mill in my head, and it grinds nothing but Latin.',
    aside: 'I swear to you, I have not touched a cup since Sunday.', close: 'I can pay. I have sold a book.',
    clue: { fire: 'Today I disputed with the rector, then with the porter, then with the door.',
      water: 'My room is under the bridge, and cheap. The fish say so too.',
      air: 'On Sunday we drank the health of Aristotle, and then of each of his works.',
      venus: 'I have written eighty verses to a window. The window is always shut.' } },
  { id: 'veit', name: 'Old Veit', note: 'Old Veit, the ferryman. Eighty winters, he says.', old: true,
    cry: 'Sit, sit, I will stand.', open: 'There is a plank loose in my skull, and at every step it knocks.',
    aside: 'Forty years I drank from the river, and I have buried all who warned me.', close: 'Mend it, if it is worth the nails.',
    clue: { fire: 'I put a passenger off in the middle of the river. He had said good morning.',
      water: 'When the river stands high, my head sinks low, and at dawn I cannot tell them apart.',
      air: 'The brewer pays his passage in kind, and on Friday he crossed eleven times.',
      venus: 'The widow from the far bank crosses each market day. Twice I have forgotten to row.' } },
  { id: 'ursel', name: 'Old Ursel', note: 'Old Ursel, of the Candle Lane. Great-grandmother.', old: true,
    cry: 'Bees, Master!', open: 'A whole hive behind my forehead, and the queen is angry.',
    aside: 'I have buried two husbands, and I fear nothing now but stairs.', close: 'Do not tell my daughters.',
    clue: { fire: 'My own cat will not sit with me. I told her why, and loudly.',
      water: 'I sleep by the cellar door, to keep the damp from the others, and I rise like a drowned hen.',
      air: 'My elder wine had to be tasted before it was given away. It was never given away.',
      venus: 'Peter the carver winked at me in church. There has been salt in the milk ever since.' } },
];

export const ASK: Record<Question, { ask: string; note: string }> = {
  drink: { ask: 'What [do you|does he] eat and drink?', note: 'Table.' },
  sleep: { ask: 'How [do you|does he] sleep?', note: 'Sleep.' },
  look: { ask: 'Whom [do you|does he] look upon?', note: 'Eyes.' },
  quarrel: { ask: '[Have you|Has he] quarrelled with anyone?', note: 'Quarrels.' },
};

export const ANSWERS: Record<Cause, Record<Question, string[]>> = {
  fire: {
    drink: ['“What there is, and all of it tastes of gall.”', '“Nothing sweet. Even honey is bitter to [me|him].”'],
    sleep: ['“Badly. [I wake|He wakes] hot, with both fists closed.”', '“Hardly. The blanket burns [me|him].”'],
    look: ['“Upon fools. The city is full of them.”', '“Upon nobody who would look back twice.”'],
    quarrel: ['“The neighbour, the priest, and a dog. The dog began it.”', '“Only with those who spoke.”'] },
  water: {
    drink: ['“Broth and bread. It lies in [me|him] like wet wool.”', '“Little. The cold takes the hunger away.”'],
    sleep: ['“Long, and [I rise|he rises] heavier than [I|he] lay down.”', '“Like a stone in a well. The mornings are worst.”'],
    look: ['“Upon nobody. [My|His] eyes are too heavy to lift.”', '“At the fire, mostly. [I|He] cannot get warm.”'],
    quarrel: ['“No. One would have to stand up for it.”', '“With the damp. The damp is winning.”'] },
  air: {
    drink: ['“Water! Three pitchers, and [I want|he wants] the fourth.”', '“Water, by the bucket. Before that, a cup. Perhaps two.”'],
    sleep: ['“Like the dead, until noon, and in [my|his] boots.”', '“Where [I fall|he falls].”'],
    look: ['“At two of everybody, for a while.”', '“Nobody that [I|he] can remember.”'],
    quarrel: ['“So [I am|he is] told. [I|He] would like to hear how it ended.”', '“There is a tooth in [my|his] pocket. It is not [mine|his].”'] },
  venus: {
    drink: ['“Nothing. The spoon goes up, and comes down full.”', '“A crust, when [I am|he is] reminded of it.”'],
    sleep: ['“Little. [I speak|He speaks] in the dark, always the same name.”', '“[I do|He does] not. The ceiling is very interesting.”'],
    look: ['“Upon nobody! Why do you ask? Who told you?”', '“Nobody. [My|His] ears are red? It is the lantern.”'],
    quarrel: ['“With nobody. [I agree|He agrees] with all, and [hear|hears] none.”', '“With a mirror, this morning.”'] },
};

export const ITEM: Record<Item, { name: string; smell: string }> = {
  honey: { name: 'honey', smell: 'It turns slow and golden, and smells of August.' },
  snow: { name: 'snow water', smell: 'It falls still, and smells of a cold morning.' },
  willow: { name: 'willow bark', smell: 'It darkens, and smells of a wet forest.' },
  vinegar: { name: 'vinegar', smell: 'It spits. The raven sneezes.' },
  garlic: { name: 'garlic', smell: 'It smells of garlic. So do you, now.' },
  pepper: { name: 'pepper', smell: 'It bites the air. Your eyes water behind the glass.' },
  thyme: { name: 'thyme', smell: 'It smells of hills, and of somebody’s shawl.' },
  salt: { name: 'salt', smell: 'It sinks without a word.' },
};
export const POT = { empty: 'The water is hot, and knows nothing yet.',
  ring: 'It falls quiet. A thin ring floats upon it, as the book likes it.',
  salted: 'The ring holds, and tastes of the sea.', full: 'It climbs the rim, and looks at you.' };

/** What the raven brings in the morning. */
export const LETTER = {
  cured: { fire: ['{n} slept like a child, and has begged pardon of a dog.'], water: ['{n} rose with the sun, and hung the pillow out to dry.'],
    air: ['{n} is well, recalls everything, and wishes it were otherwise.'], venus: ['{n} ate two dinners, and asked what day it was.'] } as Record<Cause, string[]>,
  wrong: { fire: '{n} is cold as a fish, and speaks only of winter. The head is no better.',
    water: 'Nobody will sit near {n}. The head is no better, and now it is lonely.',
    air: '{n} slept a day and a night, woke, and the head was still there.',
    venus: '{n} has fallen in love with the bottle. The head is no better.' } as Record<Cause, string>,
  weak: '{n} is half cured. The left side sends its thanks.',
  dry: '{n} has a clear head and a faint heart, and had to be carried home.',
  mud: '{n} turned green, then blue, and wants the money back.',
  sent: '{n} went to the barber, and was bled. They say you were honest, at least.',
};

export const RANK: [number, string][] = [[-99, 'a danger to the public'], [-1, 'nobody in particular'], [2, 'spoken of in two streets'],
  [4, 'a name in the market'], [7, 'the doctor of this city']];

export const HEART = ['The ink is warm here. You take your finger away.', 'No letter. But there was one: the parchment is scraped.',
  'Something turns, very small, like a key in another house.'];
