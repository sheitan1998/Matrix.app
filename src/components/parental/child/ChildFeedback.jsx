import React from "react";
import { Check, Heart } from "lucide-react";

export default function ChildFeedback({ tone = "good", children }) {
  const good = tone === "good";
  return (
    <p
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-black ${
        good
          ? "child-pop border-[#86EFAC]/60 bg-[#DCFCE7] text-[#166534]"
          : "border-[#FDE68A]/70 bg-[#FEF3C7] text-[#92400E]"
      }`}
    >
      {good ? <Check className="h-4 w-4" aria-hidden="true" /> : <Heart className="h-4 w-4" aria-hidden="true" />}
      {children}
    </p>
  );
}