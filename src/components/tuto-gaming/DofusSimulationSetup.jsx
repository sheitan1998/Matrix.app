import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, ExternalLink, Loader2, Play, Sparkles } from 'lucide-react';
import DofusClassArtwork from '@/components/tuto-gaming/DofusClassArtwork';
import DofusEquipmentSlot from '@/components/tuto-gaming/DofusEquipmentSlot';
import DofusEquipmentPicker from '@/components/tuto-gaming/DofusEquipmentPicker';
import DofusStuffStats, { DofusPrimaryStats } from '@/components/tuto-gaming/DofusStuffStats';
import CatalogueImage from '@/components/tuto-gaming/CatalogueImage';
import { canEquipItem, normalizeEquipment, STUFF_SLOTS } from '@/components/tuto-gaming/dofusBuilderMath';
import { resolveSpellLevel } from '@/components/tuto-gaming/dofusCombat';

export default function DofusSimulationSetup({
  breeds = [],
  breed,
  avatar,
  level,
  equipment,
  characteristics,
  totals,
  spells = [],
  spellsLoading,
  spellsError,
  classesLoading,
  classesError,
  bonusesLoading,
  bonusesError,
  onBreedChange,
  onVariantChange,
  onEquipmentChange,
  onCharacteristicChange,
  onLaunch,
  launchHref = '/dofus-simulator.html?v=7',
}) {
  const [slot, setSlot] = useState(null);
  const [message, setMessage] = useState('');
  const safeEquipment = equipment || {};
  const equippedCount = Object.keys(safeEquipment).length;
  const availableSpells = useMemo(
    () => spells.map((spell) => ({ spell, level: resolveSpellLevel(spell, level) })).filter((entry) => entry.level),
    [spells, level]
  );
  const preparing = classesLoading || bonusesLoading || spellsLoading;
  const launchDisabled = !breed || preparing;
  const launchLabel = classesLoading
    ? 'Chargement des classes…'
    : bonusesLoading
      ? 'Calcul des bonus…'
      : spellsLoading
        ? 'Chargement des sorts…'
        : 'Lancer la simulation';

  function chooseItem(item) {
    if (!slot) return;
    if (!canEquipItem(slot, item)) {
      setMessage(`L’objet ${item.name} n’est pas compatible avec l’emplacement ${slot.name}.`);
      return;
    }
    const next = normalizeEquipment({ ...safeEquipment, [slot.id]: item });
    if (next[slot.id]?.id !== item.id) {
      setMessage(`L’objet ${item.name} est déjà équipé ou ne respecte pas les règles de doublon.`);
      return;
    }
    onEquipmentChange(next);
    setMessage('');
    setSlot(null);
  }

  function removeItem(slotId) {
    const next = { ...safeEquipment };
    delete next[slotId];
    onEquipmentChange(next);
    setMessage('');
  }

  return (
    <section className="space-y-5">
      <header className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-violet-500/10 via-card to-card p-5">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-500">Phase 1 · Préparation</p>
        <h2 className="mt-1 text-2xl font-black">Prépare ton personnage</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choisis ta classe et ton équipement. La simulation se lance au niveau 200, avec tous les sorts débloqués.
        </p>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[20rem_minmax(0,1fr)_20rem]">
        <div className="space-y-5">
          <section className="rounded-2xl border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold">Classe et niveau</h3>
              {classesLoading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" aria-label="Chargement des classes" />}
            </div>
            {classesError && (
              <p role="alert" className="mt-2 flex items-center gap-2 text-xs text-destructive">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />Classes indisponibles.
              </p>
            )}
            <label className="mt-3 block text-xs font-semibold text-muted-foreground">
              Classe Dofus
              <select
                value={breed?.id || ''}
                disabled={classesLoading || classesError || !breeds.length}
                onChange={(event) => onBreedChange(event.target.value)}
                className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground disabled:opacity-50"
              >
                {breeds.map((value) => (
                  <option key={value.id} value={value.id}>{value.name}</option>
                ))}
              </select>
            </label>
            <div className="mt-3 rounded-lg border bg-background px-3 py-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Niveau du personnage</span>
                <span className="text-sm font-bold text-amber-500">200</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">Niveau maximal · tous les sorts sont débloqués.</p>
            </div>
            {breed?.variants?.length > 0 && (
              <div role="group" aria-label="Variante du personnage" className="mt-3 flex gap-2">
                {breed.variants.map((value) => (
                  <button
                    key={value.id}
                    type="button"
                    aria-pressed={avatar?.variant === value.id}
                    onClick={() => onVariantChange(value.id)}
                    className={`flex-1 rounded-lg border px-2 py-1.5 text-xs font-semibold ${avatar?.variant === value.id ? 'bg-primary text-primary-foreground' : 'bg-background'}`}
                  >
                    {value.name}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-3 flex justify-center rounded-xl border bg-gradient-to-b from-amber-500/10 to-background p-2">
              {breed ? (
                <DofusClassArtwork breed={breed} variant={avatar?.variant} className="h-[260px]" onImageError={() => {}} showCaption />
              ) : (
                <div className="flex h-[260px] w-full items-center justify-center rounded-xl border border-dashed text-center text-sm text-muted-foreground">
                  {classesLoading ? 'Chargement de la classe…' : 'Aucune classe disponible.'}
                </div>
              )}
            </div>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              {breed ? (spellsLoading ? 'Chargement des sorts…' : `${availableSpells.length} sort(s) débloqué(s).`) : 'Choisis une classe.'}
            </p>
          </section>

          <DofusPrimaryStats totals={totals} characteristics={characteristics} onCharacteristicsChange={onCharacteristicChange} />
        </div>

        <div className="space-y-5">
          <section className="rounded-2xl border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-bold">Équipement</h3>
                <p className="text-xs text-muted-foreground">{equippedCount}/16 emplacements · recherche par nom, niveau et statistique.</p>
              </div>
              {message && <p role="alert" className="text-xs text-destructive">{message}</p>}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {STUFF_SLOTS.map((value) => (
                <DofusEquipmentSlot
                  key={value.id}
                  compact
                  slot={value}
                  item={safeEquipment[value.id]}
                  onChoose={() => setSlot(value)}
                  onRemove={() => removeItem(value.id)}
                />
              ))}
            </div>
          </section>

          <section className="rounded-2xl border bg-card p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <h3 className="font-bold">Sorts de la classe</h3>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Tous les sorts de la classe sont chargés et débloqués au niveau 200.</p>
            {!breed && (
              <p className="mt-3 text-sm text-muted-foreground">Choisis une classe pour charger ses sorts.</p>
            )}
            {spellsLoading && (
              <p role="status" className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />Chargement des sorts…
              </p>
            )}
            {spellsError && (
              <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-destructive">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />Sorts indisponibles. L’arme équipée reste utilisable.
              </p>
            )}
            {breed && !spellsLoading && !spellsError && availableSpells.length === 0 && (
              <p className="mt-3 text-sm text-muted-foreground">Aucun sort n’est disponible.</p>
            )}
            {breed && !spellsLoading && !spellsError && availableSpells.length > 0 && (
              <div className="mt-3 grid max-h-52 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
                {availableSpells.map(({ spell, level: spellLevel }) => (
                  <div key={spell.id} className="flex items-center gap-2 rounded-lg border bg-background/60 p-2">
                    <CatalogueImage src={spell.img} alt="" className="h-8 w-8 shrink-0 rounded-md" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">{spell.name}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {spellLevel.apCost} PA · {spellLevel.minRange}–{Number(spellLevel.range) + (spellLevel.rangeCanBeBoosted ? Math.max(0, Number(totals?.range) || 0) : 0)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <DofusStuffStats totals={totals} loadingBonuses={bonusesLoading} errorBonuses={bonusesError} />
      </div>

      <div className="rounded-2xl border border-violet-500/40 bg-violet-500/10 p-4 shadow-[0_0_30px_rgba(139,92,246,0.12)] backdrop-blur-xl">
        <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold">Tout est prêt ?</h3>
            <p className="text-xs text-muted-foreground">La simulation reprendra ces statistiques, l’arme équipée et tous les sorts de la classe.</p>
            {!breed && <p className="text-xs text-destructive">Choisis une classe pour continuer.</p>}
          </div>
          <a
            href={launchHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={launchDisabled}
            tabIndex={launchDisabled ? -1 : 0}
            title="Ouvre le simulateur dans un nouvel onglet"
            onClick={(event) => {
              if (launchDisabled) {
                event.preventDefault();
                return;
              }
              if (onLaunch?.() === false) event.preventDefault();
            }}
            className={`flex items-center justify-center gap-2 rounded-xl border border-violet-300/50 bg-gradient-to-b from-violet-500 via-violet-600 to-fuchsia-600 px-6 py-3 text-base font-black uppercase tracking-wider text-white shadow-[0_0_28px_rgba(139,92,246,0.35)] transition hover:brightness-110 ${launchDisabled ? 'pointer-events-none opacity-50' : ''}`}
          >
            {preparing ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
            {launchLabel}
            {!preparing && <ExternalLink className="h-4 w-4 opacity-70" aria-hidden="true" />}
          </a>
        </div>
        {breed && !bonusesLoading && !spellsLoading && (
          <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />Statistiques finales calculées, bonus de panoplie inclus.
          </p>
        )}
      </div>

      {slot && (
        <DofusEquipmentPicker
          slot={slot}
          equipment={safeEquipment}
          onClose={() => setSlot(null)}
          onSelect={chooseItem}
        />
      )}
    </section>
  );
}