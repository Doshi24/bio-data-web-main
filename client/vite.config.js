import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import photos from './photos-plugin.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [photos(),
    react(),
    tailwindcss(),
  ],
})
