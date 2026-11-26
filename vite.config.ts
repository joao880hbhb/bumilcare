import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// Placeholder sementara disimpan sebagai teks SVG di dalam file .png.
// Di dev server, file itu disajikan dengan MIME image/svg+xml supaya langsung tampil.
// Saat build, scripts/ensure-placeholders.mjs menggantinya dengan PNG biner asli.
const svgPlaceholderPlugin = (): Plugin => ({
  name: 'svg-placeholder-as-png',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const pathname = req.url?.split('?')[0] ?? ''
      if (!pathname.startsWith('/assets/images/') || !pathname.endsWith('.png')) {
        next()
        return
      }

      const file = fileURLToPath(new URL(`.${pathname}`, import.meta.url))
      try {
        const content = readFileSync(file, 'utf8')
        if (content.startsWith('<svg')) {
          res.setHeader('Content-Type', 'image/svg+xml')
          res.setHeader('Cache-Control', 'no-cache')
          res.end(content)
          return
        }
      } catch {
        // file tidak ada — biarkan Vite yang menangani
      }
      next()
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    svgPlaceholderPlugin(),
    tailwindcss(),
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
