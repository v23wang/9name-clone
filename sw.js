/* 九宮姓名學 PWA - Service Worker
 * 部署在 GitHub Pages 子路径 /9name-clone/ 下，所有路径均相对 scope 解析。
 * 策略：页面 network-first（离线回退缓存）；静态资源 cache-first；跨域(Supabase)不干预。
 */
const CACHE_VERSION = 'v1-2026-12-18';
const CACHE_NAME = '9name-' + CACHE_VERSION;

// 安装时预缓存的核心资源（相对 scope，如 /9name-clone/）
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './banner.png',
  './env/index.html',
  './compass/',
  './compass/index.html',
  './compass/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      // 逐个缓存：单个资源失败（如目录索引 404）不影响其余资源
      Promise.all(PRECACHE.map(url =>
        cache.add(url).catch(() => {})
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('9name-') && k !== CACHE_NAME)
            .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return; // 写入/跨域 POST 不干预

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Supabase 等跨域请求放行

  // 页面导航：network-first，离线回退缓存
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put('./index.html', copy));
        return res;
      }).catch(() =>
        caches.match('./index.html').then(r => r || caches.match('./'))
      )
    );
    return;
  }

  // 静态资源：cache-first，命中即返回，否则取回并缓存
  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
