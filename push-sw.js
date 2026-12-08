// Подключается в сгенерированный service worker (workbox.importScripts): показ напоминаний.
self.addEventListener('push', (event) => {
  let data = { title: 'Штиль', body: 'Как вы сегодня?', url: '/' }
  try { data = { ...data, ...event.data.json() } } catch {}
  event.waitUntil(self.registration.showNotification(data.title, { body: data.body, icon: '/icon.svg', badge: '/icon.svg', tag: 'daily', data: { url: data.url } }))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url ?? '/'
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const open = list.find((c) => 'focus' in c)
      return open ? open.focus().then((c) => c.navigate(url)) : self.clients.openWindow(url)
    }),
  )
})
