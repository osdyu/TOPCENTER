self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'تنبيه بريك', body: 'يوجد موظف متأخر عن البريك' };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: 'logo.WEBP',
      badge: 'logo.WEBP'
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('./'));
});
