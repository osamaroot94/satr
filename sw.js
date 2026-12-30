const CACHE='satr-pages-v3.1.0-pages.3';
const SHELL=['/satr/pages-local.js','/satr/','/satr/index.html','/satr/style.css','/satr/academy.css','/satr/conversation.css','/satr/conversation.js','/satr/dashboard.css','/satr/dashboard.js','/satr/practice-plus.css','/satr/practice-plus.js','/satr/release.js','/satr/preferences.js','/satr/collections.js','/satr/vocabulary.js','/satr/travel-words.js','/satr/topic-stories.js','/satr/extra-stories.js','/satr/catalog.js','/satr/placement-data.js','/satr/app.js','/satr/academy.js','/satr/manifest.webmanifest','/satr/fonts/tajawal-400.ttf','/satr/fonts/tajawal-700.ttf','/satr/icons/icon-192.png','/satr/icons/icon-512.png','/satr/icons/icon-maskable-512.png','/satr/images/travel.jpg','/satr/images/technology.jpg','/satr/images/politics.jpg','/satr/images/planets.jpg','/satr/images/finance.jpg','/satr/images/family.jpg','/satr/images/engineering.jpg','/satr/images/clothes.jpg','/satr/images/bread.jpg','/satr/images/board-games.jpg','/satr/images/animals.jpg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('satr-pages-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/api/')||url.pathname.startsWith('/signin-')||url.pathname.startsWith('/signout-'))return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('/satr/',copy));return response}).catch(()=>caches.match('/satr/')));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}return response})));
});
