import { defineConfig } from 'vitest/config';
// relative paths and fixed file names, so the build runs from any sub-folder (itch.io)
export default defineConfig({
  base: './',
  build: { assetsInlineLimit: 200_000, modulePreload: false, rollupOptions: { output: { entryFileNames: 'assets/game.js', assetFileNames: 'assets/[name][extname]' } } },
});
