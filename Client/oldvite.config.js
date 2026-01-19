import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
server: {

  cors: { origin: true },
    proxy: {
      '/api': {
        host: 'localhost',
        // target: 'http://127.0.0.1:8000',
        target: 'http://localhost:8000', // Change to your backend port
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),

      },
          '/sanctum': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },

})
