import React from "react";
import { Info } from "lucide-react";

export default function ChildVideoParentNote() {
  return (
    <p className="mt-4 flex items-start gap-1.5 text-[10px] leading-relaxed text-[#F8F1E5]/45">
      <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
      <span>
        Lecture via un lecteur YouTube intégré. Des publicités gérées par la plateforme source peuvent parfois apparaître, en particulier sur les berceuses.
      </span>
    </p>
  );
}