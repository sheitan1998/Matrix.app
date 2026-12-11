import React from "react";

const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));

export default function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
  suffix,
  icon: Icon,
  note,
}) {
  const handleChange = (event) => {
    const raw = event.target.value;
    if (raw === "") {
      onChange(min);
      return;
    }
    onChange(clamp(raw, min, max));
  };

  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold text-[#d8c9b0]">{label}</span>
      <span className="relative flex items-center">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#7f735f]"
            aria-hidden="true"
          />
        )}
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          className={`h-9 w-full rounded-md border text-[11px] font-semibold outline-none transition-colors [appearance:textfield] focus:border-[#7a5a20] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
            Icon ? "pl-8" : "pl-3"
          } ${suffix ? "pr-9" : "pr-3"}`}
          style={{
            backgroundColor: "#0f0c07",
            borderColor: "#2a2216",
            color: "#f3ead8",
          }}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-2.5 text-[10px] font-semibold text-[#7f735f]">
            {suffix}
          </span>
        )}
      </span>
      {note && <span className="mt-1 block text-[9px] leading-relaxed text-[#7f735f]">{note}</span>}
    </label>
  );
}