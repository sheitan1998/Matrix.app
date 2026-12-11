import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { normalizeCharacteristics, normalizeEquipment, totalStuffStats } from '@/components/tuto-gaming/dofusBuilderMath';
import DofusSimulationSetup from '@/components/tuto-gaming/DofusSimulationSetup';

const SIMULATOR_LEVEL = 200;

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

export default function DofusSimulationPage({ onExit }) {
  const [phase, setPhase] = useState('setup');
  const [equipment, setEquipment] = useState(() => normalizeEquipment(readJson('matrix:dofus:active-stuff:v2', {})));
  const [characteristics, setCharacteristics] = useState(() => normalizeCharacteristics(readJson('matrix:dofus:characteristics:v1', {})));
  const [avatar, setAvatar] = useState(() => {
    const saved = readJson('matrix:dofus:avatar:v1', { breedId: null, variant: 'male' });
    return saved && typeof saved === 'object'
      ? { breedId: saved.breedId ?? null, variant: saved.variant || 'male' }
      : { breedId: null, variant: 'male' };
  });
  const [message, setMessage] = useState('');
  const iframeRef = useRef(null);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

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
  const breed = breeds.find((value) => Number(value.id) === Number(avatar.breedId)) || breeds[0] || null;

  useEffect(() => {
    if (breed && !breeds.some((value) => Number(value.id) === Number(avatar.breedId))) {
      setAvatar({ breedId: breed.id, variant: breed.variants?.[0]?.id || 'male' });
    }
  }, [breed, breeds, avatar.breedId]);

  const spellsQuery = useQuery({
    queryKey: ['dofus-class-spells-v2', breed?.id],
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

  const combatConfig = useMemo(() => ({
    breedId: breed?.id ?? null,
    breedName: breed?.name || '',
    level: SIMULATOR_LEVEL,
    spriteUrl: breed?.artworkDataUrl || null,
    spriteCrop: breed?.variants?.find((value) => value.id === avatar.variant)?.crop || 'left',
    totals,
    spells,
    items: Object.entries(equipment).map(([slot, item]) => ({
      slot,
      id: item?.id,
      name: item?.name || '',
      img: item?.img || null,
    })),
  }), [breed, avatar, totals, equipment, spells]);
  const combatConfigRef = useRef(combatConfig);
  combatConfigRef.current = combatConfig;

  useEffect(() => {
    function handleMessage(event) {
      if (event.origin !== window.location.origin) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (event.data?.type === 'matrix:dofus-return') {
        setPhase('setup');
        setMessage('');
        return;
      }
      if (event.data?.type === 'matrix:dofus-ready') sendSimulatorConfig();
    }
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    if (phase !== 'simulator') return undefined;
    const timer = window.setTimeout(sendSimulatorConfig, 400);
    return () => window.clearTimeout(timer);
  }, [phase, combatConfig]);

  function changeBreed(id) {
    const next = breeds.find((value) => Number(value.id) === Number(id));
    if (next) setAvatar({ breedId: next.id, variant: next.variants?.[0]?.id || 'male' });
    setMessage('');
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
    setPhase('simulator');
  }

  function sendSimulatorConfig() {
    const frame = iframeRef.current;
    if (!frame?.contentWindow || !combatConfigRef.current) return;
    frame.contentWindow.postMessage(
      { type: 'matrix:dofus-config', config: combatConfigRef.current },
      window.location.origin
    );
  }

  if (typeof document === 'undefined') return null;

  if (phase === 'simulator') {
    return createPortal(
      <div className="fixed inset-0 z-[60] bg-[#07050c]" data-theme-modal>
        <iframe
          ref={iframeRef}
          src="/dofus-simulator.html?v=6"
          title="Simulateur tactique Dofus"
          className="h-full w-full border-0"
          onLoad={sendSimulatorConfig}
          allow="fullscreen"
          allowFullScreen
        />
      </div>,
      document.body
    );
  }

  const setup = (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#07050c]"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
      data-theme-modal
    >
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 border-b border-amber-900/40 bg-[#0b0908]/95 px-3 py-2.5 text-amber-100 backdrop-blur">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExit}
            aria-label="Quitter la simulation"
            className="tap-sm flex h-8 w-8 items-center justify-center rounded border border-amber-900/60 bg-[#1a1410] text-amber-100/70 transition hover:text-amber-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-amber-400/70">Simulation Dofus</p>
            <h2 className="text-base font-black leading-tight">Préparation du combat</h2>
          </div>
        </div>
        <span className="rounded border border-amber-900/40 bg-black/30 px-2 py-1 text-[10px] font-bold text-amber-200/70">
          Phase 1 · Classe, stuff et sorts
        </span>
      </div>

      <div className="mx-auto max-w-7xl p-3 sm:p-5">
        {message && <p role="alert" className="mb-3 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{message}</p>}
        <DofusSimulationSetup
          breeds={breeds}
          breed={breed}
          avatar={avatar}
          level={SIMULATOR_LEVEL}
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
          onEquipmentChange={setEquipment}
          onCharacteristicChange={updateCharacteristic}
          onLaunch={launch}
        />
      </div>
    </div>
  );

  return createPortal(setup, document.body);
}