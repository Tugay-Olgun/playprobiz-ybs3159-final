/* ==========================================================================
   Play ProBiz — 3B SANAL TUR
   Kafenin krokisine göre kodla modellenmiş, içinde yürünebilen 3 boyutlu kafe.

   - Üst menüdeki "Sanal Tur" (sanal-tur.html) sayfasında açılır.
     Bu dosya ve three.js yalnızca o sayfada indirilir; diğer sayfaları yavaşlatmaz.
   - Bilgisayar: sürükle = etrafa bak · W A S D / ok tuşları = yürü · zemine tıkla = oraya git
   - Telefon:    sürükle = etrafa bak · sol alttaki kol = yürü · zemine dokun = oraya git
   - "Hareketi azalt" ayarı açıksa yürüyüş animasyonu yerine doğrudan geçiş yapılır.

   Ölçüler metredir. x: kitaplık duvarından balkona, z: neon duvardan caddeye doğru artar.
   ========================================================================== */
import * as T from "./vendor/three-tur.min.js";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const dokunmatik = window.matchMedia("(pointer: coarse)").matches;
const PI = Math.PI;

/* --- Kafenin planı ------------------------------------------------------- */
const YUK = 4;                                   // tavan yüksekliği
const KAPI = { x: 15.6, z: 13.6 };               // köşedeki giriş
const IC = [[0, 0], [18, 0], [18, 11.2], [13.2, 16], [0, 16]];
const DIS = [[18, 0], [21.2, 0], [21.2, 15], [17, 19.2], [12, 19.2], [12, 16], [13.2, 16], [18, 11.2]];
const GECIT = 1.05;                              // kapı boşluğunun yarısı
const k7 = Math.SQRT1_2;
const DUVARLAR = [
  [0, 0, 18, 0], [0, 0, 0, 16], [0, 16, 13.2, 16], [18, 0, 18, 11.2],
  [13.2, 16, KAPI.x - GECIT * k7, KAPI.z + GECIT * k7],
  [KAPI.x + GECIT * k7, KAPI.z - GECIT * k7, 18, 11.2],
  [18, 0, 21.2, 0], [21.2, 0, 21.2, 15], [21.2, 15, 17, 19.2], [17, 19.2, 12, 19.2], [12, 19.2, 12, 16],
];
const engeller = [];                             // {x, z, w, d} — yürünemeyen eşyalar
const engel = (x, z, w, d) => engeller.push({ x, z, w, d });

/* Duraklar: durulacak nokta, bakılacak nokta, işaretin yeri ve ilgili sayfa.
   Başlık, metin ve fotoğraflar sanal-tur.html içindeki #mekanTurVerisi'nden gelir. */
const DURAK = {
  cephe:     { p: [18.5, 16.5], b: [15.6, 2.3, 13.6], i: [15.95, 2.3, 13.95], link: ["iletisim.html", "Bizi bul"] },
  lounge:    { p: [10.6, 11.9], b: [7.9, 0.6, 14.5], i: [8.2, 1.7, 14.1] },
  atolye:    { p: [3.0, 12.6], b: [0, 1.4, 13.2], i: [0.6, 2.35, 13.2], link: ["bardak-studyosu.html", "Bardağını tasarla"] },
  kutuphane: { p: [4.3, 5.7], b: [0, 1.75, 5.4], i: [0.7, 2.3, 7.6], link: ["oyunlar.html", "Oyunları incele"] },
  masalar:   { p: [7.1, 8.5], b: [8.5, 0.7, 7.1], i: [8.5, 1.75, 7.1], link: ["rezervasyon.html", "Masa ayırt"] },
  neon:      { p: [5.7, 5.7], b: [5.4, 2.05, 0], i: [8.4, 2.3, 0.5] },
  vitrin:    { p: [13.5, 6.4], b: [13.5, 1.15, 4], i: [13.4, 1.95, 4], link: ["menu.html", "Menüye bak"] },
  magaza:    { p: [14.8, 3.05], b: [15, 1.6, 0], i: [15, 2.65, 0.6], link: ["magaza.html", "Mağazaya git"] },
  balkon:    { p: [18.75, 9.3], b: [20.3, 1.0, 4.2], i: [20.2, 2.0, 6.7], link: ["rezervasyon.html", "Masa ayırt"] },
};
const KURABIYELER = [[10.35, 1.15, 15.35], [16.6, 1.19, 3.9], [0.42, 1.08, 14.9], [20.25, 1.17, 1.6], [2.9, 0.86, 9.9]];

/* --- Küçük yardımcılar ---------------------------------------------------- */
let tohum = 7;                                   // sabit tohum: kafe herkeste aynı görünür
const rs = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; };
const sec = (a) => a[Math.floor(rs() * a.length)];
const icinde = (poly, x, z) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
};
const segUzaklik = (x, z, [x1, z1, x2, z2]) => {
  const dx = x2 - x1, dz = z2 - z1;
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - x1 - t * dx, z - z1 - t * dz);
};
const aciFark = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };

/* --- Yürünebilir alan + yol bulma ----------------------------------------- */
const H = 0.2, NX = 108, NZ = 98;
let acik = null;
function izgaraKur() {
  acik = new Uint8Array(NX * NZ);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const x = (i + 0.5) * H, z = (j + 0.5) * H;
    if (!icinde(IC, x, z) && !icinde(DIS, x, z)) continue;
    if (DUVARLAR.some((s) => segUzaklik(x, z, s) < 0.32)) continue;
    if (engeller.some((e) => Math.abs(x - e.x) < e.w / 2 + 0.22 && Math.abs(z - e.z) < e.d / 2 + 0.22)) continue;
    acik[j * NX + i] = 1;
  }
}
const bos = (x, z) => {
  const i = Math.floor(x / H), j = Math.floor(z / H);
  return i >= 0 && j >= 0 && i < NX && j < NZ && acik[j * NX + i] === 1;
};
function enYakinBos(x, z, menzil = 1.6) {
  if (bos(x, z)) return [x, z];
  let en = null, eu = menzil;
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    if (!acik[j * NX + i]) continue;
    const u = Math.hypot((i + 0.5) * H - x, (j + 0.5) * H - z);
    if (u < eu) { eu = u; en = [(i + 0.5) * H, (j + 0.5) * H]; }
  }
  return en;
}
const duzGecit = (a, b) => {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.02);
  for (let k = 0; k <= n; k++) if (!bos(a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n)) return false;
  return true;
};
function yolBul(a, b) {
  const bas = enYakinBos(...a, 3), son = enYakinBos(...b, 3);
  if (!bas || !son) return null;
  const idx = (p) => Math.floor(p[1] / H) * NX + Math.floor(p[0] / H);
  const s = idx(bas), e = idx(son), g = new Float32Array(NX * NZ).fill(1e9), once = new Int32Array(NX * NZ).fill(-1);
  const kapali = new Uint8Array(NX * NZ), kova = [[s]];   // kova kuyruklu Dijkstra
  g[s] = 0;
  for (let d = 0; d < kova.length && !kapali[e]; d++) for (const c of kova[d] || []) {
    if (kapali[c]) continue;
    kapali[c] = 1;
    const ci = c % NX, cj = (c / NX) | 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ni = ci + di, nj = cj + dj, n = nj * NX + ni;
      if ((!di && !dj) || ni < 0 || nj < 0 || ni >= NX || nj >= NZ || !acik[n]) continue;
      if (di && dj && (!acik[cj * NX + ni] || !acik[nj * NX + ci])) continue;
      const yeni = g[c] + (di && dj ? 1.414 : 1);
      if (yeni < g[n] - 1e-4) { g[n] = yeni; once[n] = c; const kb = Math.floor(yeni) <= d ? d + 1 : Math.floor(yeni); (kova[kb] ||= []).push(n); }
    }
  }
  if (!kapali[e]) return null;
  const ham = [];
  for (let c = e; c !== -1; c = once[c]) ham.push([((c % NX) + 0.5) * H, (((c / NX) | 0) + 0.5) * H]);
  ham.reverse(); ham[ham.length - 1] = son;
  const yol = [];                                 // gereksiz köşeleri at
  for (let i = 0; i < ham.length - 1;) {
    let j = ham.length - 1;
    while (j > i + 1 && !duzGecit(ham[i], ham[j])) j--;
    yol.push(ham[j]); i = j;
  }
  return yol.length ? yol : [son];
}

/* --- Dokular (tuvale çizilir, dosya indirilmez) --------------------------- */
function doku(w, h, ciz, tekrar) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  ciz(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  if (tekrar) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(tekrar[0], tekrar[1]); }
  return t;
}
const lekeli = (renk, acikR, koyuR) => (g, w, h) => {
  g.fillStyle = renk; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const x = rs() * w, y = rs() * h, r = 20 + rs() * 90;
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {   // kenarlarda dikiş görünmesin
      if (x + ox + r < 0 || x + ox - r > w || y + oy + r < 0 || y + oy - r > h) continue;
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      gr.addColorStop(0, i % 2 ? acikR : koyuR); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
  }
  for (let i = 0; i < 2600; i++) { g.fillStyle = rs() > 0.5 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.06)"; g.fillRect(rs() * w, rs() * h, 2, 2); }
};
const ahsapCiz = (tahta) => (g, w, h) => {
  const n = tahta;
  for (let i = 0; i < n; i++) {
    const v = 205 + rs() * 50; g.fillStyle = `rgb(${v},${v * 0.985},${v * 0.96})`; g.fillRect(0, (i * h) / n, w, h / n);
    for (let k = 0; k < 26; k++) {
      const y = (i + rs()) * (h / n); g.strokeStyle = `rgba(70,35,10,${0.04 + rs() * 0.12})`; g.lineWidth = 0.6 + rs() * 1.6;
      g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + rs() * 6 - 3, w * 0.7, y + rs() * 6 - 3, w, y); g.stroke();
    }
    g.fillStyle = "rgba(30,14,4,.55)"; g.fillRect(0, (i * h) / n, w, 1.5);
  }
};
const yaziDoku = (w, h, ciz) => doku(w, h, ciz);

/* ==========================================================================
   SAHNE
   ========================================================================== */
