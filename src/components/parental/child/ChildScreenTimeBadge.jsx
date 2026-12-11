import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import {
  ensureChildScreenDeadline,
  getParentalControl,
  PARENTAL_EVENT,
} from "@/lib/parentalControl";

function formatRemaining(seconds) {
  const safe = Math.max(0, seconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const rest = safe % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }

  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export default function ChildScreenTimeBadge() {
  const [settings, setSettings] = useState(getParentalControl);
  const [remaining, setRemaining] = useState(() => {
    if (!settings.screenTimeEnabled) return 0;
    const deadline = ensureChildScreenDeadline(settings);
    return deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : 0;
  });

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
      return undefined;
    }

    const deadline = ensureChildScreenDeadline(settings);
    if (!deadline) {
      setRemaining(0);
      return undefined;
    }

    const tick = () => setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    tick();

    const interval = window.setInterval(tick, 1000);
    const onVisible = () => tick();
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [settings.screenTimeEnabled, settings.screenTimeMinutes]);

  if (!settings.screenTimeEnabled) return null;

  const urgent = remaining <= 300;
  const label = formatRemaining(remaining);

  return (
    <span
      role="timer"
      aria-live="off"
      aria-label={`Temps d'écran restant : ${label}`}
      title="Temps d'écran restant"
      className="inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2 text-[11px] font-black tabular-nums"
      style={{
        borderColor: urgent ? "rgba(248,113,113,0.55)" : "rgba(242,184,128,0.35)",
        backgroundColor: urgent ? "rgba(127,29,29,0.35)" : "rgba(22,15,46,0.9)",
        color: urgent ? "#FCA5A5" : "#FFF6E6",
      }}
    >
      <Clock className="h-4 w-4" aria-hidden="true" />
      {label}
    </span>
  );
}