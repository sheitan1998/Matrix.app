import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DofusTopNav from '@/components/tuto-gaming/DofusTopNav';
import DofusPagedList from '@/components/tuto-gaming/DofusPagedList';
import DofusHavenbagList from '@/components/tuto-gaming/DofusHavenbagList';

const SECTIONS = {
  achievements: {
    title: 'Succès Dofus',
    intro: 'Succès du jeu, leurs points et leur niveau. Données DofusDB.',
    action: 'getAchievements',
    listKey: 'achievements',
    queryKey: 'dofus-achievements',
    searchPlaceholder: 'Rechercher un succès',
    renderItem: (row, Img) => (
      <>
        <Img src={row.img} alt="" className="h-12 w-12 shrink-0 rounded-lg" />
        <div className="min-w-0">
          <h3 className="font-semibold leading-tight">{row.name}</h3>
          <p className="text-xs text-muted-foreground">{row.points} pts · niveau {row.level}</p>
          {row.description && <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{row.description}</p>}
        </div>
      </>
    ),
  },
  challenges: {
    title: 'Challenges',
    intro: 'Challenges de combat et leurs conditions. Données DofusDB.',
    action: 'getChallenges',
    listKey: 'challenges',
    queryKey: 'dofus-challenges',
    searchPlaceholder: 'Rechercher un challenge',
    renderItem: (row, Img) => (
      <>
        <Img src={row.img} alt="" className="h-12 w-12 shrink-0 rounded-lg" />
        <div className="min-w-0">
          <h3 className="font-semibold leading-tight">{row.name}</h3>
          {row.description && <p className="mt-1 line-clamp-4 text-sm text-muted-foreground">{row.description}</p>}
        </div>
      </>
    ),
  },
  havenbag: {
    title: 'Havresac',
    intro: 'Thèmes de havresac disponibles. Données DofusDB.',
    action: 'getHavenbagThemes',
    listKey: 'themes',
    queryKey: 'dofus-havenbag',
    searchPlaceholder: 'Rechercher un thème',
    renderItem: (row) => (
      <div className="min-w-0">
        <h3 className="font-semibold leading-tight">{row.name}</h3>
        <p className="text-xs text-muted-foreground">Thème n° {row.id}</p>
      </div>
    ),
  },
};

export default function DofusSectionPage({ section }) {
  return (
    <main className="min-h-screen bg-background text-foreground px-4 pb-6">
      <DofusTopNav />
      <div className="max-w-7xl mx-auto pt-6">
        <Link to="/dofus" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-5"><ArrowLeft className="w-4 h-4" />Retour à Dofus</Link>
        {section === 'havenbag' ? <DofusHavenbagList /> : <DofusPagedList {...SECTIONS[section]} />}
      </div>
    </main>
  );
}
