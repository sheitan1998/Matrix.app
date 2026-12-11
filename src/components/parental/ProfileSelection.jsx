import React, { useState } from "react";
import { ArrowRight, KeyRound, Loader2, Lock, Shield, Sparkles, X } from "lucide-react";
import { verifyParentalPin } from "@/lib/parentalControl";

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
      data-theme-modal
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden px-4 py-10"
      style={{
        background:
          "radial-gradient(circle at 12% 8%, rgba(168,85,247,0.32) 0%, rgba(22,15,46,0) 42%), radial-gradient(circle at 88% 85%, rgba(34,197,94,0.18) 0%, rgba(11,6,24,0) 45%), linear-gradient(160deg, #2A1050 0%, #160F2E 48%, #0B0618 100%)",
        color: "#F8F1E5",
      }}
    >
      <div className="relative w-full max-w-3xl">
        <div className="text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em]"
            style={{ background: "rgba(168,85,247,0.14)", border: "1px solid rgba(168,85,247,0.35)", color: "#E9D5FF" }}
          >
            <Shield className="w-3.5 h-3.5" aria-hidden="true" />
            Contrôle parental actif
          </span>
          <h1 className="mt-5 text-3xl font-black text-[#FFF6E6] sm:text-4xl">
            Qui utilise MATRIX ?
          </h1>
          <p className="mt-2 text-sm text-[#C4B5D8]">
            Choisis un profil pour continuer. Le profil principal demande un code PIN.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {profiles.map((profile) => {
            const isMain = profile.type === "main";

            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => (isMain ? openPin(profile) : onSelect(profile))}
                className="rounded-3xl p-5 text-left transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  background: "rgba(23,15,43,0.82)",
                  border: `1px solid ${profile.color}55`,
                  boxShadow: `0 18px 45px rgba(0,0,0,0.35), 0 0 28px ${profile.color}22`,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="grid h-16 w-16 place-items-center rounded-2xl text-4xl"
                    style={{ background: `${profile.color}22`, border: `1px solid ${profile.color}66` }}
                    aria-hidden="true"
                  >
                    {profile.avatar}
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wider"
                    style={{
                      background: isMain ? "rgba(168,85,247,0.16)" : "rgba(34,197,94,0.14)",
                      color: isMain ? "#D8B4FE" : "#86EFAC",
                      border: `1px solid ${isMain ? "rgba(168,85,247,0.35)" : "rgba(34,197,94,0.35)"}`,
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
                <h2 className="mt-5 text-2xl font-black text-[#FFF6E6]">{profile.name}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#C4B5D8]">
                  {isMain
                    ? "Profil principal : accès à tout l’univers MATRIX."
                    : "Espace Enfant & Éducation : activités par âge et par matière."}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-black" style={{ color: profile.color }}>
                  {isMain ? "Entrer le code PIN" : "Ouvrir l’espace enfant"}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[11px] text-[#A78BFA]/80">
          Configure les profils et le code PIN dans Profil → Confidentialité.
        </p>
      </div>

      {pinTarget && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          style={{ background: "rgba(6,3,14,0.78)", backdropFilter: "blur(10px)" }}
          onClick={closePin}
        >
          <form
            onSubmit={handleSubmit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="parental-pin-title"
            className="w-full max-w-sm rounded-3xl p-5"
            style={{
              background: "#17102B",
              border: "1px solid rgba(168,85,247,0.35)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(168,85,247,0.16)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="grid h-11 w-11 place-items-center rounded-2xl text-2xl"
                  style={{ background: `${pinTarget.color}22`, border: `1px solid ${pinTarget.color}66` }}
                  aria-hidden="true"
                >
                  {pinTarget.avatar}
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.16em]" style={{ color: pinTarget.color }}>
                    Profil principal
                  </p>
                  <h2 id="parental-pin-title" className="text-lg font-black text-[#FFF6E6]">
                    {pinTarget.name}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={closePin}
                aria-label="Fermer"
                className="grid h-9 w-9 place-items-center rounded-xl"
                style={{ background: "rgba(255,255,255,0.06)", color: "#C4B5D8" }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-xs text-[#C4B5D8]">
              Entre le code PIN à 4 chiffres pour accéder au profil principal.
            </p>

            <label htmlFor="parental-pin" className="mt-4 block text-[10px] font-black uppercase tracking-[0.16em] text-[#A78BFA]">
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
              className="mt-1.5 w-full rounded-2xl px-4 py-3 text-center text-2xl font-black tracking-[0.5em] outline-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${error ? "#fca5a5" : "rgba(168,85,247,0.35)"}`,
                color: "#FFF6E6",
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "parental-pin-error" : undefined}
            />

            {error && (
              <p id="parental-pin-error" role="alert" className="mt-2 text-xs font-bold text-[#FCA5A5]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={verifying || pin.length !== 4}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-black text-white disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
            >
              {verifying ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <KeyRound className="w-4 h-4" aria-hidden="true" />
              )}
              {verifying ? "Vérification..." : "Entrer"}
            </button>
            <button type="button" onClick={closePin} className="mt-2 w-full rounded-2xl py-2.5 text-xs font-bold text-[#C4B5D8]">
              Retour aux profils
            </button>
          </form>
        </div>
      )}
    </div>
  );
}