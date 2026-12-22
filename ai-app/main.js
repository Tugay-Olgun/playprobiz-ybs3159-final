// Kural Kurabiyesi — Electron ana süreci (masaüstü uygulaması)
// Arayüz yerel dosyadan (src/renderer) açılır. Yapay zekâ ve rezervasyon istekleri, anahtarı sunucuda tutan
// Play ProBiz API'sine (Vercel) gider. Uygulamanın içinde hiçbir API anahtarı yoktur.
"use strict";
const { app, BrowserWindow, ipcMain, shell, Menu, session } = require("electron");
const path = require("node:path");

const API_BASE = process.env.PLAYPROBIZ_API_BASE || "https://playprobiz.vercel.app";
const ALLOWED_PATHS = new Set(["/api/asistan", "/api/reservation"]);
const MAX_BODY = 20 * 1024;

if (!app.requestSingleInstanceLock()) app.quit();

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 520,
    height: 820,
    minWidth: 380,
    minHeight: 560,
    title: "Kural Kurabiyesi",
    backgroundColor: "#120826",
    icon: path.join(__dirname, "build", process.platform === "win32" ? "icon.ico" : "icon.png"),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
      devTools: !app.isPackaged
    }
  });
  win.loadFile(path.join(__dirname, "src", "renderer", "index.html"));
  win.once("ready-to-show", () => win.show());

  // Uygulama penceresi başka bir sayfaya gidemez; bağlantılar sistem tarayıcısında açılır.
  win.webContents.setWindowOpenHandler(({ url }) => {
    openExternalSafe(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith("file://")) {
      e.preventDefault();
      openExternalSafe(url);
    }
  });
}

function openExternalSafe(url) {
  try {
    const u = new URL(url);
    if (u.protocol === "https:" || u.protocol === "tel:" || u.protocol === "mailto:") shell.openExternal(u.toString());
  } catch { /* geçersiz adres yok sayılır */ }
}

// Arayüzden gelen API isteği: yalnızca izinli iki uç noktaya, yalnızca POST + JSON.
ipcMain.handle("api:post", async (event, reqPath, body) => {
  if (!event.senderFrame || !event.senderFrame.url.startsWith("file://")) return { status: 403, data: { ok: false, message: "İzin yok." } };
  if (typeof reqPath !== "string" || !ALLOWED_PATHS.has(reqPath)) return { status: 400, data: { ok: false, message: "Geçersiz istek." } };
  let json;
  try {
    json = JSON.stringify(body ?? {});
  } catch {
    return { status: 400, data: { ok: false, message: "Geçersiz istek." } };
  }
  if (json.length > MAX_BODY) return { status: 413, data: { ok: false, message: "İstek çok büyük." } };

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 30000);
  try {
    const resp = await fetch(API_BASE + reqPath, {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": `KuralKurabiyesi/${app.getVersion()} (masaustu)` },
      body: json,
      signal: ctl.signal
    });
    let data = {};
    try { data = await resp.json(); } catch { /* boş yanıt */ }
    return { status: resp.status, data };
  } catch {
    return { status: 0, data: { ok: false, message: "Play ProBiz sunucusuna ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene." } };
  } finally {
    clearTimeout(timer);
  }
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  // Arayüz hiçbir izin (kamera, mikrofon, konum, bildirim) istemez.
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false));
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on("second-instance", () => {
  if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
});

app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
