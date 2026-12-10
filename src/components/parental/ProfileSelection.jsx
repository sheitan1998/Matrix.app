import React, { useState } from "react";
import { ArrowRight, KeyRound, Loader2, Lock, Shield, Sparkles, X } from "lucide-react";
import { getAccentTextColor, verifyParentalPin } from "@/lib/parentalControl";

export default function ProfileSelection({ profiles, onSelect }) {
  const [pinTarget, setPinTarget] = useState(null);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(false);

  const openPin = (profile) => {
    setPinTarget(profile);
    setPin("");
    setError("");
  };

  const closePin = () => {
    setPinTarget(null);
    setPin("");
    setError("");
  };

  const handlePinChange = (value) => {
    setPin(value.replace(/\D/g, "").slice(0, 4));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (pin.length !== 4) {
      setError("Entre les 4 chiffres du code PIN.");
      return;
    }

    setVerifying(true);
    try {
      const valid = await verifyParentalPin(pin);
      if (!valid) {
        setError("Code PIN incorrect. Réessaie.");
        setPin("");
        return;
      }

      const profile = pinTarget;
      closePin();
      onSelect(profile);
    } catch {
      setError("Impossible de vérifier le code PIN.");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10"
      style={{
        background: "radial-gradient(circle at 15% 10%, #ede9fe 0%, #f8fafc 45%, #ecfdf5 100%)",
        color: "#0f172a",
      }}
    >
      <div className="w-full max-w-3xl">
        <div className="text-center">
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.18em]"
            style={{ background: "#FFFFFF", border: "1px solid #e2e8f0", color: "#7c3aed" }}
          >
            <Shield className="w-3.5 h-3.5" aria-hidden="true" />
            Contrôle parental actif
          </span>
          <h1 className="mt-5 text-3xl sm:text-4xl font-black" style={{ color: "#0f172a" }}>
            Qui utilise MATRIX ?
          </h1>
          <p className="mt-2 text-sm" style={{ color: "#64748b" }}>
            Choisis un profil pour continuer. Le profil principal demande un code PIN.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {profiles.map((profile) => {
            const isMain = profile.type === "main";
            const accentText = getAccentTextColor(profile.color);

            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => (isMain ? openPin(profile) : onSelect(profile))}
                className="text-left rounded-3xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${profile.color}33`,
                  boxShadow: "0 18px 45px rgba(15,23,42,0.08)",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-16 h-16 rounded-2xl grid place-items-center text-4xl"
                    style={{ background: `${profile.color}1f`, border: `1px solid ${profile.color}55` }}
                    aria-hidden="true"
                  >
                    {profile.avatar}
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider"
                    style={{
                      background: isMain ? "#f5f3ff" : "#ecfdf5",
                      color: isMain ? "#7c3aed" : "#15803d",
                      border: `1px solid ${isMain ? "#ddd6fe" : "#bbf7d0"}`,
                    }}
                  >
                    {isMain ? (
                      <Lock className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                    )}
                    {isMain ? "Code PIN" : "Accès direct"}
                  </span>
                </div>
                <h2 className="mt-5 text-2xl font-black" style={{ color: "#0f172a" }}>
                  {profile.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: "#64748b" }}>
                  {isMain
                    ? "Profil principal : accès à tout l’univers MATRIX."
                    : "Espace Enfant & Éducation : activités par âge et par matière."}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-black" style={{ color: accentText }}>
                  {isMain ? "Entrer le code PIN" : "Ouvrir l’espace enfant"}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[11px]" style={{ color: "#94a3b8" }}>
          Configure les profils et le code PIN dans Profil → Confidentialité.
        </p>
      </div>

      {pinTarget && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          style={{ background: "rgba(15,23,42,0.5)" }}
          onClick={closePin}
        >
          <form
            onSubmit={handleSubmit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="parental-pin-title"
            className="w-full max-w-sm rounded-3xl p-5"
            style={{
              background: "#FFFFFF",
              border: "1px solid #e2e8f0",
              boxShadow: "0 30px 80px rgba(15,23,42,0.25)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-2xl grid place-items-center text-2xl"
                  style={{ background: `${pinTarget.color}1f`, border: `1px solid ${pinTarget.color}55` }}
                  aria-hidden="true"
                >
                  {pinTarget.avatar}
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.16em]" style={{ color: getAccentTextColor(pinTarget.color) }}>
                    Profil principal
                  </p>
                  <h2 id="parental-pin-title" className="text-lg font-black" style={{ color: "#0f172a" }}>
                    {pinTarget.name}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={closePin}
                aria-label="Fermer"
                className="w-9 h-9 rounded-xl grid place-items-center"
                style={{ background: "#f1f5f9", color: "#475569" }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-xs" style={{ color: "#64748b" }}>
              Entre le code PIN à 4 chiffres pour accéder au profil principal.
            </p>

            <label htmlFor="parental-pin" className="mt-4 block text-[10px] font-black uppercase tracking-[0.16em]" style={{ color: "#94a3b8" }}>
              Code PIN
            </label>
            <input
              id="parental-pin"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              value={pin}
              onChange={(event) => handlePinChange(event.target.value)}
              autoFocus
              className="mt-1.5 w-full rounded-2xl px-4 py-3 text-center text-2xl font-black tracking-[0.5em]"
              style={{
                background: "#f8fafc",
                border: `1px solid ${error ? "#fca5a5" : "#cbd5e1"}`,
                color: "#0f172a",
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "parental-pin-error" : undefined}
            />

            {error && (
              <p id="parental-pin-error" role="alert" className="mt-2 text-xs font-bold" style={{ color: "#dc2626" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={verifying || pin.length !== 4}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-black disabled:opacity-50"
              style={{ background: pinTarget.color, color: "#0f172a" }}
            >
              {verifying ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <KeyRound className="w-4 h-4" aria-hidden="true" />
              )}
              {verifying ? "Vérification..." : "Entrer"}
            </button>
            <button type="button" onClick={closePin} className="mt-2 w-full py-2.5 rounded-2xl text-xs font-bold" style={{ color: "#64748b" }}>
              Retour aux profils
            </button>
          </form>
        </div>
      )}
    </div>
  );
}