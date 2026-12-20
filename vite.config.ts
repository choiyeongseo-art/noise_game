import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  base: '/noise_game/',
  plugins: [react()],
  build: {outDir:'dist',chunkSizeWarningLimit:800},
});
