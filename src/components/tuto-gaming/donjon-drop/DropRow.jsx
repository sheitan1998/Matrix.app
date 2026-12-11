import React from "react";
import { AlertTriangle, Gem, Package, Sparkles } from "lucide-react";
import {
  computeAdjustedRate,
  computeDropChance,
  computeExpectedCopies,
  formatNumber,
  formatPercent,
} from "@/lib/dungeonsDropData";

const TYPE_META = {
  resource: {
    label: "Ressource",
    icon: Package,
    className: "border-primary/30 bg-primary/10 text-primary",
  },
  equipment: {
    label: "Équipement",
    icon: Gem,
    className: "border-premium/30 bg-premium/10 text-premium",
  },
};

function Stat({ label, value, tone = "text-foreground" }) {
  return (
    <div className="rounded-lg border border-border/50 bg-background/40 px-2 py-1.5 text-right">
      <p className="text-[9px] font-black uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className={`mt-0.5 text-sm font-black ${tone}`}>{value}</p>
    </div>
  );
}

export default function DropRow({ drop, pp, runs, bonus }) {
  const meta = TYPE_META[drop.type] || TYPE_META.resource;
  const Icon = meta.icon;
  const insufficient = pp < drop.minPp;
  const rate = computeAdjustedRate(drop, pp, bonus);
  const chance = computeDropChance(rate, drop.rollsPerKill, runs);
  const expected = computeExpectedCopies(rate, drop.rollsPerKill, runs);
  const capped = !insufficient && rate >= 100;
  const runLabel = `${runs} run${runs > 1 ? "s" : ""}`;

  return (
    <div
      className={`rounded-xl border p-3 ${
        insufficient
          ? "border-destructive/30 bg-destructive/5"
          : "border-border/70 bg-secondary/20"
      }`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${meta.className}`}
            >
              <Icon className="h-3.5 w-3.5" />
            </span>
            <p className="truncate text-sm font-bold">{drop.name}</p>
            <span
              className={`rounded-full border px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${meta.className}`}
            >
              {meta.label}
            </span>
            {drop.rollsPerKill > 1 && (
              <span className="rounded-full border border-border bg-background/60 px-1.5 py-0.5 text-[9px] font-bold text-muted-foreground">
                ×{drop.rollsPerKill} rolls / run
              </span>
            )}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Taux de base {formatPercent(drop.baseRate)} ·{" "}
            {drop.minPp > 0 ? `min. ${drop.minPp} PP` : "aucun seuil PP"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:min-w-[430px]">
          <Stat
            label="Taux ajusté"
            value={insufficient ? "—" : formatPercent(rate)}
            tone={
              insufficient
                ? "text-muted-foreground"
                : capped
                  ? "text-primary"
                  : "text-foreground"
            }
          />
          <Stat
            label={`Chance / ${runLabel}`}
            value={insufficient ? "0 %" : formatPercent(chance * 100)}
          />
          <Stat
            label={`Moyenne / ${runLabel}`}
            value={insufficient ? "0" : formatNumber(expected, 3)}
          />
          <Stat
            label="Seuil PP"
            value={insufficient ? "Insuffisant" : "Atteint"}
            tone={insufficient ? "text-destructive" : "text-primary"}
          />
        </div>
      </div>

      {insufficient && (
        <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-destructive">
          <AlertTriangle className="h-3.5 w-3.5" /> PP insuffisante (min.{" "}
          {drop.minPp} PP)
        </p>
      )}
      {capped && (
        <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Taux plafonné à 100 %
        </p>
      )}
    </div>
  );
}