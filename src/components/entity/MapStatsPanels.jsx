import React from 'react';
import { Activity, Coins, Crown, Flame } from 'lucide-react';
import { buildEngagementTiles, formatCount, formatMoney, sparklinePoints } from '@/lib/fortniteMapStats';

const GLASS = 'rounded-2xl border border-purple-500/30 bg-[#0D0518]/80 backdrop-blur-md shadow-[0_0_24px_rgba(191,90,242,0.12)]';
const PLATFORM_LABELS = { pc: 'PC', console: 'Consoles', mobile: 'Mobile', other: 'Autres' };

function Kpi({ icon: Icon, label, value, hint }) {
  return (
    <div className={`${GLASS} p-4`}>
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-purple-200/70"><Icon className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />{label}</div>
      <p className="mt-2 text-3xl font-black tabular-nums text-white drop-shadow-[0_0_12px_rgba(191,90,242,0.6)]">{value}</p>
      {hint && <p className="mt-1 text-[11px] text-white/40">{hint}</p>}
    </div>);
}

function Sparkline({ curve }) {
  const points = sparklinePoints(curve);
  if (!points) return null;
  return (
    <div className={`${GLASS} mt-3 p-4`}>
      <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-purple-200/70">Joueurs simultanés — dernières 24 h</p>
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" role="img" aria-label="Courbe des joueurs simultanés" className="h-20 w-full">
        <polyline points={points} fill="none" stroke="#bf5af2" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>);
}

function PlatformShare({ share }) {
  const entries = share ? Object.entries(share).filter(([, value]) => Number.isFinite(Number(value)) && Number(value) > 0) : [];
  if (!entries.length) return <p className="mt-2 text-xl font-black text-white/35">N/D</p>;
  const total = entries.reduce((sum, [, value]) => sum + Number(value), 0);
  return (
    <div className="mt-2">
      <div className="flex h-2 overflow-hidden rounded-full bg-white/10">
        {entries.map(([key, value], index) => <div key={key} style={{ width: `${(Number(value) / total) * 100}%`, opacity: 1 - index * 0.2 }} className="bg-purple-400" />)}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-3 text-[11px] text-white/70">
        {entries.map(([key, value]) => <li key={key}>{PLATFORM_LABELS[key] || key} {Math.round((Number(value) / total) * 100)} %</li>)}
      </ul>
    </div>);
}

/** Bloc stats d'une fiche map : joueurs/pics, revenus estimés, tuiles d'engagement. Rendu instantané depuis `entity.extra`. */
export default function MapStatsPanels({ entity }) {
  const stats = entity?.extra?.stats;
  const revenue = entity?.extra?.revenue;
  const asOf = entity?.extra?.dataAsOf ? new Date(entity.extra.dataAsOf).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' }) : null;
  const notice = entity?.extra?.quotaBlocked && asOf
    ? <p className="mt-6 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-100">Dernier relevé : {asOf}</p>
    : null;
  if (!stats) return notice;
  const tiles = buildEngagementTiles(stats);
  return (
    <div className="mt-6 space-y-6">
      {notice && <div className="-mt-6">{notice}</div>}
      <section aria-labelledby="map-players">
        <h2 id="map-players" className="mb-3 text-lg font-black">Joueurs en temps réel</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Kpi icon={Activity} label="Joueurs actuels" value={formatCount(stats.liveNow)} hint={stats.liveNow != null ? (stats.liveSource === 'live' ? 'Dernier relevé en direct' : 'Dernier relevé horaire') : 'Non communiqué'} />
          <Kpi icon={Flame} label="Pic sur 24 h" value={formatCount(stats.peak24h)} />
          <Kpi icon={Crown} label="Pic historique" value={formatCount(stats.peakAllTime)} hint={stats.trackingSince ? `Depuis le suivi Matrix (${new Date(stats.trackingSince).toLocaleDateString('fr-FR')})` : 'Depuis le début du suivi Matrix'} />
        </div>
        <Sparkline curve={stats.curve} />
      </section>

      <section aria-labelledby="map-revenue" className={`${GLASS} p-5`}>
        <h2 id="map-revenue" className="mb-3 flex items-center gap-2 text-lg font-black"><Coins className="h-5 w-5 text-purple-300" aria-hidden="true" />Revenus moyens estimés</h2>
        {revenue ?
        <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><p className="text-[11px] uppercase tracking-wide text-white/40">Par jour</p><p className="text-2xl font-black tabular-nums">{formatMoney(revenue.daily.min)} – {formatMoney(revenue.daily.max)}</p><p className="text-xs text-white/50">moyenne ≈ {formatMoney(revenue.daily.average)}</p></div>
              <div><p className="text-[11px] uppercase tracking-wide text-white/40">Par mois (30 j)</p><p className="text-2xl font-black tabular-nums">{formatMoney(revenue.monthly.min)} – {formatMoney(revenue.monthly.max)}</p><p className="text-xs text-white/50">moyenne ≈ {formatMoney(revenue.monthly.average)}</p></div>
            </div>
            <p className="mt-3 text-[11px] text-white/40">{revenue.disclaimer}{revenue.basis === 'ccu' ? ' · basée sur le pic de joueurs (temps de jeu indisponible)' : ''}</p>
          </> :
        <p className="text-sm text-white/50">Revenus non estimables : données insuffisantes ou île non monétisée. <span className="text-white/40">Estimation indicative non officielle.</span></p>}
      </section>

      <section aria-labelledby="map-engagement">
        <h2 id="map-engagement" className="mb-3 text-lg font-black">Classements &amp; engagement</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {tiles.map((tile) =>
          <li key={tile.key} className={`${GLASS} p-4`}>
              <p className="text-[11px] font-bold uppercase tracking-wide text-purple-200/70">{tile.label}</p>
              {tile.key === 'platformShare' ? <PlatformShare share={tile.share} /> :
            <p className={`mt-2 text-xl font-black tabular-nums ${tile.available ? 'text-white' : 'text-white/35'}`}>{tile.value}</p>}
              {tile.hint && tile.available && <p className="mt-0.5 text-[10px] text-white/40">{tile.hint}</p>}
            </li>
          )}
        </ul>
      </section>
    </div>);
}
