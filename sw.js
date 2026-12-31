// Notifications de l'appli MRE. Ce fichier ne garde aucune page en mémoire : l'appli se charge toujours en ligne.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.titre || "Mont Royal Express", { body: d.texte || "Ouvre l'appli pour voir.", icon: "icone-192.png", badge: "icone-192.png", tag: "mre-" + (d.id || Date.now()), data: { ouvrir: d.ouvrir || "accueil" } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close(); const o = (e.notification.data || {}).ouvrir || "accueil";
  e.waitUntil((async () => {
    const l = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of l) if (c.url.startsWith(self.registration.scope)) { try { await c.focus(); c.postMessage({ ouvrir: o }); return; } catch (x) {} }
    await self.clients.openWindow("./?ouvrir=" + encodeURIComponent(o));
  })());
});
