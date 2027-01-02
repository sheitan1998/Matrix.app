// Extrait les ressources base64 de la maquette Matrix_Hub___Case_Opening.html
// vers public/media/cases/ (usage : node scripts/extract-case-assets.mjs <fichier.html>).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";

const src = process.argv[2];
if (!src) {
  console.error("Usage: node scripts/extract-case-assets.mjs <Matrix_Hub___Case_Opening.html>");
  process.exit(1);
}
const out = path.resolve("public/media/cases");
mkdirSync(path.join(out, "bg"), { recursive: true });
mkdirSync(path.join(out, "fonts"), { recursive: true });

const html = readFileSync(src, "utf8");
const EXT = { "font/woff2": "woff2", "image/webp": "webp", "video/mp4": "mp4" };
// Ordre d'apparition dans la maquette (doublons ignorés).
const NAMES = ["font-500", "font-700", "font-800", "mask", null, "hit-icon", "reward-emblem", "reward-rifle",
  "reward-energy-rifle", "reward-avatar", "reward-knife", "reward-crown", "case-rare", "case-epic",
  "case-legendary", "case-mythic", "bg-loop", "chest-emblem"];

const seen = new Map();
let index = 0;
const written = [];
for (const m of html.matchAll(/data:([a-z]+\/[a-z0-9+.-]+);base64,([A-Za-z0-9+/=]+)/g)) {
  const name = NAMES[index++];
  const buf = Buffer.from(m[2], "base64");
  const hash = createHash("sha1").update(buf).digest("hex");
  if (seen.has(hash) || !name) continue;
  const ext = EXT[m[1]] || "bin";
  const dir = ext === "woff2" ? "fonts/" : "";
  const file = `${dir}${name}.${ext}`;
  writeFileSync(path.join(out, file), buf);
  seen.set(hash, file);
  written.push(file);
}

// Séquence d'images du fond animé (tableau FR de chaînes base64 webp sans préfixe).
// Option --frames : extrait aussi les 63 images du fond animé (~3 Mo). Par défaut la boucle vidéo bg-loop.mp4 suffit.
const start = process.argv.includes("--frames") ? html.indexOf("const FR=[") : -1;
if (start >= 0) {
  const end = html.indexOf("].map(", start);
  const frames = JSON.parse(html.slice(start + "const FR=".length, end + 1));
  frames.forEach((b64, i) => {
    const file = `bg/frame-${String(i).padStart(2, "0")}.webp`;
    writeFileSync(path.join(out, file), Buffer.from(b64, "base64"));
    written.push(file);
  });
}

console.log(`${written.length} fichiers écrits dans ${out}`);
