// Basic offline PWA + video caching
const CACHE_NAME = 'nabha-cache-v1'
const CORE_ASSETS = ['/', '/index.html', '/manifest.webmanifest']

// Install: pre-cache core assets
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)))
  self.skipWaiting()
})

// Activate: clean old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  )
  self.clients.claim()
})

// Fetch: network-first for API, cache-first for static/media
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if(url.pathname.startsWith('/api')){
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)))
    return
  }
  if(url.pathname.includes('/media/videos/')){
    e.respondWith(
      caches.match(e.request).then((res) => res || fetch(e.request).then((r) => {
        const copy = r.clone()
        caches.open(CACHE_NAME).then((c) => c.put(e.request, copy))
        return r
      }))
    )
    return
  }
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)))
})

// Message API: cache specific URL for offline (download button)
self.addEventListener('message', (event) => {
  if(event.data && event.data.type === 'CACHE_URL'){
    const url = event.data.url
    fetch(url).then((r) => {
      const copy = r.clone()
      caches.open(CACHE_NAME).then((c) => c.put(url, copy))
    }).catch(()=>{})
  }
})
