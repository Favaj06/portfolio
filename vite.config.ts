import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative, so the build works on Vercel, Netlify
// and GitHub Pages (project sub-path) without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5174 },
  build: {
    rollupOptions: {
      output: { manualChunks: { react: ['react', 'react-dom'], motion: ['framer-motion'] } },
    },
  },
});
