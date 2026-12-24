# Curo Probabilis

*sive Ars Curandi, plus minus*

You are a beaked doctor: physician, alchemist, and honest man, more or less. The sick knock at night. Hear their laments, ask what three candles allow, look up the cause in a very old book, brew the remedy, and decide whether you dare to give it. In the morning the raven tells you how it went.

A browser game drawn like a medieval manuscript. The shop never closes, unless the city closes it. Sixteen callers and three learned books: *De Dolore Capitis* (the head), *De Dentibus* (the teeth) and *De Oculis* (the eyes). Every game mixes callers, causes and laments anew, and every ten evenings the city says what it thinks of you.

## Run

```
npm install
npm run dev
npm test
npm run build
```

The build in `dist` uses relative paths and runs from any folder.

## Where things are

- `src/game.ts` rules: who calls, judging a bottle, gold and good name
- `src/library.ts` the learned books: causes, remedies, prices
- `src/texts.ts` what the people say, and what the raven brings
- `src/pages.ts` the pages of the book
- `src/sound.ts` music and small sounds
- `tools/art`, `tools/music` scripts that made the pictures and the music
- `tests` rules and texts

## Sounds

The tune is original. It is played on instrument recordings from the Versilian Community Sample Library and VSCO 2 Community Edition, both CC0.

Nothing in this game is medicine.
