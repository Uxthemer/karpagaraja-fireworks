import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// VITE_BASE=/karpagaraja-fireworks/ for GitHub Pages project site; '/' elsewhere.
export default defineConfig({ plugins: [react()], base: process.env.VITE_BASE || '/' });
