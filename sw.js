self.addEventListener("push", (event) => {
  let payload = { title: "CASAGROGA", body: "Han sortit" };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = {
        title: parsed.title || "CASAGROGA",
        body: parsed.body || "Han sortit"
      };
    } catch (e) {
      payload.body = event.data.text() || "Han sortit";
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      silent: true,
      tag: "casagroga-exit-alert",
      renotify: true
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) {
        return clients.openWindow("./");
      }
    })
  );
});
