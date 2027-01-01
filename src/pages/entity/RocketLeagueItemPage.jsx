import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import EntityPage, { EntityState } from '@/components/entity/EntityPage';
import useEntityQuery from '@/components/entity/useEntityQuery';

const BREADCRUMB = [
  { label: 'Accueil', to: '/' },
  { label: 'Tuto Gaming', to: '/tuto-gaming' },
  { label: 'Rocket League', to: '/rocket-league' },
  { label: 'Items', to: '/rocket-league' },
];

export default function RocketLeagueItemPage() {
  const { itemSlug = '' } = useParams();
  const { data: entity, isLoading, error } = useEntityQuery('rocketLeagueApi', { slug: itemSlug });
  if (!entity) return <EntityState loading={isLoading} error={error} backTo="/rocket-league" backLabel="Catalogue Rocket League" />;
  if (entity.slug !== itemSlug) return <Navigate to={entity.path} replace />;
  return <EntityPage entity={entity} breadcrumb={BREADCRUMB} seoTitle={`${entity.title} — Item Rocket League`} schemaType="Product" related="Items similaires" />;
}
