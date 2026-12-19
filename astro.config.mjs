// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://k0wi.uiin.top',
  base: '/',
  vite: {
    server: {
      watch: {
        // Astro Composer writes the frontmatter just after creating index.md.
        awaitWriteFinish: { stabilityThreshold: 300, pollInterval: 50 },
      },
    },
  },
});
