import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this repo at /website/, so all asset URLs need that prefix.
  base: '/website/',
  plugins: [react(), tailwindcss()],
})
