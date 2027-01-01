import React from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { snapshotQueryOptions, writeSnapshot } from "@/lib/persistentSnapshot";
import { ChevronRight, Loader2, PackageSearch, RotateCcw } from "lucide-react";
import { base44 } from "@/api/base44Client";
import usePageSEO from "@/hooks/usePageSEO";
import useNotFoundMeta from "@/hooks/useNotFoundMeta";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";
import { formatDofusEffect } from "@/components/tuto-gaming/dofusEffects";
import { dofusItemPath, parseDofusItemId } from "@/lib/dofusItemUrl";
import DofusItemSet from "@/components/dofus/DofusItemSet";
import DofusItemRecipe from "@/components/dofus/DofusItemRecipe";
import DofusItemObtaining from "@/components/dofus/DofusItemObtaining";
import DofusSimilarItems from "@/components/dofus/DofusSimilarItems";

const isNotFoundError = (error) => {
  const status = error?.status || error?.response?.status;
  return status === 404;
};

const safeDecode = (value) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

function buildDescription(item) {
  const effects = (item.effects || []).slice(0, 3).map((effect) => formatDofusEffect(effect)).join(", ");
  const set = item.set?.name ? `, membre de la ${item.set.name}` : "";
  const text = `${item.name} est un ${String(item.type || "objet").toLowerCase()} de niveau ${item.level} dans Dofus${set}.${effects ? ` Effets : ${effects}.` : ""} Statistiques, panoplie, recette de craft et sources de drop sur Matrix Hub.`;
  return text.length > 158 ? `${text.slice(0, 155).replace(/\s+\S*$/, "")}…` : text;
}

