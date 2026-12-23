import React from "react";
import { Link } from "react-router-dom";
import { normalizeTag, tagChipStyle } from "@/lib/serverTags";

/** Pastille d'étiquette unique, partagée par « À propos » et « Informations ». */
export default function ServerTagChip({ tag, to }) {
  const clean = normalizeTag(tag);
  if (!clean) return null;

  return (
    <Link
      to={to || `/best-serveurs?view=list&tag=${encodeURIComponent(clean)}`}
      className="text-[10px] font-bold px-2 py-0.5 rounded leading-tight transition hover:brightness-125 tap-sm inline-block !min-h-0 !min-w-0"
      style={tagChipStyle(clean)}
    >
      #{clean}
    </Link>
  );
}