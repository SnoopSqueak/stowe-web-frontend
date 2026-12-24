import 'dotenv/config'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: process.env.PORT,
    cors: {
      url: process.env.BACKEND_HOST
    }
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    manifest: true
  }
})
