import test from "node:test";
import assert from "node:assert/strict";
import {
  buildMapStats,
  isGeneratedDescription,
  describeMap,
  resolveDescription,
  summarizeHourly,
  summarizeMetrics,
} from "../base44/functions/fortniteApi/media.ts";
import { estimateIslandRevenue } from "../base44/shared/revenue.ts";
import { fortniteMapToEntity } from "../base44/shared/entity.ts";
import { buildEngagementTiles, formatCount, formatDuration, sparklinePoints } from "../src/lib/fortniteMapStats.js";

const day = (values) => values.map((value, i) => ({ value, timestamp: `2027-01-0${i + 1}T00:00:00.000Z` }));

test("official description wins; generated text is never treated as real", () => {
  const generated = describeMap({ title: "Zone Wars", map_code: "1234-5678-9012", creator_name: "bob" });
  assert.equal(isGeneratedDescription(generated), true);
  assert.equal(isGeneratedDescription("Un vrai texte du créateur."), false);
  assert.deepEqual(resolveDescription({ api: "Vraie description", stored: generated }, () => "fallback"), { description: "Vraie description", source: "api" });
  assert.deepEqual(resolveDescription({ api: "", stored: generated }, () => generated), { description: generated, source: "generated" });
  assert.equal(resolveDescription({ api: "", stored: "Saisie admin" }, () => "x").source, "stored");
});

test("summarizeMetrics ignores null points and reads retention", () => {
  const metrics = summarizeMetrics({
    peakCCU: day([null, 120]), minutesPlayed: day([6000, 9000, 100]), plays: day([10, 20]),
    retention: [{ d1: 0.4, d7: 0.1, timestamp: "a" }, { d1: null, d7: null, timestamp: "b" }],
  });
  assert.equal(metrics.peakCCU, 120);
  assert.equal(metrics.plays, 30);
  assert.equal(metrics.minutesPerDay, 7500);
  assert.equal(metrics.retentionD1, 40);
  assert.equal(metrics.retentionD7, 10);
  assert.equal(summarizeMetrics({ peakCCU: day([null, null]) }).peakCCU, undefined);
});

test("summarizeHourly gives 24h peak and latest ccu", () => {
  const hourly = summarizeHourly({ peakCCU: day([5, null, 9, 7]) });
  assert.equal(hourly.peak24h, 9);
  assert.equal(hourly.latestCcu, 7);
  assert.equal(summarizeHourly({ peakCCU: day([null]) }).peak24h, null);
});

test("buildMapStats keeps unexposed fields null and never shrinks all-time peak", () => {
  const stats = buildMapStats({
    live: 50, metrics: { plays: 10, minutesPlayed: 50, favorites: 3 },
    hourly: summarizeHourly({ peakCCU: day([5, 9]) }), history: { peakAllTime: 400, snapshots: [] },
  });
  assert.equal(stats.liveNow, 50);
  assert.equal(stats.peak24h, 9);
  assert.equal(stats.peakAllTime, 400);
  assert.equal(stats.averageSessionMinutes, 5);
  assert.equal(stats.platformShare, null);
  assert.equal(stats.retentionD1, null);
});

test("estimateIslandRevenue formula and guards", () => {
  const byTime = estimateIslandRevenue({ minutesPerDay: 60_000, retentionD7: 10 });
  assert.equal(byTime.basis, "playtime");
  assert.deepEqual(byTime.daily, { min: 4, max: 12, average: 8 });
  assert.equal(byTime.monthly.max, 360);
  const byCcu = estimateIslandRevenue({ peakCCU: 100 });
  assert.equal(byCcu.basis, "ccu");
  assert.equal(byCcu.daily.min, 2.88);
  assert.equal(byCcu.daily.max, 17.28);
  assert.equal(estimateIslandRevenue({ minutesPerDay: 60_000, earnsPayout: false }), null);
  assert.equal(estimateIslandRevenue({}), null);
  assert.equal(estimateIslandRevenue({ minutesPerDay: 0, peakCCU: null }), null);
  assert.equal(estimateIslandRevenue({ minutesPerDay: 6000, retentionD7: 50 }).retentionFactor, 1.3);
});

test("map entity exposes stats and revenue in extra", () => {
  const entity = fortniteMapToEntity({
    map_code: "1234-5678-9012", title: "Test", creator_name: "x", description: "Vraie", description_source: "api",
    metrics: { peakCCU: 10, minutesPerDay: 600 }, stats: { peak24h: 10 }, earns_payout: true,
  });
  assert.equal(entity.description, "Vraie");
  assert.equal(entity.extra.stats.peak24h, 10);
  assert.equal(entity.extra.revenue.basis, "playtime");
});

test("UI formatting shows N/D instead of fake numbers", () => {
  assert.equal(formatCount(null), "N/D");
  assert.equal(formatCount(0), "0");
  assert.equal(formatDuration(undefined), "N/D");
  const tiles = buildEngagementTiles({ favorites: 12 });
  assert.equal(tiles.find(t => t.key === "favorites").available, true);
  assert.equal(tiles.find(t => t.key === "retentionD7").value, "N/D");
  assert.equal(tiles.length, 10);
  assert.equal(sparklinePoints([{ ccu: 1 }]), "");
  assert.ok(sparklinePoints([{ ccu: 1 }, { ccu: 2 }]).includes(" "));
});
