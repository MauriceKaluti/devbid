import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
      build: {
    chunkSizeWarningLimit: 5000,
  },
  resolve: {
    alias: {
      // Optional but helps Vite find cropperjs CSS reliably
      'cropperjs': path.resolve(__dirname, 'node_modules/cropperjs'),
    },
  },
  server: {
    proxy: {
      '/api': '',
      // '/api': 'http://localhost:8000',
    },
  }
});