// Service Worker — تطبيق إدارة حسابات التواصل الاجتماعي
// إستراتيجية network-first للملفات المحلية: جرّب الشبكة أولًا لتحديث
// النسخة دائمًا، وارجع إلى الكاش عند غياب الاتصال.
// طلبات Supabase و Gemini (نطاقات خارجية) لا تُخزَّن أبدًا وتذهب
// إلى الشبكة مباشرة.
const CACHE_NAME = "sma-cache-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./config.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // النطاقات الخارجية (Supabase / Google / Cloudflare Worker): شبكة فقط
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => cached || caches.match("./index.html"))
      )
  );
});
