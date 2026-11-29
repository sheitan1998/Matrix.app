#!/usr/bin/env node
/**
 * Publishes the static assets of public/media to Cloudflare R2 under site-assets/media/...
 * Files are uploaded unchanged (same relative path), so the app can switch to R2 by setting
 * VITE_SITE_ASSETS_URL (see src/lib/siteAssets.js) while local files stay as a fallback.
 *
 *   node scripts/publish-site-assets-to-r2.mjs --dry-run
 *   node scripts/publish-site-assets-to-r2.mjs
 *
 * Env: R2_ENDPOINT (or R2_ACCOUNT_ID), R2_BUCKET (or R2_BUCKET_NAME), R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_PUBLIC_URL.
 */
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

const { values: args } = parseArgs({
  options: {
    "dry-run": { type: "boolean", default: false },
    dir: { type: "string", default: "public/media" },
    out: { type: "string", default: "migration-output" },
  },
});

const MIME = {
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".svg": "image/svg+xml", ".avif": "image/avif",
};

const env = process.env;
const endpoint = (env.R2_ENDPOINT || (env.R2_ACCOUNT_ID ? `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com` : "")).replace(/\/+$/, "");
const bucket = env.R2_BUCKET_NAME || env.R2_BUCKET;
const publicBase = (env.R2_PUBLIC_URL || "").replace(/\/+$/, "");
if (!args["dry-run"]) {
  const missing = [
    !endpoint && "R2_ENDPOINT|R2_ACCOUNT_ID", !bucket && "R2_BUCKET|R2_BUCKET_NAME", !publicBase && "R2_PUBLIC_URL",
    !env.R2_ACCESS_KEY_ID && "R2_ACCESS_KEY_ID", !env.R2_SECRET_ACCESS_KEY && "R2_SECRET_ACCESS_KEY",
  ].filter(Boolean);
  if (missing.length) {
    console.error(`Missing environment variables: ${missing.join(", ")}`);
    process.exit(1);
  }
}

const s3 = args["dry-run"]
  ? null
  : new S3Client({
      region: "auto",
      endpoint,
      credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
    });

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

const root = path.resolve(args.dir);
const manifest = {};
let uploaded = 0;
let skipped = 0;

for (const file of walk(root)) {
  const type = MIME[path.extname(file).toLowerCase()];
  if (!type) continue;
  const rel = path.relative(path.resolve("public"), file).split(path.sep).join("/");
  const key = `site-assets/${rel}`;
  const size = fs.statSync(file).size;
  manifest[`/${rel}`] = publicBase ? `${publicBase}/${key}` : key;

  if (args["dry-run"]) {
    console.log(`[dry-run] ${rel} -> ${key} (${size} B)`);
    continue;
  }
  try {
    const head = await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    if (head.ContentLength === size) { skipped++; continue; }
  } catch { /* not there yet */ }
  await s3.send(new PutObjectCommand({
    Bucket: bucket, Key: key, Body: fs.readFileSync(file), ContentType: type,
    CacheControl: "public, max-age=31536000, immutable",
  }));
  uploaded++;
  console.log(`uploaded ${key}`);
}

fs.mkdirSync(args.out, { recursive: true });
fs.writeFileSync(path.join(args.out, "site-assets-map.json"), JSON.stringify(manifest, null, 2));
console.log(`Done: ${Object.keys(manifest).length} assets (${uploaded} uploaded, ${skipped} already up to date). Map: ${args.out}/site-assets-map.json`);
