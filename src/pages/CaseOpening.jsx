import React, { useState, useEffect, useCallback, useRef } from "react";
import { base44 } from "@/api/base44Client";
import CaseCard, { caseImage } from "@/components/cases/CaseCard";
import { RARITY_META, rarityLabel, getOpenBlockReason } from "@/lib/caseLogic";
import "@/components/cases/cases.css";

const unwrap = (res) => res?.data || res || {};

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

  const handleOpen = async () => {
    if (!selected || openingRef.current || getOpenBlockReason(selected.count, false)) return;
    openingRef.current = true;
    setIsOpening(true);
    setReward(null);
    setError("");
    setPhase("shake");
    try {
      const [res] = await Promise.all([
        base44.functions.invoke("caseOpening", { action: "open", caseId: selected.id }),
        new Promise((r) => setTimeout(r, 1800)),
      ]);
      const data = unwrap(res);
      if (data.error || !data.reward) throw new Error(data.error || "Ouverture impossible.");
      setPhase("burst");
      await new Promise((r) => setTimeout(r, 600));
      setReward(data.reward);
      setPhase("reveal");
      setCases((list) => list.map((c) => (c.id === selected.id ? { ...c, count: data.remaining } : c)));
      loadDrops();
    } catch (e) {
      setPhase("idle");
      setError(e?.response?.data?.error || e.message || "Ouverture impossible.");
      load().catch(() => {});
    } finally {
      openingRef.current = false;
      setIsOpening(false);
    }
  };

  const rMeta = RARITY_META[reward?.rarity] || meta;

  return (
    <div className="mcase-root">
      <video className="mcase-bg" src="/media/cases/bg-loop.mp4" autoPlay loop muted playsInline aria-hidden="true" />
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
          <div className="mcase-chest-wrap" data-phase={phase} style={{ "--rc": meta.color }}>
            <div className="mcase-glow" />
            {selected && <img className="mcase-chest-img" src={caseImage(selected)} alt={selected.name} />}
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
