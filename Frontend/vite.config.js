import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    host: true,
    port: 5173,
    cors: true,
    allowedHosts:['c41e-176-29-110-92.ngrok-free.app'],
    proxy: {
      '/api': {
        target: 'https://c41e-176-29-110-92.ngrok-free.app',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, ''),
        headers: {
          'User-Agent': 'CustomUserAgent/1.0'
        }
      }
    }
  }
})
