import type { Question } from './game';
import type { BookId, Cause, Item } from './library';

/** [first person|third person]: Marthe speaks for her son, all the others for themselves. */
export const voice = (s: string, third: boolean) => s.replace(/\[([^|\]]*)\|([^\]]*)\]/g, third ? '$2' : '$1');

export type HeadCause = 'fire' | 'water' | 'air' | 'venus';
export interface Person {
  id: string; name: string; note: string; third?: boolean; old?: boolean;
  cry: string; open: string; aside: string; close: string; clue: Record<HeadCause, string>;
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
  { id: 'hanne', name: 'Hanne', note: 'Hanne, the baker’s wife. There is flour on everything.',
    cry: 'Quick, the oven is on!', open: 'There is dough in my head, Master, and it is rising.',
    aside: 'My husband says I should sit down. He has never said who would stand.', close: 'And do not say it is the flour.',
    clue: { fire: 'I threw a loaf at the miller. It was yesterday’s loaf, so it hurt.',
      water: 'We sleep over the well, and at four in the morning I cannot find my own feet.',
      air: 'The brewer and I exchanged yeast, and then we exchanged the rest.',
      venus: 'The new apprentice whistles. I have burned three batches, listening.' } },
  { id: 'hans', name: 'Master Hans', note: 'Master Hans, the headsman. He wiped his feet.',
    cry: 'Do not be afraid. I am the patient.', open: 'It is my own head this time, and it sits very badly.',
    aside: 'People are never quite themselves with me.', close: 'Take your time. I cannot bear to see anyone hurried.',
    clue: { fire: 'I shouted at a customer. He had done nothing. Well, he had, but not to me.',
      water: 'I live under the tower, where it drips, and I wake as heavy as the block.',
      air: 'They always offer me the last cup, and it would be rude to refuse. There were four on Tuesday.',
      venus: 'A widow thanked me. Nobody ever thanks me. I have sharpened nothing since.' } },
  { id: 'gregor', name: 'Gregor', note: 'Gregor, the gravedigger. He has brought the spade in.',
    cry: 'No hurry. I am used to waiting.', open: 'Somebody is digging in my head, Master, and he is not even good at it.',
    aside: 'My people never complain, so I do not know how it is done.', close: 'If it does not help, we shall meet again anyway.',
    clue: { fire: 'I told a mourner to be quiet. Then I told the priest.',
      water: 'The lower rows are full of water this month, and by morning so am I.',
      air: 'After every funeral there is a feast. This week there were five.',
      venus: 'Someone leaves violets on the wrong grave, every evening at six. I have begun to comb my hair.' } },
  { id: 'mira', name: 'Mira', note: 'Mira, who plays the lute at the Golden Boar.',
    cry: 'A song for a cure?', open: 'There is a drum in my head, and he does not know the tune.',
    aside: 'I travel with a bear. The bear is well.', close: 'I can pay in coin, or in verses.',
    clue: { fire: 'A man asked for the same song again. He is wearing the lute now. This is the other lute.',
      water: 'We sleep under the wagon, in the meadow by the river, and I wake up hoarse and heavy.',
      air: 'They throw coins, and they send up cups. I am polite to both.',
      venus: 'I have only sad songs now, and all of them are about one miller.' } },
  { id: 'agathe', name: 'Sister Agathe', note: 'Sister Agathe, who keeps the convent garden.',
    cry: 'I have leave until vespers.', open: 'There are a hundred small bells in my head, and I have confessed every one.',
    aside: 'Mother Superior says it is pride. She says it rather proudly.', close: 'Heaven will reward you. I have also brought money.',
    clue: { fire: 'I said a word to the goat. The goat has told the others.',
      water: 'We sing at three in the crypt, and the crypt is wet to the ankle.',
      air: 'I keep the key to the church wine. One must make sure that it has not turned.',
      venus: 'The man who brings the firewood has grey eyes. I asked for more firewood. It is June.' } },
  { id: 'balthasar', name: 'Balthasar', note: 'Balthasar, the rat-catcher. Something moved in the sack.',
    cry: 'Do not mind the sack.', open: 'They are running in my head, Master, round and round, and I have no trap so small.',
    aside: 'I was paid for this street, and not for the next. Remember that.', close: 'Shall I look into your cellar while I am here?',
    clue: { fire: 'This morning I called a rat a name, and then I called the mayor the same.',
      water: 'Four nights in the drains, and I carry my head home like a wet hat.',
      air: 'The innkeeper pays in beer, and he had a great many rats.',
      venus: 'I let one go, because it had her eyes.' } },
  { id: 'walpurga', name: 'Walpurga', note: 'Walpurga, who brews behind the church.',
    cry: 'Which of you is the doctor? The bird?', open: 'There is a barrel rolling in my head, from one ear to the other, and it is full.',
    aside: 'I taste every barrel. It is my duty to the city.', close: 'Cure me, and you shall never drink water again.',
    clue: { fire: 'I put two guests out by the window. The door was nearer, but I was angry.',
      water: 'My cellar is cold and wet, as a cellar should be, and I was in it until dawn.',
      air: 'There were nine barrels to taste on Friday, and I believe the last one was a chair.',
      venus: 'The bell ringer looked at me on Sunday. There have been hops in the porridge since.' } },
  { id: 'kunz', name: 'Old Kunz', note: 'Old Kunz, who rings the bells. One must shout.', old: true,
    cry: 'WHAT?', open: 'It is so quiet in my head, Master, that I can hear it hurt.',
    aside: 'Seventy years I have hung on that rope. The rope is new.', close: 'WHAT DO I OWE YOU?',
    clue: { fire: 'I rang for vespers at noon, out of spite.',
      water: 'The tower has no windows left, and the fog comes up to sleep with me.',
      air: 'They send me up a jug, so that I shall not come down. It works.',
      venus: 'From the tower one sees into the brewer’s yard. I rang eleven at nine.' } },
];

