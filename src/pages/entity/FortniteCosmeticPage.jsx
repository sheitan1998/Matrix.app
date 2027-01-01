import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import EntityPage, { EntityState } from '@/components/entity/EntityPage';
import useEntityQuery from '@/components/entity/useEntityQuery';

const BREADCRUMB = [
  { label: 'Accueil', to: '/' },
  { label: 'Tuto Gaming', to: '/tuto-gaming' },
  { label: 'Fortnite', to: '/fortnite-maps' },
  { label: 'Cosmétiques', to: '/fortnite-cosmetics' },
];

export default function FortniteCosmeticPage() {
  const { cosmeticId = '' } = useParams();
  const { data: entity, isLoading, error } = useEntityQuery('fortniteApi', { kind: 'cosmetic', id: cosmeticId });
  if (!entity) return <EntityState loading={isLoading} error={error} backTo="/fortnite-cosmetics" backLabel="Tous les cosmétiques" />;
  if (entity.slug !== cosmeticId) return <Navigate to={entity.path} replace />;
  return <EntityPage entity={entity} breadcrumb={BREADCRUMB} seoTitle={`${entity.title} — Cosmétique Fortnite`} schemaType="Product" related="Dans le même ensemble" />;
}
