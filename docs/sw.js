const prefix = 'letter-shell:' + self.registration.scope + ':';
const cacheName = prefix + 'wyr-role-cleanup-app-network-20261227';
const files = ['./index.html','./backup.js','./backup.css','./settings.css','./settings.js','./music-deck.html','./design-studio.js','./home-widgets.js','./home-widgets.css','./home-apps.js','./tavern-studio.css','./tavern-studio.js','./home-apps.css','./opening-dialogue.js','./opening-dialogue.css','./vendor/markdown-it/markdown-it.min.js','./manifest.webmanifest','./mobile.webmanifest','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-1024.png'];
files.push('./letter-files.js','./letter-files.css',...['docx/index.iife.js','docx-preview/docx-preview.min.mjs','jszip/jszip.min.js','pdfjs-dist/pdf.min.mjs','pdfjs-dist/pdf.worker.min.mjs'].map(n=>'./vendor/letters/'+n));
const urls = new Set(files.map(path => new URL(path,self.registration.scope).href));
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  await cache.addAll(files.map(path => new Request(path,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url); url.search='';
  if (event.request.mode === 'navigate' && url.href === self.registration.scope) url.pathname += 'index.html';
  if (urls.has(url.href)) event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(url.href)) || fetch(event.request)));
});