function sahneKur(logoDoku) {
  const sahne = new T.Scene();
  const M = {
    mat: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }),
    kumas: new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: 0.4 }),
    parlak: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 }),
    metal: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.6 }),
    ahsap: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, map: doku(512, 512, ahsapCiz(4), [1, 1]) }),
    isik: new T.MeshBasicMaterial({ vertexColors: true }),
  };
  const yigin = {};
  let cerceve = new T.Matrix4();
  const mm = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), bir = new T.Vector3(1, 1, 1), v3 = new T.Vector3(), cc = new T.Color();

  // Aynı malzemeli bütün parçalar tek modelde birleştirilir: telefonda da akıcı kalır.
  function ekle(m, g, renk, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, golge = true) {
    g = g.index ? g.toNonIndexed() : g;
    for (const ad of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(ad)) g.deleteAttribute(ad);
    g.clearGroups();
    mm.compose(v3.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz, "YXZ")), bir).premultiply(cerceve);
    g.applyMatrix4(mm);
    cc.set(renk);
    const n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = cc.r; a[i * 3 + 1] = cc.g; a[i * 3 + 2] = cc.b; }
    g.setAttribute("color", new g.attributes.position.constructor(a, 3));
    (yigin[m + (golge ? "" : "|")] ||= []).push(g);
  }
  function kutuG(w, h, d) {                       // doku ölçeği metreye göre
    const g = new T.BoxGeometry(w, h, d), u = g.attributes.uv, o = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let i = 0; i < 24; i++) { const [a, b] = o[i >> 2]; u.setXY(i, u.getX(i) * a * 0.8, u.getY(i) * b * 0.8); }
    return g;
  }
  const kutu = (m, renk, w, h, d, x, y, z, ry, rx, rz, golge) => ekle(m, kutuG(w, h, d), renk, x, y, z, ry, rx, rz, golge);
  const yuvarlak = (m, renk, w, h, d, r, x, y, z, ry, rx, rz) => ekle(m, new T.RoundedBoxGeometry(w, h, d, 2, r), renk, x, y, z, ry, rx, rz);
  const silindir = (m, renk, r1, r2, h, x, y, z, seg = 14, rx = 0, rz = 0) => ekle(m, new T.CylinderGeometry(r1, r2, h, seg), renk, x, y, z, 0, rx, rz);
  const kure = (m, renk, r, x, y, z, sx = 1, sy = 1, sz = 1, seg = 14) => ekle(m, new T.SphereGeometry(r, seg, Math.ceil(seg * 0.7)).scale(sx, sy, sz), renk, x, y, z);
  function yer(x, y, z, ry, fn) {
    const eski = cerceve;
    cerceve = eski.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x, y, z));
    fn(); cerceve = eski;
  }
  function levha(map, w, h, x, y, z, ry, sec2 = {}) {
    const { ekleme, isikli = true, rx = 0, ...kalan } = sec2;
    const Mt = isikli ? T.MeshBasicMaterial : T.MeshStandardMaterial;
    const o = new T.Mesh(new T.PlaneGeometry(w, h), new Mt({ map, transparent: true, depthWrite: false, toneMapped: !isikli, ...(ekleme ? { blending: T.AdditiveBlending } : {}), ...kalan }));
    o.position.set(x, y, z); o.rotation.set(rx, ry, 0, "YXZ"); sahne.add(o); return o;
  }

  const MOR = "#3d1568", KOYU = "#1b1b22", CEVIZ = "#8a5a35", KOYUCEVIZ = "#5a3820";
  const SANDALYE = ["#6d2456", "#c99518", "#1f3f73", "#6d2456", "#c99518"];
  const parilti = doku(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.4, "rgba(255,255,255,.32)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const hale = (renk, w, h, x, y, z, ry, op = 0.5, rx = 0) => levha(parilti, w, h, x, y, z, ry, { ekleme: true, color: renk, opacity: op, rx, fog: false });

  // eşyaların altındaki yumuşak temas gölgesi
  const golgeLeke = (x, z, w, d, op = 0.55) => { const o = levha(parilti, w, d, x, 0.018, z, 0, { color: "#1a0d14", opacity: op, rx: -PI / 2 }); o.renderOrder = 1; };

  /* Zemin, tavan */
  const sekil = (p, ters) => { const s = new T.Shape(); p.forEach(([x, z], i) => (i ? s.lineTo(x, ters ? -z : z) : s.moveTo(x, ters ? -z : z))); return new T.ShapeGeometry(s); };
  const zemin = (p, malz, y) => { const o = new T.Mesh(sekil(p, true).rotateX(-PI / 2), malz); o.position.y = y; o.receiveShadow = true; sahne.add(o); return o; };
  zemin(IC, new T.MeshStandardMaterial({ map: doku(1024, 1024, lekeli("#83786f", "rgba(255,240,220,.07)", "rgba(60,45,35,.08)"), [0.16, 0.16]), roughness: 0.38, envMapIntensity: 0.55 }), 0);
  zemin(DIS, new T.MeshStandardMaterial({ map: doku(1024, 1024, ahsapCiz(7), [0.8, 0.8]), color: "#9a6a4a", roughness: 0.8 }), 0);
  const tavan = new T.Mesh(sekil(IC, false).rotateX(PI / 2), new T.MeshStandardMaterial({ color: "#5d5660", roughness: 1 })); tavan.position.y = YUK; sahne.add(tavan);
  const kaldirim = new T.Mesh(new T.PlaneGeometry(120, 120), new T.MeshStandardMaterial({ map: doku(512, 512, (g, w, h) => { lekeli("#8d8790", "rgba(255,255,255,.05)", "rgba(0,0,0,.06)")(g, w, h); g.strokeStyle = "rgba(0,0,0,.22)"; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } }, [40, 40]), roughness: 0.95 }));
  kaldirim.rotation.x = -PI / 2; kaldirim.position.set(20, -0.16, 20); sahne.add(kaldirim);
  kutu("mat", "#3b3a42", 80, 0.02, 9, 10, -0.15, 29, 0, 0, 0, false);
  kutu("mat", "#3b3a42", 9, 0.02, 80, 31, -0.148, 6, 0, 0, 0, false);
  for (let i = 0; i < 12; i++) { kutu("mat", "#d8d4c8", 1.6, 0.02, 0.14, -20 + i * 4, -0.135, 29, 0, 0, 0, false); kutu("mat", "#d8d4c8", 0.14, 0.02, 1.6, 31, -0.133, -22 + i * 4, 0, 0, 0, false); }
  // teras kenarı
  DIS.forEach(([x1, z1], i) => { if (i < 1 || i > 5) return; const [x2, z2] = DIS[i + 1] || DIS[0]; if (i === 5) return; kutu("mat", "#4a2f22", Math.hypot(x2 - x1, z2 - z1), 0.17, 0.1, (x1 + x2) / 2, -0.09, (z1 + z2) / 2, Math.atan2(-(z2 - z1), x2 - x1)); });

  /* Duvarlar */
  const beton = new T.MeshStandardMaterial({ map: doku(1024, 512, lekeli("#a99d92", "rgba(255,245,230,.07)", "rgba(50,40,40,.08)")), roughness: 0.95 });
  const morDuvar = new T.MeshStandardMaterial({ color: "#4a1c80", roughness: 0.9 });
  const duvar = (malz, w, x, z, ry) => { const o = new T.Mesh(new T.PlaneGeometry(w, YUK), malz); o.position.set(x, YUK / 2, z); o.rotation.y = ry; o.receiveShadow = true; sahne.add(o); };
  duvar(morDuvar, 10.6, 5.3, 0, 0); duvar(beton, 7.4, 14.3, 0, 0); duvar(beton, 16, 0, 8, PI / 2);
  kutu("mat", "#2a2530", 0.3, YUK + 0.4, 0.3, 10.6, YUK / 2, 0.12);
  kutu("mat", "#2a2530", 18.3, 0.12, 0.05, 9, 0.06, 0.02); kutu("mat", "#2a2530", 0.05, 0.12, 16, 0.02, 0.06, 8);
  // balkonun arka duvarı
  kutu("mat", "#6f6670", 3.4, 5.6, 0.2, 19.6, 2.6, -0.1);

  /* Cam cepheler */
  const cam = new T.MeshStandardMaterial({ color: "#bcd3e6", transparent: true, opacity: 0.1, roughness: 0.05, metalness: 0.2, depthWrite: false, side: T.DoubleSide, envMapIntensity: 0.9 });
  const camEkle = (w, h, x, y, z, ry) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), cam); o.position.set(x, y, z); o.rotation.y = ry; sahne.add(o); };
  function cephe(x1, z1, x2, z2, n) {
    const L = Math.hypot(x2 - x1, z2 - z1), ry = Math.atan2(-(z2 - z1), x2 - x1);
    yer((x1 + x2) / 2, 0, (z1 + z2) / 2, ry, () => {
      for (let i = 0; i <= n; i++) kutu("metal", KOYU, 0.09, YUK, 0.12, -L / 2 + (i * L) / n, YUK / 2, 0);
      for (const y of [0.06, 2.6, YUK - 0.08]) kutu("metal", KOYU, L, y === 2.6 ? 0.08 : 0.14, 0.11, 0, y, 0);
    });
    camEkle(L, YUK, (x1 + x2) / 2, YUK / 2, (z1 + z2) / 2, ry);
  }
  cephe(0, 16, 13.2, 16, 8); cephe(18, 11.2, 18, 0, 7);

  /* Köşe giriş: kolonlar, tabela, açılan kapı */
  const kapilar = [];
  yer(KAPI.x, 0, KAPI.z, PI / 4, () => {
    for (const s of [-1, 1]) {
      kutu("mat", "#26202e", 0.5, YUK, 0.5, s * 3.3, YUK / 2, 0);
      kutu("metal", KOYU, 0.1, 2.7, 0.14, s * 1.1, 1.35, 0);
      kutu("metal", KOYU, 2, 0.12, 0.12, s * 2.1, 0.06, 0);
    }
    kutu("metal", KOYU, 6.2, 0.14, 0.2, 0, 2.7, 0);
    kutu("mat", MOR, 6.4, 1.3, 0.3, 0, 3.4, 0.02);
    kutu("isik", "#b14bff", 6.2, 0.035, 0.03, 0, 2.8, 0.19, 0, 0, 0, false);
  });
  for (const s of [-1, 1]) camEkle(1.95, 2.6, KAPI.x + s * 2.1 * k7, 1.35, KAPI.z - s * 2.1 * k7, PI / 4);
  for (const s of [-1, 1]) {
    const g = new T.Group();
    const cm = new T.MeshStandardMaterial({ color: KOYU, roughness: 0.4, metalness: 0.6 });
    const p = (w, h, x, y) => { const o = new T.Mesh(new T.BoxGeometry(w, h, 0.06), cm); o.position.set(x, y, 0); g.add(o); };
    p(1.04, 0.1, 0, 0.07); p(1.04, 0.08, 0, 2.58); p(0.07, 2.55, -0.49, 1.32); p(0.07, 2.55, 0.49, 1.32);
    const c = new T.Mesh(new T.PlaneGeometry(0.95, 2.5), cam); c.position.y = 1.32; g.add(c);
    const kol = new T.Mesh(new T.BoxGeometry(0.04, 0.7, 0.14), new T.MeshStandardMaterial({ color: "#d9b56a", metalness: 0.8, roughness: 0.3 })); kol.position.set(-s * 0.38, 1.15, 0); g.add(kol);
    g.rotation.y = PI / 4; sahne.add(g); kapilar.push({ g, s });
  }
  const tabela = (w, x, y, z, ry, op = 0.5) => { hale("#a43cff", w * 1.7, w * 1.15, x, y, z, ry, op); const nx = Math.sin(ry) * 0.03, nz = Math.cos(ry) * 0.03; return levha(logoDoku, w, w * 0.578, x + nx, y, z + nz, ry, { fog: false }); };
  tabela(2.3, KAPI.x + 0.21 * k7, 3.42, KAPI.z + 0.21 * k7, PI / 4, 0.35);

  /* Binanın üst katları ve cephe bandı (yalnızca dışarıdan görünür) */
  const bina = doku(512, 512, (g, w, h) => {
    g.fillStyle = "#d9d0c6"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) { const X = 30 + x * 165, Y = 40 + y * 250; g.fillStyle = "#b9aea2"; g.fillRect(X - 10, Y - 10, 122, 180); g.fillStyle = sec(["#f7cf82", "#46536b", "#3b4559", "#55627a"]); g.fillRect(X, Y, 102, 160); g.fillStyle = "#e9e3da"; g.fillRect(X + 48, Y, 6, 160); g.fillStyle = "#a79c90"; g.fillRect(0, y * 250 + 238, w, 8); }
  });
  const cepheler = [];
  const cepheM = (tx, ty) => { const t = bina.clone(); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(tx, ty); t.needsUpdate = true; const m = new T.MeshStandardMaterial({ map: t, roughness: 0.95, envMapIntensity: 0.5 }); cepheler.push(m); return m; };
  const ustDuvar = (w, h, x, y, z, ry, tx, ty) => { const o = new T.Mesh(new T.PlaneGeometry(w, h), cepheM(tx, ty)); o.position.set(x, y, z); o.rotation.y = ry; sahne.add(o); };
  ustDuvar(13.4, 9, 6.6, 9.1, 16.12, 0, 2, 1.5); ustDuvar(11.4, 9, 18.12, 9.1, 5.6, PI / 2, 2, 1.5); ustDuvar(6.9, 9, KAPI.x + 0.1, 9.1, KAPI.z + 0.1, PI / 4, 1, 1.5);
  kutu("mat", "#241a33", 13.3, 0.7, 0.25, 6.6, 4.3, 16.05); kutu("mat", "#241a33", 0.25, 0.7, 11.3, 18.05, 4.3, 5.6); yer(KAPI.x, 0, KAPI.z, PI / 4, () => kutu("mat", "#241a33", 6.9, 0.7, 0.4, 0, 4.36, 0.03));
  tabela(1.7, 9.5, 4.35, 16.22, 0, 0.25); tabela(1.7, 18.22, 4.35, 8, PI / 2, 0.25);

  /* Karşı binalar, palmiyeler */
  for (const [x, z, w, d, h, ry] of [[-6, 40, 16, 8, 13, 0], [11, 41, 15, 8, 16, 0], [28, 40, 14, 8, 12, 0], [42, 18, 8, 16, 14, 0], [42, 0, 8, 16, 17, 0], [44, 36, 10, 10, 15, 0], [41, -18, 8, 15, 12, 0], [-14, 22, 8, 12, 13, 0], [-24, 38, 14, 8, 15, 0]]) {
    const o = new T.Mesh(new T.BoxGeometry(w, h, d), cepheM(Math.round(Math.max(w, d) / 6), Math.round(h / 6))); o.position.set(x, h / 2 - 0.2, z); o.rotation.y = ry;  sahne.add(o);
  }
  function yaprak(x, y, z, L, aci, egim, renk, en = 0.16) {
    // kıvrılan yaprak: iki parça
    const cx = Math.cos(aci), sz = Math.sin(aci), a = L * 0.55, b = L * 0.55;
    const y1 = y + Math.sin(egim) * a, r1 = Math.cos(egim) * a, e2 = egim - 0.9;
    ekle("kumas", new T.ConeGeometry(en, a, 4).scale(1, -1, 0.16).rotateZ(-PI / 2).scale(1, 1, 1), renk, x + cx * r1 / 2, (y + y1) / 2, z + sz * r1 / 2, -aci, 0, egim);
    ekle("kumas", new T.ConeGeometry(en, b, 4).scale(1, 1, 0.16).rotateZ(-PI / 2), renk, x + cx * (r1 + Math.cos(e2) * b / 2), y1 + Math.sin(e2) * b / 2, z + sz * (r1 + Math.cos(e2) * b / 2), -aci, 0, e2);
  }
  function palmiye(x, z, h) {
    silindir("mat", "#7a5b42", 0.16, 0.26, h, x, h / 2 - 0.16, z, 8);
    for (let i = 0; i < 15; i++) yaprak(x, h - 0.2, z, 2.1 + rs() * 0.7, i * 2.4, 0.15 + (i % 3) * 0.35, sec(["#2f6b34", "#3a7d3b", "#28602f"]), 0.24);
  }
  for (const [x, z, h] of [[2, 22.8, 5.2], [9, 23.2, 6], [25, 3, 5.6], [25.2, 11, 5], [-5, 22.5, 5.5], [25, 24, 5.4]]) palmiye(x, z, h);
  function saksi(x, z, b = 1, eng = true) {
    silindir("mat", "#26262d", 0.24 * b, 0.18 * b, 0.45 * b, x, 0.225 * b, z, 16);
    silindir("mat", "#2d1d12", 0.22 * b, 0.22 * b, 0.02, x, 0.45 * b, z, 16);
    for (let i = 0; i < 13; i++) yaprak(x, 0.45 * b, z, (0.75 + rs() * 0.45) * b, i * 2.4, 1.25 - (i % 4) * 0.2, sec(["#2f7a3a", "#3c8f45", "#246030"]), 0.075 * b);
    if (eng) engel(x, z, 0.45 * b, 0.45 * b);
  }
  saksi(0.65, 15.4, 1.25); saksi(12.6, 15.2, 1.2); saksi(10.75, 0.65, 1.2); saksi(17.45, 10.6, 1.1); saksi(12.6, 16.6, 1.2); saksi(20.6, 11.8, 1.1);

  /* Kütüphane */
  const KUTU = ["#a8322d", "#d9822b", "#e0b23a", "#2f6f8f", "#2b3f73", "#6b2f8a", "#33734a", "#c9bfae", "#7a1f3d", "#1f2b3a", "#d45f7a", "#e8dcc2", "#4b8f8c"];
  function raf(z1, z2) {
    const L = z2 - z1, o = (z1 + z2) / 2, ust = 3.2, kat = 8, a = ust / kat;
    kutu("isik", "#6e3d17", 0.02, ust, L, 0.03, ust / 2, o, 0, 0, 0, false);
    const bolme = Math.round(L / 1.15);
    for (let i = 0; i <= bolme; i++) kutu("ahsap", "#b07a48", 0.4, ust, 0.045, 0.21, ust / 2, z1 + (i * L) / bolme);
    for (let k = 0; k <= kat; k++) {
      kutu("ahsap", "#b07a48", 0.4, 0.04, L, 0.21, k * a + (k ? 0 : 0.05), o);
      if (k > 0) kutu("isik", "#ffc46b", 0.02, 0.015, L - 0.05, 0.36, k * a - 0.03, o, 0, 0, 0, false);
      if (k === kat) break;
      for (let i = 0; i < bolme; i++) {
        let z = z1 + (i * L) / bolme + 0.04; const son = z1 + ((i + 1) * L) / bolme - 0.04;
        while (z < son - 0.06) {
          if (rs() < 0.2 && son - z > 0.34) {     // yatık istif
            let y = k * a + 0.03; const w = 0.3;
            for (let n = 0; n < 4; n++) { const h = 0.05 + rs() * 0.03; if (y + h > (k + 1) * a - 0.05) break; kutu("mat", sec(KUTU), 0.27, h, w - rs() * 0.04, 0.2, y + h / 2, z + w / 2, 0, 0, 0, false); y += h + 0.003; }
            z += w + 0.015; continue;
          }
          const w = Math.min(0.04 + rs() * 0.06, son - z), h = a * (0.58 + rs() * 0.24), r = sec(KUTU);
          kutu("mat", r, 0.27, h, w - 0.004, 0.2, k * a + 0.03 + h / 2, z + w / 2, 0, 0, 0, false);
          if (w > 0.05) kutu("mat", sec(["#fff3d6", "#ffd76a", "#ffffff", "#1a1026"]), 0.004, h * 0.4, w * 0.5, 0.337, k * a + 0.03 + h * 0.55, z + w / 2, 0, 0, 0, false);
          z += w;
        }
      }
    }
    engel(0.21, o, 0.42, L);
  }
  raf(0.5, 5.1); raf(5.9, 10.5);
  kutu("mat", MOR, 0.5, YUK, 0.8, 0.25, YUK / 2, 5.5); engel(0.25, 5.5, 0.5, 0.8);
  for (const z of [0.9, 4.6, 6.3, 10.1]) for (let i = 0; i < 9; i++) yaprak(0.24, 3.26, z + (rs() - 0.5) * 0.3, 0.6 + rs() * 0.3, (rs() - 0.5) * 2.6, 0.5 - rs() * 0.5, sec(["#2f7a3a", "#3c8f45"]), 0.07);
  for (const z of [2.6, 8.3]) {                   // merdivenler
    for (const s of [-0.22, 0.22]) kutu("ahsap", KOYUCEVIZ, 0.05, 3.3, 0.05, 0.66, 1.6, z + s, 0, 0, 0.13);
    for (let i = 0; i < 9; i++) kutu("ahsap", KOYUCEVIZ, 0.05, 0.03, 0.44, 0.85 - i * 0.045, 0.28 + i * 0.35, z);
    engel(0.66, z, 0.5, 0.55);
  }
  kutu("metal", KOYU, 0.03, 0.03, 10, 0.46, 3.02, 5.5);
  const neonDaire = (renk, ciz) => doku(256, 256, (g) => { g.shadowColor = renk; g.shadowBlur = 22; g.strokeStyle = "#fff"; g.lineWidth = 7; for (const s of [renk, "#ffffff"]) { g.strokeStyle = s; g.lineWidth = s === renk ? 11 : 4; g.beginPath(); g.arc(128, 128, 98, 0, 7); g.stroke(); ciz(g); } });
  const zarNeon = neonDaire("#ffb52e", (g) => { g.beginPath(); for (let i = 0; i <= 6; i++) { const a = (i * PI) / 3 + PI / 6; g.lineTo(128 + 58 * Math.cos(a), 128 + 58 * Math.sin(a)); } g.moveTo(128, 128); g.lineTo(128, 186); g.moveTo(128, 128); g.lineTo(178, 99); g.moveTo(128, 128); g.lineTo(78, 99); g.stroke(); });
  const kurabiyeNeon = neonDaire("#8a5bff", (g) => { for (const [x, y] of [[98, 100], [150, 92], [168, 146], [118, 160], [130, 122]]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.stroke(); } });
  levha(zarNeon, 0.62, 0.62, 0.52, 2.9, 5.5, PI / 2, { fog: false }); levha(kurabiyeNeon, 0.62, 0.62, 0.52, 2.1, 5.5, PI / 2, { fog: false });
  hale("#ffb52e", 1.6, 1.6, 0.53, 2.9, 5.5, PI / 2, 0.25); hale("#8a5bff", 1.6, 1.6, 0.53, 2.1, 5.5, PI / 2, 0.3);

  /* Neon logo duvarı + minderli bank */
  const logoAna = tabela(3.9, 5.4, 2.55, 0.06, 0, 0.42);
  kutu("isik", "#d06bff", 9.4, 0.03, 0.03, 5.5, 1.18, 0.05, 0, 0, 0, false);
  hale("#a43cff", 11, 1.5, 5.5, 1.2, 0.045, 0, 0.55);
  kutu("ahsap", KOYUCEVIZ, 9.4, 0.36, 0.6, 5.5, 0.18, 0.36);
  for (let i = 0; i < 6; i++) { yuvarlak("kumas", "#5b2140", 1.54, 0.14, 0.62, 0.05, 1.58 + i * 1.567, 0.43, 0.37); yuvarlak("kumas", "#4c1b52", 1.54, 0.55, 0.14, 0.05, 1.58 + i * 1.567, 0.78, 0.1); }
  for (let i = 0; i < 14; i++) yuvarlak("kumas", sec(["#e07b1f", "#1f3563", "#7b2cbf", "#e07b1f", "#c99518"]), 0.4, 0.38, 0.13, 0.06, 1.15 + i * 0.66 + rs() * 0.12, 0.7, 0.26, (rs() - 0.5) * 0.3, -0.3, (rs() - 0.5) * 0.25);
  engel(5.5, 0.36, 9.4, 0.72);

  /* Masalar ve üstündeki oyunlar */
  function sandalye(x, z, ry, renk) {
    yer(x, 0, z, ry, () => {                      // sırt -z yönünde
      for (const [a, b] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) ekle("ahsap", new T.CylinderGeometry(0.02, 0.014, 0.44, 7), KOYUCEVIZ, a, 0.22, b, 0, b > 0 ? -0.08 : 0.08, a > 0 ? 0.08 : -0.08);
      yuvarlak("kumas", renk, 0.46, 0.08, 0.45, 0.035, 0, 0.47, 0);
      for (const s of [-0.18, 0.18]) kutu("ahsap", KOYUCEVIZ, 0.03, 0.4, 0.03, s, 0.62, -0.215, 0, -0.12);
      yuvarlak("kumas", renk, 0.45, 0.27, 0.06, 0.028, 0, 0.8, -0.235, 0, -0.14);
    });
  }
  function fincan(x, y, z, renk = "#f4efe8", icecek = "#4a2712") {
    silindir("parlak", renk, 0.075, 0.07, 0.012, x, y + 0.006, z, 18); silindir("parlak", renk, 0.042, 0.03, 0.065, x, y + 0.045, z, 16); silindir("mat", icecek, 0.037, 0.037, 0.004, x, y + 0.0785, z, 16);
    ekle("parlak", new T.TorusGeometry(0.02, 0.006, 6, 12), renk, x + 0.05, y + 0.047, z);
  }
  const zar = (x, y, z, renk) => { const a = rs() * 3; yuvarlak("parlak", renk, 0.035, 0.035, 0.035, 0.006, x, y + 0.0175, z, a); kure("mat", "#fff", 0.0045, x, y + 0.035, z, 1, 0.3, 1, 6); };
  function lamba(x, y, z) { silindir("isik", "#ffe3ae", 0.045, 0.05, 0.13, x, y + 0.065, z, 16); hale("#ffb45e", 0.75, 0.75, x, y + 0.01, z, 0, 0.55, -PI / 2); }
  function pasta(x, y, z, renk, ust) { silindir("parlak", "#f4efe8", 0.1, 0.08, 0.012, x, y + 0.006, z, 20); yuvarlak("mat", renk, 0.1, 0.06, 0.07, 0.012, x, y + 0.042, z, rs()); kure("parlak", ust, 0.018, x, y + 0.085, z, 1, 1, 1, 10); }
  const ARAZI = ["#d9a62e", "#3f8f3a", "#8fbf4d", "#b5552b", "#7f858c"];
  const OYUN = {
    catan(y) {
      ekle("mat", new T.CylinderGeometry(0.31, 0.31, 0.012, 6), "#2f7fb3", 0, y + 0.006, 0);
      for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { if (Math.abs(a + b) > 2) continue; const x = 0.1 * (a + b / 2), z = 0.0866 * b; ekle("mat", new T.CylinderGeometry(0.054, 0.054, 0.012, 6), a || b ? sec(ARAZI) : "#e2cf98", x, y + 0.018, z, 0); if ((a + b * 2) % 2) kutu("mat", sec(["#e23b3b", "#2b62d9", "#f28c1c", "#fff"]), 0.018, 0.022, 0.018, x + 0.05, y + 0.034, z + 0.03); }
    },
    satranc(y) {
      kutu("ahsap", KOYUCEVIZ, 0.5, 0.025, 0.5, 0, y + 0.0125, 0);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
        const x = (i - 3.5) * 0.056, z = (j - 3.5) * 0.056;
        kutu("mat", (i + j) % 2 ? "#4a2c18" : "#ecd9b5", 0.056, 0.004, 0.056, x, y + 0.027, z, 0, 0, 0, false);
        if ((j < 2 || j > 5) && rs() > 0.12) { const r = j < 2 ? "#2a1540" : "#f7efe0", h = j === 1 || j === 6 ? 0.045 : 0.07; ekle("parlak", new T.CylinderGeometry(0.009, 0.018, h, 9), r, x, y + 0.029 + h / 2, z); kure("parlak", r, 0.012, x, y + 0.034 + h, z, 1, 1, 1, 8); }
      }
    },
    jenga(y) { for (let k = 0; k < 13; k++) for (let i = -1; i <= 1; i++) { if (rs() < 0.13 && k > 2 && k < 12) continue; const o = i * 0.036; kutu("ahsap", sec(["#e2bd8a", "#d9ae76", "#ecca9b"]), k % 2 ? 0.108 : 0.034, 0.022, k % 2 ? 0.034 : 0.108, k % 2 ? 0 : o, y + 0.011 + k * 0.0225, k % 2 ? o : 0); } },
    kart(y) {
      const R = ["#e23b3b", "#f2c21c", "#2b8a3e", "#2b62d9"];
      for (const [cx, cz, yon] of [[-0.38, 0.27, 0], [0.38, 0.27, 0], [-0.38, -0.27, PI], [0.38, -0.27, PI]]) for (let i = -3; i <= 3; i++) { const a = yon + i * 0.16; kutu("parlak", "#fff", 0.06, 0.002, 0.092, cx - Math.sin(a) * 0.08 * Math.cos(yon) * -1 * 0.5 + i * 0.016, y + 0.003 + (i + 3) * 0.0022, cz, -a); kutu("parlak", sec(R), 0.05, 0.002, 0.08, cx + Math.sin(a) * 0.04 * Math.cos(yon) + i * 0.016, y + 0.0042 + (i + 3) * 0.0022, cz, -a); }
      yuvarlak("mat", "#1a1026", 0.07, 0.05, 0.1, 0.004, 0.06, y + 0.026, 0); for (let i = 0; i < 5; i++) kutu("parlak", sec(R), 0.06, 0.002, 0.092, -0.07, y + 0.002 + i * 0.0025, 0, rs());
    },
    tahta(y) {
      kutu("mat", "#d6ead0", 0.52, 0.012, 0.52, 0, y + 0.006, 0);
      const R = ["#8b4a2b", "#7ec8e3", "#d94f9b", "#f08c1c", "#e23b3b", "#f2d21c", "#2b8a3e", "#2b4fb0"];
      for (let i = 0; i < 9; i++) for (const [x, z, k] of [[-0.21 + i * 0.0525, 0.232, 0], [-0.21 + i * 0.0525, -0.232, 0], [0.232, -0.21 + i * 0.0525, 1], [-0.232, -0.21 + i * 0.0525, 1]]) kutu("mat", R[(i + (k ? 3 : 0)) % 8], k ? 0.05 : 0.046, 0.003, k ? 0.046 : 0.05, x, y + 0.0135, z, 0, 0, 0, false);
      kutu("mat", "#c03", 0.26, 0.003, 0.06, 0, y + 0.0135, 0, -0.75); for (let i = 0; i < 6; i++) yuvarlak("parlak", sec(["#2b8a3e", "#e23b3b"]), 0.022, 0.022, 0.022, 0.003, -0.2 + rs() * 0.4, y + 0.026, sec([-0.18, 0.18]), 0);
    },
  };
  function masa(x, z, oyun, bankli) {
    yer(x, 0, z, 0, () => {
      yuvarlak("ahsap", CEVIZ, 1.5, 0.05, 0.85, 0.018, 0, 0.75, 0);
      kutu("ahsap", CEVIZ, 1.49, 0.046, 0.84, 0, 0.752, 0);
      for (const s of [-0.45, 0.45]) { kutu("metal", KOYU, 0.07, 0.7, 0.07, s, 0.37, 0); kutu("metal", KOYU, 0.08, 0.03, 0.6, s, 0.015, 0); }
      const y = 0.776; OYUN[oyun](y);
      lamba(0.62, y, -0.28);
      fincan(-0.6, y, 0.26); if (rs() > 0.3) fincan(0.58, y, 0.24, sec(["#5a2a92", "#f4efe8"]), sec(["#4a2712", "#c98d4f"]));
      if (rs() > 0.35) pasta(-0.6, y, -0.2, sec(["#4a2413", "#f2dfb4", "#7a2340"]), sec(["#d9263f", "#7b2cbf", "#ffd166"]));
      for (let i = 0; i < 3; i++) zar(0.36 + rs() * 0.12, y, -0.05 + rs() * 0.16, sec(["#7b2cbf", "#e23b3b", "#f4efe8", "#f2c21c"]));
    });
    for (const s of [-0.38, 0.38]) { sandalye(x + s, z + 0.74, PI, sec(SANDALYE)); if (!bankli) sandalye(x + s, z - 0.74, 0, sec(SANDALYE)); }
    golgeLeke(x, z + 0.05, 2.7, 2.7, 0.6);
    engel(x, z + (bankli ? 0.26 : 0), 1.5, bankli ? 1.4 : 1.92);
  }
  const oy = ["catan", "satranc", "jenga", "kart", "tahta"];
  let n = 0;
  for (const x of [2.9, 5.7, 8.5]) masa(x, 1.2, oy[n++ % 5], true);
  for (const z of [4.3, 7.1, 9.9]) for (const x of [2.9, 5.7, 8.5]) masa(x, z, x === 8.5 && z === 7.1 ? "catan" : oy[n++ % 5]);
  masa(11.3, 7.6, "kart"); masa(11.3, 10.2, "jenga");

  /* Bardak atölyesi */
  kutu("ahsap", CEVIZ, 0.6, 0.86, 4.2, 0.31, 0.45, 13.2); kutu("ahsap", KOYUCEVIZ, 0.64, 0.05, 4.24, 0.32, 0.9, 13.2);
  for (let i = 0; i < 4; i++) { kutu("ahsap", "#9a6a42", 0.02, 0.7, 0.98, 0.615, 0.46, 11.68 + i * 1.013); kutu("metal", KOYU, 0.03, 0.025, 0.3, 0.635, 0.72, 11.68 + i * 1.013); }
  engel(0.31, 13.2, 0.62, 4.2);
  for (const [a, b] of [[11.3, 13.05], [13.35, 15.1]]) for (let k = 0; k < 4; k++) {
    const y = 1.45 + k * 0.38; kutu("ahsap", "#b07a48", 0.26, 0.035, b - a, 0.14, y, (a + b) / 2);
    for (let z = a + 0.12; z < b - 0.08; z += 0.17) { const r = sec(["#f7f3ee", "#1d1a24", "#f7f3ee", "#6b2fa8", "#f7f3ee"]); silindir("parlak", r, 0.045, 0.042, 0.1, 0.15, y + 0.068, z, 14); ekle("parlak", new T.TorusGeometry(0.026, 0.008, 6, 12), r, 0.15, y + 0.068, z + 0.055, PI / 2); kutu("mat", sec(["#7b2cbf", "#e0852b", "#d94f9b", "#2b8a8a"]), 0.012, 0.04, 0.045, 0.188, y + 0.07, z, 0, 0, 0, false); }
  }
  yuvarlak("mat", "#24242b", 0.42, 0.28, 0.5, 0.03, 0.32, 1.07, 12.1); kutu("mat", "#f2f2f2", 0.24, 0.01, 0.3, 0.6, 1.0, 12.1, 0, 0, -0.1); kutu("isik", "#8f5bff", 0.01, 0.05, 0.12, 0.535, 1.14, 12.2, 0, 0, 0, false);   // baskı makinesi
  yuvarlak("metal", "#3a3a44", 0.34, 0.1, 0.34, 0.02, 0.32, 0.98, 13.2); silindir("parlak", "#f7f3ee", 0.06, 0.06, 0.14, 0.32, 1.1, 13.2, 18); kutu("metal", "#c03a3a", 0.05, 0.36, 0.05, 0.16, 1.15, 13.2); kutu("mat", "#111", 0.3, 0.03, 0.04, 0.3, 1.33, 13.2, 0, 0, 0.35);   // kupa presi
  for (let i = 0; i < 5; i++) silindir("mat", sec(["#7b2cbf", "#e0852b", "#d94f9b", "#2b62d9"]), 0.02, 0.02, 0.16, 0.25 + rs() * 0.12, 1.0, 14.1 + i * 0.05, 8);
  const tuval = (w, h, bg, fn) => yaziDoku(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.textAlign = "center"; g.textBaseline = "middle"; fn(g); });
  levha(yaziDoku(1024, 128, (g) => { g.font = "800 84px 'Baloo 2', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#2b2130"; g.fillText("PROBİZ ATÖLYE", 512, 70); }), 2.8, 0.35, 0.03, 3.25, 13.2, PI / 2, { isikli: false });

  /* Lounge */
  const hali = doku(768, 512, (g, w, h) => {
    g.fillStyle = "#6e2a33"; g.fillRect(0, 0, w, h); const R = ["#d9a441", "#2f4a6e", "#c96f3a", "#e8d3a6", "#53233f"];
    for (let i = 0; i < 5; i++) { g.strokeStyle = R[i]; g.lineWidth = 9; g.strokeRect(16 + i * 17, 16 + i * 17, w - 32 - i * 34, h - 32 - i * 34); }
    for (let y = 130; y < h - 100; y += 62) for (let x = 130; x < w - 100; x += 62) { g.fillStyle = R[(x + y) % 5]; g.save(); g.translate(x, y); g.rotate(PI / 4); g.fillRect(-17, -17, 34, 34); g.fillStyle = "#6e2a33"; g.fillRect(-7, -7, 14, 14); g.restore(); }
    for (let i = 0; i < 9000; i++) { g.fillStyle = "rgba(0,0,0,.1)"; g.fillRect(rs() * w, rs() * h, 2, 2); }
  });
  const h1 = levha(hali, 4.4, 2.9, 8, 0.012, 13.9, 0, { isikli: false, rx: -PI / 2, roughness: 1 }); h1.receiveShadow = true;
  yer(8, 0, 15.25, PI, () => {
    const R = "#5c2175"; yuvarlak("kumas", R, 2.5, 0.3, 0.95, 0.07, 0, 0.27, 0); yuvarlak("kumas", R, 2.5, 0.6, 0.24, 0.09, 0, 0.62, -0.36);
    for (const s of [-1, 1]) yuvarlak("kumas", R, 0.24, 0.55, 0.95, 0.09, s * 1.17, 0.4, 0);
    for (const s of [-0.68, 0, 0.68]) { yuvarlak("kumas", "#6b2a87", 0.67, 0.17, 0.7, 0.06, s, 0.48, 0.08); }
    yuvarlak("kumas", "#e07b1f", 0.42, 0.4, 0.14, 0.06, -0.85, 0.74, -0.12, 0.3, -0.3); yuvarlak("kumas", "#1f3563", 0.42, 0.4, 0.14, 0.06, 0.8, 0.74, -0.12, -0.25, -0.3);
    for (const a of [-1.1, 1.1]) for (const b of [-0.35, 0.35]) silindir("ahsap", KOYUCEVIZ, 0.03, 0.02, 0.13, a, 0.065, b, 8);
  });
  golgeLeke(8, 15.1, 3.9, 1.9); golgeLeke(7.98, 13.95, 2.9, 1.5, 0.5);
  engel(8, 15.3, 2.7, 1.1);
  for (const x of [7.45, 8.5]) { yuvarlak("ahsap", CEVIZ, 0.95, 0.05, 0.7, 0.015, x, 0.42, 13.95); for (const a of [-0.44, 0.44]) for (const b of [-0.31, 0.31]) kutu("metal", KOYU, 0.03, 0.4, 0.03, x + a, 0.2, 13.95 + b); }
  engel(7.98, 13.95, 2.0, 0.7);
  lamba(8.0, 0.445, 14.05); yer(8.55, 0, 13.92, 0.3, () => OYUN.satranc(0.445)); fincan(7.3, 0.445, 14.1, "#5a2a92"); for (let i = 0; i < 3; i++) kutu("mat", sec(KUTU), 0.3, 0.055, 0.3, 7.4, 0.475 + i * 0.056, 13.78, i * 0.2);
  const puf = (x, z, renk, ry = 0) => {            // armut koltuk: öne basık, arkaya yükselen tek parça
    const pr = [[0.02, 0], [0.36, 0.01], [0.46, 0.09], [0.485, 0.2], [0.45, 0.33], [0.36, 0.47], [0.26, 0.6], [0.17, 0.7], [0.08, 0.76], [0.001, 0.77]].map(([a, b]) => new T.Vector2(a, b));
    const g = new T.LatheGeometry(pr, 28), P = g.attributes.position;
    for (let i = 0; i < P.count; i++) { const y = P.getY(i), a = Math.atan2(P.getX(i), P.getZ(i)), k = 1 + 0.025 * Math.cos(a * 6) * Math.sin(Math.min(1, y / 0.7) * PI); P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k - y * y * 0.42); if (y > 0.3 && P.getZ(i) > -0.1) P.setY(i, y - (P.getZ(i) + 0.1) * 0.35); }
    g.computeVertexNormals(); ekle("kumas", g, renk, x, 0, z, ry); golgeLeke(x, z, 1.5, 1.5, 0.5); engel(x, z, 0.8, 0.8);
  };
  puf(6.0, 13.5, "#e07b1f", 1.4); puf(7.2, 12.65, "#8a3f7c", 0.25); puf(8.7, 12.65, "#20406f", -0.3); puf(10, 13.7, "#7b2cbf", -1.5);
  // cam kenarında iki kişilik masa
  silindir("ahsap", CEVIZ, 0.42, 0.42, 0.045, 3.3, 0.75, 14.9, 28); silindir("metal", KOYU, 0.035, 0.035, 0.72, 3.3, 0.37, 14.9); silindir("metal", KOYU, 0.25, 0.25, 0.025, 3.3, 0.013, 14.9, 20);
  lamba(3.3, 0.773, 14.9); fincan(3.1, 0.773, 14.8); fincan(3.52, 0.773, 15.0, "#5a2a92"); sandalye(2.6, 14.9, PI / 2, "#c99518"); sandalye(4.0, 14.9, -PI / 2, "#6d2456"); engel(3.3, 14.9, 1.9, 0.8);

  /* Yavru kedi: koltuğun kolunda uyuklar */
  const kedi = new T.Group();
  { const tuy = new T.MeshStandardMaterial({ color: "#b9b3b4", roughness: 1 }), koyu = new T.MeshStandardMaterial({ color: "#6f686c", roughness: 1 }), mor = new T.MeshStandardMaterial({ color: "#7b2cbf" });
    const p = (g, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); kedi.add(o); return o; };
    const K = new T.SphereGeometry(0.1, 18, 14);
    p(K, tuy, 0, 0.085, 0, 1.05, 0.85, 1.7); p(K, tuy, 0, 0.15, 0.17, 0.74, 0.68, 0.7);
    for (const s of [-1, 1]) { p(new T.ConeGeometry(0.026, 0.05, 4), koyu, s * 0.042, 0.225, 0.165); p(new T.SphereGeometry(0.007, 8, 6), koyu, s * 0.026, 0.158, 0.235, 1.5, 0.5, 0.6); p(K, tuy, s * 0.045, 0.03, 0.2, 0.28, 0.25, 0.5); }
    for (const z of [-0.1, -0.03, 0.04]) p(new T.TorusGeometry(0.088, 0.008, 5, 18), koyu, 0, 0.085, z, 1.12, 0.93, 1);
    p(new T.TorusGeometry(0.052, 0.009, 6, 16), mor, 0, 0.125, 0.115);
    const kuyruk = p(new T.TorusGeometry(0.12, 0.02, 8, 18, PI * 0.9), koyu, 0.06, 0.03, -0.12); kuyruk.rotation.x = -PI / 2; kedi.userData.kuyruk = kuyruk;
    kedi.position.set(9.17, 0.675, 15.2); kedi.rotation.y = PI; kedi.traverse((o) => { o.castShadow = true; }); sahne.add(kedi); }

  /* Tezgâh + tatlı vitrini */
  kutu("mat", "#4b2191", 4.7, 0.86, 0.72, 14.55, 0.47, 3.95); for (let i = 0; i < 59; i++) silindir("mat", "#6a35b8", 0.03, 0.03, 0.84, 12.24 + i * 0.0797, 0.47, 4.315, 6);
  silindir("mat", "#5b2aa5", 0.37, 0.37, 0.86, 16.9, 0.47, 3.95, 28); kutu("metal", "#a98f5a", 4.7, 0.06, 0.74, 14.55, 0.03, 3.95);
  yuvarlak("parlak", "#efeae6", 4.8, 0.06, 0.86, 0.02, 14.55, 0.93, 3.95); silindir("parlak", "#efeae6", 0.43, 0.43, 0.06, 16.93, 0.93, 3.95, 30);
  kutu("isik", "#e07bff", 4.75, 0.025, 0.02, 14.55, 0.885, 4.37, 0, 0, 0, false); hale("#b14bff", 6.4, 1.3, 14.6, 0.75, 4.39, 0, 0.5); hale("#a43cff", 6.6, 2.4, 14.6, 0.02, 4.9, 0, 0.35, -PI / 2);
  engel(14.75, 3.95, 5.1, 0.85);
  for (const cx of [12.85, 14.12]) {
    const W = 1.22, y0 = 0.96;
    for (const a of [-W / 2, W / 2]) for (const b of [-0.32, 0.32]) kutu("metal", "#15151a", 0.03, 0.82, 0.03, cx + a, y0 + 0.41, 3.95 + b);
    for (const y of [0.01, 0.81]) for (const b of [-0.32, 0.32]) kutu("metal", "#15151a", W, 0.03, 0.03, cx, y0 + y, 3.95 + b);
    for (const y of [0.01, 0.81]) for (const a of [-W / 2, W / 2]) kutu("metal", "#15151a", 0.03, 0.03, 0.66, cx + a, y0 + y, 3.95);
    kutu("isik", "#ffe6bd", W - 0.08, 0.012, 0.04, cx, y0 + 0.785, 3.95, 0, 0, 0, false);
    camEkle(W, 0.8, cx, y0 + 0.41, 4.27, 0);
    for (let k = 0; k < 3; k++) {
      const y = y0 + 0.03 + k * 0.26; kutu("parlak", k ? "#cfd8de" : "#f2ede6", W - 0.05, 0.012, 0.58, cx, y, 3.95);
      for (let i = 0; i < 5; i++) for (const dz of [-0.14, 0.13]) {
        const x = cx - 0.44 + i * 0.22, z = 3.95 + dz, yy = y + 0.008, tur = (i + k * 2 + (cx > 13 ? 1 : 0)) % 5;
        silindir("parlak", "#ffffff", 0.082, 0.07, 0.01, x, yy + 0.005, z, 18);
        if (tur === 0) { const r = sec(["#7b2cbf", "#c2264b", "#f7f0e4"]); yuvarlak("parlak", r, 0.09, 0.09, 0.09, 0.016, x, yy + 0.055, z, 0.4); for (const [a, b] of [[-0.02, -0.02], [0.02, 0.02], [0, 0]]) kure("mat", r === "#f7f0e4" ? "#2a1240" : "#fff", 0.009, x + a, yy + 0.1, z + b, 1, 0.4, 1, 8); }
        if (tur === 1) { for (const [a, b] of [[-0.035, 0], [0.035, 0.01]]) { silindir("mat", "#c98a4b", 0.028, 0.033, 0.07, x + a, yy + 0.045, z + b, 10); kure("mat", "#c98a4b", 0.025, x + a, yy + 0.1, z + b, 1, 1, 1, 10); } }
        if (tur === 2) { silindir("mat", "#3d1e10", 0.062, 0.062, 0.06, x, yy + 0.04, z, 20); silindir("parlak", "#6b3a20", 0.064, 0.064, 0.012, x, yy + 0.075, z, 20); kure("parlak", "#d9263f", 0.018, x, yy + 0.095, z, 1, 1, 1, 10); }
        if (tur === 3) { silindir("mat", "#d99a4e", 0.07, 0.055, 0.035, x, yy + 0.028, z, 18); silindir("parlak", "#2b2f73", 0.06, 0.06, 0.008, x, yy + 0.048, z, 18); for (let b = 0; b < 4; b++) kure("parlak", "#4b2a7a", 0.014, x + Math.cos(b * 1.6) * 0.035, yy + 0.06, z + Math.sin(b * 1.6) * 0.035, 1, 1, 1, 8); }
        if (tur === 4) { yuvarlak("mat", "#f5e3b8", 0.11, 0.055, 0.07, 0.01, x, yy + 0.04, z, 0.3); kutu("parlak", "#c2264b", 0.1, 0.01, 0.06, x, yy + 0.073, z, 0.3); }
      }
    }
  }
  // kasa, kahve makinesi, bardaklar
  yuvarlak("mat", "#17171c", 0.36, 0.26, 0.03, 0.012, 15.15, 1.2, 3.9, PI, -0.25); kutu("mat", "#17171c", 0.2, 0.08, 0.2, 15.15, 1.0, 3.88);
  yuvarlak("metal", "#c9c9d0", 0.62, 0.4, 0.42, 0.04, 15.85, 1.17, 3.82); kutu("mat", "#17171c", 0.5, 0.09, 0.05, 15.85, 1.27, 4.03); for (const s of [-0.13, 0.13]) { silindir("metal", "#17171c", 0.035, 0.035, 0.05, 15.85 + s, 1.17, 4.08); silindir("parlak", "#f4efe8", 0.035, 0.028, 0.055, 15.85 + s, 1.0, 4.1); }
  for (let i = 0; i < 4; i++) for (let k = 0; k < 4 - (i % 2); k++) silindir("mat", i % 2 ? "#f1e7d8" : "#6a35b8", 0.045, 0.034, 0.11, 16.5 + (i % 2) * 0.11, 1.015 + k * 0.05, 3.72 + (i >> 1) * 0.11, 16);

  /* Mağaza duvarı */
  kutu("ahsap", "#5a3a24", 0.95, 2.15, 0.06, 11.5, 1.08, 0.04); kutu("metal", KOYU, 1.07, 0.06, 0.1, 11.5, 2.19, 0.04); for (const s of [-0.51, 0.51]) kutu("metal", KOYU, 0.06, 2.2, 0.1, 11.5 + s, 1.1, 0.04); kure("metal", "#d9b56a", 0.035, 11.85, 1.05, 0.1);
  levha(yaziDoku(1024, 128, (g) => { g.font = "800 82px 'Baloo 2', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#241a2c"; g.fillText("PLAY PROBİZ MAĞAZA", 512, 70); }), 3.1, 0.39, 15.1, 3.2, 0.03, 0, { isikli: false });
  const zarlar = doku(256, 160, (g) => { g.shadowColor = "#c04bff"; g.shadowBlur = 16; for (const [s, w] of [["#c04bff", 9], ["#fff", 3]]) { g.strokeStyle = s; g.lineWidth = w; for (const [x, y, a] of [[80, 85, -0.3], [172, 80, 0.25]]) { g.save(); g.translate(x, y); g.rotate(a); g.strokeRect(-34, -34, 68, 68); for (const [i, j] of [[-15, -15], [15, 15], [0, 0], [-15, 15], [15, -15]]) { g.beginPath(); g.arc(i, j, 3.5, 0, 7); g.stroke(); } g.restore(); } } });
  levha(zarlar, 0.8, 0.5, 17.2, 2.95, 0.04, 0, { fog: false }); hale("#c04bff", 1.7, 1.3, 17.2, 2.95, 0.05, 0, 0.35);
  const tisort = new T.Shape([[-0.13, 0.62], [-0.05, 0.57], [0.05, 0.57], [0.13, 0.62], [0.33, 0.5], [0.26, 0.34], [0.19, 0.38], [0.19, -0.08], [-0.19, -0.08], [-0.19, 0.38], [-0.26, 0.34], [-0.33, 0.5]].map(([a, b]) => new T.Vector2(a, b)));
  const tisortKoy = (x, y, z, renk, ry = 0) => { ekle("kumas", new T.ExtrudeGeometry(tisort, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 }), renk, x, y, z, ry); };
  for (const [a, b] of [[12.45, 14.35], [15.55, 17.7]]) {
    for (const x of [a, b]) kutu("metal", KOYU, 0.04, 2.4, 0.4, x, 1.2, 0.24);
    for (const y of [0.35, 0.78, 2.05, 2.4]) kutu("ahsap", "#7d5434", b - a, 0.035, 0.4, (a + b) / 2, y, 0.24);
    ekle("metal", new T.CylinderGeometry(0.014, 0.014, b - a, 8), KOYU, (a + b) / 2, 1.92, 0.26, 0, 0, PI / 2);
    for (let i = 0; i < 7; i++) tisortKoy(a + 0.16 + i * 0.075, 1.26, 0.22, sec(["#1a1a20", "#5a2a92", "#f2efe9", "#1a1a20"]), PI / 2);
    const ts = [["#17171c", 0], ["#f2efe9", 1]];
    ts.forEach(([r], i) => { const x = b - 0.98 + i * 0.6; tisortKoy(x, 1.24, 0.3, r); levha(logoDoku, 0.26, 0.15, x, 1.6, 0.372, 0, { isikli: false }); });
    for (let x = a + 0.2; x < b - 0.1; x += 0.27) {          // şapkalar + katlı ürünler
      const r = sec(["#5a2a92", "#1a1a20", "#e07b1f", "#c2264b", "#1f3f73"]);
      ekle("kumas", new T.SphereGeometry(0.095, 16, 8, 0, PI * 2, 0, PI / 2), r, x, 2.42, 0.22); ekle("kumas", new T.CylinderGeometry(0.075, 0.075, 0.012, 16), r, x, 2.425, 0.31);
      for (let k = 0; k < 3; k++) yuvarlak("kumas", sec(["#f2efe9", "#5a2a92", "#1a1a20", "#8a7fa0"]), 0.22, 0.055, 0.3, 0.02, x, 0.83 + k * 0.058, 0.24);
      yuvarlak("mat", sec(KUTU), 0.2, 0.2, 0.26, 0.01, x, 0.47, 0.24); silindir("parlak", sec(["#6a35b8", "#f7f3ee", "#1d1a24"]), 0.045, 0.04, 0.11, x, 2.125, 0.26, 14);
    }
  }
  kutu("ahsap", "#7d5434", 1.0, 0.035, 0.3, 14.95, 1.75, 0.17);
  for (const s of [-0.26, 0.26]) { yuvarlak("kumas", "#e6d8ba", 0.38, 0.42, 0.06, 0.015, 14.95 + s, 1.14, 0.16); ekle("kumas", new T.TorusGeometry(0.09, 0.011, 6, 16, PI), "#e6d8ba", 14.95 + s, 1.35, 0.16); levha(logoDoku, 0.26, 0.15, 14.95 + s, 1.15, 0.2, 0, { isikli: false }); }
  for (let i = 0; i < 4; i++) kutu("mat", ["#5a2a92", "#e07b1f", "#1f3f73", "#c2264b"][i], 0.045, 0.22, 0.16, 14.62 + i * 0.05, 1.88, 0.17); saksi(15.25, 0.17, 0.36, false);
  engel(15.05, 0.24, 5.5, 0.48);

  /* Balkon ve teras */
  for (const z of [1.6, 4.2, 6.7, 9.2]) {
    kutu("ahsap", CEVIZ, 0.72, 0.05, 1.15, 20.25, 1.08, z); kutu("metal", KOYU, 0.07, 1.05, 0.07, 20.25, 0.53, z); kutu("metal", KOYU, 0.5, 0.03, 0.5, 20.25, 0.015, z); lamba(20.25, 1.105, z + 0.1); fincan(20.1, 1.105, z - 0.25, "#5a2a92"); if (z > 5) yer(20.32, 0, z + 0.38, 0, () => OYUN.jenga(1.105));
    for (const [dx, dz] of [[-0.66, -0.28], [-0.66, 0.28], [0.62, 0]]) { const r = sec(SANDALYE), x = 20.25 + dx; yuvarlak("kumas", r, 0.38, 0.07, 0.38, 0.03, x, 0.76, z + dz); yuvarlak("kumas", r, 0.05, 0.22, 0.36, 0.02, x + Math.sign(dx) * 0.19, 0.95, z + dz); for (const a of [-0.13, 0.13]) for (const b of [-0.13, 0.13]) kutu("metal", KOYU, 0.025, 0.74, 0.025, x + a, 0.37, z + dz + b); kutu("metal", KOYU, 0.28, 0.02, 0.28, x, 0.25, z + dz); }
    engel(20.2, z, 1.6, 1.2);
  }
  const korkuluk = (x1, z1, x2, z2) => { const L = Math.hypot(x2 - x1, z2 - z1), ry = Math.atan2(-(z2 - z1), x2 - x1), k = Math.round(L / 1.5); yer((x1 + x2) / 2, 0, (z1 + z2) / 2, ry, () => { for (let i = 0; i <= k; i++) kutu("metal", KOYU, 0.05, 1.05, 0.05, -L / 2 + (i * L) / k, 0.52, 0); kutu("metal", KOYU, L, 0.05, 0.07, 0, 1.06, 0); }); camEkle(L, 0.95, (x1 + x2) / 2, 0.52, (z1 + z2) / 2, ry); };
  korkuluk(21.15, 0, 21.15, 11.2);
  const pano = (x, z, ry, fn) => { const t = tuval(320, 480, "#1d1d22", fn); yer(x, 0, z, ry, () => { for (const s of [-1, 1]) { kutu("ahsap", CEVIZ, 0.66, 1.1, 0.035, 0, 0.55, s * 0.16, 0, -s * 0.24); } }); const o = levha(t, 0.56, 0.84, x + Math.sin(ry) * 0.182, 0.58, z + Math.cos(ry) * 0.182, ry, { isikli: false, rx: -0.24, roughness: 1 }); o.renderOrder = 1; engel(x, z, 0.6, 0.6); };
  const tebesir = (satir) => (g) => satir.forEach(([y, b, r, m]) => { g.fillStyle = r; g.font = `800 ${b}px 'Baloo 2', sans-serif`; g.fillText(m, 160, y); });
  pano(14.9, 17.1, 0.6, tebesir([[90, 52, "#ffd166", "Oyun"], [145, 52, "#ffd166", "varsa,"], [225, 58, "#fff", "biz"], [290, 58, "#fff", "varız!"], [400, 34, "#c77dff", "Hoş geldin"]]));
  pano(18.9, 13.0, 1.0, tebesir([[90, 46, "#fff", "Masa"], [145, 46, "#fff", "ücreti"], [215, 66, "#ffd166", "YOK"], [320, 32, "#c77dff", "Kahve · Tatlı"], [365, 32, "#c77dff", "Kutu oyunu"]]));

  /* Tavan: kirişler, havalandırma, sarkıt lambalar */
  for (const z of [3, 6.2, 9.4, 12.6]) kutu("mat", "#4d4751", z > 11 ? 16 : 18, 0.28, 0.24, z > 11 ? 8 : 9, YUK - 0.14, z, 0, 0, 0, false);
  ekle("metal", new T.CylinderGeometry(0.2, 0.2, 16, 18), "#3b3742", 9, 3.45, 5.7, 0, 0, PI / 2, false); ekle("metal", new T.CylinderGeometry(0.16, 0.16, 13, 18), "#3b3742", 11.6, 3.5, 7.4, 0, PI / 2, 0, false);
  const sarkit = (x, z, y = 2.75) => { silindir("metal", KOYU, 0.008, 0.008, YUK - y, x, (YUK + y) / 2, z, 5); ekle("metal", new T.CylinderGeometry(0.06, 0.24, 0.17, 20, 1, true), "#26222b", x, y, z, 0, 0, 0, false); ekle("isik", new T.CylinderGeometry(0.2, 0.2, 0.01, 20), "#ffd9a0", x, y - 0.075, z, 0, 0, 0, false); kure("isik", "#fff1cf", 0.055, x, y - 0.09, z); const s = new T.Sprite(new T.SpriteMaterial({ map: parilti, color: "#ffb765", blending: T.AdditiveBlending, transparent: true, opacity: 0.4, depthWrite: false, fog: false })); s.scale.set(1.1, 1.1, 1); s.position.set(x, y - 0.1, z); sahne.add(s); hale("#ffb765", 3.2, 3.2, x, 0.02, z, 0, 0.13, -PI / 2); };
  for (const x of [2.9, 5.7, 8.5]) for (const z of [2.2, 5.7, 8.5]) sarkit(x, z, z < 3 ? 3.42 : 2.85); sarkit(11.3, 8.9); sarkit(8, 13.4); sarkit(3, 13.2); sarkit(13.4, 5.6, 2.9); sarkit(15.8, 5.6, 2.9); sarkit(14, 11.4);

  /* Birleştir */
  for (const [k, gs] of Object.entries(yigin)) { const o = new T.Mesh(T.mergeGeometries(gs), M[k.replace("|", "")]); o.castShadow = !k.endsWith("|") && !k.startsWith("isik"); o.receiveShadow = !k.startsWith("isik"); sahne.add(o); gs.forEach((g) => g.dispose()); }

  /* Gökyüzü */
  const gok = new T.Mesh(new T.SphereGeometry(95, 24, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: { ust: { value: new T.Color() }, alt: { value: new T.Color() } },
    vertexShader: "varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "uniform vec3 ust; uniform vec3 alt; varying float h; void main(){ gl_FragColor = vec4(mix(alt, ust, smoothstep(0.0, 0.55, h)), 1.);\n#include <colorspace_fragment>\n}",
  }));
  gok.position.set(10, 0, 8); sahne.add(gok);

  /* Işıklar */
  const yarim = new T.HemisphereLight(), gunes = new T.DirectionalLight();
  gunes.position.set(16, 22, 17); gunes.target.position.set(9.5, 0, 8); gunes.castShadow = true;
  gunes.shadow.mapSize.set(2048, 2048); Object.assign(gunes.shadow.camera, { left: -15, right: 15, top: 14, bottom: -14, near: 4, far: 46 }); gunes.shadow.bias = -0.0006; gunes.shadow.normalBias = 0.03; gunes.shadow.radius = 4;
  sahne.add(yarim, gunes, gunes.target);
  const isik = (renk, g, x, y, z, u) => { const l = new T.PointLight(renk, g, u, 1.7); l.position.set(x, y, z); sahne.add(l); return l; };
  isik("#a43cff", 17, 5.4, 2.3, 1.3, 10); isik("#ffb765", 17, 2.6, 2.9, 5.5, 9); isik("#ffc684", 15, 14.6, 2.9, 2.2, 8); isik("#ffb765", 15, 7.2, 3.0, 12.6, 9);
  if (!dokunmatik) { isik("#ffb765", 15, 8.6, 3, 7.2, 9); isik("#b14bff", 6, 14.6, 0.8, 5.2, 5); }

  function gece(on) {
    gok.material.uniforms.ust.value.set(on ? "#0d0a2b" : "#4d92d6"); gok.material.uniforms.alt.value.set(on ? "#b4557a" : "#e6eef4");
    sahne.fog = new T.Fog(on ? "#50305f" : "#dfe8ef", 32, 95);
    yarim.color.set(on ? "#a99bd6" : "#ffffff"); yarim.groundColor.set(on ? "#5a4034" : "#a08d7c"); yarim.intensity = on ? 0.72 : 1.7;
    gunes.color.set(on ? "#ffc9a0" : "#fff4e2"); gunes.intensity = on ? 0.85 : 2.0;
    cepheler.forEach((m, i) => m.color.set(on ? ["#6d5a86", "#7d6078", "#5c5a88"][i % 3] : ["#ffffff", "#f1dcc8", "#d9dde6"][i % 3]));
    kaldirim.material.color.set(on ? "#8a7ba3" : "#ffffff");
    sahne.environmentIntensity = on ? 0.32 : 0.55;
  }
  return { sahne, gece, kapilar, kedi, logoAna, gunes };
}

