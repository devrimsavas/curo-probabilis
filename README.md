# Curo Probabilis

*sive Ars Curandi, plus minus*

You are a beaked doctor: physician, alchemist, and honest man, more or less. The sick knock at night. Hear their laments, ask what three candles allow, look up the cause in a very old book, brew the remedy, and decide whether you dare to give it. In the morning the raven tells you how it went.

A browser game drawn like a medieval manuscript. This is a playable trial: five evenings, eight callers, one book (*De Dolore Capitis*, of the pains of the head).

## Run

```
npm install
npm run dev
npm test
npm run build
```

The build in `dist` uses relative paths and runs from any folder.

## Where things are

- `src/game.ts` rules: callers, causes, remedies, gold and good name
- `src/texts.ts` what the people say, and what the raven brings
- `src/pages.ts` the pages of the book
- `src/sound.ts` music and small sounds
- `tools/art`, `tools/music` scripts that made the pictures and the music
- `tests` rules and texts

## Sounds

The tune is original. It is played on instrument recordings from the Versilian Community Sample Library and VSCO 2 Community Edition, both CC0.

Nothing in this game is medicine.
