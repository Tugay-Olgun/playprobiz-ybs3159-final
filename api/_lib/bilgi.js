// Kural Kurabiyesi — bilgi ve istem dosyalarını yükler (ai-app/src/knowledge ve ai-app/src/prompts).
// Dosyalar vercel.json → functions → includeFiles ile fonksiyona eklenir.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "ai-app", "src");
let cache = null;

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

export function loadKnowledge() {
  if (cache) return cache;
  const katalog = JSON.parse(read("knowledge/katalog.json"));
  cache = {
    bilgi: read("knowledge/playprobiz-bilgi.md"),
    kurallar: read("knowledge/oyun-kurallari.md"),
    katalog,
    katalogMetni: JSON.stringify({ menu: katalog.menu, oyunlar: katalog.oyunlar, magaza: katalog.magaza, club_odulleri: katalog.club_odulleri }),
    sistem: read("prompts/sistem-istemi.md"),
    gorev: {
      sohbet: read("prompts/gorev-sohbet.md"),
      oneri: read("prompts/gorev-oneri.md"),
      rezervasyon: read("prompts/gorev-rezervasyon.md")
    },
    menuById: new Map(katalog.menu.map((m) => [m.id, m])),
    oyunBySlug: new Map(katalog.oyunlar.map((o) => [o.slug, o]))
  };
  return cache;
}

// ---------------------------------------------------------------- İstanbul tarihi
const TZ = "Europe/Istanbul";
const GUNLER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

export function istanbulNow(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  const iso = `${parts.year}-${parts.month}-${parts.day}`;
  return { iso, time: `${parts.hour === "24" ? "00" : parts.hour}:${parts.minute}` };
}

export function addDays(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

export function weekday(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = pazar
}

export function bugunMetni(now = new Date()) {
  const { iso, time } = istanbulNow(now);
  const gunler = [];
  for (let i = 0; i <= 14; i++) {
    const d = addDays(iso, i);
    gunler.push(`${d} ${GUNLER[weekday(d)]}${i === 0 ? " (bugün)" : i === 1 ? " (yarın)" : ""}`);
  }
  return `Bugün ${iso} ${GUNLER[weekday(iso)]}, saat ${time} (İstanbul).\nÖnümüzdeki 15 gün: ${gunler.join("; ")}.`;
}

export function buildSystemPrompt(gorev, ek = "") {
  const k = loadKnowledge();
  return k.sistem
    .replace("{{BUGUN}}", bugunMetni())
    .replace("{{BILGI}}", k.bilgi)
    .replace("{{KATALOG}}", k.katalogMetni)
    .replace("{{KURALLAR}}", k.kurallar)
    .replace("{{GOREV}}", k.gorev[gorev] + (ek ? `\n\n${ek}` : ""));
}
