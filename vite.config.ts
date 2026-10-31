import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    // Baked in at build time so prerendered HTML and the hydrated client always agree.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  css: {
    // Tailwind runs as a Vite plugin. An inline config stops Vite from picking up
    // any postcss.config file that may exist in a parent directory.
    postcss: {},
  },
  server: {
    port: 5173,
    host: true,
  },
  preview: {
    port: 4173,
    host: true,
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 2048,
    chunkSizeWarningLimit: 700,
  },
});
