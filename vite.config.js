import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Repo name — required for GitHub Pages project sites
  base: '/system-architecture-mastery/',
  plugins: [react()],
})
