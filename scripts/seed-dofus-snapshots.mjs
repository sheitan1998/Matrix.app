#!/usr/bin/env node
/**
 * Génère les snapshots statiques Dofus servis instantanément par l'application
 * (public/data/dofus/*.json) : monstres, panoplies, thèmes de havre-sac, donjons.
 * Les fichiers sont versionnés dans le dépôt, copiés dans les builds web et desktop (Tauri)
 * et peuvent être publiés sur Cloudflare R2 avec scripts/publish-site-assets-to-r2.mjs --dir public/data.
 *
 *   node scripts/seed-dofus-snapshots.mjs                 # tout
 *   node scripts/seed-dofus-snapshots.mjs --only=sets,havenbag
 *   node scripts/seed-dofus-snapshots.mjs --dungeons-url=https://host/api/apps/<appId>/entities/DofusDungeon
 *
 * Sources : api.dofusdb.fr (monstres, panoplies, havre-sac) et l'entité Base44 DofusDungeon (donjons).
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { parseArgs } from "node:util";
import { dofusSlug, buildSnapshotMonster, buildSnapshotSet } from "../src/lib/dofusSnapshotBuilders.js";

const { values: args } = parseArgs({
  options: {
    only: { type: "string", default: "monsters,sets,havenbag,dungeons" },
    "dungeons-url": { type: "string", default: "" },
    out: { type: "string", default: "public/data/dofus" },
  },
});

const API = "https://api.dofusdb.fr";
const OUT = new URL(`../${args.out}/`, import.meta.url);
const wanted = new Set(args.only.split(",").map((value) => value.trim()));
mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(url, attempts = 4) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(60000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (attempt === attempts) throw new Error(`${url} : ${error.message}`);
      await sleep(800 * attempt);
    }
  }
  return null;
}

const query = (params) =>
  Object.entries(params)
    .flatMap(([key, value]) => (Array.isArray(value) ? value.map((entry) => `${encodeURIComponent(key)}=${encodeURIComponent(entry)}`) : [`${encodeURIComponent(key)}=${encodeURIComponent(value)}`]))
    .join("&");

async function fetchAll(path, params, label) {
  const limit = 50;
  const first = await getJson(`${API}/${path}?${query({ ...params, $limit: limit, $skip: 0 })}`);
  const rows = [...first.data];
  const offsets = [];
  for (let skip = limit; skip < first.total; skip += limit) offsets.push(skip);
  for (let index = 0; index < offsets.length; index += 4) {
    const pages = await Promise.all(offsets.slice(index, index + 4).map((skip) => getJson(`${API}/${path}?${query({ ...params, $limit: limit, $skip: skip })}`)));
    for (const page of pages) rows.push(...page.data);
    process.stdout.write(`\r${label} ${rows.length}/${first.total}`);
  }
  process.stdout.write(`\r${label} ${rows.length}/${first.total}\n`);
  return rows;
}

const names = (rows) => Object.fromEntries(rows.map((row) => [row.id, row.name?.fr || `#${row.id}`]));
const write = (name, payload) => {
  const body = JSON.stringify({ version: 1, generatedAt: new Date().toISOString(), source: "dofusdb", ...payload });
  writeFileSync(new URL(`${name}.json`, OUT), body);
  console.log(`${name}.json : ${(body.length / 1024).toFixed(0)} Ko`);
};

async function seedMonsters() {
  const [rows, races, subareas] = await Promise.all([
    fetchAll("monsters", { $sort: "id", "$select[]": ["id", "name", "gfxId", "race", "grades", "subareas", "achievements", "isBoss", "isMiniBoss", "isQuestMonster", "hideInBestiary"] }, "monstres"),
    fetchAll("monster-races", { "$select[]": ["id", "name"] }, "races"),
    fetchAll("subareas", { "$select[]": ["id", "name"] }, "sous-zones"),
  ]);
  const items = rows.map(buildSnapshotMonster).filter(Boolean);
  const usedSubareas = new Set(items.flatMap((monster) => monster.z));
  const subareaNames = names(subareas);
  write("monsters", {
    races: names(races),
    subareas: Object.fromEntries([...usedSubareas].filter((id) => subareaNames[id]).map((id) => [id, subareaNames[id]])),
    items,
  });
}

async function seedSets() {
  const [rows, types] = await Promise.all([
    fetchAll("item-sets", { $sort: "id", "$select[]": ["id", "name", "level", "items", "effects"] }, "panoplies"),
    fetchAll("item-types", { "$select[]": ["id", "name"] }, "types"),
  ]);
  write("sets", { types: names(types), items: rows.map(buildSnapshotSet) });
}

async function seedHavenbag() {
  const rows = await fetchAll("havenbag-themes", { $sort: "id" }, "havre-sac");
  const overridesPath = new URL("../src/lib/dofusHavenbagData.json", import.meta.url);
  const enrichments = existsSync(overridesPath) ? JSON.parse(readFileSync(overridesPath, "utf8")) : {};
  write("havenbag", {
    items: rows.map((theme) => {
      const name = theme.name?.fr || `Thème ${theme.id}`;
      return { i: theme.id, n: name, s: `${dofusSlug(name)}-${theme.id}`, m: theme.mapId || 0, ...(enrichments[theme.id] ? { e: enrichments[theme.id] } : {}) };
    }),
  });
}

async function seedDungeons() {
  const url = args["dungeons-url"] || process.env.DOFUS_DUNGEONS_URL || defaultDungeonsUrl();
  if (!url) {
    console.warn("dungeons : aucune URL (--dungeons-url ou DOFUS_DUNGEONS_URL), étape ignorée");
    return;
  }
  const records = [];
  for (let skip = 0; ; skip += 200) {
    const page = await getJson(`${url}?${query({ limit: 200, skip })}`);
    const list = Array.isArray(page) ? page : page.items || [];
    records.push(...list);
    if (list.length < 200) break;
  }
  const items = records
    .filter((record) => record.slug && record.active !== false)
    .map(({ boss_drops: drops, synced_at: _syncedAt, ...record }) => ({ ...record, has_drop_data: Boolean(record.has_drop_data || record.is_legacy || drops?.length) }));
  write("dungeons", { items });
}

function defaultDungeonsUrl() {
  if (!existsSync(new URL("../.env.production", import.meta.url))) return "";
  const env = Object.fromEntries(
    readFileSync(new URL("../.env.production", import.meta.url), "utf8")
      .split(/\r?\n/)
      .map((line) => line.match(/^([A-Z0-9_]+)=(.*)$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, value.replace(/^"|"$/g, "")]),
  );
  return env.VITE_BASE44_APP_ID && env.VITE_BASE44_APP_BASE_URL
    ? `${env.VITE_BASE44_APP_BASE_URL.replace(/\/$/, "")}/api/apps/${env.VITE_BASE44_APP_ID}/entities/DofusDungeon`
    : "";
}

const steps = { monsters: seedMonsters, sets: seedSets, havenbag: seedHavenbag, dungeons: seedDungeons };
const failures = [];
for (const [name, run] of Object.entries(steps)) {
  if (!wanted.has(name)) continue;
  try {
    await run();
  } catch (error) {
    failures.push(name);
    console.error(`\n${name} : ${error.message}`);
  }
}

const manifestPath = new URL("manifest.json", OUT);
const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
writeFileSync(manifestPath, JSON.stringify({ ...previous, updatedAt: new Date().toISOString(), datasets: [...new Set([...(previous.datasets || []), ...[...wanted].filter((name) => !failures.includes(name))])] }, null, 2));
if (failures.length) process.exitCode = 1;
