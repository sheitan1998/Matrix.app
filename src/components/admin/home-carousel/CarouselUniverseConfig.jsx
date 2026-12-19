import React, { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export default function CarouselUniverseConfig({ config, defaultDuration, defaultHideText = false, onSave, saving }) {
  const [draft, setDraft] = useState({
    autoplay: config?.autoplay !== false,
    duration_seconds: Number(config?.duration_seconds) || defaultDuration,
    hide_text: config?.hide_text ?? defaultHideText,
  });

  useEffect(() => {
    setDraft({
      autoplay: config?.autoplay !== false,
      duration_seconds: Number(config?.duration_seconds) || defaultDuration,
      hide_text: config?.hide_text ?? defaultHideText,
    });
  }, [config?.id, config?.autoplay, config?.duration_seconds, config?.hide_text, defaultDuration, defaultHideText]);

  const handleSave = () => {
    const duration = Math.min(30, Math.max(3, Number(draft.duration_seconds) || defaultDuration));
    onSave({
      autoplay: draft.autoplay,
      duration_seconds: duration,
      hide_text: Boolean(draft.hide_text),
    });
  };

  return (
    <div className="rounded-2xl border border-white/10 p-4 space-y-4" style={{ background: "rgba(15,10,25,0.6)" }}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-black text-white">Réglages du module</h3>
          <p className="text-[10px] text-white/40">Auto-scroll, durée d'affichage et texte visible.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-white/50">Auto-scroll</span>
          <Switch
            checked={draft.autoplay}
            onCheckedChange={(checked) => setDraft((prev) => ({ ...prev, autoplay: checked }))}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 px-3 py-2.5" style={{ background: "rgba(255,255,255,0.03)" }}>
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-white">Masquer texte visible (image seule)</p>
          <p className="text-[10px] text-white/40 leading-relaxed">
            Le lien et son aria-label restent actifs. Le titre principal de la page reste visible pour le SEO.
          </p>
        </div>
        <Switch
          checked={Boolean(draft.hide_text)}
          onCheckedChange={(checked) => setDraft((prev) => ({ ...prev, hide_text: checked }))}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-end">
        <div>
          <label className="text-[10px] font-bold text-white/50 mb-1 block">Durée d'affichage (secondes)</label>
          <input
            type="number"
            min="3"
            max="30"
            value={draft.duration_seconds}
            onChange={(event) => setDraft((prev) => ({ ...prev, duration_seconds: event.target.value }))}
            className="w-full px-3 py-2 rounded-lg text-xs bg-white/5 border border-white/10 text-white"
          />
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-black text-white disabled:opacity-50"
          style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)" }}
        >
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
          Enregistrer
        </button>
      </div>
    </div>
  );
}