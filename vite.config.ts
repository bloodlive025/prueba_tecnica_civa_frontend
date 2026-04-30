import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/bus': 'http://localhost:8080',
      '/auth': 'http://localhost:8080',
      '/security': 'http://localhost:8080',
    },
  },
})
