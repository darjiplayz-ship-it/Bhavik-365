importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
const firebaseConfig={apiKey:"AIzaSyDdUYvW-TbvZsP39SAqWQbOVYOX43OaRsw",authDomain:"bhavik365-10509.firebaseapp.com",projectId:"bhavik365-10509",storageBucket:"bhavik365-10509.firebasestorage.app",messagingSenderId:"943865586748",appId:"1:943865586748:web:6c145678d6de69cf758f39"};
firebase.initializeApp(firebaseConfig);
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{
 const data=payload.data||{},notification=payload.notification||{};
 self.registration.showNotification(data.title||notification.title||'365 Growth',{
  body:data.body||notification.body||'Time for your daily check-in.',
  icon:'./icon.svg',badge:'./icon.svg',tag:data.tag||'365-growth-reminder',
  data:{url:'./'}
 });
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const client of list){if('focus'in client)return client.focus();}
  if(clients.openWindow)return clients.openWindow('./');
 }));
});
const CACHE='growth365-static-v3';const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;})));});
