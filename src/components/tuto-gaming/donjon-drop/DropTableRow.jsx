import React from "react";
import DropIcon, {
  RARITY_STYLES,
} from "@/components/tuto-gaming/donjon-drop/DropIcon";
import {
  formatPercent,
  formatQuantity,
  formatRateRange,
  getAdjustedRate,
  getDropChance,
  getDropQuantity,
} from "@/lib/dungeonDropMath";

export default function DropTableRow({ aggregate, settings, effectivePp }) {
  const baseRange = formatRateRange(aggregate.baseRates);
  const adjustedRange = formatRateRange(
    aggregate.rooms.map((currentDrop) => getAdjustedRate(currentDrop, settings, effectivePp))
  );
  const quantity = getDropQuantity(aggregate, settings.runs);
  const chance = getDropChance(aggregate, settings, effectivePp);
  const rarity = RARITY_STYLES[aggregate.rarity] || RARITY_STYLES.Commun;

  return (
    <div
      role="row"
      className="grid grid-cols-2 gap-2 border-b border-[#241d12] px-4 py-3 last:border-b-0 md:grid-cols-[minmax(0,1.6fr)_0.7fr_0.7fr_0.8fr_minmax(130px,1.2fr)] md:items-center md:gap-3"
    >
      <div role="cell" className="col-span-2 flex min-w-0 items-center gap-2 md:col-span-1">
        <DropIcon drop={aggregate} size={28} />
        <div className="min-w-0">
          <p className="truncate text-[12px] font-semibold text-[#f5efe3]">{aggregate.name}</p>
          <p className="text-[10px] font-semibold" style={{ color: rarity.color }}>
            {aggregate.rarity}
          </p>
        </div>
      </div>

      <div role="cell">
        <p className="text-[8px] tracking-wide text-[#7f735f] md:hidden">
          Taux de base
        </p>
        <p className="text-[11px] font-semibold text-[#d8c9b0]">{baseRange}</p>
      </div>

      <div role="cell">
        <p className="text-[8px] tracking-wide text-[#7f735f] md:hidden">
          Taux ajusté
        </p>
        <p className="text-[11px] font-semibold text-[#d8c9b0]">{adjustedRange}</p>
      </div>

      <div role="cell">
        <p className="text-[8px] tracking-wide text-[#7f735f] md:hidden">
          Quantité moy.
        </p>
        <p className="text-[11px] font-semibold text-[#d8c9b0]">{formatQuantity(quantity)}</p>
      </div>

      <div role="cell" className="col-span-2 md:col-span-1">
        <p className="text-[8px] tracking-wide text-[#7f735f] md:hidden">
          Au moins une
        </p>
        <div className="flex items-center gap-2">
          <div className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-[#2a2216]">
            <div
              className="h-1 rounded-full bg-[#e8a020]"
              style={{ width: `${Math.min(100, Math.max(0, chance))}%` }}
            />
          </div>
          <span className="w-14 shrink-0 text-right text-[10px] font-semibold text-[#d8c9b0]">
            {formatPercent(chance, 1)}
          </span>
        </div>
      </div>
    </div>
  );
}