/* ==========================================================================
   ARAYÜZ
   ========================================================================== */
const ARAYUZ = `
  <canvas class="st-tuval" tabindex="0" aria-label="3 boyutlu kafe. Ok tuşları veya W A S D ile yürü, sürükleyerek etrafa bak."></canvas>
  <div class="st-yukleme" role="status"><img src="assets/logo.webp" alt="" width="220" height="127" /><p>Kafe hazırlanıyor, masalar kuruluyor…</p><span class="st-cubuk"><i></i></span></div>
  <div class="st-ust">
    <strong class="st-marka">Play ProBiz <span>3B Sanal Tur</span></strong>
    <div class="st-dugmeler">
      <span class="st-kurabiye" title="Kafeye saklanmış altın kurabiyeleri bul">🍪 <span><b>0</b>/${KURABIYELER.length}</span></span>
      <button type="button" data-st="gece" aria-pressed="true"><span aria-hidden="true">🌙</span><em>Akşam</em></button>
      <button type="button" data-st="yardim" aria-label="Nasıl gezilir?">?</button>
      <button type="button" data-st="kapat" aria-label="Sanal turu kapat">✕</button>
    </div>
  </div>
  <canvas class="st-harita" width="288" height="264" role="img" aria-label="Kafe haritası ve bulunduğun yer"></canvas>
  <div class="st-kart" hidden aria-live="polite"><button type="button" class="st-kart-kapat" aria-label="Bilgi kartını kapat">✕</button><img alt="" width="800" height="450" /><div><small></small><h3></h3><p></p><a class="btn btn-primary btn-sm"></a></div></div>
  <div class="st-yardim" hidden><div>
    <h3>Kafede nasıl gezilir?</h3>
    <ul class="st-fare"><li><b>Sürükle</b> etrafına bak</li><li><b>W A S D</b> veya <b>ok tuşları</b> yürü</li><li><b>Zemine tıkla</b> oraya yürü</li><li><b>Numaralı işarete tıkla</b> o köşeyi tanı</li></ul>
    <ul class="st-dokun"><li><b>Sürükle</b> etrafına bak</li><li><b>Soldaki kol</b> ile yürü</li><li><b>Zemine dokun</b> oraya yürü</li><li><b>Numaralı işarete dokun</b> o köşeyi tanı</li></ul>
    <p>Kafeye ${KURABIYELER.length} altın kurabiye saklandı. Bakalım hepsini bulabilecek misin?</p>
    <button type="button" class="btn btn-primary" data-st="basla">Kapıdan içeri gir</button>
    <button type="button" class="btn btn-ghost" data-st="rehber2">Beni sen gezdir</button>
  </div></div>
  <div class="st-bildirim" role="status"></div>
  <div class="st-kol" aria-hidden="true"><i></i></div>
  <div class="st-alt"><button type="button" class="st-rehber" data-st="rehber" aria-pressed="false">▶ Rehberli tur</button><div class="st-duraklar"></div></div>`;

