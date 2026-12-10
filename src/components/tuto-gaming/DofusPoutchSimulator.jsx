import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, Loader2, ScrollText } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import DofusPoutchCard from '@/components/tuto-gaming/DofusPoutchCard';
import DofusCombatBoosts from '@/components/tuto-gaming/DofusCombatBoosts';
import DofusActionCard from '@/components/tuto-gaming/DofusActionCard';
import { computeDamage, createPoutch, extractDamageLines, extractWeaponDamageLines } from '@/components/tuto-gaming/dofusPoutchMath';

export default function DofusPoutchSimulator({ totals, equipment, breed, breeds = [], onBreedChange }) {
  const [poutch, setPoutch] = useState(createPoutch);
  const [boosts, setBoosts] = useState({ ap: 0, power: 0, damage: 0, critical: 0, vulnerability: 0 });
  const [criticalMode, setCriticalMode] = useState('normal');
  const [rollMode, setRollMode] = useState('average');
  const [attackType, setAttackType] = useState('distance');
  const [spentAp, setSpentAp] = useState(0);
  const [damageTotal, setDamageTotal] = useState(0);
  const [history, setHistory] = useState([]);
  const [grades, setGrades] = useState({});
  const [message, setMessage] = useState('');

  const maxAp = (Number(totals?.pa) || 6) + (Number(boosts.ap) || 0);
  const remainingAp = Math.max(0, maxAp - spentAp);

  const spellsQuery = useQuery({
    queryKey: ['dofus-class-spells', breed?.id],
    enabled: Boolean(breed?.id),
    staleTime: 24 * 60 * 60 * 1000,
    retry: false,
    queryFn: async () => {
      const { data } = await base44.functions.invoke('dofusApi', { action: 'getBreedSpells', breedId: breed.id, lang: 'fr' });
      if (data.error) throw new Error(data.error);
      return data;
    },
  });

  const spells = spellsQuery.data?.spells || [];
  const weapon = equipment?.weapon || null;
  const weaponLines = extractWeaponDamageLines(weapon);
  const weaponAction = weapon
    ? {
        id: `weapon-${weapon.id}`,
        kind: 'weapon',
        name: weapon.name,
        apCost: Number(weapon.apCost) || 3,
        minRange: Number(weapon.minRange) || 1,
        range: Number(weapon.range) || 1,
        criticalChance: Math.min(100, (Number(weapon.criticalHitProbability) || 0) + (Number(totals?.critical) || 0)),
        lines: weaponLines,
        criticalLines: weaponLines,
        criticalBonus: Number(totals?.criticalDamage) || 0,
      }
    : null;

  const computeRanges = (action) => ({
    normal: computeDamage(action.lines, { totals, boosts, poutch, attackType, critical: false, criticalBonus: action.criticalBonus }),
    critical: computeDamage(action.criticalLines, { totals, boosts, poutch, attackType, critical: true, criticalBonus: action.criticalBonus }),
  });

  function cast(action) {
    if (action.apCost > remainingAp) {
      setMessage('PA insuffisants pour lancer cette action.');
      return;
    }

    const ranges = computeRanges(action);
    const range = criticalMode === 'critical' ? ranges.critical : ranges.normal;
    const applied = rollMode === 'min' ? range.min : rollMode === 'max' ? range.max : range.average;

    setSpentAp((value) => value + action.apCost);
    setDamageTotal((value) => value + applied);
    setPoutch((value) => (value.infinitePv ? value : { ...value, currentPv: Math.max(0, value.currentPv - applied) }));
    setHistory((value) => [
      ...value,
      {
        id: `${action.id}-${value.length}`,
        name: action.name,
        apCost: action.apCost,
        mode: criticalMode,
        min: range.min,
        max: range.max,
        applied,
      },
    ]);
    setMessage('');
  }

  function resetTurn() {
    setSpentAp(0);
    setDamageTotal(0);
    setHistory([]);
    setMessage('');
  }

  function resetPv() {
    setPoutch((value) => ({ ...value, currentPv: value.infinitePv ? Infinity : value.pv }));
  }

  function updatePoutch(patch) {
    setPoutch((value) => ({ ...value, ...patch }));
  }

  function updateBoosts(patch) {
    setBoosts((value) => ({ ...value, ...patch }));
  }

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-4 sm:p-6">
      <header>
        <h2 className="text-xl font-bold">Simulation Poutch</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Les dégâts utilisent les statistiques finales du stuff, les boosts du tour et les résistances du Poutch.
        </p>
        {message && <p role="alert" className="mt-2 text-sm text-destructive">{message}</p>}
      </header>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <DofusPoutchCard
            poutch={poutch}
            onChange={updatePoutch}
            onResetTurn={resetTurn}
            onResetPv={resetPv}
            damageTotal={damageTotal}
            remainingAp={remainingAp}
            maxAp={maxAp}
          />
          <DofusCombatBoosts
            boosts={boosts}
            onChange={updateBoosts}
            remainingAp={remainingAp}
            maxAp={maxAp}
            criticalMode={criticalMode}
            onCriticalModeChange={setCriticalMode}
            rollMode={rollMode}
            onRollModeChange={setRollMode}
          />
        </div>

        <div className="space-y-4">
          <section className="rounded-xl border bg-background/60 p-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h3 className="font-bold">Sorts & arme</h3>
                <p className="text-xs text-muted-foreground">Classe, sorts et arme équipée.</p>
              </div>
              <label className="text-[11px] font-semibold text-muted-foreground">
                Classe
                <select
                  value={breed?.id || ''}
                  onChange={(event) => onBreedChange?.(event.target.value)}
                  disabled={!breeds.length}
                  className="mt-1 block rounded-lg border bg-background px-2 py-1.5 text-sm text-foreground disabled:opacity-50"
                >
                  {breeds.map((value) => (
                    <option key={value.id} value={value.id}>{value.name}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div role="group" aria-label="Type d'attaque" className="flex gap-1">
                {['melee', 'distance'].map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={attackType === value}
                    onClick={() => setAttackType(value)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${attackType === value ? 'bg-primary text-primary-foreground' : 'bg-background'}`}
                  >
                    {value === 'melee' ? 'Mêlée' : 'Distance'}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-muted-foreground">Le mode Normal/Critique et le jet se règlent dans les boosts.</p>
            </div>

            {spellsQuery.isLoading && (
              <p role="status" className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />Chargement des sorts…
              </p>
            )}
            {spellsQuery.isError && (
              <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-destructive">
                <AlertTriangle className="h-4 w-4" />Sorts indisponibles. L’arme reste utilisable.
              </p>
            )}

            <div className="mt-3 max-h-[34rem] space-y-3 overflow-y-auto pr-1">
              {weaponAction && (
                <DofusActionCard
                  action={weaponAction}
                  {...computeRanges(weaponAction)}
                  remainingAp={remainingAp}
                  onCast={cast}
                />
              )}
              {!weaponAction && (
                <p className="rounded-xl border border-dashed p-3 text-sm text-muted-foreground">
                  Équipe une arme dans le builder pour simuler une attaque à l’arme.
                </p>
              )}

              {spells.map((spell) => {
                if (!spell.levels?.length) return null;
                const level = spell.levels.find((value) => value.id === grades[spell.id]) || spell.levels[spell.levels.length - 1];
                const criticalLines = extractDamageLines(level.criticalEffects);
                const action = {
                  id: `spell-${spell.id}-${level.id}`,
                  kind: 'spell',
                  name: spell.name,
                  apCost: Number(level.apCost) || 0,
                  minRange: Number(level.minRange) || 0,
                  range: Number(level.range) || 0,
                  criticalChance: Math.min(100, (Number(level.criticalHitProbability) || 0) + (Number(totals?.critical) || 0)),
                  lines: extractDamageLines(level.effects),
                  criticalLines: criticalLines.length ? criticalLines : extractDamageLines(level.effects),
                  criticalBonus: Number(totals?.criticalDamage) || 0,
                };

                return (
                  <DofusActionCard
                    key={spell.id}
                    action={action}
                    {...computeRanges(action)}
                    remainingAp={remainingAp}
                    onCast={cast}
                    levels={spell.levels}
                    levelId={level.id}
                    onLevelChange={(id) => setGrades((value) => ({ ...value, [spell.id]: id }))}
                  />
                );
              })}

              {!spellsQuery.isLoading && !spellsQuery.isError && spells.length === 0 && (
                <p className="text-sm text-muted-foreground">Aucun sort disponible pour cette classe.</p>
              )}
            </div>
          </section>

          <section className="rounded-xl border bg-background/60 p-4">
            <div className="flex items-center gap-2">
              <ScrollText className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3 className="font-bold">Combo du tour</h3>
            </div>
            <p className="mt-2 text-sm">
              Dégâts cumulés : <strong>{damageTotal}</strong> · PA restants : <strong>{remainingAp}/{maxAp}</strong>
            </p>
            {history.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">Aucune action lancée ce tour.</p>
            ) : (
              <ol className="mt-3 space-y-2">
                {history.map((entry, index) => (
                  <li key={entry.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted px-3 py-2 text-xs">
                    <span className="font-semibold">{index + 1}. {entry.name}</span>
                    <span className="text-muted-foreground">
                      {entry.mode === 'critical' ? 'Critique' : 'Normal'} · {entry.min}–{entry.max} · <strong className="text-foreground">{entry.applied} dégâts</strong> · {entry.apCost} PA
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}