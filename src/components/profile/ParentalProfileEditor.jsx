import React from "react";
import { Check, Lock, Sparkles } from "lucide-react";
import { PROFILE_AVATARS, PROFILE_COLORS } from "@/lib/parentalControl";

export default function ParentalProfileEditor({ profile, onChange }) {
  const isMain = profile.type === "main";

  return (
    <div
      className="rounded-2xl p-4"
      style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${profile.color}33` }}
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">{profile.avatar}</span>
          <div>
            <p className="text-sm font-bold text-white">
              {isMain ? "Profil principal" : "Profil enfant"}
            </p>
            <p className="text-[10px] text-white/40">
              {isMain ? "Code PIN requis" : "Accès direct à l’espace Enfant"}
            </p>
          </div>
        </div>
        {isMain ? (
          <Lock className="w-4 h-4" style={{ color: profile.color }} aria-hidden="true" />
        ) : (
          <Sparkles className="w-4 h-4" style={{ color: profile.color }} aria-hidden="true" />
        )}
      </div>

      <label className="block">
        <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">Nom du profil</span>
        <input
          value={profile.name}
          onChange={(event) => onChange({ name: event.target.value.slice(0, 24) })}
          maxLength={24}
          placeholder={isMain ? "Principal" : "Enfant"}
          className="mt-1.5 w-full rounded-xl px-3 py-2 text-sm text-white outline-none"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
        />
      </label>

      <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-white/40">Avatar</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {PROFILE_AVATARS.map((avatar) => {
          const selected = avatar === profile.avatar;

          return (
            <button
              key={avatar}
              type="button"
              onClick={() => onChange({ avatar })}
              aria-label={`Choisir l’avatar ${avatar}`}
              aria-pressed={selected}
              className="w-9 h-9 rounded-xl grid place-items-center text-lg transition"
              style={{
                background: selected ? `${profile.color}22` : "rgba(255,255,255,0.04)",
                border: `1px solid ${selected ? profile.color : "rgba(255,255,255,0.08)"}`,
              }}
            >
              {avatar}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-white/40">Couleur</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {PROFILE_COLORS.map((color) => {
          const selected = color === profile.color;

          return (
            <button
              key={color}
              type="button"
              onClick={() => onChange({ color })}
              aria-label={`Choisir la couleur ${color}`}
              aria-pressed={selected}
              className="w-7 h-7 rounded-full grid place-items-center"
              style={{
                background: color,
                border: selected ? "2px solid #ffffff" : "2px solid transparent",
              }}
            >
              {selected && <Check className="w-3.5 h-3.5" style={{ color: "#0f172a" }} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}