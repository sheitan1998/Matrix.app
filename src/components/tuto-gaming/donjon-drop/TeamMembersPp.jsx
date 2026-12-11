import React from "react";

const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));

export default function TeamMembersPp({ members, playersCount, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {members.slice(0, playersCount).map((member, index) => (
        <label key={member.id} className="block">
          <span className="mb-1 block text-[9px] font-semibold text-[#7f735f]">
            Perso {index + 1}
          </span>
          <span className="relative flex items-center">
            <input
              type="number"
              min={0}
              max={400}
              value={member.pp}
              onChange={(event) => onChange(index, clamp(event.target.value, 0, 400))}
              aria-label={`Prospection du personnage ${index + 1}`}
              className="h-8 w-full rounded-md border pl-2 pr-7 text-[10px] font-semibold outline-none [appearance:textfield] focus:border-[#7a5a20] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              style={{
                backgroundColor: "#0f0c07",
                borderColor: "#2a2216",
                color: "#f3ead8",
              }}
            />
            <span className="pointer-events-none absolute right-2 text-[9px] font-semibold text-[#7f735f]">
              PP
            </span>
          </span>
        </label>
      ))}
    </div>
  );
}