import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Loader2, Save, Trash2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { isVideoMedia, mediaStyle } from "@/lib/homeCarousel";

const POSITION_PRESETS = [
  { label: "Haut", x: 50, y: 0 },
  { label: "Centre", x: 50, y: 50 },
  { label: "Bas", x: 50, y: 100 },
  { label: "Gauche", x: 0, y: 50 },
  { label: "Droite", x: 100, y: 50 },
];

export default function CarouselMediaCard({
  media,
  index,
  total,
  previewAspect,
  onUpdate,
  onDelete,
  onMove,
}) {
  const [draft, setDraft] = useState(media);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setDraft(media);
  }, [media]);

  const patch = (partial) => setDraft((prev) => ({ ...prev, ...partial }));
  const video = isVideoMedia(draft);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(media.id, {
        active: Boolean(draft.active),
        position_x: Number(draft.position_x ?? 50),
        position_y: Number(draft.position_y ?? 50),
        fit: ["cover", "contain", "fill"].includes(draft.fit) ? draft.fit : video ? "fill" : "cover",
        zoom: Number(draft.zoom ?? 100),
        ken_burns: Boolean(draft.ken_burns),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (checked) => {
    setSaving(true);
    try {
      const ok = await onUpdate(media.id, { active: checked });
      if (ok !== false) patch({ active: checked });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(media.id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 overflow-hidden" style={{ background: "rgba(15,10,25,0.65)" }}>
      <div className="relative bg-black overflow-hidden" style={{ aspectRatio: previewAspect || "16 / 9" }}>
        {video ? (
          <video
            src={draft.url}
            muted
            loop
            playsInline
            controls
            preload="metadata"
            style={mediaStyle(draft)}
            className="h-full w-full"
          />
        ) : (
          <div className={`absolute inset-0 ${draft.ken_burns ? "carousel-ken-burns" : ""}`}>
            <img src={draft.url} alt="" loading="lazy" style={mediaStyle(draft)} className="h-full w-full" />
          </div>
        )}
        <div className="absolute top-2 left-2 flex gap-1.5">
          <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide bg-black/65 text-white">
            {video ? "Vidéo" : "Image"}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide ${
              draft.active ? "bg-emerald-500/20 text-emerald-300" : "bg-white/10 text-white/50"
            }`}
          >
            {draft.active ? "Actif" : "Masqué"}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-black text-white truncate">
              Média {index + 1}
              <span className="text-white/30 font-normal"> / {total}</span>
            </p>
            <p className="text-[10px] text-white/35 truncate">{draft.url}</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onMove(index, -1)}
              disabled={index === 0}
              className="w-7 h-7 rounded flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 disabled:opacity-20"
              title="Monter"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onMove(index, 1)}
              disabled={index === total - 1}
              className="w-7 h-7 rounded flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 disabled:opacity-20"
              title="Descendre"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="w-7 h-7 rounded flex items-center justify-center text-white/30 hover:text-red-400 hover:bg-red-500/10 disabled:opacity-40"
              title="Supprimer"
            >
              {deleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold text-white/50">Afficher ce média</span>
          <Switch checked={Boolean(draft.active)} onCheckedChange={handleToggle} disabled={saving} />
        </div>

        <div>
          <label className="text-[10px] font-bold text-white/50 mb-1.5 block">Cadrage</label>
          <div className="flex flex-wrap gap-1.5">
            {POSITION_PRESETS.map((preset) => {
              const selected =
                Number(draft.position_x ?? 50) === preset.x && Number(draft.position_y ?? 50) === preset.y;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => patch({ position_x: preset.x, position_y: preset.y })}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition ${
                    selected
                      ? "text-white border-purple-400/60 bg-purple-500/20"
                      : "text-white/50 border-white/10 hover:bg-white/5"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-bold text-white/50 mb-1 block">
              Position X : {Number(draft.position_x ?? 50)}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={Number(draft.position_x ?? 50)}
              onChange={(event) => patch({ position_x: Number(event.target.value) })}
              className="w-full"
              style={{ accentColor: "#a855f7" }}
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-white/50 mb-1 block">
              Position Y : {Number(draft.position_y ?? 50)}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={Number(draft.position_y ?? 50)}
              onChange={(event) => patch({ position_y: Number(event.target.value) })}
              className="w-full"
              style={{ accentColor: "#a855f7" }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-bold text-white/50 mb-1 block">Ajustement</label>
            <select
              value={["cover", "contain", "fill"].includes(draft.fit) ? draft.fit : video ? "fill" : "cover"}
              onChange={(event) => patch({ fit: event.target.value })}
              className="w-full px-2.5 py-2 rounded-lg text-xs bg-white/5 border border-white/10 text-white"
            >
              <option value="fill">object-fill (Étirer / Plein cadre sans coupe)</option>
              <option value="cover">object-cover (Remplir en coupant les bords)</option>
              <option value="contain">object-contain (Tout visible avec bandes)</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-white/50 mb-1 block">
              Zoom : {Number(draft.zoom ?? 100)}%
            </label>
            <input
              type="range"
              min="100"
              max="180"
              step="5"
              value={Number(draft.zoom ?? 100)}
              onChange={(event) => patch({ zoom: Number(event.target.value) })}
              className="w-full"
              style={{ accentColor: "#a855f7" }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          {video ? (
            <span className="text-[10px] text-white/30">Ken Burns réservé aux images fixes</span>
          ) : (
            <label className="flex items-center gap-2 text-[10px] font-bold text-white/50">
              <input
                type="checkbox"
                checked={Boolean(draft.ken_burns)}
                onChange={(event) => patch({ ken_burns: event.target.checked })}
                style={{ accentColor: "#a855f7" }}
              />
              Effet Ken Burns
            </label>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-black text-white disabled:opacity-50"
            style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)" }}
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}