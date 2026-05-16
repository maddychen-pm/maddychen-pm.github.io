import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Pages user/org site (this repo):
 * https://maddychen-pm.github.io/
 *
 * Use `npm run dev` / `npm run build` locally (outDir `dist`).
 * Use `npm run build:pages` to emit static files into `docs/` for Pages (branch + /docs).
 */
const isPagesBuild = process.env.PAGES === 'true'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'emit-nojekyll-for-pages',
      closeBundle() {
        if (isPagesBuild) {
          fs.writeFileSync('docs/.nojekyll', '')
        }
      },
    },
  ],
  base: '/',
  build: {
    outDir: isPagesBuild ? 'docs' : 'dist',
    emptyOutDir: true,
  },
})
