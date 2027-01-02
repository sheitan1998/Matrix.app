import React, { useState, useEffect, useCallback, useRef } from "react";
import { base44 } from "@/api/base44Client";
import CaseCard, { caseImage } from "@/components/cases/CaseCard";
import { RARITY_META, CASE_RARITIES, rarityLabel, getOpenBlockReason } from "@/lib/caseLogic";
import "@/components/cases/cases.css";

const unwrap = (res) => res?.data || res || {};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const rarColor = (i) => RARITY_META[CASE_RARITIES[Math.max(0, Math.min(4, i))]].color;
const caseColor = (rarity) => ({ rare: "#1677ff", epic: "#9b27f0", legendary: "#ffb400", mythic: "#e00d2c" }[rarity] || "#eef0f8");
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion:reduce)").matches;

// Sons synthétisés (WebAudio) : impact de pioche et choc de chute.
function createAudio() {
  let ac = null;
  const ctx = () => {
    try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch { ac = null; }
    return ac;
  };
  const noise = (a, dur) => {
    const b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = a.createBufferSource();
    s.buffer = b;
    return s;
  };
  return {
    impact(level = 0) {
      const a = ctx(); if (!a) return;
      const t = a.currentTime, g = a.createGain(), f = a.createBiquadFilter(), n = noise(a, 0.25);
      f.type = "bandpass"; f.frequency.value = 1800 - level * 200;
      g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      n.connect(f).connect(g).connect(a.destination); n.start(t);
      const o = a.createOscillator(), og = a.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.25);
      og.gain.setValueAtTime(0.5, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.connect(og).connect(a.destination); o.start(t); o.stop(t + 0.3);
    },
    thud() {
      const a = ctx(); if (!a) return;
      const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(35, t + 0.4);
      g.gain.setValueAtTime(0.8, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.5);
    },
    close() { try { ac?.close(); } catch { /* ignoré */ } ac = null; },
  };
}

const NOOP_SCENE = {
  setPhase() {}, setHits() {}, setOpen() {}, setRays() {}, setTint() {}, setCaseColor() {},
  setPicked() {}, setPick() {}, swing() {}, burst() {}, wave() {},
};

