/*
 * Service Worker do Mural da Roça
 * Guarda os arquivos do aplicativo no celular para ele abrir mesmo sem internet.
 * - Página principal: tenta a internet primeiro (pega versão nova) e, sem sinal, usa a cópia guardada.
 * - Demais arquivos (JS, CSS, ícones): usa a cópia guardada e busca na internet só se faltar.
 */
const CACHE = 'mural-da-roca-v1'
const ARQUIVOS_BASICOS = ['./', './index.html', './manifest.webmanifest', './icone.svg']

self.addEventListener('install', (evento) => {
  evento.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS_BASICOS)))
  self.skipWaiting()
})

self.addEventListener('activate', (evento) => {
  // Apaga caches de versões antigas
  evento.waitUntil(
    caches.keys().then((nomes) =>
      Promise.all(nomes.filter((n) => n !== CACHE).map((n) => caches.delete(n)))
    )
  )
  self.clients.claim()
})

// A página avisa quais arquivos já carregou, para guardarmos logo na primeira visita
self.addEventListener('message', (evento) => {
  if (evento.data?.tipo === 'guardar' && Array.isArray(evento.data.urls)) {
    caches.open(CACHE).then((c) =>
      Promise.all(evento.data.urls.map((u) => c.add(u).catch(() => null)))
    )
  }
})

self.addEventListener('fetch', (evento) => {
  const pedido = evento.request
  if (pedido.method !== 'GET' || new URL(pedido.url).origin !== self.location.origin) return

  if (pedido.mode === 'navigate') {
    evento.respondWith(
      fetch(pedido)
        .then((resp) => {
          const copia = resp.clone()
          caches.open(CACHE).then((c) => c.put('./index.html', copia))
          return resp
        })
        .catch(() => caches.match('./index.html'))
    )
    return
  }

  evento.respondWith(
    caches.match(pedido).then(
      (guardado) =>
        guardado ||
        fetch(pedido).then((resp) => {
          if (resp.ok) {
            const copia = resp.clone()
            caches.open(CACHE).then((c) => c.put(pedido, copia))
          }
          return resp
        })
    )
  )
})
