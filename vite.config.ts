import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import blog from './vite-plugin-blog.ts'

// Two deploy targets need two different base paths:
//   GitHub Pages  -> served under /website/  (default, `npm run build`)
//   Cloudflare    -> served at the domain root  (`npm run build:cf`)
// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === 'cloudflare' ? '/' : '/website/',
  plugins: [react(), tailwindcss(), blog()],
}))
