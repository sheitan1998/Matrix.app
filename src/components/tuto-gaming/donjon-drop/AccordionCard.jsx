import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function AccordionCard({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      className="rounded-xl border"
      style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <h2 className="text-[13px] font-bold text-[#f5efe3]">{title}</h2>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#a89b86] transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </section>
  );
}