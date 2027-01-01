import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DofusTopNav from '@/components/tuto-gaming/DofusTopNav';
import DofusAchievementsPage from '@/components/tuto-gaming/DofusAchievementsPage';
import DofusChallengesList from '@/components/tuto-gaming/DofusChallengesList';
import DofusHavenbagList from '@/components/tuto-gaming/DofusHavenbagList';

export default function DofusSectionPage({ section }) {
  const content = section === 'havenbag' ? <DofusHavenbagList /> : section === 'challenges' ? <DofusChallengesList /> : <DofusAchievementsPage />;
  return (
    <main className="min-h-screen bg-background text-foreground px-4 pb-6">
      <DofusTopNav />
      <div className="max-w-7xl mx-auto pt-6">
        <Link to="/dofus" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-5"><ArrowLeft className="w-4 h-4" />Retour à Dofus</Link>
        {content}
      </div>
    </main>
  );
}
