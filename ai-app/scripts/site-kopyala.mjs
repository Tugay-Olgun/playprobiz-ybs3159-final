// Vercel derlemesinde çalışır: asistan arayüzünü (ai-app/src/renderer) web sitesine website/asistan/ olarak kopyalar.
// Böylece site paneli ve masaüstü uygulaması tek bir kaynak koddan beslenir. website/asistan/ .gitignore'dadır.
import { cpSync, rmSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const from = path.join(root, "ai-app", "src", "renderer");
const to = path.join(root, "website", "asistan");
if (!existsSync(from)) throw new Error("ai-app/src/renderer bulunamadı");
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
console.log("Asistan arayüzü kopyalandı →", path.relative(root, to));
