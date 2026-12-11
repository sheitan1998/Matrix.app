import React, { useEffect, useState } from "react";
import { Clock, KeyRound, Save, Shield, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import {
  getParentalControl,
  PARENTAL_EVENT,
  removeParentalPin,
  saveProfiles,
  saveScreenTime,
  setParentalPin,
  verifyParentalPin,
} from "@/lib/parentalControl";
import ParentalProfileEditor from "@/components/profile/ParentalProfileEditor";

function PinField({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">{label}</span>
      <input
        type="password"
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, "").slice(0, 4))}
        className="mt-1.5 w-full rounded-xl px-3 py-2.5 text-center text-lg font-black tracking-[0.4em] text-white outline-none"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(168,85,247,0.3)" }}
      />
    </label>
  );
}

export default function ParentalControlPanel() {
  const [settings, setSettings] = useState(getParentalControl);
  const [profiles, setProfiles] = useState(() => getParentalControl().profiles);
  const [screenTimeDraft, setScreenTimeDraft] = useState(() =>
    String(getParentalControl().screenTimeMinutes)
  );
  const [mode, setMode] = useState(null);
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [savingProfiles, setSavingProfiles] = useState(false);

  const configured = Boolean(settings.pinHash);

  const refresh = () => {
    const next = getParentalControl();
    setSettings(next);
    setProfiles(next.profiles);
    setScreenTimeDraft(String(next.screenTimeMinutes));
  };

  useEffect(() => {
    const sync = () => {
      const next = getParentalControl();
      setSettings(next);
      setProfiles(next.profiles);
      setScreenTimeDraft(String(next.screenTimeMinutes));
    };
    window.addEventListener(PARENTAL_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PARENTAL_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const resetForm = () => {
    setCurrentPin("");
    setNewPin("");
    setConfirmPin("");
    setMode(null);
  };

  const openMode = (nextMode) => {
    setMode(nextMode);
    setCurrentPin("");
    setNewPin("");
    setConfirmPin("");
  };

  const handleSavePin = async () => {
    if (newPin.length !== 4) {
      toast.error("Le code PIN doit contenir 4 chiffres");
      return;
    }

    if (newPin !== confirmPin) {
      toast.error("Les deux codes PIN ne correspondent pas");
      return;
    }

    setBusy(true);
    try {
      if (mode === "change") {
        const currentValid = await verifyParentalPin(currentPin);
        if (!currentValid) {
          toast.error("Code PIN actuel incorrect");
          return;
        }
      }

      const profilesSaved = saveProfiles(profiles);
      if (!profilesSaved) {
        toast.error("Impossible d’enregistrer les profils");
        return;
      }

      const saved = await setParentalPin(newPin);
      if (!saved) {
        toast.error("Impossible d’enregistrer le code PIN");
        return;
      }

      toast.success(mode === "change" ? "Code PIN modifié" : "Contrôle parental activé");
      refresh();
      resetForm();
    } finally {
      setBusy(false);
    }
  };

  const handleRemovePin = async () => {
    setBusy(true);
    try {
      const valid = await verifyParentalPin(currentPin);
      if (!valid) {
        toast.error("Code PIN incorrect");
        return;
      }

      const removed = removeParentalPin();
      if (!removed) {
        toast.error("Impossible de supprimer le code PIN");
        return;
      }

      toast.success("Contrôle parental désactivé");
      refresh();
      resetForm();
    } finally {
      setBusy(false);
    }
  };

  const updateProfile = (id, patch) => {
    setProfiles((previous) =>
      previous.map((profile) => (profile.id === id ? { ...profile, ...patch } : profile))
    );
  };

  const handleSaveProfiles = () => {
    setSavingProfiles(true);
    const saved = saveProfiles(profiles);
    setSavingProfiles(false);

    if (!saved) {
      toast.error("Impossible d’enregistrer les profils");
      return;
    }

    toast.success("Profils enregistrés");
    refresh();
  };

  const handleScreenTimeToggle = (next) => {
    const draftMinutes = Number(screenTimeDraft);
    const minutes =
      Number.isFinite(draftMinutes) && draftMinutes >= 1 && draftMinutes <= 720
        ? Math.round(draftMinutes)
        : settings.screenTimeMinutes;

    const saved = saveScreenTime({ enabled: next, minutes });
    if (!saved) {
      toast.error("Impossible d’enregistrer le temps d’écran");
      return;
    }

    toast.success(next ? "Temps d’écran activé" : "Temps d’écran désactivé");
    refresh();
  };

  const handleScreenTimeMinutesCommit = () => {
    const value = Number(screenTimeDraft);
    if (!Number.isFinite(value) || value < 1 || value > 720) {
      toast.error("Choisis une durée entre 1 et 720 minutes");
      setScreenTimeDraft(String(settings.screenTimeMinutes));
      return;
    }

    const minutes = Math.round(value);
    if (minutes === settings.screenTimeMinutes) {
      setScreenTimeDraft(String(minutes));
      return;
    }

    const saved = saveScreenTime({ enabled: settings.screenTimeEnabled, minutes });
    if (!saved) {
      toast.error("Impossible d’enregistrer la durée");
      return;
    }

    toast.success(`Temps d’écran réglé sur ${minutes} min`);
    refresh();
  };

  return (
    <div
      className="p-4 rounded-2xl"
      style={{ background: "rgba(15,10,25,0.6)", border: "1px solid rgba(168,85,247,0.15)" }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div
            className="w-9 h-9 rounded-xl grid place-items-center shrink-0"
            style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.25)" }}
          >
            <Shield className="w-4 h-4" style={{ color: "#a855f7" }} aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Contrôle parental</h3>
            <p className="text-[11px] text-white/45 mt-0.5">
              Protège le profil principal avec un code PIN. Le profil enfant s’ouvre sans code.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            className="text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-full"
            style={{
              background: configured ? "rgba(34,197,94,0.12)" : "rgba(255,255,255,0.06)",
              color: configured ? "#4ade80" : "rgba(255,255,255,0.4)",
              border: `1px solid ${configured ? "rgba(34,197,94,0.25)" : "rgba(255,255,255,0.1)"}`,
            }}
          >
            {configured ? "Activé" : "Inactif"}
          </span>
          <Switch
            checked={configured}
            onCheckedChange={(next) => openMode(next ? "set" : "remove")}
            aria-label="Activer ou désactiver le contrôle parental"
          />
        </div>
      </div>

      {!mode && (
        <div className="flex flex-wrap gap-2">
          {!configured ? (
            <button
              type="button"
              onClick={() => openMode("set")}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold text-white"
              style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
            >
              <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
              Configurer un code PIN
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openMode("change")}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
              >
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                Modifier le code
              </button>
              <button
                type="button"
                onClick={() => openMode("remove")}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold"
                style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#fca5a5" }}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Supprimer
              </button>
            </>
          )}
        </div>
      )}

      {mode && (
        <div
          className="mt-3 rounded-xl p-3 space-y-3"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          {mode === "remove" ? (
            <>
              <PinField label="Code PIN actuel" value={currentPin} onChange={setCurrentPin} />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleRemovePin}
                  disabled={busy || currentPin.length !== 4}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold disabled:opacity-50"
                  style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)", color: "#fca5a5" }}
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {busy ? "Suppression..." : "Supprimer le code PIN"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={busy}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-white/60"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  Annuler
                </button>
              </div>
            </>
          ) : (
            <>
              {mode === "change" && (
                <PinField label="Code PIN actuel" value={currentPin} onChange={setCurrentPin} />
              )}
              <PinField label="Nouveau code PIN" value={newPin} onChange={setNewPin} />
              <PinField label="Confirmer le code PIN" value={confirmPin} onChange={setConfirmPin} />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSavePin}
                  disabled={busy || newPin.length !== 4 || confirmPin.length !== 4}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold text-white disabled:opacity-50"
                  style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  {busy ? "Enregistrement..." : "Enregistrer"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={busy}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-white/60"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  Annuler
                </button>
              </div>
            </>
          )}
        </div>
      )}

      <div className="mt-4 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-xl grid place-items-center shrink-0"
              style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.25)" }}
            >
              <Clock className="w-4 h-4" style={{ color: "#a855f7" }} aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Temps d’écran</h4>
              <p className="mt-1 text-[11px] leading-relaxed text-white/40">
                Limite la durée de la session enfant. À zéro, le code PIN parental est demandé pour déverrouiller.
              </p>
            </div>
          </div>
          <Switch
            checked={settings.screenTimeEnabled}
            onCheckedChange={handleScreenTimeToggle}
            aria-label="Activer ou désactiver le temps d’écran"
          />
        </div>

        {settings.screenTimeEnabled && (
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <label className="block">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                Durée de la session
              </span>
              <div
                className="mt-1.5 flex items-center gap-2 rounded-xl px-3 py-2"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(168,85,247,0.3)" }}
              >
                <input
                  type="number"
                  min="1"
                  max="720"
                  inputMode="numeric"
                  value={screenTimeDraft}
                  onChange={(event) => setScreenTimeDraft(event.target.value)}
                  onBlur={handleScreenTimeMinutesCommit}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      event.currentTarget.blur();
                    }
                  }}
                  className="w-16 bg-transparent text-lg font-black text-white outline-none"
                  aria-label="Durée du temps d’écran en minutes"
                />
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">minutes</span>
              </div>
            </label>
            <p className="pb-2 text-[10px] text-white/35">Entre 1 et 720 minutes. Enregistré automatiquement.</p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-2 mb-2">
          <Users className="w-4 h-4" style={{ color: "#a855f7" }} aria-hidden="true" />
          <h4 className="text-xs font-bold text-white">Profils au démarrage</h4>
        </div>
        <p className="text-[11px] text-white/40 mb-3">
          Personnalise le nom et l’apparence des profils affichés quand le contrôle parental est actif.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {profiles.map((profile) => (
            <ParentalProfileEditor
              key={profile.id}
              profile={profile}
              onChange={(patch) => updateProfile(profile.id, patch)}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleSaveProfiles}
          disabled={savingProfiles}
          className="mt-3 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold text-white disabled:opacity-50"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <Save className="w-3.5 h-3.5" aria-hidden="true" />
          {savingProfiles ? "Enregistrement..." : "Enregistrer les profils"}
        </button>
      </div>

      <p className="text-[10px] text-white/30 mt-3">
        Ces réglages sont enregistrés sur cet appareil et s’appliquent au site comme à l’application.
      </p>
    </div>
  );
}