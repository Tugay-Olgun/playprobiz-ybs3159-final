// Ekibe bildirim e-postası (Resend). Hata olursa kayıt yine başarılı sayılır.
import { escapeHtml } from "./clean.js";

const RESEND_URL = "https://api.resend.com/emails";

export async function sendTeamEmail({ subject, rows, message, replyTo, senderName }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return false;

  // Gelen kutusunda kimin yazdığı ilk bakışta görünsün: "Play ProBiz · Ad Soyad <onboarding@resend.dev>".
  // Adres değişmez (yalnızca görünen ad); müşterinin adresi reply_to olarak eklenir.
  const baseFrom = process.env.RESEND_FROM || "Play ProBiz <onboarding@resend.dev>";
  const safeName = String(senderName || "").replace(/[<>"\r\n,;:\\]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
  const m = baseFrom.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  const from = safeName && m ? `${m[1] || "Play ProBiz"} · ${safeName} <${m[2]}>` : baseFrom;
  const tableRows = rows
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td>` +
        `<td style="padding:6px 0;color:#111827">${escapeHtml(v)}</td></tr>`
    )
    .join("");
  const html =
    `<div style="font-family:Arial,sans-serif;max-width:560px">` +
    `<h2 style="color:#7c3aed;margin:0 0 12px">${escapeHtml(subject)}</h2>` +
    `<table style="border-collapse:collapse;font-size:14px">${tableRows}</table>` +
    (message
      ? `<p style="margin:16px 0 4px;color:#6b7280;font-size:13px">Mesaj</p>` +
        `<p style="white-space:pre-wrap;font-size:14px;color:#111827;border-left:3px solid #c4b5fd;padding-left:10px">${escapeHtml(message)}</p>`
      : "") +
    `<p style="margin-top:20px;font-size:12px;color:#9ca3af">Bu e-posta playprobiz web sitesindeki formdan otomatik gönderildi. Kaydın tamamı CRM panelinde.</p>` +
    `</div>`;
  const textBody =
    rows
      .filter(([, v]) => v !== undefined && v !== null && v !== "")
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n") + (message ? `\n\nMesaj:\n${message}` : "");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const resp = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
        text: textBody,
        ...(replyTo ? { reply_to: replyTo } : {})
      }),
      signal: controller.signal
    });
    if (!resp.ok) {
      console.error("Resend hatası:", resp.status, (await resp.text().catch(() => "")).slice(0, 300));
      return false;
    }
    return true;
  } catch (err) {
    console.error("Resend isteği başarısız:", err?.name || err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}
