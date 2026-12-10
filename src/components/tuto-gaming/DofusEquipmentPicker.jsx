import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Loader2, Search, SlidersHorizontal } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import DofusItemCard from '@/components/tuto-gaming/DofusItemCard';

const STAT_FILTERS = [
  { id: 'pa', label: 'PA', effectIds: [111] },
  { id: 'pm', label: 'PM', effectIds: [128] },
  { id: 'po', label: 'PO', effectIds: [117] },
  { id: 'vitality', label: 'Vitalité', effectIds: [125] },
  { id: 'strength', label: 'Force', effectIds: [118] },
  { id: 'intelligence', label: 'Intelligence', effectIds: [126] },
  { id: 'chance', label: 'Chance', effectIds: [123] },
  { id: 'agility', label: 'Agilité', effectIds: [119] },
  { id: 'wisdom', label: 'Sagesse', effectIds: [124] },
  { id: 'power', label: 'Puissance', effectIds: [138] },
  { id: 'critical', label: 'Critique', effectIds: [115] },
  { id: 'damage', label: 'Dommages', effectIds: [112, 121] },
  { id: 'summons', label: 'Invocations', effectIds: [182] },
  { id: 'criticalDamage', label: 'Dommages critiques', effectIds: [418] },
];

function statTotal(item, effectIds) {
  return (item.effects || []).reduce((total, effect) => {
    if (!effectIds.includes(Number(effect.effectId))) return total;
    return total + Math.max(Number(effect.from) || 0, Number(effect.to) || 0);
  }, 0);
}

export default function DofusEquipmentPicker({ slot, equipment, onSelect, onClose }) {
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [minLevel, setMinLevel] = useState('');
  const [maxLevel, setMaxLevel] = useState('');
  const [statId, setStatId] = useState('');
  const [statMin, setStatMin] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearch(draft.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timeout);
  }, [draft]);

  useEffect(() => {
    setPage(1);
  }, [minLevel, maxLevel, statId, statMin]);

  const { data, isFetching, isError } = useQuery({
    queryKey: ['dofus-slot', slot.id, search, page, minLevel, maxLevel],
    retry: false,
    queryFn: async () => {
      const { data } = await base44.functions.invoke('dofusApi', {
        action: 'searchItems',
        category: slot.category || 'equipment',
        typeIds: slot.typeIds,
        search,
        page,
        limit: 50,
        minLevel: Number(minLevel) || 0,
        maxLevel: Number(maxLevel) || 0,
        lang: 'fr',
        builder: true,
      });
      if (data.source !== 'live' || data.error) throw new Error('Catalogue indisponible');
      return data;
    },
  });

  const unavailable = new Set(Object.entries(equipment).filter(([key]) => key !== slot.id).map(([, item]) => item?.id));
  const isAllowedDuplicateRing = (item) => slot.id.startsWith('ring') && Number(item.itemSetId || 0) <= 0;
  const selectedStat = STAT_FILTERS.find((value) => value.id === statId) || null;
  const minimumStat = Number(statMin) || 0;
  const items = (data?.items || [])
    .filter((item) => !unavailable.has(item.id) || isAllowedDuplicateRing(item))
    .filter((item) => !selectedStat || minimumStat <= 0 || statTotal(item, selectedStat.effectIds) >= minimumStat);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto">
        <DialogTitle>Choisir : {slot.name}</DialogTitle>
        <DialogDescription>
          Recherche par nom, niveau et statistiques. Seuls deux anneaux identiques hors panoplie peuvent être équipés ensemble.
        </DialogDescription>

        <div className="grid gap-2 sm:grid-cols-[minmax(12rem,1fr)_6rem_6rem]">
          <label className="flex items-center gap-2 rounded-lg border bg-background px-3">
            <Search aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
            <span className="sr-only">Rechercher un équipement</span>
            <input
              autoFocus
              aria-label="Rechercher un équipement"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Recherche instantanée..."
              className="min-w-0 flex-1 bg-transparent py-2 outline-none"
            />
          </label>
          <label className="grid gap-1 text-[11px] text-muted-foreground">
            Niv. min.
            <input aria-label="Niveau minimum" type="number" min="0" max="200" value={minLevel} onChange={(event) => setMinLevel(event.target.value)} className="rounded-lg border bg-background px-2 py-2 text-foreground" />
          </label>
          <label className="grid gap-1 text-[11px] text-muted-foreground">
            Niv. max.
            <input aria-label="Niveau maximum" type="number" min="0" max="200" value={maxLevel} onChange={(event) => setMaxLevel(event.target.value)} className="rounded-lg border bg-background px-2 py-2 text-foreground" />
          </label>
        </div>

        <div className="grid gap-2 sm:grid-cols-[minmax(12rem,1fr)_7rem]">
          <label className="grid gap-1 text-[11px] text-muted-foreground">
            Statistique
            <select aria-label="Filtrer par statistique" value={statId} onChange={(event) => setStatId(event.target.value)} className="rounded-lg border bg-background px-2 py-2 text-sm text-foreground">
              <option value="">Toutes les statistiques</option>
              {STAT_FILTERS.map((value) => (
                <option key={value.id} value={value.id}>{value.label}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-[11px] text-muted-foreground">
            Valeur min.
            <input aria-label="Valeur minimale de la statistique" type="number" min="0" value={statMin} disabled={!statId} onChange={(event) => setStatMin(event.target.value)} className="rounded-lg border bg-background px-2 py-2 text-foreground disabled:opacity-40" />
          </label>
        </div>

        {statId && (
          <p className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Le filtre de statistique s’applique aux objets de la page affichée.
          </p>
        )}

        {isFetching && <p role="status" className="flex items-center gap-2 text-sm"><Loader2 className="h-4 w-4 animate-spin" />Chargement...</p>}
        {isError && <p role="alert" className="text-sm text-destructive">DofusDB est temporairement indisponible. Réessayez votre recherche.</p>}

        {data && !isFetching && (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {items.map((item) => (
                <DofusItemCard key={item.id} item={item} onClick={() => onSelect(item)} asLink={false} />
              ))}
            </div>
            {!items.length && <p className="text-muted-foreground">Aucun équipement trouvé.</p>}
            <div className="flex items-center justify-center gap-3">
              <button type="button" disabled={page === 1} onClick={() => setPage((value) => value - 1)} className="rounded-lg border px-3 py-2 disabled:opacity-40">Précédent</button>
              <span className="text-sm">Page {page}</span>
              <button type="button" disabled={!data.has_more} onClick={() => setPage((value) => value + 1)} className="rounded-lg border px-3 py-2 disabled:opacity-40">Suivant</button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}