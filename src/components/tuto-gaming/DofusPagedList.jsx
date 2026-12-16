import React, { useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Loader2, Search } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import CatalogueImage from '@/components/tuto-gaming/CatalogueImage';

// Liste paginée et filtrable alimentée par une action de la fonction dofusApi.
export default function DofusPagedList({ title, intro, action, listKey, queryKey, searchPlaceholder, renderItem }) {
  const [page, setPage] = useState(1);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const { data, isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: [queryKey, page, search],
    placeholderData: keepPreviousData,
    retry: 1,
    staleTime: 30 * 60 * 1000,
    queryFn: async () => {
      const response = await base44.functions.invoke('dofusApi', { action, lang: 'fr', page, search });
      if (response.data?.error) throw new Error(response.data.error);
      return response.data;
    },
  });
  const rows = data?.[listKey] || [];
  return (
    <section aria-labelledby={`${queryKey}-title`} className="space-y-4">
      <div>
        <h2 id={`${queryKey}-title`} className="text-xl font-bold">{title}</h2>
        <p className="text-sm text-muted-foreground">{intro}</p>
      </div>
      <form role="search" onSubmit={(event) => { event.preventDefault(); setPage(1); setSearch(input.trim()); }} className="flex gap-2">
        <label className="relative flex-1">
          <span className="sr-only">{searchPlaceholder}</span>
          <Search aria-hidden="true" className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder={searchPlaceholder} className="w-full rounded-lg border bg-background py-2 pl-9 pr-3 text-sm" />
        </label>
        <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Rechercher</button>
      </form>
      {isLoading && <p role="status" className="flex items-center gap-2 text-muted-foreground"><Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />Chargement…</p>}
      {isError && <div role="alert" className="rounded-xl border border-destructive/40 p-4"><p>Données temporairement indisponibles.</p><button type="button" onClick={() => refetch()} className="mt-2 rounded-lg bg-primary px-3 py-1.5 text-sm text-primary-foreground">Réessayer</button></div>}
      {data && !rows.length && <p className="py-8 text-center text-muted-foreground">Aucun résultat.</p>}
      {rows.length > 0 && <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{rows.map((row) => <li key={row.id} className="flex gap-3 rounded-xl border bg-card p-3">{renderItem(row, CatalogueImage)}</li>)}</ul>}
      {data?.total > 0 && (
        <div className="flex items-center justify-center gap-4">
          <button type="button" aria-label="Page précédente" disabled={page <= 1 || isFetching} onClick={() => setPage(page - 1)} className="rounded-lg bg-secondary p-2 disabled:opacity-30"><ChevronLeft className="h-5 w-5" /></button>
          <span className="text-sm text-muted-foreground">Page {page} · {data.total} résultats</span>
          <button type="button" aria-label="Page suivante" disabled={!data.hasMore || isFetching} onClick={() => setPage(page + 1)} className="rounded-lg bg-secondary p-2 disabled:opacity-30"><ChevronRight className="h-5 w-5" /></button>
        </div>
      )}
    </section>
  );
}
