import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite configuration for React + Tailwind CSS v4
// base: '/portfolio/' matches the GitHub Pages repo name
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/portfolio/',
});
