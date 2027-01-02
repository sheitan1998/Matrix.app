import React from "react";
import { Lock } from "lucide-react";
import { RARITY_META, rarityLabel } from "@/lib/caseLogic";
import "./cases.css";

const DEFAULT_IMAGES = {
  common: "/media/cases/case-rare.webp",
  rare: "/media/cases/case-rare.webp",
  epic: "/media/cases/case-epic.webp",
  legendary: "/media/cases/case-legendary.webp",
  mythic: "/media/cases/case-mythic.webp",
};

export const caseImage = (c) => c?.image_url || DEFAULT_IMAGES[c?.rarity] || DEFAULT_IMAGES.rare;

/** Carte de caisse unique : utilisée dans l'Inventaire et sur la page Case Opening. */
export default function CaseCard({ caseType, count = 0, selected = false, onSelect }) {
  const meta = RARITY_META[caseType.rarity] || RARITY_META.rare;
  const locked = !(count > 0);
  return (
    <button
      type="button"
      className="mcase-card"
      aria-pressed={selected}
      data-locked={locked}
      style={{ "--c": meta.color, "--g": meta.glow }}
      onClick={() => onSelect?.(caseType)}
      aria-label={`${caseType.name}, ${rarityLabel(caseType.rarity)}, ${count} en stock${locked ? ", verrouillée" : ""}`}
    >
      {locked && <Lock className="mcase-lock" size={14} aria-hidden="true" />}
      <span className="mcase-count">x{count}</span>
      <img src={caseImage(caseType)} alt="" loading="lazy" />
      <span className="mcase-card-name">{caseType.name}</span>
      <span className="mcase-card-rarity">{rarityLabel(caseType.rarity)}</span>
    </button>
  );
}
