// Offline: wszystko z pamięci od razu, w tle odświeżane z sieci. Po zmianie kodu podbij CACHE.
// Ta sama domena co Matematyka, więc kasujemy tylko własne wersje (przedrostek „tabliczka-”).
const CACHE = 'tabliczka-v3';
const PLIKI = ['./', 'manifest.webmanifest', 'ikony/ikona-180.png', 'ikony/ikona-192.png', 'ikony/ikona-512.png',
  'audio/klik-klocek.mp3', 'audio/klik-cofniecie.mp3', 'audio/dobra-odpowiedz-podstawowa.mp3', 'audio/zla-odpowiedz.mp3',
  'audio/trzy-dobre-odpowiedzi.mp3', 'audio/piec-dobrych-odpowiedzi.mp3'];
// czcionki starej gry (Baloo 2, Lexend, Caveat) — adres taki sam jak w index.html
const CZCIONKI = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Lexend:wght@400;500;600;700&family=Caveat:wght@600&display=swap';
const START = new URL('./', self.registration.scope).href;

// czcionki: arkusz i pliki z polskimi literami; bez nich aplikacja też się instaluje
async function wezCzcionki(c) {
  const r = await fetch(CZCIONKI); if (!r.ok) return;
  const css = await r.clone().text(); await c.put(CZCIONKI, r);
  const bloki = [...css.matchAll(/\/\* (latin|latin-ext) \*\/\s*@font-face\s*{[^}]*url\(([^)]+)\)/g)].map((m) => m[2]);
  await Promise.all([...new Set(bloki)].map((u) => c.add(u)));
}
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    await c.addAll(PLIKI.map((u) => new Request(u, { cache: 'reload' })));
    await wezCzcionki(c).catch(() => null);
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('tabliczka-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const host = new URL(e.request.url).hostname, czcionka = host === 'fonts.googleapis.com' || host === 'fonts.gstatic.com';
  if (!czcionka && host !== location.hostname) return;
  const klucz = e.request.mode === 'navigate' ? START : e.request.url;
  const odpowiedz = caches.open(CACHE).then(async (c) => {
    const kopia = await c.match(klucz, { ignoreVary: true });
    if (czcionka && kopia) return kopia;
    const siec = fetch(klucz, czcionka ? {} : { cache: 'no-cache' }).then(async (r) => { if (r.ok && !r.redirected) await c.put(klucz, r.clone()); return r; });
    e.waitUntil(siec.catch(() => null));
    return kopia || siec;
  });
  e.waitUntil(odpowiedz.catch(() => null));
  e.respondWith(odpowiedz);
});
