import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { copyToClipboard, isValidCoordinate, splitCoordinates } from './dofusCoordinates';

// Bouton de coordonnée : copie uniquement [x,y].
export function CopyCoordinates({ value }) {
  const [state, setState] = useState('idle');
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  if (!isValidCoordinate(value)) return <>{value}</>;
  const coord = splitCoordinates(value)[0].coord;
  const onCopy = async () => {
    const ok = await copyToClipboard(coord);
    setState(ok ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 1600);
  };
  return <button type="button" onClick={onCopy} title={`Copier ${coord}`} aria-label={`Copier les coordonnées ${coord}`}
    className="inline-flex items-center gap-1 rounded border border-primary/40 bg-primary/10 px-1.5 py-0.5 font-mono text-[0.85em] font-semibold text-primary align-baseline hover:bg-primary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary touch-manipulation">
    {coord}{state === 'copied' && <Check className="w-3 h-3" aria-hidden="true" />}
    <span role="status" aria-live="polite" className="sr-only">{state === 'copied' ? 'Copié' : state === 'failed' ? 'Copie impossible' : ''}</span>
    {state === 'failed' && <span className="text-[0.7em] text-destructive" aria-hidden="true">échec</span>}
  </button>;
}

// Texte brut dont chaque coordonnée devient un bouton de copie.
export default function CoordText({ text }) {
  return <>{splitCoordinates(text).map((part, i) => part.type === 'coord' ? <CopyCoordinates key={i} value={part.value} /> : <React.Fragment key={i}>{part.value}</React.Fragment>)}</>;
}
