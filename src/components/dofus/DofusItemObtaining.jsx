import React from "react";
import { Link } from "react-router-dom";
import { Skull } from "lucide-react";

export default function DofusItemObtaining({ drops = [], quests = [] }) {
  if (!drops.length && !quests.length) return null;

  return (
    <section aria-label="Moyens d'obtention" className="rounded-xl border border-border bg-card p-4">
      <h2 className="font-bold mb-3">Comment obtenir cet objet</h2>

      {drops.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-semibold mb-2">Drops de monstres</h3>
          <ul className="space-y-1">
            {drops.map((monster) => (
              <li key={monster.id} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2">
                  {monster.isBoss && <Skull className="w-4 h-4 text-destructive" aria-label="Boss" />}
                  {monster.name}
                  {monster.level > 0 && <span className="text-muted-foreground">· Niv. {monster.level}</span>}
                </span>
                {monster.percent != null && <span className="font-mono text-primary">{monster.percent}%</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {quests.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-2">Quêtes associées</h3>
          <ul className="list-disc pl-5 text-sm space-y-1">
            {quests.map((quest) => (
              <li key={quest.id}>
                {quest.name} <span className="text-muted-foreground">({quest.reward ? "récompense" : "utilisation"} · niveau {quest.levelMin})</span>
              </li>
            ))}
          </ul>
          <Link to="/dofus/quetes" className="text-sm text-primary underline mt-2 inline-block">
            Voir l'index des quêtes Dofus
          </Link>
        </div>
      )}
    </section>
  );
}