import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  // GitHub Pages serves the built index from main. Vite uses the source template.
  plugins: [react(), {
    name: 'portfolio-template',
    transformIndexHtml: {
      order: 'pre',
      handler: () => readFileSync(new URL('./template.html', import.meta.url), 'utf8'),
    },
  }],
  server: {
    port: 3000,
    open: false,
  },
  build: {
    assetsDir: 'published',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          three: ['three'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
