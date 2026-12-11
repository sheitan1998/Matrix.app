import React from "react";

export default function ToggleSwitch({ checked, onCheckedChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onCheckedChange(!checked)}
      className="relative h-[18px] w-[34px] shrink-0 rounded-full border transition-colors"
      style={{
        backgroundColor: checked ? "#e8a020" : "#2a2216",
        borderColor: checked ? "#e8a020" : "#3a2e1c",
      }}
    >
      <span
        className={`absolute top-[1px] h-3.5 w-3.5 rounded-full transition-transform ${
          checked ? "translate-x-[17px] bg-[#1a1206]" : "translate-x-[1px] bg-[#8d806c]"
        }`}
      />
    </button>
  );
}