import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { snapshotQueryOptions, writeSnapshot } from '@/lib/persistentSnapshot';

// Le contenu n'est resynchronisé qu'une fois par mois : cache local long, affichage instantané.
const MONTH_MS = 31 * 24 * 60 * 60 * 1000;

/**
 * Contenu GTA VI synchronisé (GTA Wiki) : react-query joue le rôle de stale-while-revalidate côté client.
 * En cas d'erreur ou de résultat vide, la page reste sur le contenu statique : jamais de page vide.
 */
export default function useGta6Dynamic(sync) {
  const snapKey = `gta6:${sync}`;
  const query = useQuery({
    queryKey: ['gta6-dynamic', sync],
    ...snapshotQueryOptions(snapKey, MONTH_MS),
    enabled: !!sync,
    staleTime: 24 * 60 * 60 * 1000,
    gcTime: 7 * 24 * 60 * 60 * 1000,
    retry: 1,
    queryFn: async () => {
      const { data } = await base44.functions.invoke('gta6Sync', { action: 'getDynamic', category: sync });
      if (data?.error) throw new Error(data.error);
      const entries = Array.isArray(data?.entries) ? data.entries : [];
      if (entries.length) writeSnapshot(snapKey, entries);
      return entries;
    },
  });
  return { entries: query.data || [], loading: query.isLoading, error: query.error };
}
