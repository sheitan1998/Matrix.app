import { useCallback, useEffect, useRef, useState } from "react";

function getContext(ref) {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!ref.current) ref.current = new Ctx();
  if (ref.current.state === "suspended") ref.current.resume().catch(() => {});
  return ref.current;
}

function createNoiseLoop(ctx, seconds = 2) {
  const frames = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < frames; index += 1) data[index] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
}

export default function useCalmSound() {
  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const cleanupRef = useRef([]);
  const countdownRef = useRef(null);
  const [playing, setPlaying] = useState(null);
  const [volume, setVolumeState] = useState(55);
  const [remaining, setRemaining] = useState(null);

  const stop = useCallback(() => {
    cleanupRef.current.forEach((cleanup) => {
      try {
        cleanup();
      } catch {
        /* noop */
      }
    });
    cleanupRef.current = [];
    if (countdownRef.current) clearInterval(countdownRef.current);
    countdownRef.current = null;
    if (masterRef.current) {
      masterRef.current.disconnect();
      masterRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state === "running") ctxRef.current.suspend().catch(() => {});
    setPlaying(null);
    setRemaining(null);
  }, []);

  const setVolume = useCallback((value) => {
    const next = Math.max(0, Math.min(100, Number(value) || 0));
    setVolumeState(next);
    if (masterRef.current) masterRef.current.gain.value = (next / 100) * 0.42;
  }, []);

  const start = useCallback(
    (kind, minutes = null) => {
      stop();
      const ctx = getContext(ctxRef);
      if (!ctx) return;

      const master = ctx.createGain();
      master.gain.value = (volume / 100) * 0.42;
      master.connect(ctx.destination);
      masterRef.current = master;

      if (kind === "pluie") {
        const source = createNoiseLoop(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1400;
        const gain = ctx.createGain();
        gain.gain.value = 0.5;
        source.connect(filter).connect(gain).connect(master);
        source.start();
        cleanupRef.current.push(() => {
          source.stop();
          source.disconnect();
          filter.disconnect();
          gain.disconnect();
        });
      } else if (kind === "vague") {
        const source = createNoiseLoop(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 620;
        const gain = ctx.createGain();
        gain.gain.value = 0.38;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.11;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 0.18;
        lfo.connect(lfoGain).connect(gain.gain);
        source.connect(filter).connect(gain).connect(master);
        source.start();
        lfo.start();
        cleanupRef.current.push(() => {
          source.stop();
          source.disconnect();
          filter.disconnect();
          gain.disconnect();
          lfo.stop();
          lfo.disconnect();
          lfoGain.disconnect();
        });
      } else if (kind === "ronronnement") {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.value = 42;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 150;
        const gain = ctx.createGain();
        gain.gain.value = 0.16;
        const tremolo = ctx.createOscillator();
        tremolo.frequency.value = 24;
        const tremoloGain = ctx.createGain();
        tremoloGain.gain.value = 0.05;
        tremolo.connect(tremoloGain).connect(gain.gain);
        osc.connect(filter).connect(gain).connect(master);
        osc.start();
        tremolo.start();
        cleanupRef.current.push(() => {
          osc.stop();
          osc.disconnect();
          filter.disconnect();
          gain.disconnect();
          tremolo.stop();
          tremolo.disconnect();
          tremoloGain.disconnect();
        });
      } else {
        const notes = [523, 659, 784, 659, 587, 698, 880, 698];
        let index = 0;
        const playNote = () => {
          if (!ctxRef.current) return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = notes[index % notes.length];
          gain.gain.setValueAtTime(0.0001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.5);
          osc.connect(gain).connect(master);
          osc.start();
          osc.stop(ctx.currentTime + 1.6);
          index += 1;
        };
        playNote();
        const interval = setInterval(playNote, 1150);
        cleanupRef.current.push(() => clearInterval(interval));
      }

      setPlaying(kind);

      if (minutes) {
        const endAt = Date.now() + minutes * 60 * 1000;
        setRemaining(minutes * 60);
        countdownRef.current = setInterval(() => {
          const left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
          setRemaining(left);
          if (left <= 0) {
            if (countdownRef.current) clearInterval(countdownRef.current);
            countdownRef.current = null;
            stop();
          }
        }, 1000);
      } else {
        setRemaining(null);
      }
    },
    [stop, volume]
  );

  useEffect(() => () => stop(), [stop]);

  return { playing, volume, remaining, setVolume, start, stop };
}