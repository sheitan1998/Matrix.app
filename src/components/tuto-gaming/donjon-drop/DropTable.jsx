import React from "react";
import { Sparkles } from "lucide-react";
import DropTableRow from "@/components/tuto-gaming/donjon-drop/DropTableRow";

export default function DropTable({ simulation }) {
  const items = simulation?.summaryItems || [];
  const ratesByItem = new Map();

  (simulation?.roomBreakdowns || []).forEach((room) => {
    (room.items || []).forEach((item) => {
      const entry = ratesByItem.get(item.itemId) || { baseRates: [], adjustedRates: [] };
      entry.baseRates.push(item.baseRatePercent);
      entry.adjustedRates.push(item.adjustedRatePercent);
      ratesByItem.set(item.itemId, entry);
    });
  });

  return (
    <section
      className="overflow-hidden rounded-xl border"
      style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
    >
      <div className="flex items-center gap-2 px-4 pb-2 pt-4">
        <Sparkles className="h-3.5 w-3.5 text-[#e8a020]" aria-hidden="true" />
        <h2 className="text-[13px] font-bold text-[#f5efe3]">
          Tes chances, ressource par ressource
        </h2>
      </div>

      <div role="table" aria-label="Tes chances, ressource par ressource">
        <div
          role="row"
          className="hidden grid-cols-[minmax(0,1.6fr)_0.7fr_0.7fr_0.8fr_minmax(130px,1.2fr)] gap-3 border-b border-[#241d12] px-4 pb-2 text-[8px] font-semibold tracking-wide text-[#7f735f] md:grid"
        >
          <span role="columnheader">Ressource / objet</span>
          <span role="columnheader">Taux de base</span>
          <span role="columnheader">Taux ajusté</span>
          <span role="columnheader">Quantité moy.</span>
          <span role="columnheader">Au moins une</span>
        </div>

        {items.length ? (
          items.map((item) => (
            <DropTableRow
              key={item.itemId}
              item={{ ...item, ...(ratesByItem.get(item.itemId) || {}) }}
            />
          ))
        ) : (
          <p className="px-4 py-8 text-center text-[11px] text-[#a89b86]">
            Aucune ressource officielle n’est publiée par DofusDB pour ce donjon.
          </p>
        )}
      </div>
    </section>
  );
}