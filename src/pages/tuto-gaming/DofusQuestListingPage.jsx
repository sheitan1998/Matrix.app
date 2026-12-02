import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DofusQuestListing from '@/components/tuto-gaming/DofusQuestListingView';

export default function DofusQuestListingPage() {
  return <main className="min-h-screen bg-background text-foreground px-4 py-6"><div className="max-w-7xl mx-auto">
    <Link to="/dofus" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-5"><ArrowLeft className="w-4 h-4" />Retour à Dofus</Link>
    <DofusQuestListing />
  </div></main>;
}
