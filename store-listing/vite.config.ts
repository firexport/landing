// The store pictures' page (README "Regenerate"): the site's console kit and message tables, drawn one frame at a time
// at the store's exact sizes. Not part of the site's build.
import path from 'path';
import react from '@vitejs/plugin-react';
import autoprefixer from 'autoprefixer';
import tailwindcss from 'tailwindcss';
import { defineConfig } from 'vite';

const root = path.resolve(import.meta.dirname, '..');

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react({})],
  resolve: { alias: { '@': root } },
  css: {
    postcss: {
      plugins: [
        // Loaded by Tailwind itself (not bundled into this file), so the site's config reads as it does for the site.
        tailwindcss({ config: path.join(import.meta.dirname, 'tailwind.config.js') }),
        autoprefixer(),
      ],
    },
  },
  server: { port: 3101, strictPort: true, fs: { allow: [root] } },
});
