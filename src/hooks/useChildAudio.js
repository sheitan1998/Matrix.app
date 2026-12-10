import { useCallback, useEffect, useRef } from "react";

function getContext(ref) {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!ref.current) ref.current = new Ctx();
  if (ref.current.state === "suspended") ref.current.resume().catch(() => {});
  return ref.current;
}

export default function useChildAudio() {
  const ctxRef = useRef(null);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speak = useCallback(
    (text, options = {}) => {
      if (typeof window === "undefined" || !window.speechSynthesis || !text) return false;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      utterance.rate = options.rate ?? 0.82;
      utterance.pitch = options.pitch ?? 1.08;
      utterance.volume = options.volume ?? 1;
      if (typeof options.onEnd === "function") utterance.onend = () => options.onEnd();
      if (typeof options.onError === "function") utterance.onerror = () => options.onError();
      window.speechSynthesis.speak(utterance);
      return true;
    },
    []
  );

  const pauseSpeech = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.pause();
  }, []);

  const resumeSpeech = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.resume();
  }, []);

  const tone = useCallback((freq, duration = 0.22, type = "sine", volume = 0.1) => {
    const ctx = getContext(ctxRef);
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.05);
  }, []);

  const noise = useCallback((duration = 0.35, options = {}) => {
    const ctx = getContext(ctxRef);
    if (!ctx) return;
    const frames = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < frames; index += 1) data[index] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = options.filterType || "lowpass";
    filter.frequency.value = options.filterFreq || 1800;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(options.volume ?? 0.16, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start();
  }, []);

  const playInstrument = useCallback(
    (name) => {
      if (name === "tambourin") {
        noise(0.24, { filterFreq: 2200, volume: 0.22 });
        setTimeout(() => noise(0.18, { filterFreq: 2600, volume: 0.15 }), 120);
      } else if (name === "xylophone") {
        [523, 659, 784, 1047].forEach((freq, index) => setTimeout(() => tone(freq, 0.24, "sine", 0.09), index * 120));
      } else if (name === "cloche") {
        tone(880, 0.9, "sine", 0.07);
        setTimeout(() => tone(1320, 0.7, "sine", 0.04), 30);
      } else if (name === "applaudissements") {
        [0, 90, 170, 260].forEach((delay) => setTimeout(() => noise(0.12, { filterFreq: 3000, volume: 0.2 }), delay));
      }
    },
    [noise, tone]
  );

  const playNature = useCallback(
    (name) => {
      if (name === "pluie") noise(1.2, { filterFreq: 1200, volume: 0.12 });
      else if (name === "vent") noise(1.4, { filterType: "bandpass", filterFreq: 500, volume: 0.1 });
      else if (name === "soleil") [523, 659, 784].forEach((freq, index) => setTimeout(() => tone(freq, 0.5, "sine", 0.06), index * 160));
      else if (name === "mer") noise(1.5, { filterFreq: 700, volume: 0.13 });
      else if (name === "arbre") {
        speak("Les feuilles bruissent dans le vent.");
        noise(0.8, { filterType: "highpass", filterFreq: 2500, volume: 0.07 });
      }
    },
    [noise, speak, tone]
  );

  const chime = useCallback(() => {
    [784, 988, 1175].forEach((freq, index) => setTimeout(() => tone(freq, 0.35, "sine", 0.06), index * 100));
  }, [tone]);

  const softTone = useCallback(() => {
    tone(330, 0.2, "sine", 0.05);
  }, [tone]);

  const stopAll = useCallback(() => {
    stopSpeech();
    if (ctxRef.current && ctxRef.current.state === "running") {
      ctxRef.current.suspend().catch(() => {});
    }
  }, [stopSpeech]);

  useEffect(
    () => () => {
      stopSpeech();
      if (ctxRef.current) ctxRef.current.close().catch(() => {});
    },
    [stopSpeech]
  );

  return { speak, stopSpeech, pauseSpeech, resumeSpeech, tone, noise, playInstrument, playNature, chime, softTone, stopAll };
}