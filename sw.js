/* سلام سيتي — service worker. بيخزن اللعبة كلها أوفلاين. نسخة v17.39 */
const CACHE = 'salam-city-v17.39';
const SCOPE = self.registration.scope;
const FILES = ["adhkar-adults.json", "adhkar.json", "audio/game-adhan-full.mp3", "audio/game-adhan.mp3", "audio/manifest.json", "audio/quran/001001.mp3", "audio/quran/001002.mp3", "audio/quran/001003.mp3", "audio/quran/001004.mp3", "audio/quran/001005.mp3", "audio/quran/001006.mp3", "audio/quran/001007.mp3", "audio/quran/112001.mp3", "audio/quran/112002.mp3", "audio/quran/112003.mp3", "audio/quran/112004.mp3", "audio/quran/113001.mp3", "audio/quran/113002.mp3", "audio/quran/113003.mp3", "audio/quran/113004.mp3", "audio/quran/113005.mp3", "audio/quran/114001.mp3", "audio/quran/114002.mp3", "audio/quran/114003.mp3", "audio/quran/114004.mp3", "audio/quran/114005.mp3", "audio/quran/114006.mp3", "config.json", "fonts/Cairo-VF.ttf", "fonts/NotoNaskhArabic-Bold.ttf", "fonts/NotoNaskhArabic-Regular.ttf", "game.js", "governorates.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "lm-verified.json", "manifest.json", "missions-adults.json", "missions.json", "rail-lines.json", "ramadan-customs.json", "takbir-eid.ogg", "vendor/three.module.min.js"];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(FILES.map((f) => c.add(new Request(SCOPE + f, { cache: 'reload' })).catch(() => null)));
    await c.add(new Request(SCOPE, { cache: 'reload' })).catch(() => null);
    self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('salam-city-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});
/* v17.37: صفحة اللعبة والكود بيتجيبوا من الشبكة الأول (عشان التحديث يوصل)،
   وأي أصل تاني (خطوط/صور/صوت) بيفضل cache-first زي ما هو. */
const NET_FIRST = ['game.js', 'index.html'];
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const base = new URL(SCOPE).pathname;
  if (!url.pathname.startsWith(base)) return;
  const rel = url.pathname.slice(base.length);
  const netFirst = req.mode === 'navigate' || rel === '' || NET_FIRST.indexOf(rel) >= 0;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    /* v17.38: الصوت بيتخزن كامل (200) — طلبات الميديا بتيجي Range وبترجع 206 فمكانش بيتخزن */
    const isMedia = /\.(mp3|ogg|wav|m4a)$/i.test(url.pathname);
    if (isMedia) {
      const key = new Request(url.origin + url.pathname);
      const hitM = await c.match(key, { ignoreSearch: true });
      if (hitM) return hitM;
      try {
        const resM = await fetch(key, { cache: 'reload' });
        if (resM && resM.status === 200) {
          c.put(key, resM.clone()).catch(() => {});
          return resM;
        }
        return resM;
      } catch (errM) {
        const shellM = await c.match(SCOPE, { ignoreSearch: true });
        if (shellM && req.mode === 'navigate') return shellM;
        throw errM;
      }
    }
    if (netFirst) {
      try {
        const res = await fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }));
        if (res && res.ok && res.type === 'basic') c.put(req, res.clone()).catch(() => {});
        return res;
      } catch (err) {
        const hit = (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await c.match(SCOPE, { ignoreSearch: true }) : null);
        if (hit) return hit;
        throw err;
      }
    }
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') c.put(req, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      const shell = await c.match(SCOPE, { ignoreSearch: true });
      if (shell && req.mode === 'navigate') return shell;
      throw err;
    }
  })());
});
