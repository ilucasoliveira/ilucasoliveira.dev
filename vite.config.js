import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Duas páginas: index.html (português) e en/index.html (inglês).
// base './' mantém os caminhos relativos: funciona na raiz do domínio (Vercel) e numa subpasta (GitHub Pages).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        en: resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
})
