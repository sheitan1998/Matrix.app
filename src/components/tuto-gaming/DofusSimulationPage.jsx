import React, { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { normalizeCharacteristics, normalizeEquipment, totalStuffStats } from '@/components/tuto-gaming/dofusBuilderMath';
import DofusSimulationSetup from '@/components/tuto-gaming/DofusSimulationSetup';
import DofusCombatArena from '@/components/tuto-gaming/DofusCombatArena';

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function readLevel() {
  try {
    const value = Number(localStorage.getItem('matrix:dofus:simulation-level:v1'));
    return Number.isFinite(value) && value >= 1 ? Math.min(200, Math.trunc(value)) : 200;
  } catch {
    return 200;
  }
}

export default function DofusSimulationPage() {
  const [phase, setPhase] = useState('setup');
  const [level, setLevel] = useState(readLevel);
  const [equipment, setEquipment] = useState(() => normalizeEquipment(readJson('matrix:dofus:active-stuff:v2', {})));
  const [characteristics, setCharacteristics] = useState(() => normalizeCharacteristics(readJson('matrix:dofus:characteristics:v1', {})));
  const [avatar, setAvatar] = useState(() => {
    const saved = readJson('matrix:dofus:avatar:v1', { breedId: null, variant: 'male' });
    return saved && typeof saved === 'object'
      ? { breedId: saved.breedId ?? null, variant: saved.variant || 'male' }
      : { breedId: null, variant: 'male' };
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('matrix:dofus:active-stuff:v2', JSON.stringify(equipment));
    } catch {
      /* la sauvegarde locale est indisponible */
    }
  }, [equipment]);

  useEffect(() => {
    try {
      localStorage.setItem('matrix:dofus:characteristics:v1', JSON.stringify(characteristics));
    } catch {
      /* la sauvegarde locale est indisponible */
    }
  }, [characteristics]);

  useEffect(() => {
    try {
      localStorage.setItem('matrix:dofus:avatar:v1', JSON.stringify(avatar));
    } catch {
      /* la sauvegarde locale est indisponible */
    }
  }, [avatar]);

  useEffect(() => {
    try {
      localStorage.setItem('matrix:dofus:simulation-level:v1', String(level));
    } catch {
      /* la sauvegarde locale est indisponible */
    }
  }, [level]);

  const classesQuery = useQuery({
    queryKey: ['dofus-classes'],
    staleTime: 24 * 60 * 60 * 1000,
    retry: false,
    queryFn: async () => {
      const { data } = await base44.functions.invoke('dofusApi', { action: 'getBreeds', lang: 'fr' });
      if (data.error) throw new Error(data.error);
      return data;
    },
  });

  const breeds = classesQuery.data?.breeds || [];
  const breed = breeds.find((value) => value.id === avatar.breedId) || breeds[0] || null;

  useEffect(() => {
    if (breed && !breeds.some((value) => value.id === avatar.breedId)) {
      setAvatar({ breedId: breed.id, variant: breed.variants?.[0]?.id || 'male' });
    }
  }, [breed, breeds, avatar.breedId]);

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

  const ids = useMemo(
    () => [...new Set(Object.values(equipment).filter(Boolean).map((item) => item.itemSetId).filter((id) => id > 0))].sort((a, b) => a - b),
    [equipment]
  );

  const bonusesQuery = useQuery({
    queryKey: ['stuff-set-bonuses', ids.join(',')],
    enabled: ids.length > 0,
    retry: false,
    staleTime: 3600000,
    queryFn: async () => {
      const { data } = await base44.functions.invoke('dofusApi', { action: 'getSetBonuses', ids, lang: 'fr' });
      return data;
    },
  });

  const totals = useMemo(
    () => totalStuffStats(equipment, bonusesQuery.data?.sets || [], characteristics),
    [equipment, bonusesQuery.data, characteristics]
  );

  function changeBreed(id) {
    const next = breeds.find((value) => value.id === Number(id));
    if (next) setAvatar({ breedId: next.id, variant: next.variants?.[0]?.id || 'male' });
    setMessage('');
  }

  function changeLevel(value) {
    const next = Math.max(1, Math.min(200, Math.trunc(Number(value) || 1)));
    setLevel(next);
  }

  function updateCharacteristic(key, kind, value) {
    setCharacteristics((previous) => normalizeCharacteristics({ ...previous, [key]: { ...previous[key], [kind]: value } }));
  }

  function launch() {
    if (!breed) {
      setMessage('Choisis une classe Dofus avant de lancer la simulation.');
      return;
    }
    setMessage('');
    setPhase('arena');
  }

  if (phase === 'arena') {
    return (
      <DofusCombatArena
        breed={breed}
        level={level}
        equipment={equipment}
        totals={totals}
        spells={spells}
        spellsLoading={spellsQuery.isLoading}
        spellsError={spellsQuery.isError}
        onBack={() => setPhase('setup')}
      />
    );
  }

  return (
    <div className="space-y-3">
      {message && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{message}</p>}
      <DofusSimulationSetup
        breeds={breeds}
        breed={breed}
        avatar={avatar}
        level={level}
        equipment={equipment}
        characteristics={characteristics}
        totals={totals}
        spells={spells}
        spellsLoading={spellsQuery.isLoading}
        spellsError={spellsQuery.isError}
        classesLoading={classesQuery.isLoading}
        classesError={classesQuery.isError}
        bonusesLoading={bonusesQuery.isLoading}
        bonusesError={bonusesQuery.isError}
        onBreedChange={changeBreed}
        onVariantChange={(variant) => setAvatar((current) => ({ ...current, variant }))}
        onLevelChange={changeLevel}
        onEquipmentChange={setEquipment}
        onCharacteristicChange={updateCharacteristic}
        onLaunch={launch}
      />
    </div>
  );
}