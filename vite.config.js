import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite configuration for React + Tailwind CSS v4
// base: '/' for Vercel (root domain) — no subdirectory needed
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
