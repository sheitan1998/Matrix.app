import React, { useDeferredValue, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { expandHavenbagTheme, havenbagPath, normalizeText } from "@/lib/dofusCatalogue";

export default function DofusHavenbagList() {
  const { data } = useDofusSnapshot("havenbag");
  const [input, setInput] = useState("");
  const search = useDeferredValue(input);
  const themes = useMemo(() => {
    const query = normalizeText(search.trim());
    return (data?.items || []).map(expandHavenbagTheme).filter((theme) => !query || normalizeText(theme.name).includes(query));
  }, [data, search]);

  return (
    <section aria-labelledby="havenbag-title" className="space-y-4">
      <div>
        <h1 id="havenbag-title" className="text-xl font-bold">Havre-sac</h1>
        <p className="text-sm text-muted-foreground">Thèmes de Havre-sac : chaque thème a sa page dédiée (description, galerie, variantes et navigation).</p>
      </div>
      <label className="relative block max-w-sm">
        <span className="sr-only">Rechercher un thème</span>
        <Search aria-hidden="true" className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Rechercher un thème" className="w-full rounded-lg border bg-background py-2 pl-9 pr-3 text-sm" />
      </label>
      {!data && (
        <ul aria-hidden="true" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }, (_, index) => <li key={index} className="h-20 animate-pulse rounded-xl border bg-card/60" />)}
        </ul>
      )}
      {data && !themes.length && <p className="py-8 text-center text-muted-foreground">Aucun résultat.</p>}
      {themes.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {themes.map((theme) => (
            <li key={theme.id}>
              <Link to={havenbagPath(theme)} className="flex h-full flex-col overflow-hidden rounded-xl border border-primary/20 bg-card/80 backdrop-blur transition-all hover:border-primary/60 hover:shadow-[0_0_24px_rgba(139,92,246,0.25)]">
                <div className="flex h-28 items-center justify-center bg-gradient-to-br from-primary/30 via-background to-primary/10">
                  {theme.gallery?.[0] && <img src={theme.gallery[0]} alt={`Havre-sac ${theme.name}`} loading="lazy" className="h-20 w-20 object-contain" />}
                </div>
                <div className="min-w-0 p-3">
                  <h2 className="font-semibold leading-tight">{theme.name}</h2>
                  <p className="text-xs text-muted-foreground">{theme.stats ? `${theme.stats.total} éléments de décor` : `Thème n° ${theme.id}`}{theme.variants?.length ? ` · ${theme.variants.length} variante(s)` : ""}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
