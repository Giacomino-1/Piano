/* Service worker della pagina Cucina: prende sempre la versione più recente dalla rete
   e, se manca la connessione, mostra l'ultima salvata. */
var CACHE='cucina-v1';
var BASE=['mamma.html','cucina.webmanifest','icone/cucina-192.png','icone/cucina-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(BASE);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  var key=u.origin+u.pathname;
  e.respondWith(fetch(e.request).then(function(r){
    if(r&&r.ok){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(key,cp);});}
    return r;
  }).catch(function(){return caches.match(key).then(function(m){return m||caches.match(e.request);});}));
});
