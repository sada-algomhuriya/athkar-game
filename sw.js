/* سلام سيتي — service worker. بيخزن اللعبة كلها أوفلاين. نسخة v17.64 */
const CACHE = 'salam-city-v17.64';
const SCOPE = self.registration.scope;
const VER = '17.64';
/* v17.58: game.js و three رجعوا للـprecache عشان أول فتحة تبقى قابلة للعب أوفلاين.
   كل ملف بيتطلب بنفس الـ?v= اللي الصفحة طلبته بيه، فبيرجع من كاش المتصفح مش تنزيل تاني
   (ده اللي كان بيخلي 17.56 تقيلة: كان فيه cache:'reload' = تنزيل مزدوج).
   وبيتخزن بمفتاح من غير ?v= عشان caches.match('game.js') يلاقيه. */
const FILES = ["adhkar.json", "config.json", "manifest.json", "missions.json", "rail-lines.json", "ramadan-customs.json", "game.js", "vendor/three.module.min.js"];
async function precache(c, f) {
  try {
    /* force-cache: الملف بالـ?v= ده اتطلب للتو من الصفحة، فبيجي من كاش المتصفح
       من غير أي طلب شبكة تاني (مفيش تنزيل مزدوج). لو مش موجود بينزّله مرة واحدة. */
    const res = await fetch(SCOPE + f + '?v=' + VER, { cache: 'force-cache', credentials: 'same-origin' });
    if (!res || !res.ok) throw new Error('precache ' + f);
    await c.put(new Request(SCOPE + f), res.clone());
    return true;
  } catch (e) {
    try { await c.add(new Request(SCOPE + f)); return true; } catch (e2) { return false; }
  }
}
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(FILES.map((f) => precache(c, f)));
    /* الصفحة نفسها كمان: طلب عادي (مش reload) فبيجي من كاش المتصفح بعد التحميل */
    try {
      const r = await fetch(SCOPE, { cache: 'force-cache', credentials: 'same-origin' });
      if (r && r.ok) await c.put(new Request(SCOPE), r.clone());
    } catch (e) { await c.add(new Request(SCOPE)).catch(() => null); }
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
