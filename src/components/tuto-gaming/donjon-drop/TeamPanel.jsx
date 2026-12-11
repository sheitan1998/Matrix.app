import React from "react";
import { Clock } from "lucide-react";
import NumberField from "@/components/tuto-gaming/donjon-drop/NumberField";
import TeamMembersPp from "@/components/tuto-gaming/donjon-drop/TeamMembersPp";
import ToggleSwitch from "@/components/tuto-gaming/donjon-drop/ToggleSwitch";

const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));
const sectionClass = "border-t pt-4";
const sectionStyle = { borderColor: "#241d12" };

export default function TeamPanel({ settings, effectivePp, onChange }) {
  const update = (patch) => onChange({ ...settings, ...patch });
  const updateMember = (index, value) => {
    const members = settings.members.map((member, currentIndex) =>
      currentIndex === index ? { ...member, pp: clamp(value, 0, 400) } : member
    );
    update({ members });
  };

  return (
    <aside
      className="rounded-xl border p-4 lg:sticky lg:top-4 lg:self-start"
      style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
    >
      <h2 className="text-[13px] font-bold text-[#f5efe3]">Ta team</h2>
      <p className="mt-0.5 text-[9px] leading-relaxed text-[#7f735f]">
        Règles gardées quand tu changes de donjon.
      </p>

      <div className="mt-4 space-y-4">
        <div>
          <p className="mb-1.5 text-[11px] font-semibold text-[#d8c9b0]">Joueurs</p>
          <div className="grid grid-cols-8 gap-1">
            {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => {
              const active = settings.playersCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => update({ playersCount: count })}
                  aria-pressed={active}
                  className={`h-7 rounded-md border text-[10px] font-bold transition-colors ${
                    active
                      ? "border-[#e8a020] bg-[#e8a020] text-[#1a1206]"
                      : "border-[#2a2216] bg-[#0f0c07] text-[#a89b86] hover:border-[#4a3a1a]"
                  }`}
                >
                  {count}
                </button>
              );
            })}
          </div>
        </div>

        <div className={sectionClass} style={sectionStyle}>
          <p className="mb-1.5 text-[11px] font-semibold text-[#d8c9b0]">Prospection</p>

          {settings.perCharacterPpEnabled ? (
            <TeamMembersPp
              members={settings.members}
              playersCount={settings.playersCount}
              onChange={updateMember}
            />
          ) : (
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={400}
                step={5}
                value={settings.prospecting}
                onChange={(event) =>
                  update({ prospecting: clamp(event.target.value, 0, 400) })
                }
                aria-label="Prospection"
                className="h-1.5 min-w-0 flex-1 cursor-pointer accent-[#e8a020]"
              />
              <span className="relative flex w-[64px] shrink-0 items-center">
                <input
                  type="number"
                  min={0}
                  max={400}
                  step={5}
                  value={settings.prospecting}
                  onChange={(event) =>
                    update({ prospecting: clamp(event.target.value, 0, 400) })
                  }
                  aria-label="Valeur de prospection"
                  className="h-8 w-full rounded-md border pl-2 pr-7 text-center text-[10px] font-bold outline-none [appearance:textfield] focus:border-[#7a5a20] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  style={{
                    backgroundColor: "#0f0c07",
                    borderColor: "#2a2216",
                    color: "#f3ead8",
                  }}
                />
                <span className="pointer-events-none absolute right-1.5 text-[9px] font-semibold text-[#7f735f]">
                  PP
                </span>
              </span>
            </div>
          )}

          <div className="mt-2 flex items-center gap-2">
            <ToggleSwitch
              checked={settings.perCharacterPpEnabled}
              onCheckedChange={(checked) => update({ perCharacterPpEnabled: checked })}
              label="Une prospection par perso"
            />
            <span className="text-[10px] text-[#d8c9b0]">Une prospection par perso</span>
          </div>
          <p className="mt-1 text-[9px] leading-relaxed text-[#7f735f]">
            Chaque perso a sa PP : la moyenne de la team est utilisée pour le calcul.
          </p>
          {settings.perCharacterPpEnabled && (
            <p className="mt-1 text-[9px] text-[#7f735f]">
              PP moyen :{" "}
              <span className="font-bold text-[#d8b45a]">{effectivePp} PP</span>
            </p>
          )}
        </div>

        <div className={sectionClass} style={sectionStyle}>
          <p className="mb-1.5 text-[11px] font-semibold text-[#d8c9b0]">
            Nombre de runs
          </p>
          <div
            className="grid grid-cols-[32px_1fr_32px] overflow-hidden rounded-md border"
            style={{ borderColor: "#2a2216" }}
          >
            <button
              type="button"
              onClick={() => update({ runs: Math.max(1, settings.runs - 1) })}
              aria-label="Retirer un run"
              className="h-9 bg-[#0f0c07] text-[15px] font-bold text-[#d8c9b0] transition-colors hover:bg-[#1b1409]"
            >
              −
            </button>
            <input
              type="number"
              min={1}
              max={999}
              value={settings.runs}
              onChange={(event) => update({ runs: clamp(event.target.value, 1, 999) })}
              aria-label="Nombre de runs"
              className="h-9 w-full border-x bg-[#0f0c07] text-center text-[11px] font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              style={{ borderColor: "#2a2216", color: "#f3ead8" }}
            />
            <button
              type="button"
              onClick={() => update({ runs: Math.min(999, settings.runs + 1) })}
              aria-label="Ajouter un run"
              className="h-9 bg-[#0f0c07] text-[15px] font-bold text-[#d8c9b0] transition-colors hover:bg-[#1b1409]"
            >
              +
            </button>
          </div>
        </div>

        <div className={sectionClass} style={sectionStyle}>
          <NumberField
            label="Durée d'un donjon"
            value={settings.durationMinutes}
            onChange={(value) => update({ durationMinutes: value })}
            min={0}
            max={999}
            suffix="min"
            icon={Clock}
            note="Facultatif, en minutes : estime les temps par heure. Mémorisée pour ce donjon."
          />
        </div>

        <div className={sectionClass} style={sectionStyle}>
          <NumberField
            label="Anomalie temporelle"
            value={settings.anomalyPercent}
            onChange={(value) => update({ anomalyPercent: value })}
            min={0}
            max={120}
            suffix="%"
            note="Bonus de l'anomalie, de 0 à 120 %."
          />
        </div>

        <div className={sectionClass} style={sectionStyle}>
          <NumberField
            label="Bonus de challenge"
            value={settings.challengePercent}
            onChange={(value) => update({ challengePercent: value })}
            min={0}
            max={100}
            suffix="%"
            note="En %, appliqué après la prospection."
          />
        </div>

        <div className={sectionClass} style={sectionStyle}>
          <div className="flex items-center gap-2">
            <ToggleSwitch
              checked={settings.ankamaShieldBonus}
              onCheckedChange={(checked) => update({ ankamaShieldBonus: checked })}
              label="Bonus Ankama Shield"
            />
            <span className="text-[10px] font-semibold text-[#d8c9b0]">
              Bonus Ankama Shield
            </span>
          </div>
          <p className="mt-1 text-[9px] leading-relaxed text-[#7f735f]">
            +5 % au multiplicateur de prospection.
          </p>
        </div>
      </div>
    </aside>
  );
}