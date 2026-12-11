import React from "react";
import DropIcon from "@/components/tuto-gaming/donjon-drop/DropIcon";
import {
  formatNumber,
  formatPercent,
  getDropChance,
} from "@/lib/dungeonDropMath";

export default function SummaryCards({ rarest, settings, effectivePp, expected }) {
  const base = rarest ? Math.min(...rarest.baseRates) : 0;
  const chance = rarest ? getDropChance(rarest, settings, effectivePp) : 0;
  const runs = Math.max(1, Math.floor(Number(settings.runs) || 1));

  return (
    <div className="grid gap-3 sm:grid-cols-[1.6fr_0.7fr_0.9fr]">
      <section
        className="rounded-xl border p-4"
        style={{ backgroundColor: "#171208", borderColor: "#5a431c" }}
      >
        <p className="text-[9px] font-semibold tracking-wider text-[#c9a24a]">
          La plus rare du boss
        </p>
        {rarest ? (
          <>
            <div className="mt-2 flex items-center gap-2">
              <DropIcon drop={rarest} size={30} />
              <span className="text-[12px] font-bold text-[#f5efe3]">{rarest.name}</span>
            </div>
            <p className="mt-1.5 text-[10px] leading-relaxed text-[#a89b86]">
              {formatNumber(base, 0)} % de base, soit {formatPercent(chance, 1)} de chance
              d'en avoir au moins un en {runs} run{runs > 1 ? "s" : ""}.
            </p>
          </>
        ) : (
          <p className="mt-2 text-[11px] text-[#a89b86]">Aucun drop de boss identifié.</p>
        )}
      </section>

      <section
        className="rounded-xl border p-4"
        style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
      >
        <p className="text-[9px] font-semibold tracking-wider text-[#8d806c]">
          Runs simulés
        </p>
        <p className="mt-1 text-[24px] font-black leading-none text-[#f5efe3]">{runs}</p>
      </section>

      <section
        className="rounded-xl border p-4"
        style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
      >
        <p className="text-[9px] font-semibold tracking-wider text-[#8d806c]">
          Ressources attendues
        </p>
        <p className="mt-1 text-[24px] font-black leading-none text-[#f5efe3]">
          ≈ {formatNumber(expected, 1)}
        </p>
      </section>
    </div>
  );
}