import React from "react";
import { Link } from "react-router-dom";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";
import { dofusItemPath } from "@/lib/dofusItemUrl";

export default function DofusSimilarItems({ items = [] }) {
  if (!items.length) return null;

  return (
    <section aria-label="Items similaires" className="rounded-xl border border-border bg-card p-4">
      <h2 className="font-bold mb-3">Items similaires</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((item) => {
          const href = dofusItemPath(item);
          const content = (
            <>
              <CatalogueImage src={item.img} alt={item.name} className="aspect-square w-full p-2" />
              <p className="text-xs mt-1 font-semibold">{item.name}</p>
              <p className="text-[11px] text-muted-foreground">{item.type} · Niveau {item.level}</p>
            </>
          );
          return href ? (
            <Link key={item.id} to={href} className="rounded-lg border border-border p-2 hover:border-primary">
              {content}
            </Link>
          ) : (
            <div key={item.id} className="rounded-lg border border-border p-2">{content}</div>
          );
        })}
      </div>
    </section>
  );
}