import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite configuration for React + Tailwind CSS v4
// - default build: base '/' (Vercel / root domain)
// - `vite build --mode ghpages`: base '/portfolio/' for https://portfoliobahr.github.io/portfolio/
export default defineConfig(({ mode }) => ({
  base: mode === 'ghpages' ? '/portfolio/' : '/',
  plugins: [react(), tailwindcss()],
}));
