import React, { useEffect, useState } from "react";
import { Activity, RefreshCw } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function SessionStatsPanel() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hideBots, setHideBots] = useState(true);

  const load = async () => {
    setLoading(true);
    setError(false);
    try {
      const rows = await base44.entities.AnalyticsSession.list("-created_date", 200);
      setSessions(Array.isArray(rows) ? rows : []);
    } catch {
      setSessions([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const botCount = sessions.filter((session) => session.is_bot).length;
  const visible = hideBots ? sessions.filter((session) => !session.is_bot) : sessions;

  return (
    <div
      className="rounded-2xl p-4"
      style={{ background: "rgba(15,10,25,0.6)", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4" style={{ color: "#a855f7" }} />
          <div>
            <h3 className="text-sm font-black text-white">Sessions</h3>
            <p className="text-[10px] text-white/40">
              {visible.length} affichée(s) · {botCount} bot(s)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="hide-bots" className="text-[10px] text-white/50">
            Masquer les bots
          </Label>
          <Switch id="hide-bots" checked={hideBots} onCheckedChange={setHideBots} />
        </div>
      </div>

      {loading ? (
        <p className="text-xs text-white/40 py-4">Chargement…</p>
      ) : error ? (
        <p className="text-xs text-white/40 py-4">Impossible de charger les sessions.</p>
      ) : visible.length === 0 ? (
        <p className="text-xs text-white/40 py-4">Aucune session enregistrée.</p>
      ) : (
        <div className="space-y-1 max-h-72 overflow-y-auto scrollbar-thin">
          {visible.map((session) => (
            <div
              key={session.id}
              className="flex items-center gap-2 px-2 py-1.5 rounded-lg"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <span className="text-[10px] font-mono text-white/70 truncate flex-1">
                {session.path || "/"}
              </span>
              {session.is_bot && (
                <span
                  className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded"
                  style={{ background: "rgba(239,68,68,0.12)", color: "#f87171" }}
                >
                  Bot
                </span>
              )}
              <span className="text-[9px] text-white/30 shrink-0">
                {session.created_date
                  ? new Date(session.created_date).toLocaleString("fr-FR", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })
                  : ""}
              </span>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={load}
        className="mt-3 text-[10px] font-bold text-white/40 hover:text-white/70 tap-sm inline-flex items-center gap-1"
      >
        <RefreshCw className="w-3 h-3" /> Rafraîchir
      </button>
    </div>
  );
}