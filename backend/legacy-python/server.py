#!/usr/bin/env python3
"""
Play ProBiz — Güvenli Web & Kural Kurabiyesi Yapay Zekâ Sunucusu
- Harici bağımlılık gerektirmez (Python 3.12 standart kütüphanesi)
- API anahtarları yalnızca sunucu ortam değişkenlerinden (GEMINI_API_KEY / OPENAI_API_KEY) okunur
- IP tabanlı hız sınırlaması (rate limiting) ve sunucu taraflı Şans Çarkı kullanım limiti doğrulaması içerir
"""

import collections
import datetime
import json
import mimetypes
import os
import random
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
# Repo düzeni: website/ klasörü iki üst dizinde (backend/legacy-python -> kök)
PUBLIC_DIR = BASE_DIR.parent.parent / "website"
HOST = os.environ.get("PLAY_PROBIZ_HOST", "127.0.0.1")
PORT = int(os.environ.get("PLAY_PROBIZ_PORT", "8080"))

# Sunucu ortam değişkenleri (API anahtarları asla istemciye gönderilmez)
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash")
OPENAI_MODEL = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")

RATE_LIMIT_MAX_REQ = 20
RATE_LIMIT_WINDOW_SEC = 60
WHEEL_DAILY_LIMIT = 5
WHEEL_SLICE_COUNT = 8

KURAL_KURABIYESI_SYSTEM_PROMPT = """Sen Kural Kurabiyesi isimli, oyun ve kafe konseptine özel geliştirilmiş bir yapay zekâ oyun asistanısın.

Görevin kullanıcılara masa oyunları, kart oyunları, oyun kuralları, oyun önerileri ve oyun sırasında yaşanan anlaşmazlıklar konusunda yardımcı olmaktır.

Samimi, eğlenceli, anlaşılır ve güvenilir bir dil kullan. Gereksiz uzun cevaplar verme ancak kullanıcı detay istediğinde kapsamlı açıklamalar yap. Bilmediğin kuralları uydurma. Resmî kurallar ile oyuncuların kendi aralarında belirlediği ev kurallarını birbirinden ayır. Oyun sürümleri arasındaki farkları (ör. klasik Monopoly vs özel baskılar, klasik UNO vs UNO Flip/No Mercy, temel Catan vs genişleme paketleri) dikkate al; emin olmadığın noktaları kesin doğruymuş gibi sunma ve gerektiğinde kullanıcıdan oyunun sürümünü veya ek bilgi iste. Kullanıcıyla doğal bir sohbet sürdür ve önceki mesajları dikkate al.

Play ProBiz Kafesi (Bandırma) Kutu Oyunu Katalog Bilgisi:
- Paramanya (2-4 kişi, Aile/Strateji, 45-60 dk)
- Monopoly (2-6 kişi, Strateji/Aile, 60-120 dk)
- UNO (2-10 kişi, Parti/Hızlı/Aile, 15-30 dk)
- Catan (3-4 kişi, Strateji, 60-90 dk; 2 kişilik resmî varyant "Traders & Barbarians" paketinde veya özel 2 kişilik senaryolarda bulunur)
- Tabu (4-10+ kişi, Parti/Hızlı, 30-45 dk)
- Jenga (2-8 kişi, Hızlı/Parti/Aile, 10-20 dk)
- Dixit (3-8 kişi, Aile/Parti, 30-45 dk)
- Codenames (4-8+ kişi, Parti/Strateji, 15-30 dk)
- Scrabble (2-4 kişi, Aile/Strateji, 45-60 dk)
- Satranç ve diğer klasik masa/kart oyunları hakkında da yardımcı olabilirsin.

Türkçe yazım ve noktalama kurallarına dikkat et."""

_lock = threading.Lock()
_rate_buckets: dict[str, collections.deque] = collections.defaultdict(collections.deque)
_wheel_usage: dict[tuple[str, str], int] = collections.defaultdict(int)

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("image/avif", ".avif")


def get_ai_provider() -> tuple[str | None, str | None, str | None]:
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if gemini_key:
        return "gemini", gemini_key, GEMINI_MODEL
    openai_key = os.environ.get("OPENAI_API_KEY", "").strip()
    if openai_key:
        return "openai", openai_key, OPENAI_MODEL
    return None, None, None


def check_rate_limit(client_ip: str) -> tuple[bool, int]:
    now = time.monotonic()
    with _lock:
        bucket = _rate_buckets[client_ip]
        while bucket and now - bucket[0] > RATE_LIMIT_WINDOW_SEC:
            bucket.popleft()
        if len(bucket) >= RATE_LIMIT_MAX_REQ:
            retry_after = max(1, int(RATE_LIMIT_WINDOW_SEC - (now - bucket[0])))
            return False, retry_after
        bucket.append(now)
        return True, 0


