#!/usr/bin/env python3
"""
public/index.html + styles.css + app.js + WebP varlıkları tek dosyalık
self-contained HTML önizlemesi (play_probiz_revised.html) olarak derler.
"""

import base64
import os
import re
from pathlib import Path

ROOT = Path("/home/antigravity/play-probiz-web")
PUBLIC = ROOT / "public"
ARTIFACT_PATH = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/d07a02d4-106c-4a1c-87b9-33de2fa01516/play_probiz_revised.html"
)

html = (PUBLIC / "index.html").read_text(encoding="utf-8")
css = (PUBLIC / "styles.css").read_text(encoding="utf-8")
js = (PUBLIC / "app.js").read_text(encoding="utf-8")

# Inline CSS & JS
html = html.replace('<link rel="preload" as="image" href="assets/hero.webp" fetchpriority="high" />\n', "")
html = html.replace('<link rel="stylesheet" href="styles.css" />', f"<style>\n{css}\n</style>")
html = html.replace('<script src="app.js" defer></script>', f"<script>\n{js}\n</script>")

# Replace all assets/*.webp references with embedded WebP data URIs (deduplicated lookup)
cache = {}
def to_data_uri(rel_path: str) -> str:
    if rel_path not in cache:
        p = PUBLIC / rel_path
        if not p.is_file():
            raise FileNotFoundError(f"Missing asset for standalone build: {p}")
        b64 = base64.b64encode(p.read_bytes()).decode("ascii")
        cache[rel_path] = f"data:image/webp;base64,{b64}"
    return cache[rel_path]

# Remove srcset attributes pointing to -sm.webp in single-file bundle so we don't double-embed images!
html = re.sub(r'\s*srcset="assets/[^"]+"', "", html)
html = re.sub(r'\s*imageSm:\s*"assets/[^"]+",?\n', "\n", html)
html = re.sub(r'assets/[a-zA-Z0-9_-]+\.webp', lambda m: to_data_uri(m.group(0)), html)

out_local = ROOT / "play_probiz_revised.html"
out_local.write_text(html, encoding="utf-8")
ARTIFACT_PATH.write_text(html, encoding="utf-8")

print(f"Built standalone HTML: {out_local} ({out_local.stat().st_size / 1024 / 1024:.2f} MB)")
print(f"Copied to artifact: {ARTIFACT_PATH}")
