import React from "react";
import { Minus, Plus, Trash2, User, Users } from "lucide-react";
import { LEVEL_BRACKETS } from "@/lib/dungeonsDropData";

const clampRuns = (value) => Math.max(1, Math.min(9999, Math.floor(Number(value) || 1)));
const clampPp = (value) => Math.max(0, Math.min(9999, Math.floor(Number(value) || 0)));
const clampBonus = (value) => Math.max(0, Math.min(1000, Number(value) || 0));

export default function DropSimulationControls({
  bracket,
  onBracketChange,
  mode,
  onModeChange,
  runs,
  onRunsChange,
  bonus,
  onBonusChange,
  members = [],
  onMembersChange,
  teamProspection,
}) {
  const firstMember = members[0] || { id: "member-1", pp: 100 };

  const updateMember = (id, value) => {
    onMembersChange(
      members.map((member) =>
        member.id === id ? { ...member, pp: clampPp(value) } : member
      )
    );
  };

  const addMember = () => {
    if (members.length >= 8) return;
    onMembersChange([
      ...members,
      { id: `member-${members.length + 1}-${Date.now()}`, pp: 100 },
    ]);
  };

  const removeMember = (id) => {
    if (members.length <= 1) return;
    onMembersChange(members.filter((member) => member.id !== id));
  };

  return (
    <section className="rounded-2xl border border-border bg-card/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-primary">
            Paramètres
          </p>
          <h2 className="text-lg font-black">Simulation de drop</h2>
        </div>
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Tranche de niveau"
        >
          {LEVEL_BRACKETS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onBracketChange(item.id)}
              aria-pressed={bracket === item.id}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-black transition ${
                bracket === item.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
            Mode
          </span>
          <div className="mt-1 inline-flex w-full rounded-xl border border-border bg-secondary/40 p-1">
            <button
              type="button"
              onClick={() => onModeChange("solo")}
              aria-pressed={mode === "solo"}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold transition ${
                mode === "solo"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <User className="h-3.5 w-3.5" /> Solo
            </button>
            <button
              type="button"
              onClick={() => onModeChange("team")}
              aria-pressed={mode === "team"}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold transition ${
                mode === "team"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Users className="h-3.5 w-3.5" /> Équipe
            </button>
          </div>
        </div>

        <label className="block">
          <span className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
            Nombre de runs
          </span>
          <div className="mt-1 flex items-center gap-1 rounded-xl border border-border bg-background/60 p-1">
            <button
              type="button"
              onClick={() => onRunsChange(clampRuns(Number(runs) - 1))}
              aria-label="Diminuer le nombre de runs"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-secondary text-muted-foreground transition hover:text-foreground"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <input
              type="number"
              min={1}
              inputMode="numeric"
              value={runs}
              onChange={(event) => onRunsChange(event.target.value)}
              onBlur={() => onRunsChange(clampRuns(runs))}
              aria-label="Nombre de runs"
              className="min-w-0 flex-1 bg-transparent text-center text-sm font-black outline-none"
            />
            <button
              type="button"
              onClick={() => onRunsChange(clampRuns(Number(runs) + 1))}
              aria-label="Augmenter le nombre de runs"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-secondary text-muted-foreground transition hover:text-foreground"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </label>

        <label className="block">
          <span className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
            Bonus de drop
          </span>
          <div className="mt-1 flex items-center rounded-xl border border-border bg-background/60 px-2">
            <input
              type="number"
              min={0}
              step={0.5}
              value={bonus}
              onChange={(event) => onBonusChange(event.target.value)}
              onBlur={() => onBonusChange(clampBonus(bonus))}
              aria-label="Bonus de drop en pourcentage"
              className="w-full min-w-0 bg-transparent py-2 text-sm font-black outline-none"
            />
            <span className="text-xs text-muted-foreground">%</span>
          </div>
        </label>

        {mode === "solo" ? (
          <label className="block">
            <span className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
              Prospection (PP)
            </span>
            <div className="mt-1 flex items-center rounded-xl border border-border bg-background/60 px-2">
              <input
                type="number"
                min={0}
                value={firstMember.pp}
                onChange={(event) => updateMember(firstMember.id, event.target.value)}
                aria-label="Prospection du personnage"
                className="w-full min-w-0 bg-transparent py-2 text-sm font-black outline-none"
              />
              <span className="text-xs text-muted-foreground">PP</span>
            </div>
            <span className="mt-1 block text-[10px] text-muted-foreground">
              PP du personnage
            </span>
          </label>
        ) : (
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-2">
            <span className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
              Prospection d'équipe
            </span>
            <p className="mt-0.5 text-xl font-black text-primary">{teamProspection} PP</p>
            <p className="text-[10px] text-muted-foreground">Somme des PP des membres</p>
          </div>
        )}
      </div>

      {mode === "team" && (
        <div className="mt-3 rounded-xl border border-border/70 bg-secondary/20 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-black">Membres de l'équipe</p>
              <p className="text-[10px] text-muted-foreground">
                {members.length} / 8 · PP totale {teamProspection}
              </p>
            </div>
            <button
              type="button"
              onClick={addMember}
              disabled={members.length >= 8}
              className="inline-flex items-center gap-1 rounded-lg border border-primary/30 bg-primary/10 px-2.5 py-1.5 text-[11px] font-bold text-primary transition hover:bg-primary/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" /> Ajouter un membre
            </button>
          </div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {members.map((member, index) => (
              <div
                key={member.id}
                className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/50 p-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold text-muted-foreground">
                    Membre {index + 1}
                  </p>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min={0}
                      value={member.pp}
                      onChange={(event) => updateMember(member.id, event.target.value)}
                      aria-label={`PP du membre ${index + 1}`}
                      className="w-full min-w-0 bg-transparent text-sm font-black outline-none"
                    />
                    <span className="text-[10px] text-muted-foreground">PP</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeMember(member.id)}
                  disabled={members.length <= 1}
                  aria-label={`Retirer le membre ${index + 1}`}
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-border text-muted-foreground transition hover:border-destructive/40 hover:text-destructive disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}