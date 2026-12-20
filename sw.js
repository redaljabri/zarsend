// يخلي التطبيق يفتح بسرعة حتى بدون انترنت (الإرسال يحتاج انترنت طبعاً)
const V = "zarsend-v18";
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "tg.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // الشبكة أول (حتى التحديثات توصل)، وإذا ماكو انترنت من الذاكرة
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => {
    const cp = r.clone(); caches.open(V).then((c) => c.put(e.request, cp)); return r;
  }).catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
});
