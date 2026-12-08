import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'

const publicFiles = [
  'index.html',
  'favicon.svg',
  'apple-touch-icon.png',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable.png',
]

function staticServiceWorker(): Plugin {
  return {
    name: 'picture-english-sw',
    apply: 'build',
    generateBundle(_options, bundle) {
      const built = Object.keys(bundle).filter((name) => !name.endsWith('.map') && name !== 'sw.js')
      const files = [...new Set([...publicFiles, ...built])].sort()
      const source = `const CACHE = 'picture-english-v2'
const FILES = ${JSON.stringify(files, null, 2)}

function abs(path) {
  return new URL(path, self.registration.scope).href
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map(abs))))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  event.respondWith(
    (async () => {
      const cached = await caches.match(event.request)
      try {
        const response = await fetch(event.request)
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const cache = await caches.open(CACHE)
          cache.put(event.request, response.clone())
        }
        return response
      } catch {
        if (cached) return cached
        if (event.request.mode === 'navigate') {
          const home = await caches.match(abs('index.html'))
          if (home) return home
        }
        return new Response('', { status: 504, statusText: 'Offline' })
      }
    })(),
  )
})
`
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), staticServiceWorker()],
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
})
