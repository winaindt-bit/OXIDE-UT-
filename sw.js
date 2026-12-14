// เปลี่ยนเลขเวอร์ชันบรรทัดนี้ทุกครั้งที่แก้ไฟล์ใดๆ ของแอป มือถือจึงจะดึงชุดใหม่
const CACHE = 'oxide-ut-v1.0';
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "fonts/fonts.css",
  "fonts/ibm-plex-sans-thai-thai-400-normal.woff2",
  "fonts/ibm-plex-sans-thai-latin-400-normal.woff2",
  "fonts/ibm-plex-sans-thai-thai-500-normal.woff2",
  "fonts/ibm-plex-sans-thai-latin-500-normal.woff2",
  "fonts/ibm-plex-sans-thai-thai-700-normal.woff2",
  "fonts/ibm-plex-sans-thai-latin-700-normal.woff2",
  "fonts/ibm-plex-mono-latin-500-normal.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('oxide-ut-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).catch(() =>
    req.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
