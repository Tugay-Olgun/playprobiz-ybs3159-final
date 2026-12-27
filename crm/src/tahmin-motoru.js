// Play ProBiz CRM — satış tahmini. Yöntem: aynı haftanın gününün son 4 değerinin ortalaması.
// Yedi basit yöntem geçmiş veride yarıştırıldı; kasım–aralık döneminde en düşük günlük ve haftalık hatayı bu verdi (docs/kpi-tanimlari.md).
// Aralık ve hata payı varsayılmaz: son 8 haftada "o gün tahmin etseydik ne kadar yanılırdık?" diye ölçülür.
(function (g) {
  "use strict";
  const HAFTA = 4, SINAMA = 56;
  // seri: günlük değerler (eskiden yeniye). bas: tahminin başladığı sıra; bas ve sonrasına bakılmaz.
  function nokta(seri, bas, i) {
    let s = 0, n = 0;
    for (let k = i - 7; n < HAFTA && k >= 0; k -= 7) if (k < bas) { s += seri[k]; n++; }
    return n ? s / n : 0;
  }
  const oran = (a, q) => { const s = [...a].sort((x, y) => x - y); const p = (s.length - 1) * q, i = Math.floor(p); return s[i] + ((s[i + 1] ?? s[i]) - s[i]) * (p - i); };
  function tahminEt(seri, ufuk) {
    const N = seri.length, gunOran = [], haftaOran = [];
    let hata = 0, top = 0;
    for (let b = Math.max(28, N - SINAMA); b + 7 <= N; b++) {
      let t = 0, y = 0;
      for (let i = b; i < b + 7; i++) { const p = nokta(seri, b, i); t += p; y += seri[i]; hata += Math.abs(p - seri[i]); top += seri[i]; if (p > 0) gunOran.push(seri[i] / p); }
      if (t > 0 && y > 0) haftaOran.push(y / t);
    }
    const g10 = gunOran.length ? oran(gunOran, 0.1) : 1, g90 = gunOran.length ? oran(gunOran, 0.9) : 1;
    const h10 = haftaOran.length ? oran(haftaOran, 0.1) : 1, h90 = haftaOran.length ? oran(haftaOran, 0.9) : 1;
    const gunler = Array.from({ length: ufuk }, (_, k) => { const p = nokta(seri, N, N + k); return { deger: p, alt: p * Math.min(1, g10), ust: p * Math.max(1, g90) }; });
    return { gunler, hataGun: top ? (hata / top) * 100 : null, hataHafta: haftaOran.length ? haftaOran.reduce((s, x) => s + Math.abs(1 / x - 1), 0) / haftaOran.length * 100 : null, h10: Math.min(1, h10), h90: Math.max(1, h90), sinama: haftaOran.length };
  }
  g.PPTahmin = { tahminEt };
})(typeof window === "undefined" ? globalThis : window);