let tur = null, aciliyor = null;

// Aynı anda iki kez çağrılsa da tek pencere açılır.
export function ac() {
  if (tur) return Promise.resolve(tur.dlg.open ? tur : tur.ac());
  return (aciliyor ||= kur().finally(() => { aciliyor = null; }));
}

async function kur() {
  const dlg = document.createElement("dialog");
  dlg.className = "st"; dlg.setAttribute("aria-label", "Play ProBiz 3 boyutlu sanal tur"); dlg.innerHTML = ARAYUZ;
  if (dokunmatik) dlg.classList.add("st--dokunmatik");
  document.body.append(dlg);
  const goster = () => { dlg.showModal(); document.documentElement.classList.add("st-acik"); };
  const sil = () => { document.documentElement.classList.remove("st-acik"); dlg.remove(); };
  goster();
  const $ = (s) => dlg.querySelector(s);
  const yukYazi = $(".st-yukleme p"), cubuk = $(".st-cubuk i");
  const nefes = (o) => { cubuk.style.width = o + "%"; return new Promise((r) => setTimeout(r, 40)); };
  let iptal = false;
  const erkenKapat = (e) => { e?.preventDefault(); iptal = true; sil(); };
  dlg.addEventListener("cancel", erkenKapat); $('[data-st="kapat"]').addEventListener("click", erkenKapat);

  const tuval = $(".st-tuval");
  let R;
  try {
    await nefes(15);
    R = new T.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: "high-performance" });
  } catch {
    yukYazi.textContent = "Bu cihaz 3 boyutlu görüntüyü açamadı. Tarayıcını güncelleyip tekrar deneyebilir ya da Galeri sayfasındaki kroki ile gezebilirsin.";
    $(".st-cubuk").remove(); return null;
  }
  let oran = Math.min(devicePixelRatio || 1, dokunmatik ? 1.5 : 1.75);
  R.setPixelRatio(oran); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.08;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  let logoDoku;
  try {
    [logoDoku] = await Promise.all([new T.TextureLoader().loadAsync("assets/tur-logo.webp"), document.fonts?.load("800 40px 'Baloo 2'").catch(() => {})]);
  } catch (err) { if (!iptal) sil(); throw err; }
  if (iptal) { R.dispose(); return null; }
  logoDoku.colorSpace = T.SRGBColorSpace; logoDoku.anisotropy = 8;
  await nefes(45);
  const D = sahneKur(logoDoku), sahne = D.sahne;
  const pm = new T.PMREMGenerator(R); sahne.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture; pm.dispose();
  izgaraKur();
  await nefes(75);

  const kam = new T.PerspectiveCamera(66, 1, 0.05, 200); kam.rotation.order = "YXZ";
  const veri = Object.fromEntries(JSON.parse(document.getElementById("mekanTurVerisi").textContent).map((d) => [d.key, d]));
  const anahtarlar = Object.keys(DURAK);

  /* Durak işaretleri */
  const isaretler = anahtarlar.map((k, i) => {
    const t = doku(128, 128, (g) => { g.fillStyle = "rgba(255,255,255,.96)"; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.fillStyle = "#7B2CBF"; g.beginPath(); g.arc(64, 64, 49, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "800 62px 'Baloo 2', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(i + 1, 64, 70); });
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, fog: false })); s.position.set(...DURAK[k].i); s.userData = { k, y: DURAK[k].i[1] }; sahne.add(s); return s;
  });
  /* Altın kurabiyeler */
  const altin = new T.MeshStandardMaterial({ color: "#ffc23d", metalness: 0.55, roughness: 0.3, emissive: "#8a4b00", emissiveIntensity: 0.7 }), damla = new T.MeshStandardMaterial({ color: "#5a2c10" });
  const kurabiyeler = KURABIYELER.map(([x, y, z]) => {
    const g = new T.Group(), a = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 0.022, 24), altin); a.rotation.x = PI / 2; g.add(a);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const d = new T.Mesh(new T.SphereGeometry(0.012, 8, 6), damla); d.position.set(Math.cos(i * 1.256) * 0.042, Math.sin(i * 1.256) * 0.042, s * 0.011); g.add(d); }
    g.position.set(x, y, z); sahne.add(g); return g;
  });
  let bulunan = 0;
  /* Tıklanan yerde beliren halka */
  const halka = new T.Mesh(new T.RingGeometry(0.17, 0.23, 32), new T.MeshBasicMaterial({ color: "#e6b3ff", transparent: true, opacity: 0, depthWrite: false })); halka.rotation.x = -PI / 2; halka.position.y = 0.025; sahne.add(halka);

  /* --- Ziyaretçi --- */
  const O = { x: 0, z: 0, yaw: 0, pitch: 0, yol: null, bak: null, varinca: null, hiz: 2.3, adim: 0 };
  const yonel = (b) => { const dx = b[0] - O.x, dz = b[2] - O.z; return [Math.atan2(-dx, -dz), Math.atan2(b[1] - 1.62, Math.hypot(dx, dz))]; };
  function isinlan(k) { const d = DURAK[k]; [O.x, O.z] = enYakinBos(...d.p); [O.yaw, O.pitch] = yonel(d.b); O.yol = O.bak = null; }
  function git(hedef, bak, varinca) {
    if (reduce) { const n = enYakinBos(...hedef, 3); if (!n) return false; [O.x, O.z] = n; if (bak) [O.yaw, O.pitch] = yonel(bak); O.yol = O.bak = null; varinca?.(); return true; }
    const yol = yolBul([O.x, O.z], hedef);
    if (!yol) return false;
    let L = 0, p = [O.x, O.z]; for (const n of yol) { L += Math.hypot(n[0] - p[0], n[1] - p[1]); p = n; }
    O.yol = yol; O.bak = bak || null; O.varinca = varinca || null; O.hiz = Math.min(4.2, Math.max(1.9, L / 4)); return true;
  }

  /* --- Bilgi kartı, duraklar, rehber --- */
  const kart = $(".st-kart"), durakKutu = $(".st-duraklar"), rehberBtn = $('[data-st="rehber"]');
  let aktif = null, rehber = null;
  const cipler = anahtarlar.map((k, i) => { const b = document.createElement("button"); b.type = "button"; b.innerHTML = `<b>${i + 1}</b> `; b.append(veri[k].title); b.addEventListener("click", () => { rehberDur(); duragaGit(k); }); durakKutu.append(b); return b; });
  function kartAc(k) {
    const d = veri[k], l = DURAK[k].link; aktif = k;
    kart.querySelector("img").src = d.sm; kart.querySelector("small").textContent = `Durak ${anahtarlar.indexOf(k) + 1} / ${anahtarlar.length}`;
    kart.querySelector("h3").textContent = d.title; kart.querySelector("p").textContent = d.text;
    const a = kart.querySelector("a"); a.hidden = !l; if (l) { a.href = l[0]; a.textContent = l[1]; }
    kart.hidden = false;
    cipler.forEach((c, i) => { const on = anahtarlar[i] === k; c.classList.toggle("is-active", on); if (on) { c.setAttribute("aria-current", "true"); durakKutu.scrollTo({ left: c.offsetLeft - durakKutu.clientWidth / 2 + c.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" }); } else c.removeAttribute("aria-current"); });
  }
  const kartKapat = () => { kart.hidden = true; aktif = null; cipler.forEach((c) => { c.classList.remove("is-active"); c.removeAttribute("aria-current"); }); };
  function duragaGit(k, sonra) { kartKapat(); git(DURAK[k].p, DURAK[k].b, () => { kartAc(k); sonra?.(); }); }
  function rehberDur() { if (!rehber) return; clearTimeout(rehber.t); rehber = null; rehberBtn.setAttribute("aria-pressed", "false"); rehberBtn.textContent = "▶ Rehberli tur"; }
  function rehberBasla() {
    const r = (rehber = { t: 0 }); rehberBtn.setAttribute("aria-pressed", "true"); rehberBtn.textContent = "❚❚ Turu durdur";
    const adim = (i) => { if (rehber !== r) return; if (i >= anahtarlar.length) { rehberDur(); bildir("Tur bitti! Şimdi istediğin gibi gezebilirsin."); return; } duragaGit(anahtarlar[i], () => { if (rehber === r) r.t = setTimeout(() => adim(i + 1), 5500); }); };
    adim(0);
  }
  const bildirimEl = $(".st-bildirim"); let bt = 0;
  function bildir(m) { bildirimEl.textContent = m; bildirimEl.classList.add("is-on"); clearTimeout(bt); bt = setTimeout(() => bildirimEl.classList.remove("is-on"), 4200); }

  const yardim = $(".st-yardim"), yardimAc = () => { yardim.hidden = false; $('[data-st="basla"]').focus(); }, yardimKapat = () => { yardim.hidden = true; tuval.focus(); };
  let geceMi = true, golgeKirli = true;
  function geceYap(on) { geceMi = on; D.gece(on); const b = $('[data-st="gece"]'); b.setAttribute("aria-pressed", String(on)); b.innerHTML = on ? '<span aria-hidden="true">🌙</span><em>Akşam</em>' : '<span aria-hidden="true">☀️</span><em>Gündüz</em>'; }
  geceYap(true);

  /* --- Harita --- */
  const har = $(".st-harita"), hg = har.getContext("2d"), HS = 12.6, hx = (x) => 10 + x * HS, hz = (z) => 10 + z * HS;
  const haritaZemin = document.createElement("canvas"); haritaZemin.width = har.width; haritaZemin.height = har.height;
  { const g = haritaZemin.getContext("2d"), cz = (p, r) => { g.fillStyle = r; g.beginPath(); p.forEach(([x, z]) => g.lineTo(hx(x), hz(z))); g.closePath(); g.fill(); };
    cz(DIS, "#6b4a3a"); cz(IC, "#cbbfd8"); g.fillStyle = "#7d5ba6"; engeller.forEach((o) => { g.beginPath(); g.roundRect?.(hx(o.x - o.w / 2), hz(o.z - o.d / 2), o.w * HS, o.d * HS, 3); g.fill(); });
    g.strokeStyle = "#2a1240"; g.lineWidth = 4; DUVARLAR.slice(0, 6).forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(hx(a), hz(b)); g.lineTo(hx(c), hz(d)); g.stroke(); });
    g.font = "800 15px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; anahtarlar.forEach((k, i) => { const p = DURAK[k].i; g.fillStyle = "#7B2CBF"; g.beginPath(); g.arc(hx(p[0]), hz(p[2]), 11, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke(); g.fillStyle = "#fff"; g.fillText(i + 1, hx(p[0]), hz(p[2]) + 1); }); }
  function haritaCiz() {
    hg.clearRect(0, 0, har.width, har.height); hg.drawImage(haritaZemin, 0, 0);
    hg.save(); hg.translate(hx(O.x), hz(O.z)); hg.rotate(-O.yaw);
    hg.fillStyle = "rgba(255,209,102,.4)"; hg.beginPath(); hg.moveTo(0, 0); hg.arc(0, 0, 48, -PI / 2 - 0.55, -PI / 2 + 0.55); hg.fill();
    hg.fillStyle = "#ffd166"; hg.strokeStyle = "#2a1240"; hg.lineWidth = 2.5; hg.beginPath(); hg.arc(0, 0, 8.5, 0, 7); hg.fill(); hg.stroke(); hg.restore();
  }
  har.addEventListener("click", (e) => { const r = har.getBoundingClientRect(), x = (((e.clientX - r.left) / r.width) * har.width - 10) / HS, z = (((e.clientY - r.top) / r.height) * har.height - 10) / HS; rehberDur(); kartKapat(); git([x, z]); });

  /* --- Girdi --- */
  const tus = {}, TUS = { KeyW: "i", ArrowUp: "i", KeyS: "g", ArrowDown: "g", KeyA: "sol", KeyD: "sag", ArrowLeft: "dsol", ArrowRight: "dsag", KeyQ: "dsol", KeyE: "dsag" };
  dlg.addEventListener("keydown", (e) => {
    const t = TUS[e.code]; if (!t || !yardim.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault(); tus[t] = true; if (rehber || O.yol) { rehberDur(); O.yol = O.bak = null; }
  });
  dlg.addEventListener("keyup", (e) => { const t = TUS[e.code]; if (t) tus[t] = false; });
  const tuslariBirak = () => Object.keys(tus).forEach((k) => { tus[k] = false; }); window.addEventListener("blur", tuslariBirak);
  let sur = null; const izd = new T.Vector3();
  const ekran = (p) => { izd.copy(p).project(kam); return izd.z > 1 ? null : [((izd.x + 1) / 2) * tuval.clientWidth, ((1 - izd.y) / 2) * tuval.clientHeight]; };
  function hedefBul(mx, my) {
    let en = null, eu = 34;
    kurabiyeler.forEach((k, i) => { if (!k.visible || kam.position.distanceTo(k.position) > 5.5) return; const e = ekran(k.position); if (!e) return; const u = Math.hypot(e[0] - mx, e[1] - my); if (u < eu) { eu = u; en = { kurabiye: i }; } });
    isaretler.forEach((s) => { if (!s.visible) return; const e = ekran(s.position); if (!e) return; const u = Math.hypot(e[0] - mx, e[1] - my); if (u < eu) { eu = u; en = { durak: s.userData.k }; } });
    return en;
  }
  function zeminNokta(mx, my) {
    izd.set((mx / tuval.clientWidth) * 2 - 1, 1 - (my / tuval.clientHeight) * 2, 0.5).unproject(kam).sub(kam.position).normalize();
    if (izd.y > -0.03) return null; const t = -kam.position.y / izd.y; return t > 24 ? null : [kam.position.x + izd.x * t, kam.position.z + izd.z * t];
  }
  tuval.addEventListener("pointerdown", (e) => { if (sur) return; sur = { id: e.pointerId, x: e.clientX, y: e.clientY, L: 0 }; try { tuval.setPointerCapture(e.pointerId); } catch { /* yapay olay */ } });
  tuval.addEventListener("pointermove", (e) => {
    if (!sur) { if (e.pointerType === "mouse") tuval.style.cursor = hedefBul(e.offsetX, e.offsetY) ? "pointer" : "grab"; return; }
    if (e.pointerId !== sur.id) return;
    const dx = e.clientX - sur.x, dy = e.clientY - sur.y; sur.x = e.clientX; sur.y = e.clientY; sur.L += Math.abs(dx) + Math.abs(dy);
    if (sur.L < 7) return; tuval.style.cursor = "grabbing";
    const h = (kam.fov * PI) / 180 / tuval.clientHeight * 1.25; O.yaw += dx * h; O.pitch = Math.max(-1.2, Math.min(1.2, O.pitch + dy * h)); O.bak = null; sur.serbest = true;
    if (O.yol) O.serbestBak = true;
  });
  const birak = (e) => {
    if (!sur || e.pointerId !== sur.id) return; const s = sur; sur = null; tuval.style.cursor = "grab"; if (s.L >= 7 || e.type === "pointercancel") return;
    const h = hedefBul(e.offsetX, e.offsetY); if (h?.kurabiye !== undefined) return kurabiyeBul(h.kurabiye);
    rehberDur(); if (h?.durak) return duragaGit(h.durak);
    const n = zeminNokta(e.offsetX, e.offsetY), y = n && enYakinBos(...n); if (!y) return; kartKapat(); if (git(y)) { halka.position.x = y[0]; halka.position.z = y[1]; halka.material.opacity = 0.95; }
  };
  tuval.addEventListener("pointerup", birak); tuval.addEventListener("pointercancel", birak);
  function kurabiyeBul(i) {
    if (!kurabiyeler[i].visible) return; kurabiyeler[i].visible = false; bulunan++; $(".st-kurabiye b").textContent = bulunan;
    bildir(bulunan === KURABIYELER.length ? "🏆 Bütün altın kurabiyeleri buldun! Artık kafeyi bizden iyi biliyorsun." : `🍪 Altın kurabiye! ${KURABIYELER.length - bulunan} tane daha saklı.`);
  }
  const kol = $(".st-kol"), kolI = kol.querySelector("i"), kv = { x: 0, y: 0, id: null };
  const kolOyn = (e) => { if (e.pointerId !== kv.id) return; const r = kol.getBoundingClientRect(), m = r.width / 2; let x = (e.clientX - r.left - m) / m, y = (e.clientY - r.top - m) / m; const L = Math.hypot(x, y); if (L > 1) { x /= L; y /= L; } kv.x = x; kv.y = y; kolI.style.transform = `translate(${x * 34}px, ${y * 34}px)`; };
  kol.addEventListener("pointerdown", (e) => { kv.id = e.pointerId; try { kol.setPointerCapture(e.pointerId); } catch { /* yapay olay */ } rehberDur(); O.yol = O.bak = null; kolOyn(e); }); kol.addEventListener("pointermove", kolOyn);
  for (const t of ["pointerup", "pointercancel"]) kol.addEventListener(t, (e) => { if (e.pointerId !== kv.id) return; kv.id = null; kv.x = kv.y = 0; kolI.style.transform = ""; });

  /* --- Her kare --- */
  let calis = false, onceki = 0, zaman = 0, kapiA = 0, yavas = 0, haritaT = 0;
  function guncelle(dt) {
    zaman += dt;
    if (O.yol) {
      let kal = O.hiz * dt;
      while (O.yol && kal > 0) {
        const [hx2, hz2] = O.yol[0], dx = hx2 - O.x, dz = hz2 - O.z, L = Math.hypot(dx, dz);
        if (L <= kal) { O.x = hx2; O.z = hz2; kal -= L; O.yol.shift(); if (!O.yol.length) { O.yol = null; const f = O.varinca; O.varinca = null; f?.(); } }
        else { O.x += (dx / L) * kal; O.z += (dz / L) * kal; O.adim += kal; kal = 0; }
        if (!O.serbestBak && L > 0.05 && O.yol) { const son = O.yol.length === 1 && O.bak && L < 1.6; const h = son ? yonel(O.bak) : [Math.atan2(-dx, -dz), -0.06], k = 1 - Math.exp(-dt * 3.6); O.yaw += aciFark(O.yaw, h[0]) * k; O.pitch += (h[1] - O.pitch) * k; }
      }
    } else {
      O.serbestBak = false;
      if (O.bak) { const [a, b] = yonel(O.bak), k = 1 - Math.exp(-dt * 4), f = aciFark(O.yaw, a); O.yaw += f * k; O.pitch += (b - O.pitch) * k; if (Math.abs(f) < 0.004 && Math.abs(b - O.pitch) < 0.004) O.bak = null; }
      const ileri = (tus.i ? 1 : 0) - (tus.g ? 1 : 0) - kv.y, yan = (tus.sag ? 1 : 0) - (tus.sol ? 1 : 0) + kv.x, don = (tus.dsol ? 1 : 0) - (tus.dsag ? 1 : 0);
      O.yaw += don * 1.7 * dt;
      const L = Math.hypot(ileri, yan);
      if (L > 0.12) {
        const h = (2.5 * dt) / Math.max(1, L), s = Math.sin(O.yaw), c = Math.cos(O.yaw), dx = (-s * ileri + c * yan) * h, dz = (-c * ileri - s * yan) * h, m = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.1));
        for (let i = 0; i < m; i++) { if (bos(O.x + dx / m, O.z + dz / m)) { O.x += dx / m; O.z += dz / m; } else if (bos(O.x + dx / m, O.z)) O.x += dx / m; else if (bos(O.x, O.z + dz / m)) O.z += dz / m; }
        O.adim += Math.hypot(dx, dz); O.bak = null; if (aktif && Math.hypot(O.x - DURAK[aktif].p[0], O.z - DURAK[aktif].p[1]) > 2.2) kartKapat();
      }
    }
    kam.position.set(O.x, 1.62 + (reduce ? 0 : Math.sin(O.adim * 4.4) * 0.016), O.z); kam.rotation.set(O.pitch, O.yaw, 0);
    // kapı yaklaşınca açılır
    const ka = Math.hypot(O.x - KAPI.x, O.z - KAPI.z) < 2.9 ? 1 : 0; kapiA += (ka - kapiA) * (1 - Math.exp(-dt * 5));
    D.kapilar.forEach(({ g, s }) => { const u = s * (0.53 + kapiA * 0.98); g.position.set(KAPI.x + u * k7 - 0.09 * kapiA * k7, 0, KAPI.z - u * k7 - 0.09 * kapiA * k7); });
    isaretler.forEach((s, i) => { const u = s.position.distanceTo(kam.position); s.visible = u > 1.1 && u < 17 && s.userData.k !== aktif; const b = Math.min(0.42, 0.13 + u * 0.034); s.scale.set(b, b, 1); if (!reduce) s.position.y = s.userData.y + Math.sin(zaman * 1.8 + i) * 0.04; });
    if (!reduce) { kurabiyeler.forEach((k, i) => { k.rotation.y = zaman * 1.6 + i; }); D.kedi.userData.kuyruk.rotation.z = Math.sin(zaman * 1.3) * 0.18; D.kedi.scale.y = 1 + Math.sin(zaman * 1.6) * 0.018; }
    if (halka.material.opacity > 0) halka.material.opacity = Math.max(0, halka.material.opacity - dt * 0.7);
  }
  function boyut() { const w = dlg.clientWidth, h = dlg.clientHeight; if (!w || !h) return; R.setSize(w, h, false); kam.aspect = w / h; kam.fov = w < h ? 78 : 62; kam.updateProjectionMatrix(); }
  function ciz() { if (golgeKirli) { R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true; golgeKirli = false; } R.render(sahne, kam); }
  function dongu(t) {
    if (!calis) return; requestAnimationFrame(dongu);
    const ham = (t - onceki) / 1000; onceki = t; if (ham <= 0) return;
    guncelle(Math.min(ham, 0.25)); ciz();
    if ((haritaT -= ham) <= 0) { haritaCiz(); haritaT = 0.06; }
    // yavaş cihazda çözünürlüğü kademeli düşür
    if (ham < 1) { yavas = ham > 0.036 ? yavas + 1 : Math.max(0, yavas - 1); if (yavas > 45 && oran > 0.7) { oran = Math.max(0.7, oran * 0.8); R.setPixelRatio(oran); boyut(); ciz(); yavas = 0; } }
  }
  const baslat = () => { if (calis) return; calis = true; onceki = performance.now(); requestAnimationFrame(dongu); };
  const durdur = () => { calis = false; tuslariBirak(); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) durdur(); else if (dlg.open) baslat(); });
  tuval.addEventListener("webglcontextlost", (e) => { e.preventDefault(); durdur(); bildir("Görüntü kesildi, yeniden bağlanıyor…"); }); tuval.addEventListener("webglcontextrestored", () => { golgeKirli = true; if (dlg.open) baslat(); });
  new ResizeObserver(() => { boyut(); if (dlg.open) ciz(); }).observe(dlg);

  function kapat() { rehberDur(); O.yol = null; durdur(); dlg.close(); document.documentElement.classList.remove("st-acik"); dlg.dispatchEvent(new Event("st-kapandi")); }
  dlg.removeEventListener("cancel", erkenKapat); $('[data-st="kapat"]').removeEventListener("click", erkenKapat);
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); if (!yardim.hidden) yardimKapat(); else if (!kart.hidden) { rehberDur(); kartKapat(); } else kapat(); });
  dlg.addEventListener("click", (e) => {
    const k = e.target.closest("[data-st]")?.dataset.st;
    if (k === "kapat") kapat(); if (k === "gece") geceYap(!geceMi); if (k === "yardim") yardimAc();
    if (k === "basla") { yardimKapat(); kartKapat(); if (Math.hypot(O.x - DURAK.cephe.p[0], O.z - DURAK.cephe.p[1]) < 0.6) git([13.2, 11.2], [4.5, 1.7, 3.2]); }
    if (k === "rehber2") { yardimKapat(); rehberDur(); rehberBasla(); } if (k === "rehber") { if (rehber) { rehberDur(); O.yol = null; } else rehberBasla(); }
  });
  $(".st-kart-kapat").addEventListener("click", () => { rehberDur(); kartKapat(); tuval.focus(); });

  boyut(); isinlan("cephe"); guncelle(0.001); ciz(); haritaCiz(); await nefes(100);
  $(".st-yukleme").classList.add("is-bitti"); setTimeout(() => $(".st-yukleme")?.remove(), 600);
  tur = { dlg, O, sahne, git, isinlan, guncelle, ciz, kapat, geceYap, yolBul, bos, kurabiyeBul, DURAK, bilgi: () => R.info.render, ac() { goster(); boyut(); baslat(); return tur; } };
  yardimAc(); baslat();
  return tur;
}
