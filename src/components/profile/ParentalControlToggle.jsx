import React, { useEffect, useState } from "react";
import { KeyRound, Loader2, Shield } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import {
  getParentalControl,
  PARENTAL_EVENT,
  removeParentalPin,
  setParentalPin,
  verifyParentalPin,
} from "@/lib/parentalControl";

function PinInput({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <input
        type="password"
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, "").slice(0, 4))}
        className="mt-1.5 w-full rounded-xl border px-3 py-2.5 text-center text-lg font-black tracking-[0.4em] text-foreground outline-none"
        style={{
          background: "hsl(var(--foreground) / 0.04)",
          borderColor: "rgba(168,85,247,0.3)",
        }}
      />
    </label>
  );
}

export default function ParentalControlToggle() {
  const [settings, setSettings] = useState(getParentalControl);
  const [mode, setMode] = useState(null);
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [busy, setBusy] = useState(false);

  const enabled = Boolean(settings.pinHash);

  useEffect(() => {
    const sync = () => setSettings(getParentalControl());
    window.addEventListener(PARENTAL_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PARENTAL_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const open = (next) => {
    if (next === enabled) return;
    setMode(next ? "enable" : "disable");
    setPin("");
    setConfirmPin("");
  };

  const close = () => {
    setMode(null);
    setPin("");
    setConfirmPin("");
  };

  const submit = async () => {
    if (pin.length !== 4) {
      toast.error("Le code PIN doit contenir 4 chiffres");
      return;
    }

    setBusy(true);
    try {
      if (mode === "enable") {
        if (pin !== confirmPin) {
          toast.error("Les deux codes PIN ne correspondent pas");
          return;
        }

        const saved = await setParentalPin(pin);
        if (!saved) {
          toast.error("Impossible d'activer le contrôle parental");
          return;
        }

        toast.success("Contrôle parental activé");
      } else {
        const valid = await verifyParentalPin(pin);
        if (!valid) {
          toast.error("Code PIN incorrect");
          return;
        }

        const removed = removeParentalPin();
        if (!removed) {
          toast.error("Impossible de désactiver le contrôle parental");
          return;
        }

        toast.success("Contrôle parental désactivé");
      }

      setSettings(getParentalControl());
      close();
    } finally {
      setBusy(false);
    }
  };

  const canSubmit =
    pin.length === 4 && (mode !== "enable" || confirmPin.length === 4) && !busy;

  return (
    <section
      className="rounded-2xl border p-4"
      style={{
        background: "hsl(var(--foreground) / 0.03)",
        borderColor: "hsl(var(--border))",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
            style={{
              background: "rgba(168,85,247,0.15)",
              border: "1px solid rgba(168,85,247,0.35)",
            }}
          >
            <Shield className="h-4 w-4" style={{ color: "#a855f7" }} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Contrôle parental</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              Protège le profil principal avec un code PIN. Le profil enfant s'ouvre sans code.
            </p>
            <p
              className="mt-1 text-[10px] font-semibold"
              style={{ color: enabled ? "#22c55e" : "hsl(var(--muted-foreground))" }}
            >
              {enabled ? "Activé sur cet appareil" : "Inactif"}
            </p>
          </div>
        </div>
        <Switch
          checked={enabled}
          onCheckedChange={open}
          aria-label="Activer ou désactiver le contrôle parental"
        />
      </div>

      {mode && (
        <div
          className="mt-3 space-y-3 rounded-xl border p-3"
          style={{
            background: "hsl(var(--foreground) / 0.04)",
            borderColor: "hsl(var(--border))",
          }}
        >
          {mode === "enable" ? (
            <>
              <PinInput label="Nouveau code PIN" value={pin} onChange={setPin} />
              <PinInput
                label="Confirmer le code PIN"
                value={confirmPin}
                onChange={setConfirmPin}
              />
            </>
          ) : (
            <PinInput label="Code PIN actuel" value={pin} onChange={setPin} />
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={submit}
              disabled={!canSubmit}
              className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
            >
              {busy ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {mode === "enable" ? "Activer" : "Désactiver"}
            </button>
            <button
              type="button"
              onClick={close}
              disabled={busy}
              className="rounded-xl border px-3.5 py-2.5 text-xs font-bold text-muted-foreground disabled:opacity-50"
              style={{ borderColor: "hsl(var(--border))" }}
            >
              Annuler
            </button>
          </div>
        </div>
      )}
    </section>
  );
}