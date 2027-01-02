import React, { useState, useEffect, useCallback, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { CASE_RARITIES, RARITY_META, rarityLabel, validateWeights, computeRates, getCasePool } from "@/lib/caseLogic";

const box = "rounded-2xl border border-white/10 p-4";
const boxStyle = { background: "rgba(15,10,25,0.6)" };
const input = "bg-black/40 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white w-full";
const btn = "px-3 py-1.5 rounded-lg text-xs font-bold bg-white/10 text-white hover:bg-white/20 disabled:opacity-40";

const EMPTY_REWARD = { name: "", description: "", rarity: "common", image_url: "", reward_type: "item", reward_value: 0, weight: 10, is_active: true };
const EMPTY_CASE = { name: "", description: "", rarity: "rare", image_url: "", price_trix: 0, sort_order: 0, is_active: true };

function RaritySelect({ value, onChange }) {
  return (
    <select className={input} value={value} onChange={(e) => onChange(e.target.value)}>
      {CASE_RARITIES.map((r) => <option key={r} value={r}>{rarityLabel(r)}</option>)}
    </select>
  );
}

export default function CaseManager() {
  const [cases, setCases] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [rewardForm, setRewardForm] = useState(EMPTY_REWARD);
  const [caseForm, setCaseForm] = useState(EMPTY_CASE);
  const [editingReward, setEditingReward] = useState(null);
  const [editingCase, setEditingCase] = useState(null);
  const [grant, setGrant] = useState({ email: "", caseId: "", amount: 1 });
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const [c, r] = await Promise.all([
      base44.entities.CaseType.list("sort_order", 200),
      base44.entities.CaseReward.list("-created_date", 1000),
    ]);
    setCases(c || []);
    setRewards(r || []);
  }, []);
  useEffect(() => { load().catch((e) => setMsg(e.message)); }, [load]);

  const run = async (fn, ok) => {
    try { await fn(); setMsg(ok || "Enregistré."); await load(); } catch (e) { setMsg(e?.response?.data?.error || e.message || "Erreur."); }
  };

  const saveReward = () => {
    const v = validateWeights([rewardForm.weight]);
    if (!rewardForm.name.trim()) return setMsg("Nom requis.");
    if (!CASE_RARITIES.includes(rewardForm.rarity)) return setMsg("Rareté invalide.");
    if (!v.valid && Number(rewardForm.weight) !== 0) return setMsg(v.error);
    const data = { ...rewardForm, name: rewardForm.name.trim(), weight: Number(rewardForm.weight), reward_value: Number(rewardForm.reward_value) || 0 };
    run(async () => {
      if (editingReward) await base44.entities.CaseReward.update(editingReward, data);
      else await base44.entities.CaseReward.create(data);
      setRewardForm(EMPTY_REWARD); setEditingReward(null);
    });
  };

  const saveCase = () => {
    if (!caseForm.name.trim()) return setMsg("Nom requis.");
    const data = { ...caseForm, name: caseForm.name.trim(), price_trix: Number(caseForm.price_trix) || 0, sort_order: Number(caseForm.sort_order) || 0 };
    run(async () => {
      if (editingCase) await base44.entities.CaseType.update(editingCase, data);
      else await base44.entities.CaseType.create(data);
      setCaseForm(EMPTY_CASE); setEditingCase(null);
    });
  };

  const byRarity = useMemo(() => CASE_RARITIES.map((r) => ({ rarity: r, items: rewards.filter((x) => x.rarity === r) })), [rewards]);

  const normalize = () => run(async () => {
    const active = rewards.filter((r) => r.is_active !== false && Number(r.weight) > 0);
    const total = active.reduce((s, r) => s + Number(r.weight), 0);
    if (total <= 0) throw new Error("Aucun taux à normaliser.");
    await Promise.all(active.map((r) => base44.entities.CaseReward.update(r.id, { weight: Math.round((Number(r.weight) / total) * 10000) / 100 })));
  }, "Taux normalisés à 100.");

  const activeTotal = validateWeights(rewards.filter((r) => r.is_active !== false).map((r) => r.weight));

  return (
    <div className="space-y-4">
      <div className={box} style={boxStyle}>
        <h3 className="text-sm font-black text-white uppercase">Caisses & Récompenses</h3>
        <p className="text-[10px] text-white/40">
          Une récompense rejoint immédiatement le pool des caisses de sa rareté (et supérieures). Les taux sont des poids relatifs, affichés en pourcentage.
        </p>
        {msg && <p className="text-xs text-amber-300 mt-2" role="status">{msg}</p>}
      </div>

      <div className={box} style={boxStyle}>
        <h4 className="text-xs font-bold text-white mb-2">Caisses</h4>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          <input className={input} placeholder="Nom" value={caseForm.name} onChange={(e) => setCaseForm({ ...caseForm, name: e.target.value })} />
          <RaritySelect value={caseForm.rarity} onChange={(rarity) => setCaseForm({ ...caseForm, rarity })} />
          <input className={input} placeholder="Image (URL)" value={caseForm.image_url} onChange={(e) => setCaseForm({ ...caseForm, image_url: e.target.value })} />
          <input className={input} type="number" min="0" placeholder="Prix Trix" value={caseForm.price_trix} onChange={(e) => setCaseForm({ ...caseForm, price_trix: e.target.value })} />
          <input className={input} type="number" placeholder="Ordre" value={caseForm.sort_order} onChange={(e) => setCaseForm({ ...caseForm, sort_order: e.target.value })} />
          <button className={btn} onClick={saveCase}>{editingCase ? "Mettre à jour" : "Ajouter"}</button>
        </div>
        <ul className="mt-3 space-y-1">
          {cases.map((c) => (
            <li key={c.id} className="flex items-center gap-2 text-xs text-white/80">
              <span className="font-bold" style={{ color: RARITY_META[c.rarity]?.color }}>{c.name}</span>
              <span className="text-white/40">{rarityLabel(c.rarity)}</span>
              <span className="ml-auto flex gap-1">
                <button className={btn} onClick={() => run(() => base44.entities.CaseType.update(c.id, { is_active: c.is_active === false }))}>{c.is_active === false ? "Activer" : "Désactiver"}</button>
                <button className={btn} onClick={() => { setEditingCase(c.id); setCaseForm({ ...EMPTY_CASE, ...c }); }}>Éditer</button>
                <button className={btn} onClick={() => window.confirm("Supprimer cette caisse ?") && run(() => base44.entities.CaseType.delete(c.id), "Supprimée.")}>Supprimer</button>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className={box} style={boxStyle}>
        <h4 className="text-xs font-bold text-white mb-2">{editingReward ? "Modifier la récompense" : "Nouvelle récompense"}</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <input className={input} placeholder="Nom" value={rewardForm.name} onChange={(e) => setRewardForm({ ...rewardForm, name: e.target.value })} />
          <RaritySelect value={rewardForm.rarity} onChange={(rarity) => setRewardForm({ ...rewardForm, rarity })} />
          <select className={input} value={rewardForm.reward_type} onChange={(e) => setRewardForm({ ...rewardForm, reward_type: e.target.value })}>
            <option value="item">Objet</option>
            <option value="trix">Trix</option>
          </select>
          <input className={input} type="number" min="0" placeholder="Valeur (Trix)" value={rewardForm.reward_value} onChange={(e) => setRewardForm({ ...rewardForm, reward_value: e.target.value })} />
          <input className={input} placeholder="Image (URL)" value={rewardForm.image_url} onChange={(e) => setRewardForm({ ...rewardForm, image_url: e.target.value })} />
          <input className={input} placeholder="Description" value={rewardForm.description} onChange={(e) => setRewardForm({ ...rewardForm, description: e.target.value })} />
          <input className={input} type="number" min="0" step="0.01" placeholder="Taux (poids)" value={rewardForm.weight} onChange={(e) => setRewardForm({ ...rewardForm, weight: e.target.value })} />
          <div className="flex gap-2">
            <button className={btn} onClick={saveReward}>{editingReward ? "Mettre à jour" : "Ajouter"}</button>
            {editingReward && <button className={btn} onClick={() => { setEditingReward(null); setRewardForm(EMPTY_REWARD); }}>Annuler</button>}
          </div>
        </div>
      </div>

      <div className={box} style={boxStyle}>
        <div className="flex items-center gap-2 mb-2">
          <h4 className="text-xs font-bold text-white">Pools par rareté</h4>
          <span className={`text-[11px] ${activeTotal.valid ? "text-emerald-400" : "text-red-400"}`}>
            Total des poids actifs : {activeTotal.total.toFixed(2)} {activeTotal.valid ? "" : `— ${activeTotal.error}`}
          </span>
          <button className={`${btn} ml-auto`} onClick={normalize}>Normaliser à 100</button>
        </div>
        {byRarity.map(({ rarity, items }) => (
          <div key={rarity} className="mb-3">
            <div className="text-xs font-black uppercase" style={{ color: RARITY_META[rarity].color }}>{rarityLabel(rarity)} ({items.length})</div>
            <ul className="space-y-1 mt-1">
              {items.map((r) => (
                <li key={r.id} className={`flex items-center gap-2 text-xs ${r.is_active === false ? "text-white/30" : "text-white/80"}`}>
                  <span>{r.name}</span>
                  <span className="text-white/40">{r.reward_type === "trix" ? `${r.reward_value} Trix` : "Objet"} · poids {r.weight}</span>
                  <span className="ml-auto flex gap-1">
                    <button className={btn} onClick={() => run(() => base44.entities.CaseReward.update(r.id, { is_active: r.is_active === false }))}>{r.is_active === false ? "Activer" : "Désactiver"}</button>
                    <button className={btn} onClick={() => { setEditingReward(r.id); setRewardForm({ ...EMPTY_REWARD, ...r }); }}>Éditer</button>
                    <button className={btn} onClick={() => window.confirm("Supprimer cette récompense ?") && run(() => base44.entities.CaseReward.delete(r.id), "Supprimée.")}>Supprimer</button>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {cases.length > 0 && (
          <div className="mt-3 border-t border-white/10 pt-2">
            <div className="text-[11px] text-white/50 mb-1">Taux effectifs par caisse</div>
            {cases.map((c) => (
              <div key={c.id} className="text-[11px] text-white/70">
                <b style={{ color: RARITY_META[c.rarity]?.color }}>{c.name}</b> :{" "}
                {computeRates(getCasePool(c.rarity, rewards.map((r) => ({ ...r, weight: Number(r.weight) })))).map((r) => `${r.name} ${r.percent.toFixed(1)}%`).join(" · ") || "pool vide"}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={box} style={boxStyle}>
        <h4 className="text-xs font-bold text-white mb-2">Donner des caisses</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <input className={input} placeholder="Email utilisateur" value={grant.email} onChange={(e) => setGrant({ ...grant, email: e.target.value })} />
          <select className={input} value={grant.caseId} onChange={(e) => setGrant({ ...grant, caseId: e.target.value })}>
            <option value="">Caisse…</option>
            {cases.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input className={input} type="number" min="1" max="1000" value={grant.amount} onChange={(e) => setGrant({ ...grant, amount: e.target.value })} />
          <button
            className={btn}
            disabled={!grant.email || !grant.caseId}
            onClick={() => run(async () => {
              const res = await base44.functions.invoke("caseOpening", { action: "grant", ...grant, amount: Number(grant.amount) });
              const d = res?.data || res;
              if (d?.error) throw new Error(d.error);
            }, "Caisses ajoutées.")}
          >Donner</button>
        </div>
      </div>
    </div>
  );
}
