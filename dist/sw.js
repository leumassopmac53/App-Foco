
const CACHE_NAME = 'foco-30-v1'

self.addEventListener('install', event => {
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys()

      await Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      )

      await self.clients.claim()
    })()
  )
})

self.addEventListener('fetch', event => {
  const request = event.request

  if (request.method !== 'GET') return

  const url = new URL(request.url)

  if (url.origin !== self.location.origin) return

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request)

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME)

          await cache.put(request, response.clone())
        }

        return response
      } catch (error) {
        const cachedResponse = await caches.match(request)

        if (cachedResponse) {
          return cachedResponse
        }

        if (request.mode === 'navigate') {
          const cachedApp = await caches.match('/')

          if (cachedApp) return cachedApp
        }

        return new Response('Você está offline e este recurso não está disponível.', {
          status: 503,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8'
          }
        })
      }
    })()
  )
})
