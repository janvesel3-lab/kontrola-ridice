// Service worker = malý pomocník, který uloží soubory aplikace do telefonu,
// aby fungovala i bez internetu.
// Po KAŽDÉ úpravě souborů zvyšte číslo verze (v1 -> v2 -> v3 ...).
const VERZE = 'kontrola-v20';

const SOUBORY = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './data.json',
  './prestupky.json',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

// Instalace: stáhne a uloží všechny soubory.
self.addEventListener('install', (udalost) => {
  udalost.waitUntil(caches.open(VERZE).then((cache) => cache.addAll(SOUBORY)));
  self.skipWaiting();
});

// Aktivace: smaže staré verze.
self.addEventListener('activate', (udalost) => {
  udalost.waitUntil(
    caches.keys().then((klice) =>
      Promise.all(klice.filter((k) => k !== VERZE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Každý požadavek: nejdřív zkusí internet (max. 3 s), jinak vezme uloženou kopii.
self.addEventListener('fetch', (udalost) => {
  const pozadavek = udalost.request;
  if (pozadavek.method !== 'GET' || new URL(pozadavek.url).origin !== location.origin) return;

  udalost.respondWith((async () => {
    const cache = await caches.open(VERZE);
    try {
      const odpoved = await Promise.race([
        fetch(pozadavek),
        new Promise((_, chyba) => setTimeout(() => chyba(new Error('timeout')), 3000))
      ]);
      if (odpoved.ok) cache.put(pozadavek, odpoved.clone());
      return odpoved;
    } catch (e) {
      const ulozena = await cache.match(pozadavek, { ignoreSearch: true });
      if (ulozena) return ulozena;
      if (pozadavek.mode === 'navigate') return cache.match('./index.html');
      throw e;
    }
  })());
});
