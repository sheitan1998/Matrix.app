import React from "react";
import { Link } from "react-router-dom";
import { Hammer } from "lucide-react";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";
import { dofusItemPath } from "@/lib/dofusItemUrl";

export default function DofusItemRecipe({ craft, hasRecipe }) {
  if (!hasRecipe) return null;

  return (
    <section aria-label="Recette de fabrication" className="rounded-xl border border-border bg-card p-4">
      <h2 className="font-bold mb-1 flex items-center gap-2">
        <Hammer className="w-4 h-4 text-primary" />
        Recette de fabrication
      </h2>
      {craft ? (
        <>
          <p className="text-sm text-muted-foreground mb-3">
            Métier : <strong className="text-foreground">{craft.jobName || "Non précisé"}</strong>
            {craft.level ? ` · Niveau requis ${craft.level}` : ""}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {craft.ingredients.map((ingredient) => {
              const href = dofusItemPath(ingredient);
              const content = (
                <>
                  <CatalogueImage src={ingredient.ingredientImg} alt={ingredient.ingredientName} className="h-10 w-10 shrink-0 rounded" />
                  <span className="text-sm">{ingredient.quantity} × {ingredient.ingredientName}</span>
                </>
              );
              return (
                <li key={ingredient.id}>
                  {href ? (
                    <Link to={href} className="flex items-center gap-2 rounded-lg bg-muted p-2 hover:bg-muted/70">
                      {content}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-2 rounded-lg bg-muted p-2">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">Recette temporairement indisponible.</p>
      )}
    </section>
  );
}