import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Regime/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