export default function CaseOpening() {
  const [cases, setCases] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [isOpening, setIsOpening] = useState(false);
  const [phase, setPhase] = useState("idle");
  const [reward, setReward] = useState(null);
  const [drops, setDrops] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const openingRef = useRef(false);
  const [webgl, setWebgl] = useState("loading"); // loading | ok | fallback
  const [hits, setHits] = useState(0);
  const [sound, setSound] = useState(true);
  const bgHostRef = useRef(null);
  const sceneHostRef = useRef(null);
  const shakeRef = useRef(null);
  const sceneRef = useRef(NOOP_SCENE);
  const audioRef = useRef(null);
  const soundRef = useRef(true);
  const flowRef = useRef({ phase: "idle", hits: 0, cool: false, mineDone: null, skip: false, m: 0 });
  const unmountedRef = useRef(false);
  soundRef.current = sound;

  // Création de la scène Three.js (import dynamique : three reste dans le chunk de cette page).
  useEffect(() => {
    let cancelled = false;
    let ctrl = null;
    const bgHost = bgHostRef.current, host = sceneHostRef.current;
    const mk = (cls) => { const c = document.createElement("canvas"); c.className = cls; return c; };
    const bgC = mk("cv-bg"), chestC = mk("cv-chest"), pickC = mk("cv-pick"), fxC = mk("cv-fx");
    bgHost.appendChild(bgC);
    host.append(chestC, pickC, fxC);
    const fail = () => { if (!cancelled) { sceneRef.current = NOOP_SCENE; setWebgl("fallback"); } ctrl?.dispose(); ctrl = null; };
    import("@/components/cases/caseScene")
      .then((m) => m.createCaseScene({ chestCanvas: chestC, pickCanvas: pickC, bgCanvas: bgC, fxCanvas: fxC, getChestEl: () => chestC, baseColor: caseColor("rare"), onContextLost: fail }))
      .then((c) => {
        if (cancelled || !c) { c?.dispose(); return; }
        ctrl = c;
        sceneRef.current = c;
        setWebgl("ok");
      })
      .catch(fail);
    return () => {
      cancelled = true;
      sceneRef.current = NOOP_SCENE;
      ctrl?.dispose();
      bgC.remove(); chestC.remove(); pickC.remove(); fxC.remove();
    };
  }, []);

  useEffect(() => () => { unmountedRef.current = true; audioRef.current?.close(); }, []);

  const load = useCallback(async () => {
    const data = unwrap(await base44.functions.invoke("caseOpening", { action: "getState" }));
    if (data.error) throw new Error(data.error);
    setCases(data.cases || []);
    setSelectedId((id) => id ?? data.cases?.[0]?.id ?? null);
  }, []);

  const loadDrops = useCallback(async () => {
    try {
      const me = await base44.auth.me();
      const list = await base44.entities.CaseOpeningHistory.filter({ user_email: me.email }, "-created_date", 12);
      setDrops(list || []);
    } catch {
      setDrops([]);
    }
  }, []);

  useEffect(() => {
    Promise.all([load(), loadDrops()])
      .catch((e) => setError(e.message || "Chargement impossible."))
      .finally(() => setLoading(false));
  }, [load, loadDrops]);

  const selected = cases.find((c) => c.id === selectedId) || null;
  const count = selected?.count || 0;
  const blockReason = getOpenBlockReason(count, isOpening);
  const disabled = !selected || !!blockReason;
  const meta = RARITY_META[selected?.rarity] || RARITY_META.rare;

  // Sélectionner une caisse ne fait jamais autre chose que changer l'aperçu.
  const handleSelect = (c) => {
    if (openingRef.current) return;
    setSelectedId(c.id);
    setReward(null);
    setPhase("idle");
    setError("");
  };

  useEffect(() => {
    sceneRef.current.setCaseColor(caseColor(selected?.rarity));
  }, [selected?.rarity, webgl]);

  const goPhase = (p) => { flowRef.current.phase = p; setPhase(p); sceneRef.current.setPhase(p); };
  const shake = (amp = 6, ms = 320) => {
    const el = shakeRef.current;
    if (!el || reducedMotion() || !el.animate) return;
    el.animate([{ transform: "translate(0,0)" }, { transform: `translate(${-amp}px,${amp / 2}px)` }, { transform: `translate(${amp}px,${-amp / 2}px)` }, { transform: "translate(0,0)" }], { duration: ms });
  };
  const sfx = (name, ...a) => { if (soundRef.current) { audioRef.current ||= createAudio(); audioRef.current[name](...a); } };

  // Un coup de pioche (bouton, clic sur le coffre ou clavier) : seulement pendant la phase « mine ».
  const hit = async () => {
    const f = flowRef.current;
    if (f.phase !== "mine" || f.cool || f.hits >= 5) return;
    f.cool = true;
    const sc = sceneRef.current;
    sc.swing();
    await wait(reducedMotion() ? 0 : 135);
    if (unmountedRef.current) return;
    f.hits += 1;
    setHits(f.hits);
    sc.setHits(f.hits);
    const col = rarColor(Math.round(((f.hits - 1) * f.m) / 4));
    sc.setTint(col);
    sfx("impact", f.hits);
    shake(5 + f.hits);
    sc.burst(24 + f.hits * 6, col);
    await wait(reducedMotion() ? 0 : 200);
    f.cool = false;
    if (f.hits >= 5) f.mineDone?.();
  };
  const skipMining = () => { if (flowRef.current.phase === "mine") flowRef.current.mineDone?.(); };

  useEffect(() => {
    const onKey = (e) => {
      if (flowRef.current.phase !== "mine") return;
      if (e.target.closest?.("button")) return;
      if (e.key === " " || e.key === "Enter" || e.key.length === 1) { e.preventDefault(); hit(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const resetScene = () => {
    const sc = sceneRef.current;
    sc.setTint(null); sc.setOpen(false); sc.setRays(0); sc.setPicked(false); sc.setPick(false); sc.setHits(0);
    flowRef.current = { phase: "idle", hits: 0, cool: false, mineDone: null, skip: false, m: 0 };
    setHits(0);
    setPhase("idle");
    sc.setPhase("idle");
  };

  const handleOpen = async () => {
    if (!selected || openingRef.current || getOpenBlockReason(selected.count, false)) return;
    openingRef.current = true;
    setIsOpening(true);
    setReward(null);
    setError("");
    const sc = sceneRef.current;
    const m = Math.max(0, CASE_RARITIES.indexOf(selected.rarity));
    flowRef.current = { phase: "fall", hits: 0, cool: false, mineDone: null, skip: false, m };
    setHits(0);
    sc.setPicked(true);
    sc.setTint(caseColor(selected.rarity));
    goPhase("fall");
    try {
      // Le serveur vérifie la possession, décrémente et tire : le résultat pilote l'animation.
      const serverCall = base44.functions.invoke("caseOpening", { action: "open", caseId: selected.id });
      serverCall.catch(() => {});
      const el = shakeRef.current;
      const fall = !reducedMotion() && el?.animate
        ? el.animate([{ transform: "translateY(-760px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1, offset: 0.55 }, { transform: "translateY(-40px)", offset: 0.75 }, { transform: "translateY(0)" }], { duration: 950, easing: "ease-in" }).finished
        : Promise.resolve();
      const data = unwrap(await serverCall);
      if (data.error || !data.reward) throw new Error(data.error || "Ouverture impossible.");
      await fall.catch(() => {});
      if (unmountedRef.current) return;
      sfx("thud"); shake(12, 400); sc.wave(rarColor(m)); sc.burst(40, rarColor(m));
      setCases((list) => list.map((c) => (c.id === selected.id ? { ...c, count: data.remaining } : c)));

      goPhase("mine");
      sc.setPick(true);
      await new Promise((resolve) => { flowRef.current.mineDone = resolve; });
      if (unmountedRef.current) return;
      sc.setPick(false);

      // Tension : la teinte parcourt les raretés jusqu'à celle de la caisse, puis la couleur gagnée.
      const win = Math.max(0, CASE_RARITIES.indexOf(data.reward.rarity));
      goPhase("tense");
      const fast = flowRef.current.hits < 5;
      const steps = m + 1, total = reducedMotion() ? 300 : fast ? 900 : 3600;
      for (let i = 0; i < steps; i++) {
        sc.setTint(rarColor(i));
        shake(4 + i * 3, 260);
        sfx("impact", i);
        await wait(total / steps);
        if (unmountedRef.current) return;
      }
      sc.setTint(rarColor(win));
      sc.setOpen(true);
      sc.setRays(1, rarColor(win));
      sc.burst(160, rarColor(win));
      sc.wave(rarColor(win)); sc.wave(rarColor(win), -40);
      sfx("thud");
      goPhase("burst");
      await wait(reducedMotion() ? 0 : 600);
      setReward(data.reward);
      goPhase("reveal");
      sc.setRays(0.6, rarColor(win));
      loadDrops();
      await wait(3500);
      if (unmountedRef.current) return;
      resetScene();
    } catch (e) {
      resetScene();
      setError(e?.response?.data?.error || e.message || "Ouverture impossible.");
      load().catch(() => {});
    } finally {
      openingRef.current = false;
      if (!unmountedRef.current) setIsOpening(false);
    }
  };

  const rMeta = RARITY_META[reward?.rarity] || meta;

  return (
    <div className="mcase-root" data-webgl={webgl}>
      <div className="mcase-bg-host" ref={bgHostRef} aria-hidden="true" />
      {webgl === "fallback" && <video className="mcase-bg" src="/media/cases/bg-loop.mp4" autoPlay loop muted playsInline aria-hidden="true" />}
      <div className="mcase-layout">
        <section className="mcase-panel mcase-boxes" aria-label="Mes caisses">
          <div className="mcase-title">Mes caisses</div>
          <div className="mcase-sub">Sélectionne une caisse pour voir son aperçu.</div>
          {loading ? (
            <p className="mcase-sub">Chargement…</p>
          ) : cases.length === 0 ? (
            <p className="mcase-sub">Aucune caisse disponible.</p>
          ) : (
            <div className="mcase-grid">
              {cases.map((c) => (
                <CaseCard key={c.id} caseType={c} count={c.count} selected={c.id === selectedId} onSelect={handleSelect} />
              ))}
            </div>
          )}
        </section>

        <section className="mcase-stage" aria-label="Ouverture">
          <div className="mcase-scene" data-phase={phase} style={{ "--rc": meta.color }}>
            <div ref={shakeRef} style={{ position: "absolute", inset: 0 }}>
              <div className="mcase-scene-host" ref={sceneHostRef} onClick={hit} />
              {webgl === "fallback" && (
                <div className="mcase-chest-wrap" data-phase={phase === "tense" ? "shake" : phase === "burst" ? "burst" : phase} style={{ "--rc": meta.color, position: "absolute", inset: 0, width: "100%" }}>
                  <div className="mcase-glow" />
                  {selected && <img className="mcase-chest-img" src={caseImage(selected)} alt={selected.name} onClick={hit} />}
                </div>
              )}
            </div>
            {reward && phase === "reveal" && (
              <div className="mcase-reveal" style={{ "--rc": rMeta.color }} role="status">
                {reward.image_url && <img src={reward.image_url} alt="" />}
                <div className="mcase-reveal-name">{reward.name}</div>
                <div className="mcase-reveal-rarity">{rarityLabel(reward.rarity)}</div>
              </div>
            )}
          </div>
          <button
            type="button"
            className="mcase-open-btn"
            disabled={disabled}
            aria-disabled={disabled ? "true" : "false"}
            onClick={handleOpen}
          >
            {isOpening ? "Ouverture en cours..." : "Ouvrir"}
          </button>
          <div className="mcase-actions">
            {phase === "mine" && (
              <>
                <button type="button" className="mcase-hit-btn" onClick={hit}>Frapper la caisse ({hits}/5)</button>
                <button type="button" className="mcase-skip-btn" onClick={skipMining}>Passer à l'ouverture</button>
              </>
            )}
            <button type="button" className="mcase-sound-btn" aria-pressed={sound} onClick={() => setSound((s) => !s)}>
              {sound ? "Son : activé" : "Son : coupé"}
            </button>
          </div>
          <div className="mcase-msg" aria-live="polite">
            {error || blockReason || (selected ? `${selected.name} — ${count} en stock` : "")}
          </div>
        </section>

        <aside className="mcase-panel mcase-rates" aria-label="Taux de drop">
          <div className="mcase-title">Taux de drop</div>
          <div className="mcase-sub">{selected ? `${selected.name} · ${rarityLabel(selected.rarity)}` : "Aucune caisse sélectionnée"}</div>
          <ul className="mcase-rate-list">
            {(selected?.pool || []).map((r) => (
              <li key={r.id} style={{ "--c": (RARITY_META[r.rarity] || RARITY_META.common).color }}>
                <span className="mcase-dot" />
                <span>{r.name}</span>
                <b>{r.percent.toFixed(r.percent < 1 ? 2 : 1)}%</b>
              </li>
            ))}
          </ul>
        </aside>

        <section className="mcase-panel mcase-drops" aria-label="Derniers drops">
          <div className="mcase-title">Derniers drops</div>
          {drops.length === 0 ? (
            <p className="mcase-sub">Aucune ouverture pour le moment.</p>
          ) : (
            <div className="mcase-drop-list">
              {drops.map((d) => (
                <div key={d.id} className="mcase-drop" style={{ "--c": (RARITY_META[d.reward_rarity] || RARITY_META.common).color }}>
                  {d.reward_image && <img src={d.reward_image} alt="" loading="lazy" />}
                  <span>{d.reward_name}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
