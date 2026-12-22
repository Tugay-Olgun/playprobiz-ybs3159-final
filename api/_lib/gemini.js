// Google Gemini API istemcisi — yapılandırılmış (JSON şemalı) çıktı.
// Anahtar yalnızca sunucuda, GEMINI_API_KEY ortam değişkeninde durur.

const BASE = "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const FALLBACK_MODEL = "gemini-3.8-flash";

export class LlmError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code; // NO_KEY | QUOTA | BLOCKED | BAD_OUTPUT | UPSTREAM | TIMEOUT
  }
}

/**
 * @param {object} opts
 * @param {string} opts.system   sistem istemi
 * @param {{role:"user"|"model", text:string}[]} opts.messages
 * @param {object} opts.schema   Gemini responseSchema (OpenAPI alt kümesi)
 * @param {number} [opts.temperature]
 * @returns {Promise<{data: object, model: string}>}
 */
export async function generateJson({ system, messages, schema, temperature = 0.3 }) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new LlmError("NO_KEY", "GEMINI_API_KEY tanımlı değil.");
  const primary = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const models = primary === FALLBACK_MODEL ? [primary] : [primary, FALLBACK_MODEL];

  let lastErr;
  for (const model of models) {
    try {
      return { data: await callOnce(key, model, system, messages, schema, temperature), model };
    } catch (err) {
      lastErr = err;
      if (!(err instanceof LlmError) || err.code !== "MODEL_NOT_FOUND") throw err;
    }
  }
  throw new LlmError("UPSTREAM", lastErr?.message || "Model bulunamadı.");
}

async function callOnce(key, model, system, messages, schema, temperature) {
  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
    generationConfig: {
      temperature,
      maxOutputTokens: 2048,
      responseMimeType: "application/json",
      responseSchema: schema
    }
  };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let resp;
  try {
    resp = await fetch(`${BASE}/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(body),
      signal: controller.signal
    });
  } catch (err) {
    throw new LlmError(err?.name === "AbortError" ? "TIMEOUT" : "UPSTREAM", "Gemini'ye ulaşılamadı.");
  } finally {
    clearTimeout(timer);
  }

  const text = await resp.text();
  if (!resp.ok) {
    console.error(`Gemini ${model} HTTP ${resp.status}:`, text.slice(0, 300));
    if (resp.status === 404) throw new LlmError("MODEL_NOT_FOUND", `Model bulunamadı: ${model}`);
    if (resp.status === 429) throw new LlmError("QUOTA", "Gemini kota sınırı.");
    if (resp.status === 400 && /API key/i.test(text)) throw new LlmError("NO_KEY", "Gemini anahtarı geçersiz.");
    if (resp.status === 403) throw new LlmError("NO_KEY", "Gemini anahtarının yetkisi yok.");
    throw new LlmError("UPSTREAM", `Gemini HTTP ${resp.status}`);
  }

  let json;
  try {
    json = JSON.parse(text);
  } catch {
    throw new LlmError("BAD_OUTPUT", "Gemini yanıtı okunamadı.");
  }
  const cand = json.candidates?.[0];
  if (!cand) {
    if (json.promptFeedback?.blockReason) throw new LlmError("BLOCKED", "İstek güvenlik filtresine takıldı.");
    throw new LlmError("BAD_OUTPUT", "Gemini boş yanıt döndürdü.");
  }
  if (cand.finishReason === "SAFETY" || cand.finishReason === "PROHIBITED_CONTENT") {
    throw new LlmError("BLOCKED", "Yanıt güvenlik filtresine takıldı.");
  }
  const out = (cand.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
  return parseJsonLoose(out);
}

export function parseJsonLoose(out) {
  const cleaned = out.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const a = cleaned.indexOf("{");
    const b = cleaned.lastIndexOf("}");
    if (a >= 0 && b > a) {
      try {
        return JSON.parse(cleaned.slice(a, b + 1));
      } catch { /* aşağıda hata */ }
    }
    throw new LlmError("BAD_OUTPUT", "Model JSON dışı yanıt verdi.");
  }
}
