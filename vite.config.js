import { defineConfig } from 'vite';

// VITE_BASE lets the iOS build serve from "/" (Capacitor); the website keeps its sub-path.
export default defineConfig({
  base: process.env.VITE_BASE || '/my-ebird-map/',
  worker: { format: 'es' },
});
