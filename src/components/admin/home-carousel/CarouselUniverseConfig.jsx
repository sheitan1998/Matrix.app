import React, { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export default function CarouselUniverseConfig({ config, defaultDuration, onSave, saving }) {
  const [draft, setDraft] = useState({
    autoplay: config?.autoplay !== false,
    duration_seconds: Number(config?.duration_seconds) || defaultDuration,
  });

  useEffect(() => {
    setDraft({
      autoplay: config?.autoplay !== false,
      duration_seconds: Number(config?.duration_seconds) || defaultDuration,
    });
  }, [config?.id, config?.autoplay, config?.duration_seconds, defaultDuration]);

  const handleSave = () => {
    const duration = Math.min(30, Math.max(3, Number(draft.duration_seconds) || defaultDuration));
    onSave({ autoplay: draft.autoplay, duration_seconds: duration });
  };

  return (
    <div className="rounded-2xl border border-white/10 p-4 space-y-4" style={{ background: "rgba(15,10,25,0.6)" }}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-black text-white">Réglages du module</h3>
          <p className="text-[10px] text-white/40">Auto-scroll et durée d'affichage.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-white/50">Auto-scroll</span>
          <Switch
            checked={draft.autoplay}
            onCheckedChange={(checked) => setDraft((prev) => ({ ...prev, autoplay: checked }))}
          />
        </div>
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