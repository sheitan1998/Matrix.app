import React, { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Languages, Share2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import EntityPage, { EntityState } from '@/components/entity/EntityPage';
import useEntityQuery from '@/components/entity/useEntityQuery';
import { farmingModShareUrl } from '@/components/tuto-gaming/farmingModCatalog';
import { copyText, shareOrCopy } from '@/lib/share';

const BREADCRUMB = [
  { label: 'Accueil', to: '/' },
  { label: 'Farming Simulator 25', to: '/farming' },
  { label: 'Mods', to: '/tuto-gaming/farming-simulator-25/mods' },
];
const ACTION = 'inline-flex items-center gap-2 rounded-lg border border-purple-500/40 px-3 py-2 text-xs font-bold text-white hover:bg-purple-500/20 disabled:opacity-50';

export default function FarmingModPage() {
  const { modSlug = '' } = useParams();
  const { data: entity, isLoading, error } = useEntityQuery('farmingModApi', { slug: modSlug });
  const [translation, setTranslation] = useState('');
  const [status, setStatus] = useState('');
  const [translating, setTranslating] = useState(false);

  // Forme canonique : /farming-simulator/mods/<id>-<slug>
  if (entity && entity.slug !== modSlug) return <Navigate to={entity.path} replace />;
  if (!entity) return <EntityState loading={isLoading} error={error} backTo="/farming" backLabel="Catalogue des mods" />;

  const translate = async () => {
    setTranslating(true);
    setStatus('');
    try {
      const { data } = await base44.functions.invoke('farmingModApi', { action: 'translateDescription', description: entity.description });
      if (data.error || !data.translation) throw new Error(data.error || 'Traduction vide.');
      setTranslation(data.translation);
    } catch (translateError) {
      setStatus(translateError?.message || 'Traduction indisponible.');
    } finally {
      setTranslating(false);
    }
  };

  const share = async () => {
    const url = farmingModShareUrl(entity.id);
    if (!url) return;
    try {
      const result = await shareOrCopy({ title: entity.title, text: `Découvre ${entity.title} sur MATRIX`, url });
      setStatus(result === 'shared' ? 'Partagé' : 'Lien copié');
    } catch (shareError) {
      if (shareError?.name === 'AbortError') return;
      setStatus(await copyText(url).then(() => 'Lien copié', () => 'Copie impossible.'));
    }
  };

  return (
    <EntityPage
      entity={entity}
      breadcrumb={BREADCRUMB}
      seoTitle={`${entity.title} — Mod Farming Simulator 25`}
      schemaType="CreativeWork"
      related="Mods similaires"
      actions={(
        <>
          {entity.description && <button type="button" onClick={translate} disabled={translating} className={ACTION}><Languages className="h-4 w-4" />{translating ? 'Traduction…' : 'Traduire en français'}</button>}
          <button type="button" onClick={share} className={ACTION}><Share2 className="h-4 w-4" />Partager</button>
          {status && <span role="status" className="self-center text-xs text-white/60">{status}</span>}
        </>
      )}
    >
      {translation && (
        <section className="mt-6 rounded-2xl border border-purple-500/30 bg-[#0D0518]/80 p-5" aria-label="Traduction française">
          <h2 className="mb-2 text-lg font-black">Description en français</h2>
          <p className="whitespace-pre-line text-sm leading-relaxed text-white/80">{translation}</p>
        </section>
      )}
    </EntityPage>
  );
}
