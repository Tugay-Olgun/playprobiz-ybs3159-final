// Formdan gelen değerleri güvenli hâle getirir: yalnızca beklenen tür ve uzunluk geçer.

export function text(value, max) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  return String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

export function bool(value) {
  return value === true || value === "true" || value === "on" || value === 1;
}

export function int(value) {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? n : null;
}

export function oneOf(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
