import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DofusTopNav from '@/components/tuto-gaming/DofusTopNav';
import DofusQuestListing from '@/components/tuto-gaming/DofusQuestListingView';

export default function DofusQuestListingPage() {
  return <main className="min-h-screen bg-background text-foreground px-4 pb-6"><DofusTopNav /><div className="max-w-7xl mx-auto pt-6">
    <Link to="/dofus" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-5"><ArrowLeft className="w-4 h-4" />Retour à Dofus</Link>
    <DofusQuestListing />
  </div></main>;
}
