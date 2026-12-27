// Play ProBiz CRM — grafikler (bağımlılıksız SVG/HTML)
// Kurallar: tek eksen, ince çubuklar ve yuvarlatılmış uç, silik ızgara, tek seri = tek renk
// (marka moru), değerler metin renginde, her grafikte üzerine gelince ipucu ve tablo görünümü.
(function () {
  "use strict";
  const { esc } = window.PP;
  const NS = "http://www.w3.org/2000/svg";

  // Okunur eksen adımları: 1, 2, 2.5, 5 × 10^n
  function niceMax(max, ticks = 4) {
    if (!(max > 0)) return { max: 1, step: 1 };
    const raw = max / ticks;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw);
    return { max: step * Math.ceil(max / step), step };
  }

  function tooltip(container) {
    let tip = container.querySelector(".tooltip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "tooltip";
      tip.hidden = true;
      container.appendChild(tip);
    }
    return {
      show(x, y, html) { tip.innerHTML = html; tip.hidden = false; tip.style.left = x + "px"; tip.style.top = y + "px"; },
      hide() { tip.hidden = true; }
    };
  }

  /**
   * Dikey çubuk grafik.
   * data: [{ label, value, tip }]  · opts: { height, format(v), axisFormat(v), labelEvery, ariaLabel }
   */
  function bars(el, data, opts = {}) {
    const draw = () => {
      const W = Math.max(280, el.clientWidth || 600);
      const H = opts.height || 240;
      const m = { t: 12, r: 8, b: 28, l: 56 };
      const iw = W - m.l - m.r;
      const ih = H - m.t - m.b;
      const vmax = Math.max(0, ...data.map((d) => d.value));
      const { max, step } = niceMax(vmax);
      const n = data.length || 1;
      const band = iw / n;
      const gap = Math.max(2, Math.min(band * 0.28, 10));
      const bw = Math.max(1, band - gap);
      const y = (v) => m.t + ih - (v / max) * ih;
      const every = opts.labelEvery || Math.ceil(n / Math.max(2, Math.floor(iw / 64)));
      const fmtAxis = opts.axisFormat || opts.format || ((v) => v);

      let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.ariaLabel || "Çubuk grafik")}">`;
      s += `<g class="grid">`;
      for (let v = 0; v <= max + 1e-9; v += step) {
        s += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"></line>`;
        s += `<text class="tick" x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${esc(fmtAxis(v))}</text>`;
      }
      s += `</g>`;
      data.forEach((d, i) => {
        const x = m.l + i * band + gap / 2;
        const h = Math.max(0, (d.value / max) * ih);
        const r = Math.min(4, bw / 2, h);
        const top = m.t + ih - h;
        // Üst köşeleri yuvarlatılmış, tabana oturan çubuk
        const path = h > 0
          ? `M${x},${m.t + ih} V${top + r} Q${x},${top} ${x + r},${top} H${x + bw - r} Q${x + bw},${top} ${x + bw},${top + r} V${m.t + ih} Z`
          : "";
        s += `<rect class="hit" data-i="${i}" x="${m.l + i * band}" y="${m.t}" width="${band}" height="${ih}"></rect>`;
        if (path) s += `<path class="bar${d.muted ? " muted" : ""}" data-bar="${i}" d="${path}"></path>`;
        if (i % every === 0) s += `<text class="tick" x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${esc(d.label)}</text>`;
      });
      s += `<line class="baseline" x1="${m.l}" x2="${W - m.r}" y1="${m.t + ih}" y2="${m.t + ih}"></line>`;
      s += `</svg>`;
      el.innerHTML = s;
      const tip = tooltip(el);
      el.querySelectorAll(".hit").forEach((hit) => {
        const i = +hit.dataset.i;
        const bar = el.querySelector(`[data-bar="${i}"]`);
        hit.addEventListener("mouseenter", () => {
          bar?.classList.add("is-hover");
          const scale = el.clientWidth / W;
          const d = data[i];
          tip.show((m.l + i * band + band / 2) * scale, y(d.value) * scale, d.tip || `<strong>${esc(d.label)}</strong>${esc((opts.format || String)(d.value))}`);
        });
        hit.addEventListener("mouseleave", () => { bar?.classList.remove("is-hover"); tip.hide(); });
      });
    };
    draw();
    if (!el._ro && "ResizeObserver" in window) {
      let last = el.clientWidth;
      el._ro = new ResizeObserver(() => { if (Math.abs(el.clientWidth - last) > 8) { last = el.clientWidth; el._draw(); } });
      el._ro.observe(el);
    }
    el._draw = draw;
  }

  /**
   * Yatay çubuklar (HTML) — kategori/ürün/segment karşılaştırması, doğrudan değer etiketli.
   * rows: [{ label, value, valueLabel, href, title }]
   */
  function hbars(el, rows, opts = {}) {
    const max = Math.max(1, ...rows.map((r) => r.value));
    el.innerHTML = `<div class="hbars" role="list" aria-label="${esc(opts.ariaLabel || "")}">${rows
      .map((r) => {
        const w = Math.max(0.5, (r.value / max) * 100);
        const name = r.href ? `<a class="name" href="${esc(r.href)}">${esc(r.label)}</a>` : `<span class="name" title="${esc(r.label)}">${esc(r.label)}</span>`;
        return `<div class="hbar" role="listitem" title="${esc(r.title || "")}">${name}<div class="track" aria-hidden="true"><div class="fill" style="width:${w.toFixed(2)}%"></div></div><span class="val">${esc(r.valueLabel ?? r.value)}</span></div>`;
      })
      .join("")}</div>`;
  }

  // Sıralı mor rampa: 0..1 → css değişkeni (7 adım + boş)
  function seqStep(t) {
    if (!(t > 0)) return 0;
    return Math.min(7, 1 + Math.floor(t * 6.999));
  }

  /**
   * Isı haritası tablosu.
   * rows: [{ label, cells: [number|null] }]  · cols: [label]
   * opts: { max, format(v), cellTitle(r, c, v), showValues }
   */
  function heat(el, rows, cols, opts = {}) {
    const max = opts.max ?? Math.max(1, ...rows.flatMap((r) => r.cells.filter((v) => v != null)));
    const f = opts.format || ((v) => v);
    let s = `<div class="table-wrap"><table class="heat"><caption class="sr-only">${esc(opts.caption || "")}</caption><thead><tr><th scope="col"><span class="sr-only">${esc(opts.corner || "")}</span></th>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>`;
    rows.forEach((r) => {
      s += `<tr><th scope="row" class="row">${r.labelHtml || esc(r.label)}</th>`;
      r.cells.forEach((v, ci) => {
        if (v == null) { s += `<td class="empty" aria-label="veri yok"></td>`; return; }
        const step = seqStep(v / max);
        const title = opts.cellTitle ? opts.cellTitle(r, cols[ci], v) : `${r.label} · ${cols[ci]}: ${f(v)}`;
        s += `<td class="${step >= 5 ? "dark" : ""}" style="background:var(--seq-${step})" title="${esc(title)}">${opts.showValues ? esc(f(v)) : `<span class="sr-only">${esc(f(v))}</span>`}</td>`;
      });
      s += `</tr>`;
    });
    s += `</tbody></table></div>`;
    s += `<div class="legend" aria-hidden="true"><span>${esc(opts.lowLabel || "Az")}</span><span class="ramp">${[1, 2, 3, 4, 5, 6, 7].map((i) => `<i style="background:var(--seq-${i})"></i>`).join("")}</span><span>${esc(opts.highLabel || "Çok")}</span></div>`;
    el.innerHTML = s;
  }

  /** Grafik ↔ tablo görünümü düğmesi. tableFn() bir <table> HTML'i döndürür. */
  function withTableToggle(button, chartEl, tableEl, tableFn) {
    button.setAttribute("aria-pressed", "false");
    button.textContent = "Tablo";
    button.onclick = () => {
      const showTable = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(showTable));
      button.textContent = showTable ? "Grafik" : "Tablo";
      chartEl.hidden = showTable;
      tableEl.hidden = !showTable;
      if (showTable) tableEl.innerHTML = tableFn();
    };
  }

  /** Kart içi küçük çizgi: eğilimi gösterir, değer taşımaz (değer kartın kendisinde). */
  function spark(v) {
    if (v.length < 3 || !v.some((x) => x > 0)) return "";
    // uzun aralıkta gürültüyü azaltmak için en çok 30 noktaya toplanır
    const k = Math.ceil(v.length / 30), t = [];
    for (let i = 0; i < v.length; i += k) { const d = v.slice(i, i + k); t.push(d.reduce((a, b) => a + b, 0) / d.length); }
    const max = Math.max(...t), P = t.map((y, i) => [(i / (t.length - 1)) * 116 + 2, 26 - (y / max) * 22]);
    const d = P.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
    return `<svg class="spark" viewBox="0 0 120 30" preserveAspectRatio="none" aria-hidden="true"><path class="alan" d="${d}L118 30L2 30Z"/><path class="cizgi" d="${d}"/></svg>`;
  }

  /**
   * Geçmiş (düz çizgi) + tahmin (kesikli çizgi ve belirsizlik bandı), tek eksen.
   * gecmis: [{ label, value, tip }] · tahmin: [{ label, value, alt, ust, tip }]
   */
  function tahminCizgi(el, gecmis, tahmin, opts = {}) {
    const draw = () => {
      const W = Math.max(300, el.clientWidth || 700), H = opts.height || 300, m = { t: 22, r: 12, b: 28, l: 52 };
      const iw = W - m.l - m.r, ih = H - m.t - m.b, hepsi = [...gecmis, ...tahmin], n = hepsi.length;
      const { max, step } = niceMax(Math.max(...gecmis.map((d) => d.value), ...tahmin.map((d) => d.ust)));
      const x = (i) => m.l + (i / (n - 1)) * iw, y = (v) => m.t + ih - (v / max) * ih, G = gecmis.length;
      const cizgi = (a, i0, k) => a.map((d, i) => `${i ? "L" : "M"}${x(i0 + i).toFixed(1)},${y(d[k]).toFixed(1)}`).join("");
      const son = gecmis[G - 1], T = [{ value: son.value, alt: son.value, ust: son.value }, ...tahmin];
      let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.ariaLabel || "")}"><g class="grid">`;
      for (let v = 0; v <= max + 1e-9; v += step) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${esc(opts.axisFormat(v))}</text>`;
      s += `</g><path class="bant" d="${cizgi(T, G - 1, "ust")}${T.map((d, i) => i).reverse().map((i) => `L${x(G - 1 + i).toFixed(1)},${y(T[i].alt).toFixed(1)}`).join("")}Z"/>`;
      s += `<path class="seri" d="${cizgi(gecmis, 0, "value")}"/><path class="seri tahmin" d="${cizgi(T, G - 1, "value")}"/>`;
      s += `<line class="bugun" x1="${x(G - 0.5)}" x2="${x(G - 0.5)}" y1="${m.t - 6}" y2="${m.t + ih}"/><text class="tick" x="${x(G - 0.5) - 6}" y="${m.t - 9}" text-anchor="end">Gerçekleşen</text><text class="tick" x="${x(G - 0.5) + 6}" y="${m.t - 9}">Tahmin</text>`;
      const her = Math.ceil(n / Math.max(3, Math.floor(iw / 62)));
      hepsi.forEach((d, i) => { if (i % her === 0) s += `<text class="tick" x="${x(i)}" y="${H - 8}" text-anchor="middle">${esc(d.label)}</text>`; });
      s += `<circle class="nokta" r="5" visibility="hidden"/>`;
      hepsi.forEach((d, i) => { s += `<rect class="hit" data-i="${i}" x="${x(i) - iw / (n - 1) / 2}" y="${m.t}" width="${iw / (n - 1)}" height="${ih}"/>`; });
      el.innerHTML = s + `<line class="baseline" x1="${m.l}" x2="${W - m.r}" y1="${m.t + ih}" y2="${m.t + ih}"/></svg>`;
      const tip = tooltip(el), nk = el.querySelector(".nokta");
      el.querySelectorAll(".hit").forEach((h) => {
        const i = +h.dataset.i, d = hepsi[i];
        h.addEventListener("mouseenter", () => { const o = el.clientWidth / W; nk.setAttribute("cx", x(i)); nk.setAttribute("cy", y(d.value)); nk.setAttribute("visibility", "visible"); tip.show(Math.min(el.clientWidth - 90, Math.max(90, x(i) * o)), y(d.value) * o, d.tip); });
        h.addEventListener("mouseleave", () => { nk.setAttribute("visibility", "hidden"); tip.hide(); });
      });
    };
    draw();
    if (!el._ro && "ResizeObserver" in window) { let last = el.clientWidth; el._ro = new ResizeObserver(() => { if (el.clientWidth && Math.abs(el.clientWidth - last) > 8) { last = el.clientWidth; el._draw(); } }); el._ro.observe(el); }
    el._draw = draw;
  }

  window.PPCharts = { spark, tahminCizgi, bars, hbars, heat, withTableToggle, niceMax };
})();