/** Laments for the other books: anybody may speak them, so they are written in both voices. */
export const LAMENT: Record<Exclude<BookId, 'A'>, { cry: string[]; open: string[] }> = {
  C: { cry: ['Mmmf! Mashter!', 'Do not touch it!', 'It is a tooth, Master!', 'Do not make me laugh.'],
    open: ['There is a church bell in [my|his] jaw, and somebody rings it at every meal.', 'A carpenter has moved into [my|his] cheek, and he works at all hours.',
      '[My|His] teeth are no longer speaking to one another.', 'One of them hurts, Master, and [I|he] cannot say which. They all deny it.',
      '[I have|He has] a hot coal where there used to be a very polite tooth.', 'Somebody is sawing in [my|his] mouth, and he has never learned it.'] },
  B: { cry: ['Is somebody there?', 'Are you the doctor, or the door?', 'Put out that candle!', 'Speak, so that I can see you.'],
    open: ['Somebody has put sand into the world, and all of it is in [my|his] eyes.', 'The candles have grown beards, Master, and the faces have lost theirs.',
      'There is a fly before [my|his] eyes, and it has been there since Monday.', '[I|He] greeted a coat on a hook this morning, and it did not answer.',
      'The street swims, Master, and [I|he] cannot.', 'There is a curtain before everything, and [I|he] cannot find the cord.'] },
};
export const CLUES: Record<Exclude<Cause, HeadCause>, string[]> = {
  worm: ['On Monday it was on the left, and today it is on the right.', 'By day it is a lamb. At midnight it gets up.',
    '[I|He] gave it a little honey, and it asked for more.', 'The barber drew one. The pain simply moved next door.'],
  cold: ['[I|He] sang at three funerals this week, and every one of them was windy.', '[I|He] told a long story on the bridge, in the snow. It was a good story.',
    '[I breathe|He breathes] in, and it jumps. [I breathe|He breathes] out, and it thinks about it.', '[I|He] laughed all the way home from the fair, against the wind.'],
  rage: ['The landlord has raised the rent. [I|He] said thank you.', 'In the morning [my|his] jaw is more tired than [my|his] legs.',
    'The family says there is a mill in the bedroom.', '[My|His] brother got the house. [I|He] wished him joy of it.'],
  blood: ['It was only a christening. There were eleven dishes.', 'The cheek is so round that [my|his] own dog barked at it.',
    'It goes boom, boom, with the heart, and after supper it dances.', 'We slaughtered on Thursday, and nothing may be wasted.'],
  smoke: ['There is a stork in the chimney, and we are fond of the stork.', '[I weep|He weeps] from breakfast on, and nobody has died.',
    'We are smoking hams this week, and some of the family.', '[I sit|He sits] nearest to the hearth. It is the best place, they say, and they cough.'],
  script: ['The almanac was written by ants. [I have|He has] read it twice.', '[I am|He is] sewing black thread on black cloth, and by one candle.',
    '[I|He] can count the geese on the far hill. It is [my|his] own hand that swims.', 'There is a will in the family, with very small letters at the end.'],
  moon: ['[I|He] fell asleep on the roof, it was so bright.', 'In the evening there are two cats. We have one cat.',
    'They found [me|him] in the orchard in [my|his] shirt, bowing to a pear tree.', 'It is worst when the dogs howl, and they howl once a month.'],
  envy: ['The neighbour has a new roof. Not that [I|he] looked.', 'They turn yellow in company, and above all in good company.',
    '[My|His] cousin wore a fur to church. Since then nothing looks straight.', '[I see|He sees] very well what lies on other people’s plates.'],
};
/** Some come back, and remember how it went. */
export const AGAIN: Record<string, string[]> = { cured: ['[You mended me|You mended my boy] once, so here [I am|we are] again.', 'It is another matter this time, Master. The last one never came back.', 'I have told the whole street about you. That is why I had to wait.'],
  weak: ['You mended one half. Now it is the other half.', 'Last time it nearly worked, and nearly is a long word at night.'], dry: ['The last bottle worked, and I had to be carried home.', 'More gently this time, Master. My heart remembers you.'],
  wrong: ['I swore [I|we] would not come back. Here [I am|we are].', 'My neighbours have a wager on you. I have put money on the other side.'],
  mud: ['[I am|He is] no longer green, thank you for asking.', 'The children still call [me|him] the frog.'], sent: ['The barber has nothing left to take. You, at least, were honest.', 'You sent [me|us] away once. The barber sent [me|us] back.'] };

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
  worm: {
    drink: ['“Sweet things. Then it is quiet, and then it wants more.”', '“Honey cake. It is not for [me|him]. It is for the tooth.”'],
    sleep: ['“Until midnight. Then it walks from tooth to tooth.”', '“By day, like a child. By night, not at all.”'],
    look: ['“Into a mirror, with a candle. Something looked back.”', '“At the clock. It is always before twelve.”'],
    quarrel: ['“Only with [my|his] own jaw.”', '“With the barber. He drew the wrong one, twice.”'] },
  cold: {
    drink: ['“Anything warm. Cold water shows [me|him] the saints.”', '“Soup, and only soup. An apple was a mistake.”'],
    sleep: ['“With the mouth open, they say. And by the window.”', '“Well, with a warm stone against the cheek.”'],
    look: ['“At the weather. [I am|He is] always out in it.”', '“At everyone. One must look at people, to talk to them.”'],
    quarrel: ['“No, no. [I talk|He talks] to everyone, on every corner.”', '“With the north wind.”'] },
  rage: {
    drink: ['“Porridge. The jaw is too tired for bread.”', '“Whatever is put before [me|him]. [I say|He says] nothing about it.”'],
    sleep: ['“The whole house hears it. Like a mill without corn.”', '“They have moved [me|him] to the barn, for the noise.”'],
    look: ['“At one man, every day. [I smile|He smiles] at him.”', '“At [my|his] shoes, while others are speaking.”'],
    quarrel: ['“No! Never! Why should [I|he]?”', '“[I do|He does] not quarrel. [I nod|He nods].”'] },
  blood: {
    drink: ['“A goose. And then the other goose, for company.”', '“Very well, thank you. Very well indeed.”'],
    sleep: ['“Sitting. Lying down, it beats like a drum.”', '“After supper, at once. Then it wakes [me|him], boom, boom.”'],
    look: ['“At the table.”', '“Over the cheek, with some trouble.”'],
    quarrel: ['“With the tailor. Everything has grown narrow.”', '“Over the last sausage. [I|He] won.”'] },
  smoke: {
    drink: ['“Smoked eel, smoked ham. At our house everything is smoked.”', '“Whatever hangs in the chimney.”'],
    sleep: ['“By the hearth, where it is warm and one coughs.”', '“Well. With the eyes shut it does not burn.”'],
    look: ['“At the fire. Somebody must watch it.”', '“At everybody, through tears. They think [I am|he is] fond of them.”'],
    quarrel: ['“With the chimney.”', '“No. They see [me|him] weeping, and are kind.”'] },
  script: {
    drink: ['“With one hand. The other keeps the place.”', '“Cold. [I forget|He forgets] it, until the candle is out.”'],
    sleep: ['“After the last candle. There is always another candle.”', '“With [my|his] nose upon the work.”'],
    look: ['“At small things, very near. Faces are too large.”', '“At nobody. There is no time to look up.”'],
    quarrel: ['“With a comma.”', '“With whoever moves the candle.”'] },
  moon: {
    drink: ['“Milk. [I leave|He leaves] half of it on the sill, [I do|he does] not know for whom.”', '“Little by day. At night the pantry is empty, and nobody was in it.”'],
    sleep: ['“With the shutters open. [I wake|He wakes] in other rooms.”', '“[I lie|He lies] down in [my|his] bed. That is all [I|he] can swear to.”'],
    look: ['“Upward.”', '“At somebody on the roof. There was nobody on the roof.”'],
    quarrel: ['“At night, with a coat on a hook.”', '“No. But they found [me|him] shaking hands with a pump.”'] },
  envy: {
    drink: ['“The same as the neighbour. But his is better.”', '“From a cup of clay. Others have pewter.”'],
    sleep: ['“Not while there is light in the house opposite.”', '“Badly. They have a new bed next door. One hears it.”'],
    look: ['“At nobody! Sideways, perhaps.”', '“Over the fence. The fence is too low.”'],
    quarrel: ['“He began it. He bought a horse.”', '“No. [I wish|He wishes] everybody exactly what they deserve.”'] },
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
    air: ['{n} is well, recalls everything, and wishes it were otherwise.'], venus: ['{n} ate two dinners, and asked what day it was.'],
    worm: ['{n} spat, looked, and has put it in a jar to show people.'], cold: ['{n} can whistle again, and does.'], rage: ['{n} slept without a sound, woke, and told the landlord everything.'],
    blood: ['{n} has a cheek like other people, and has refused a sausage.'], smoke: ['{n} sees clearly, and has gone to talk to the stork.'], script: ['{n} looked up from the page, and was surprised by the weather.'],
    moon: ['{n} woke in the right bed, and has one cat.'], envy: ['{n} looked at the neighbour’s horse, and it was only a horse.'] } as Record<Cause, string[]>,
  wrong: { fire: '{n} is cold as a fish, and speaks only of winter. {part}',
    water: 'Nobody will sit near {n}. {part}',
    air: '{n} slept a day and a night, and woke. {part}',
    venus: '{n} has fallen in love with the bottle. {part}',
    worm: 'Dogs follow {n}, and vampires do not. {part}', cold: '{n} has a tongue like a hearth, and weeps honey. {part}', rage: '{n} told everybody the truth, and has to move house. {part}', blood: '{n} is as pale as a candle, and sneezes snow. {part}',
    smoke: '{n} smells like a spring meadow. {part}', script: '{n} has read the whole Bible aloud, twice. {part}', moon: '{n} has howled, but only a little. {part}', envy: '{n} has made a face since midnight, and it stays. {part}' } as Record<Cause, string>,
  weak: '{n} is half cured. One side sends its thanks.',
  dry: '{n} is cured, but the heart ran dry, and four men had to carry.',
  mud: '{n} turned green, then blue, and wants the money back.',
  sent: '{n} went to the barber, and was bled. They say you were honest, at least.',
};

export const RANK: [number, string][] = [[-99, 'a danger to the public'], [-1, 'nobody in particular'], [2, 'spoken of in two streets'],
  [5, 'a name in the market'], [9, 'the doctor of this city'], [14, 'whispered of in other cities'], [18, 'the reason why barbers weep'], [28, 'sent for by bishops'], [40, 'a legend with a beak']];
/** Below this name the city shuts its gate. */
export const BANISHED = -5;
export const WARNING = { warn: 'Somebody has thrown a cabbage at the door.', worse: 'They are counting their torches.' };

export const HEART = ['The ink is warm here. You take your finger away.', 'No letter. But there was one: the parchment is scraped.',
  'Something turns, very small, like a key in another house.'];