export default function DofusItemDetail() {
  const { slugId } = useParams();
  const location = useLocation();
  const id = parseDofusItemId(slugId);

  const query = useQuery({
    queryKey: ["dofus-item-page", id],
    enabled: id > 0,
    ...snapshotQueryOptions(`dofus-item:${id}`),
    retry: false,
    staleTime: 60 * 60 * 1000,
    queryFn: async () => {
      try {
        const { data } = await base44.functions.invoke("dofusApi", { action: "getItemDetails", id, lang: "fr" });
        if (data?.notFound) return { notFound: true };
        if (data?.error) throw new Error(data.error);
        writeSnapshot(`dofus-item:${id}`, data);
        return data;
      } catch (error) {
        if (isNotFoundError(error)) return { notFound: true };
        throw error;
      }
    },
  });

  const item = query.data && !query.data.notFound ? query.data : null;
  const notFound = !id || query.data?.notFound === true;
  const canonicalPath = item ? dofusItemPath(item) : null;
  const needsRedirect = !!canonicalPath && safeDecode(location.pathname) !== canonicalPath;

  useNotFoundMeta(notFound && !query.isLoading);
  usePageSEO(
    item
      ? {
          title: `${item.name} - Niveau ${item.level} - ${item.type || "Item"} Dofus | Matrix`,
          description: buildDescription(item),
          path: canonicalPath,
          image: item.img,
          imageAlt: `${item.name}, ${item.type || "objet"} de niveau ${item.level} dans Dofus`,
        }
      : notFound
        ? {
            noindex: true,
            title: "Item Dofus introuvable | Matrix",
            description: "Cet objet Dofus n'existe pas ou n'est plus disponible dans le catalogue Matrix Hub.",
          }
        : {}
  );

  if (query.isLoading) {
    return (
      <main className="min-h-screen bg-background text-foreground px-4 py-6">
        <div className="max-w-5xl mx-auto flex items-center gap-2 text-sm text-muted-foreground py-20 justify-center">
          <Loader2 className="w-4 h-4 animate-spin" />
          Chargement de la fiche objet...
        </div>
      </main>
    );
  }

  if (notFound) {
    return (
      <main className="min-h-screen bg-background text-foreground px-4 py-6">
        <div className="max-w-3xl mx-auto py-16 text-center">
          <PackageSearch className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">Item Dofus introuvable</h1>
          <p className="text-sm text-muted-foreground mb-6">
            Aucun objet ne correspond à cet identifiant dans l'encyclopédie Dofus.
          </p>
          <Link to="/dofus" className="inline-block rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold">
            Retour au catalogue Dofus
          </Link>
        </div>
      </main>
    );
  }

  if (query.isError || !item) {
    return (
      <main className="min-h-screen bg-background text-foreground px-4 py-6">
        <div className="max-w-3xl mx-auto py-16 text-center">
          <h1 className="text-2xl font-bold mb-2">Fiche temporairement indisponible</h1>
          <p className="text-sm text-muted-foreground mb-6">
            L'encyclopédie Dofus ne répond pas pour le moment. Réessayez dans quelques instants.
          </p>
          <button onClick={() => query.refetch()} className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-semibold">
            <RotateCcw className="w-4 h-4" />
            Réessayer
          </button>
        </div>
      </main>
    );
  }

  if (needsRedirect) return <Navigate to={canonicalPath} replace />;

  return (
    <main className="min-h-screen bg-background text-foreground px-4 py-6">
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground mb-5">
          <Link to="/" className="hover:underline">Accueil</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/dofus" className="hover:underline">Dofus</Link>
          <ChevronRight className="w-3 h-3" />
          <span>{item.type || "Objets"}</span>
          <ChevronRight className="w-3 h-3" />
          <span aria-current="page" className="text-foreground">{item.name}</span>
        </nav>

        <header className="flex flex-col sm:flex-row gap-5 mb-6">
          <CatalogueImage
            src={item.img}
            alt={item.name}
            kind={item.category}
            className="w-32 h-32 rounded-2xl shrink-0 border border-border"
          />
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-black mb-1">
              {item.name} — Niveau {item.level} — {item.type || "Objet"}
            </h1>
            <p className="text-sm text-muted-foreground mb-2">
              {item.type || "Objet"} · Niveau requis {item.level}
              {item.set?.name ? ` · ${item.set.name}` : ""}
            </p>
            {item.description && <p className="text-sm whitespace-pre-line">{item.description}</p>}
          </div>
        </header>

        <div className="grid lg:grid-cols-[1fr_300px] gap-5">
          <div className="space-y-4">
            <section aria-label="Effets et caractéristiques" className="rounded-xl border border-border bg-card p-4">
              <h2 className="font-bold mb-3">Effets et caractéristiques</h2>
              {item.effects?.length ? (
                <ul className="space-y-1">
                  {item.effects.map((effect, index) => (
                    <li key={index} className="text-sm text-primary">{formatDofusEffect(effect)}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">Aucun effet renseigné pour cet objet.</p>
              )}
            </section>

            <DofusItemSet set={item.set} currentId={item.id} />
            <DofusItemRecipe craft={item.craft} hasRecipe={item.hasRecipe} />
            <DofusItemObtaining drops={item.drops || []} quests={item.quests || []} />
            <DofusSimilarItems items={item.similar || []} />
          </div>

          <aside className="space-y-4">
            <section aria-label="Conditions d'équipement" className="rounded-xl border border-border bg-card p-4">
              <h2 className="font-bold mb-2">Conditions d'équipement</h2>
              <p className="text-sm break-words">
                {item.criterions ? item.criterions : "Aucune condition d'équipement."}
              </p>
              <dl className="mt-4 space-y-1 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Niveau requis</dt>
                  <dd className="font-semibold">{item.level}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Catégorie</dt>
                  <dd className="font-semibold text-right">{item.type || "Objet"}</dd>
                </div>
                {item.set?.name && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Panoplie</dt>
                    <dd className="font-semibold text-right">{item.set.name}</dd>
                  </div>
                )}
              </dl>
            </section>

            <Link to="/dofus" className="block rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-center">
              Retour au catalogue Dofus
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}