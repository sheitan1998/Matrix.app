import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, RotateCcw, Upload } from "lucide-react";
import { uploadOptimizedImage } from "@/lib/imageStorage";
import { validateImageFile } from "@/lib/imageModeration";
import { announcementUpload } from "@/lib/announcementImages";
import { CREATOR_DEFAULT_VISUALS } from "@/lib/creatorDefaults";
import { normalizeAppAssetUrl } from "@/lib/urlUtils";

async function uploadVisual(file, kind) {
  const { file_url } = await uploadOptimizedImage(file, announcementUpload("best-creator", kind));
  if (!file_url) throw new Error("no_url");
  return normalizeAppAssetUrl(file_url) || file_url;
}

function VisualSlot({ label, hint, customUrl, displayUrl, kind, color, onUploaded, onReset }) {
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [broken, setBroken] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    setError("");
    try {
      validateImageFile(file);
    } catch (e) {
      setError(e.message);
      return;
    }
    setLoading(true);
    try {
      const publicUrl = await uploadVisual(file, kind);
      setBroken(false);
      onUploaded(publicUrl);
    } catch {
      // En cas d'échec, le visuel cyberpunk par défaut reprend sa place immédiatement.
      onReset();
      setError("Envoi impossible : le visuel par défaut a été réappliqué.");
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="text-[9px] font-bold uppercase tracking-wider text-white/40">{label}</label>
        {customUrl && (
          <button
            type="button"
            onClick={() => { setError(""); onReset(); }}
            className="flex items-center gap-1 text-[9px] font-bold text-white/40 hover:text-white transition tap-sm"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            Visuel par défaut
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => !loading && inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className="relative w-full h-20 rounded-lg overflow-hidden flex items-center justify-center transition"
        style={{
          background: "rgba(138,79,255,0.05)",
          border: `1px dashed ${color}66`,
        }}
      >
        {displayUrl && !broken ? (
          <>
            <img src={displayUrl} alt={label} onError={() => setBroken(true)} className="absolute inset-0 w-full h-full object-cover" />
            <span
              className="relative z-10 flex items-center gap-1 px-2 py-1 rounded text-[9px] font-black uppercase tracking-wider text-white"
              style={{ background: "rgba(10,5,15,0.7)", border: "1px solid rgba(255,255,255,0.15)" }}
            >
              <Upload className="w-2.5 h-2.5" />
              Changer
            </span>
          </>
        ) : (
          <span className="flex flex-col items-center gap-1 text-white/45">
            <ImagePlus className="w-4 h-4" style={{ color }} />
            <span className="text-[9px] font-bold">{loading ? "Envoi..." : hint}</span>
          </span>
        )}
        {loading && (
          <span className="absolute inset-0 z-20 flex items-center justify-center" style={{ background: "rgba(10,5,15,0.7)" }}>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
          </span>
        )}
      </button>

      {error && <p className="text-[9px] text-amber-400/90 mt-1">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}

export default function CreatorVisualFields({ platform, color, avatarUrl, bannerUrl, onChange, autoFetched = false }) {
  const defaults = CREATOR_DEFAULT_VISUALS[platform] || {};

  return (
    <div className="rounded-lg p-3 space-y-2.5" style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${color}33` }}>
      <div>
        <p className="text-[10px] font-black text-white">Logo & bannière</p>
        <p className="text-[9px] text-white/40 leading-snug">
          {autoFetched
            ? "Récupérés automatiquement depuis la plateforme. Tu peux les remplacer : le changement s'applique aussitôt à ta carte."
            : "L'extraction automatique n'existe pas sur cette plateforme. Ajoute tes images (ou garde les visuels cyberpunk par défaut)."}
        </p>
      </div>

      <VisualSlot
        label="Logo / Avatar"
        hint="Ajouter le logo"
        customUrl={avatarUrl}
        displayUrl={avatarUrl || defaults.avatar_url}
        kind="logos"
        color={color}
        onUploaded={(url) => onChange({ avatar_url: url, banner_url: bannerUrl })}
        onReset={() => onChange({ avatar_url: "", banner_url: bannerUrl })}
      />

      <VisualSlot
        label="Bannière"
        hint="Ajouter la bannière"
        customUrl={bannerUrl}
        displayUrl={bannerUrl || defaults.banner_url}
        kind="banners"
        color={color}
        onUploaded={(url) => onChange({ avatar_url: avatarUrl, banner_url: url })}
        onReset={() => onChange({ avatar_url: avatarUrl, banner_url: "" })}
      />
    </div>
  );
}