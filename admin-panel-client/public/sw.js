// public/sw.js

self.addEventListener("push", (event) => {
  let data = {};

  if (event.data) {
    try {
      data = event.data.json();
    } catch {
      data = {
        title: "AUREN Admissions Portal",
        message: event.data.text(),
      };
    }
  }

  const title = data.title || "AUREN Admissions Portal";
  const options = {
    body: data.message || data.body || "You have received a new admissions update.",
    icon: "/favicon.ico",
    badge: "/favicon.ico",
    data: {
      actionUrl: data.actionUrl || data.url || "/enquiries",
    },
    vibrate: [100, 50, 100],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = event.notification.data?.actionUrl || "/enquiries";

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (let i = 0; i < clientList.length; i++) {
          const client = clientList[i];
          if (client.url.includes(self.location.origin) && "focus" in client) {
            client.navigate(targetUrl);
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl);
        }
      })
  );
});