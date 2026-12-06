import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";
import { formatDofusEffect } from "@/components/tuto-gaming/dofusEffects";
import { dofusItemPath } from "@/lib/dofusItemUrl";

export default function DofusItemSet({ set, currentId }) {
  const [pieces, setPieces] = useState(null);
  useEffect(() => { setPieces(null); }, [set?.id]);
  if (!set || !set.members?.length) return null;

  const maxPieces = set.members.length;
  const activePieces = Math.min(pieces || maxPieces, maxPieces);
  const bonuses = set.bonuses?.[activePieces - 1] || [];

  return (
    <section aria-label="Panoplie associée" className="rounded-xl border border-border bg-card p-4">
      <h2 className="font-bold mb-1">Panoplie : {set.name}</h2>
      <p className="text-sm text-muted-foreground mb-3">Niveau {set.level} · {set.members.length} pièces</p>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
        {set.members.map((member) => {
          const href = dofusItemPath(member);
          const content = (
            <>
              <CatalogueImage src={member.img} alt={member.name} className="aspect-square w-full p-2" />
              <p className={`text-xs mt-1 ${member.id === currentId ? "font-bold text-primary" : ""}`}>{member.name}</p>
            </>
          );
          return href ? (
            <Link key={member.id} to={href} className="rounded-lg border border-border p-2 hover:border-primary">
              {content}
            </Link>
          ) : (
            <div key={member.id} className="rounded-lg border border-border p-2">{content}</div>
          );
        })}
      </div>

      <div className="flex items-center gap-3 text-sm mb-2">
        <label htmlFor="dofus-set-pieces">Pièces équipées</label>
        <select
          id="dofus-set-pieces"
          value={activePieces}
          onChange={(event) => setPieces(Number(event.target.value))}
          className="border border-border rounded-lg bg-background px-3 py-2"
        >
          {set.members.map((_, index) => (
            <option key={index} value={index + 1}>{index + 1}</option>
          ))}
        </select>
      </div>

      {bonuses.length ? (
        bonuses.map((effect, index) => (
          <p key={index} className="text-sm text-primary">{formatDofusEffect(effect)}</p>
        ))
      ) : (
        <p className="text-sm text-muted-foreground">Aucun bonus pour {activePieces} pièce(s).</p>
      )}
    </section>
  );
}