import React, { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { ChevronRight, Flame, RefreshCw, Trophy } from "lucide-react";
import ServerVoteRankRow from "./ServerVoteRankRow";
import ServerVoteLeaderboardModal from "./ServerVoteLeaderboardModal";

const POLL_INTERVAL_MS = 30_000;

function LiveMention() {
  return (
    <div className="flex items-center justify-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-live-pulse" />
      <span className="text-[9px] text-white/30">Mis à jour en direct</span>
    </div>
  );
}

function LeaderboardCard({
  icon: Icon,
  iconColor,
  iconBackground,
  title,
  periodLabel,
  rows,
  loading,
  error,
  onRetry,
  emptyText,
  action,
  footer,
}) {
  return (
    <section
      className="rounded-xl p-4"
      style={{ background: "rgba(18,9,28,0.6)", border: "1px solid rgba(138,79,255,0.15)" }}
    >
      <div className="flex items-center gap-2.5 mb-1">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: iconBackground, border: `1px solid ${iconColor}33` }}
        >
          <Icon className="w-4 h-4" style={{ color: iconColor }} />
        </div>
        <div className="min-w-0">
          <h2 className="text-[11px] font-black uppercase tracking-wider text-white">{title}</h2>
          {periodLabel && <p className="text-[9px] text-white/35 truncate">{periodLabel}</p>}
        </div>
      </div>

      <div className="mt-2">
        {loading ? (
          <div className="space-y-1.5">
            {[0, 1, 2, 3, 4].map((index) => (
              <div key={index} className="h-7 rounded-lg animate-pulse" style={{ background: "rgba(255,255,255,0.04)" }} />
            ))}
          </div>
        ) : error ? (
          <button
            onClick={onRetry}
            className="w-full py-5 text-[10px] text-red-400 flex items-center justify-center gap-1 tap-sm"
          >
            <RefreshCw className="w-3 h-3" /> Classement indisponible — Réessayer
          </button>
        ) : rows.length > 0 ? (
          rows.map((row, index) => (
            <ServerVoteRankRow key={row.rank ?? index} row={row} last={index === rows.length - 1} />
          ))
        ) : (
          <p className="py-5 text-center text-[10px] text-white/30">{emptyText}</p>
        )}
      </div>

      {action && <div className="mt-2">{action}</div>}
      {footer && <div className="mt-2">{footer}</div>}
    </section>
  );
}

export default function VoteLeaderboards({
  targetId,
  functionName = "serverVoteLeaderboard",
  payloadKey = "serverId",
  refreshKey = 0,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showWeekModal, setShowWeekModal] = useState(false);
  const [showMonthModal, setShowMonthModal] = useState(false);

  const load = useCallback(async (silent = false) => {
    if (!targetId) return;
    if (!silent) setLoading(true);
    try {
      const res = await base44.functions.invoke(functionName, { [payloadKey]: targetId });
      setData(res.data || null);
      setError(false);
    } catch {
      setError(true);
    } finally {
      if (!silent) setLoading(false);
    }
  }, [targetId, functionName, payloadKey]);

  useEffect(() => {
    load();
    const timer = setInterval(() => load(true), POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [load, refreshKey]);

  const week = data?.week || {};
  const month = data?.month || {};
  const weekRows = Array.isArray(week.rows) ? week.rows : [];
  const monthRows = Array.isArray(month.rows) ? month.rows : [];
  const weekAll = Array.isArray(data?.week_all) ? data.week_all : [];
  const monthAll = Array.isArray(data?.month_all) ? data.month_all : [];
  const weekTotal = Number(data?.week_total) || weekRows.length;
  const monthTotal = Number(data?.month_total) || monthRows.length;

  return (
    <>
      <div className="flex flex-col gap-4">
        <LeaderboardCard
          icon={Trophy}
          iconColor="#fbbf24"
          iconBackground="rgba(251,191,36,0.12)"
          title="Top votants semaine"
          periodLabel={week.label}
          rows={weekRows}
          loading={loading}
          error={error && !data}
          onRetry={() => load(false)}
          emptyText="Aucun vote cette semaine"
          action={weekRows.length > 0 ? (
            <button
              onClick={() => setShowWeekModal(true)}
              className="w-full h-8 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition tap-sm"
              style={{ background: "rgba(138,79,255,0.1)", color: "#a855f7", border: "1px solid rgba(138,79,255,0.2)" }}
            >
              Voir tout le classement <ChevronRight className="w-3 h-3" />
            </button>
          ) : null}
          footer={<LiveMention />}
        />

        <LeaderboardCard
          icon={Flame}
          iconColor="#fb923c"
          iconBackground="rgba(251,146,60,0.12)"
          title="Top votants mensuel"
          periodLabel={month.label}
          rows={monthRows}
          loading={loading}
          error={error && !data}
          onRetry={() => load(false)}
          emptyText="Aucun vote ce mois"
          action={monthRows.length > 0 ? (
            <button
              onClick={() => setShowMonthModal(true)}
              className="w-full h-8 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition tap-sm"
              style={{ background: "rgba(138,79,255,0.1)", color: "#a855f7", border: "1px solid rgba(138,79,255,0.2)" }}
            >
              Voir tout le classement <ChevronRight className="w-3 h-3" />
            </button>
          ) : null}
          footer={<LiveMention />}
        />
      </div>

      <ServerVoteLeaderboardModal
        open={showWeekModal}
        onClose={() => setShowWeekModal(false)}
        rows={weekAll}
        periodLabel={week.label}
        total={weekTotal}
        title="Top votants — Semaine"
        emptyText="Aucun vote cette semaine"
      />
      <ServerVoteLeaderboardModal
        open={showMonthModal}
        onClose={() => setShowMonthModal(false)}
        rows={monthAll}
        periodLabel={month.label}
        total={monthTotal}
        title="Top votants — Mois"
        emptyText="Aucun vote ce mois"
      />
    </>
  );
}