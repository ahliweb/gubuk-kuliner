// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Astro 7 removes the spaces between inline elements unless this is set.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Vite's own browser baseline. Without it the Safari 16-17 prefixes, such as -webkit-backdrop-filter, are dropped.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  }
});