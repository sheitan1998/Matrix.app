import React, { useState } from "react";
import { ArrowLeft, Check, Dices, Share2 } from "lucide-react";
import DungeonAvatar from "@/components/tuto-gaming/donjon-drop/DungeonAvatar";

export default function DungeonHeader({ dungeon, onBack, onSimulate }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const emptyMessage = dungeon.isExpedition
    ? "Aucune ressource officielle n’est publiée par DofusDB pour cette expédition."
    : "Aucune ressource officielle n’est publiée par DofusDB pour ce donjon.";

  return (
    <header
      className="rounded-xl border p-4 sm:p-5"
      style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
    >
      <div className="flex flex-wrap items-center gap-4">
        <DungeonAvatar dungeon={dungeon} size={64} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-md border px-2 py-0.5 text-[9px] font-black tracking-wider text-[#f0b44a]"
              style={{ borderColor: "#5a431c", backgroundColor: "#1b1409" }}
            >
              Niveau {dungeon.level}
            </span>
            <span
              className="rounded-md border px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#a89b86]"
              style={{ borderColor: "#2a2216" }}
            >
              {dungeon.isExpedition ? "Expédition" : dungeon.isLegacy ? "Legacy" : "Donjon"}
            </span>
          </div>
          <h1 className="mt-1 text-xl font-black leading-tight text-[#f5efe3] sm:text-2xl">
            {dungeon.name}
          </h1>
          <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-[#a89b86]">
            {dungeon.hasDropData === false
              ? emptyMessage
              : "Combien de runs prévoir ? Règle ta team, le simulateur calcule tes chances de drop avant de lancer le donjon."}
          </p>
        </div>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <button
            type="button"
            onClick={onBack}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border px-3 text-[11px] font-semibold text-[#d8c9b0] transition-colors hover:border-[#5a431c] hover:bg-[#1b1409] sm:flex-none"
            style={{ borderColor: "#3a2e1c" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Retour aux donjons
          </button>
          <button
            type="button"
            onClick={share}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border px-3 text-[11px] font-semibold text-[#d8c9b0] transition-colors hover:border-[#5a431c] hover:bg-[#1b1409] sm:flex-none"
            style={{ borderColor: "#3a2e1c" }}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#7fc7e8]" aria-hidden="true" />
            ) : (
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span aria-live="polite">{copied ? "Lien copié" : "Partager"}</span>
          </button>
          <button
            type="button"
            onClick={onSimulate}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#e8a020] px-3 text-[11px] font-black text-[#1a1206] transition-colors hover:bg-[#f0b44a] sm:flex-none"
          >
            <Dices className="h-3.5 w-3.5" aria-hidden="true" />
            Simuler
          </button>
        </div>
      </div>
    </header>
  );
}