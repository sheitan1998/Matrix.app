import React from "react";
import DropIcon, {
  RARITY_STYLES,
} from "@/components/tuto-gaming/donjon-drop/DropIcon";
import {
  formatPercent,
  formatQuantity,
  formatRateRange,
} from "@/lib/dungeonFormat";

export default function DropTableRow({ item }) {
  const chance = Number(item?.atLeastOnePercent) || 0;
  const rarity = RARITY_STYLES[item?.rarity] || RARITY_STYLES.Commun;
  const baseRate = item?.baseRates?.length
    ? formatRateRange(item.baseRates)
    : formatPercent(item?.baseRatePercent, 1);
  const adjustedRate = item?.adjustedRates?.length
    ? formatRateRange(item.adjustedRates)
    : formatPercent(item?.adjustedRatePercent, 1);

  return (
    <div
      role="row"
      className="grid grid-cols-2 gap-2 border-b border-[#241d12] px-4 py-3 last:border-b-0 md:grid-cols-[minmax(0,1.6fr)_0.7fr_0.7fr_0.8fr_minmax(130px,1.2fr)] md:items-center md:gap-3"
    >
      <div role="cell" className="col-span-2 flex min-w-0 items-center gap-2.5 md:col-span-1">
        <DropIcon drop={item} size={36} />
        <div className="min-w-0">
          <p className="truncate text-[12px] font-semibold text-[#f5efe3]">{item?.name}</p>
          <p className="line-clamp-1 text-[10px] font-semibold" style={{ color: rarity.color }}>
            {[item?.type, item?.rarity, item?.level ? `Niv. ${item.level}` : null, item?.quantity > 1 ? `Qté max ${item.quantity}` : null, item?.conditional ? "Conditionnel" : null]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      </div>

      <div role="cell">
        <p className="text-[8px] tracking-wide text-[#7f735f] md:hidden">
          Taux de base
        </p>
        <p className="text-[11px] font-semibold text-[#d8c9b0]">{baseRate}</p>
      </div>

      <div role="cell">
        <p className="text-[8px] tracking-wide text-[#7f735f] md:hidden">
          Taux ajusté
        </p>
        <p className="text-[11px] font-semibold text-[#d8c9b0]">{adjustedRate}</p>
      </div>

      <div role="cell">
        <p className="text-[8px] tracking-wide text-[#7f735f] md:hidden">
          Quantité moy.
        </p>
        <p className="text-[11px] font-semibold text-[#d8c9b0]">
          {formatQuantity(item?.totalQty)}
        </p>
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