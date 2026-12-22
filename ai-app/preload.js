// Kural Kurabiyesi — arayüz ile ana süreç arasındaki dar köprü.
// Arayüz yalnızca window.kurabiye.post(yol, gövde) çağırabilir; Node.js ya da dosya sistemi erişimi yoktur.
"use strict";
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("kurabiye", {
  masaustu: true,
  post: (yol, govde) => ipcRenderer.invoke("api:post", String(yol), govde)
});