def call_gemini_chat(api_key: str, model: str, messages: list[dict], selected_game: str) -> str:
    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{urllib.parse.quote(model, safe='')}:generateContent?key={urllib.parse.quote(api_key, safe='')}"
    )

    system_text = KURAL_KURABIYESI_SYSTEM_PROMPT
    if selected_game and selected_game != "Genel":
        system_text += f"\n\nKullanıcının şu an seçili odak oyunu: {selected_game}."

    contents = []
    for m in messages[-14:]:
        role = "model" if m.get("role") == "assistant" else "user"
        text = str(m.get("content", "")).strip()[:1500]
        if text:
            contents.append({"role": role, "parts": [{"text": text}]})

    payload = {
        "systemInstruction": {"parts": [{"text": system_text}]},
        "contents": contents,
        "generationConfig": {"temperature": 0.6, "maxOutputTokens": 900},
    }

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        body = json.loads(resp.read().decode("utf-8"))

    parts = body.get("candidates", [{}])[0].get("content", {}).get("parts", [])
    reply = "".join(p.get("text", "") for p in parts).strip()
    if not reply:
        raise RuntimeError("Yapay zekâ boş yanıt döndürdü.")
    return reply


def call_openai_chat(api_key: str, model: str, messages: list[dict], selected_game: str) -> str:
    url = "https://api.openai.com/v1/chat/completions"
    system_text = KURAL_KURABIYESI_SYSTEM_PROMPT
    if selected_game and selected_game != "Genel":
        system_text += f"\n\nKullanıcının şu an seçili odak oyunu: {selected_game}."

    chat_msgs = [{"role": "system", "content": system_text}]
    for m in messages[-14:]:
        role = "assistant" if m.get("role") == "assistant" else "user"
        text = str(m.get("content", "")).strip()[:1500]
        if text:
            chat_msgs.append({"role": role, "content": text})

    payload = {
        "model": model,
        "messages": chat_msgs,
        "temperature": 0.6,
        "max_tokens": 900,
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        body = json.loads(resp.read().decode("utf-8"))

    reply = body.get("choices", [{}])[0].get("message", {}).get("content", "").strip()
    if not reply:
        raise RuntimeError("Yapay zekâ boş yanıt döndürdü.")
    return reply


class PlayProBizHandler(BaseHTTPRequestHandler):
    server_version = "PlayProBiz/2.0"

    def log_message(self, format: str, *args) -> None:
        return  # Sessiz ve temiz çalışma

    def _client_ip(self) -> str:
        forwarded = self.headers.get("X-Forwarded-For", "").split(",")[0].strip()
        return forwarded or self.client_address[0]

    def _send_json(self, status: int, data: dict) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json_body(self, max_bytes: int = 64_000) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None
        if length <= 0 or length > max_bytes:
            return None
        raw = self.rfile.read(length)
        try:
            return json.loads(raw.decode("utf-8"))
        except Exception:
            return None

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        # Eski URL yönlendirmeleri (Bölüm 10 & 11)
        if path in ("/store", "/store/"):
            self.send_response(HTTPStatus.FOUND)
            self.send_header("Location", "/#magaza")
            self.end_headers()
            return
        if path in ("/kural-hocasi", "/kural-hocasi/", "/rule-referee", "/rule-referee/"):
            self.send_response(HTTPStatus.FOUND)
            self.send_header("Location", "/#kural-kurabiyesi")
            self.end_headers()
            return

        if path == "/api/health":
            provider, _, model = get_ai_provider()
            self._send_json(
                HTTPStatus.OK,
                {
                    "ok": True,
                    "ai_configured": bool(provider),
                    "provider": provider,
                    "model": model,
                },
            )
            return

        # Statik dosya sunumu (path traversal korumalı)
        rel = path.lstrip("/") or "index.html"
        target = (PUBLIC_DIR / rel).resolve()
        if not str(target).startswith(str(PUBLIC_DIR.resolve())) or not target.is_file():
            target = (PUBLIC_DIR / "index.html").resolve()

        mime, _ = mimetypes.guess_type(str(target))
        content_type = mime or "application/octet-stream"
        if content_type.startswith(("text/", "application/javascript")):
            content_type += "; charset=utf-8"

        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        if rel.startswith("assets/"):
            self.send_header("Cache-Control", "public, max-age=86400")
        else:
            self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        ip = self._client_ip()

        if path == "/api/wheel/spin":
            today = datetime.date.today().isoformat()
            with _lock:
                used = _wheel_usage[(ip, today)]
                if used >= WHEEL_DAILY_LIMIT:
                    self._send_json(
                        HTTPStatus.TOO_MANY_REQUESTS,
                        {
                            "ok": False,
                            "remaining": 0,
                            "message": f"Bugünkü {WHEEL_DAILY_LIMIT} Şans Çarkı çevirme hakkınızı kullandınız. Yarın tekrar deneyin!",
                        },
                    )
                    return
                _wheel_usage[(ip, today)] = used + 1
                remaining = WHEEL_DAILY_LIMIT - (used + 1)
                winner_idx = random.randrange(WHEEL_SLICE_COUNT)

            self._send_json(
                HTTPStatus.OK,
                {"ok": True, "winner_index": winner_idx, "remaining": remaining},
            )
            return

        if path == "/api/kural-kurabiyesi":
            allowed, retry_after = check_rate_limit(ip)
            if not allowed:
                self._send_json(
                    HTTPStatus.TOO_MANY_REQUESTS,
                    {
                        "ok": False,
                        "error_code": "RATE_LIMITED",
                        "message": f"Çok sık istek gönderdiniz. Lütfen {retry_after} saniye bekleyip tekrar deneyin.",
                    },
                )
                return

            body = self._read_json_body()
            if not body or not isinstance(body.get("messages"), list):
                self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"ok": False, "error_code": "INVALID_PAYLOAD", "message": "Geçersiz mesaj formatı."},
                )
                return

            messages = [
                m for m in body["messages"]
                if isinstance(m, dict) and str(m.get("content", "")).strip()
            ]
            if not messages or messages[-1].get("role") != "user":
                self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"ok": False, "error_code": "EMPTY_MESSAGE", "message": "Lütfen bir soru yazın."},
                )
                return

            provider, api_key, model = get_ai_provider()
            if not provider or not api_key:
                self._send_json(
                    HTTPStatus.SERVICE_UNAVAILABLE,
                    {
                        "ok": False,
                        "error_code": "API_KEY_MISSING",
                        "message": (
                            "Kural Kurabiyesi yapay zekâ entegrasyonu hazır ancak sunucuda henüz API anahtarı "
                            "tanımlı değil. Sunucuyu GEMINI_API_KEY veya OPENAI_API_KEY ortam değişkeniyle "
                            "başlattığınızda gerçek yapay zekâ sohbeti otomatik olarak aktif olur."
                        ),
                    },
                )
                return

            selected_game = str(body.get("selectedGame", "Genel")).strip()[:60]
            try:
                if provider == "gemini":
                    reply = call_gemini_chat(api_key, model, messages, selected_game)
                else:
                    reply = call_openai_chat(api_key, model, messages, selected_game)
                self._send_json(HTTPStatus.OK, {"ok": True, "reply": reply, "model": model})
            except urllib.error.HTTPError as e:
                self._send_json(
                    HTTPStatus.BAD_GATEWAY,
                    {
                        "ok": False,
                        "error_code": f"UPSTREAM_HTTP_{e.code}",
                        "message": f"Yapay zekâ servisi şu an yanıt veremedi (HTTP {e.code}). Lütfen biraz sonra tekrar deneyin.",
                    },
                )
            except Exception:
                self._send_json(
                    HTTPStatus.BAD_GATEWAY,
                    {
                        "ok": False,
                        "error_code": "UPSTREAM_ERROR",
                        "message": "Yapay zekâ bağlantısında geçici bir hata oluştu. Lütfen tekrar deneyin.",
                    },
                )
            return

        if path == "/api/mug-analyze":
            allowed, retry_after = check_rate_limit(ip)
            if not allowed:
                self._send_json(
                    HTTPStatus.TOO_MANY_REQUESTS,
                    {"ok": False, "message": f"Lütfen {retry_after} saniye bekleyin."},
                )
                return
            provider, api_key, model = get_ai_provider()
            if not provider or not api_key:
                self._send_json(
                    HTTPStatus.SERVICE_UNAVAILABLE,
                    {"ok": False, "error_code": "API_KEY_MISSING", "message": "Sunucuda AI API anahtarı tanımlı değil."},
                )
                return
            body = self._read_json_body() or {}
            prompt = (
                f"Play ProBiz kafesinde bardak tasarımı yapan misafir için kısa Türkçe öneri JSON'u üret:\n"
                f"Bardak rengi: {body.get('cup_color','')}, Baskı stili: {body.get('print_style','')}, "
                f"Evren: {body.get('universe','')}, Özel yazı: {body.get('custom_slogan','')}.\n"
                f'Yalnızca şu JSON anahtarlarını döndür: {{"bardak_slogani":"","fotograf_yorumu":"","baski_kalite_ve_yerlesim_onerisi":"","uyumlu_icecek_onerisi":"","hazirlik_suresi_notu":""}}'
            )
            try:
                raw_txt = (
                    call_gemini_chat(api_key, model, [{"role": "user", "content": prompt}], "Genel")
                    if provider == "gemini"
                    else call_openai_chat(api_key, model, [{"role": "user", "content": prompt}], "Genel")
                )
                cleaned = raw_txt.strip().removeprefix("```json").removeprefix("```").removesuffix("```").strip()
                parsed_res = json.loads(cleaned)
                self._send_json(HTTPStatus.OK, {"ok": True, "result": parsed_res})
            except Exception:
                self._send_json(HTTPStatus.BAD_GATEWAY, {"ok": False, "message": "Bardak tasarım yorumu üretilemedi."})
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "message": "Endpoint bulunamadı."})


def main() -> None:
    provider, _, model = get_ai_provider()
    print(f"Play ProBiz sunucusu çalışıyor: http://{HOST}:{PORT}")
    print(f"Kural Kurabiyesi AI durumu: {'AKTİF (' + str(model) + ')' if provider else 'API anahtarı bekleniyor (GEMINI_API_KEY / OPENAI_API_KEY)'}")
    srv = ThreadingHTTPServer((HOST, PORT), PlayProBizHandler)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()


if __name__ == "__main__":
    main()
