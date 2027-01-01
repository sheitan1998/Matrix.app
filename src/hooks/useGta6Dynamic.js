import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

/**
 * Contenu GTA VI synchronisé (GTA Wiki) : react-query joue le rôle de stale-while-revalidate côté client.
 * En cas d'erreur ou de résultat vide, la page reste sur le contenu statique : jamais de page vide.
 */
export default function useGta6Dynamic(sync) {
  const query = useQuery({
    queryKey: ['gta6-dynamic', sync],
    enabled: !!sync,
    staleTime: 30 * 60 * 1000,
    gcTime: 6 * 60 * 60 * 1000,
    retry: 1,
    queryFn: async () => {
      const { data } = await base44.functions.invoke('gta6Sync', { action: 'getDynamic', category: sync });
      if (data?.error) throw new Error(data.error);
      return Array.isArray(data?.entries) ? data.entries : [];
    },
  });
  return { entries: query.data || [], loading: query.isLoading, error: query.error };
}
