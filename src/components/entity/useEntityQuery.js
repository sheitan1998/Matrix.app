import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { snapshotQueryOptions, writeSnapshot } from '@/lib/persistentSnapshot';

/**
 * Charge une fiche normalisée (schéma base44/shared/entity.ts). react-query joue le rôle de
 * stale-while-revalidate côté client : la fiche déjà vue s'affiche immédiatement puis se rafraîchit.
 */
export default function useEntityQuery(fn, params, { enabled = true } = {}) {
  const snapKey = `entity:${fn}:${JSON.stringify(params)}`;
  return useQuery({
    queryKey: ['entity', fn, params],
    ...snapshotQueryOptions(snapKey),
    enabled,
    staleTime: 10 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    retry: (count, error) => !error?.notFound && count < 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
    queryFn: async () => {
      try {
        const { data } = await base44.functions.invoke(fn, { action: 'getEntity', ...params });
        if (data?.error) throw new Error(data.error);
        writeSnapshot(snapKey, data);
        return data;
      } catch (error) {
        const status = error?.response?.status ?? error?.status;
        const message = error?.response?.data?.error || error?.message || 'Source indisponible.';
        throw Object.assign(new Error(message), { notFound: status === 404 });
      }
    },
  });
}
