import React, { useEffect, useState } from "react";
import { KeyRound, Loader2, Lock } from "lucide-react";
import {
  clearChildScreenDeadline,
  ensureChildScreenDeadline,
  getParentalControl,
  PARENTAL_EVENT,
  verifyParentalPin,
} from "@/lib/parentalControl";

export default function ChildScreenTimeLock({ onQuit }) {
  const [settings, setSettings] = useState(getParentalControl);
  const [remaining, setRemaining] = useState(() => {
    if (!settings.screenTimeEnabled) return 0;
    const deadline = ensureChildScreenDeadline(settings);
    return deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : 0;
  });
  const [ready, setReady] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const sync = () => setSettings(getParentalControl());
    window.addEventListener(PARENTAL_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(PARENTAL_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!settings.screenTimeEnabled) {
      setRemaining(0);
      setReady(true);
      return undefined;
    }

    const deadline = ensureChildScreenDeadline(settings);
    if (!deadline) {
      setRemaining(0);
      setReady(true);
      return undefined;
    }

    const tick = () => setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    tick();
    setReady(true);

    const interval = window.setInterval(tick, 1000);
    const onVisible = () => tick();
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [settings.screenTimeEnabled, settings.screenTimeMinutes]);

  const locked = settings.screenTimeEnabled && ready && remaining <= 0;

  useEffect(() => {
    if (!locked) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);

  useEffect(() => {
    if (!locked) return;
    if (!(document.fullscreenElement || document.webkitFullscreenElement)) return;

    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    try {
      Promise.resolve(exit?.call(document)).catch(() => {});
    } catch {
      // Le navigateur peut refuser de quitter le plein écran.
    }
  }, [locked]);

  if (!locked) return null;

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
    setError("");

    try {
      const valid = await verifyParentalPin(pin);
      if (!valid) {
        setError("Code PIN incorrect. Réessaie.");
        setPin("");
        return;
      }

      clearChildScreenDeadline();
      if (onQuit) onQuit();
      else window.location.reload();
    } catch {
      setError("Impossible de vérifier le code PIN.");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div
      data-theme-modal
      role="dialog"
      aria-modal="true"
      aria-labelledby="child-screen-lock-title"
      className="fixed inset-0 z-[120] flex items-center justify-center p-4"
      style={{ background: "rgba(6,3,14,0.84)", backdropFilter: "blur(10px)" }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-3xl p-6"
        style={{
          background: "#17102B",
          border: "1px solid rgba(168,85,247,0.38)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.65), 0 0 40px rgba(168,85,247,0.18)",
        }}
      >
        <div
          className="mx-auto grid h-16 w-16 place-items-center rounded-2xl"
          style={{ background: "rgba(168,85,247,0.14)", border: "1px solid rgba(168,85,247,0.35)" }}
          aria-hidden="true"
        >
          <Lock className="h-8 w-8" style={{ color: "#E9D5FF" }} />
        </div>

        <h2 id="child-screen-lock-title" className="mt-4 text-center text-xl font-black text-[#FFF6E6]">
          Temps d'écran terminé
        </h2>
        <p className="mt-2 text-center text-xs leading-relaxed text-[#C4B5D8]">
          La session enfant est verrouillée. Demande à un parent d'entrer le code PIN pour déverrouiller et revenir aux profils.
        </p>

        <label htmlFor="child-screen-pin" className="mt-5 block text-[10px] font-black uppercase tracking-[0.16em] text-[#A78BFA]">
          Code PIN parental
        </label>
        <input
          id="child-screen-pin"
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
          aria-describedby={error ? "child-screen-pin-error" : undefined}
        />

        {error && (
          <p id="child-screen-pin-error" role="alert" className="mt-2 text-xs font-bold text-[#FCA5A5]">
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
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <KeyRound className="h-4 w-4" aria-hidden="true" />
          )}
          {verifying ? "Vérification..." : "Déverrouiller"}
        </button>

        <p className="mt-3 text-center text-[10px] leading-relaxed text-[#C4B5D8] opacity-60">
          Le temps d'écran se règle dans Profil → Confidentialité.
        </p>
      </form>
    </div>
  );
}