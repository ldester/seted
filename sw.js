// Service worker: cache versionado de TODOS os arquivos do build (jogo offline). A versão muda a cada build.
const VERSAO = 'seted-b931efa59f45';
const ARQUIVOS = ["./","app.css","app.js","dados/cenarios/1990-01.json","dados/cenarios/2026-01.json","dados/fontes.json","dados/geo.topo.json","dados/vizinhos.json","icones/icone-192.png","icones/icone-512.png","index.html","manifest.webmanifest","motor.worker.js"];
self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (ev) => {
  ev.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('seted-') && k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (ev) => {
  if (ev.request.method !== 'GET') return;
  ev.respondWith(caches.match(ev.request, { ignoreSearch: true }).then((r) => r || fetch(ev.request)));
});
