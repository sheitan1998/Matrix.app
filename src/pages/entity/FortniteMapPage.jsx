import React from 'react';
import { useParams } from 'react-router-dom';
import EntityPage, { EntityState } from '@/components/entity/EntityPage';
import useEntityQuery from '@/components/entity/useEntityQuery';
import MapStatsPanels from '@/components/entity/MapStatsPanels';

const BREADCRUMB = [
  { label: 'Accueil', to: '/' },
  { label: 'Tuto Gaming', to: '/tuto-gaming' },
  { label: 'Fortnite', to: '/fortnite-maps' },
  { label: 'Maps', to: '/fortnite-maps' },
];

export default function FortniteMapPage() {
  const { mapCode = '' } = useParams();
  const { data: entity, isLoading, error } = useEntityQuery('fortniteApi', { kind: 'map', code: mapCode });
  if (!entity) return <EntityState loading={isLoading} error={error} backTo="/fortnite-maps" backLabel="Toutes les maps" />;
  return <EntityPage entity={entity} breadcrumb={BREADCRUMB} seoTitle={`${entity.title} — Map Fortnite ${entity.id}`} schemaType="VideoGame" topSlot={<MapStatsPanels entity={entity} />} />;
}
