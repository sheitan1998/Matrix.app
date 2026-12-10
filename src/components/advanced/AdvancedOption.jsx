import React from "react";

export default function AdvancedOption({ icon: Icon, title, description, children }) {
  return (
    <section
      className="rounded-2xl border p-4"
      style={{ background: "hsl(var(--foreground) / 0.03)", borderColor: "hsl(var(--border))" }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
          style={{ background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.35)" }}
        >
          <Icon className="h-4 w-4" style={{ color: "#a855f7" }} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{description}</p>
          <div className="mt-3">{children}</div>
        </div>
      </div>
    </section>
  );
}