import { defineConfig } from 'vite';

// VITE_BASE lets the iOS build serve from "/" (Capacitor); the website keeps its sub-path.
export default defineConfig({
  base: process.env.VITE_BASE || '/my-ebird-map/',
  worker: { format: 'es' },
  // Older iOS (before 16.4) ignores "@media (width<=760px)", which silently drops every
  // phone layout rule. Target an older Safari so media queries keep the classic
  // "(max-width:760px)" form.
  build: { cssTarget: 'safari14' },
});
