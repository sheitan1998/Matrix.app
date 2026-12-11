import React from "react";
import AccordionCard from "@/components/tuto-gaming/donjon-drop/AccordionCard";
import { DATA_NOTE } from "@/lib/dungeonVisuals";

export default function CalculationNote() {
  return (
    <AccordionCard title="Comment c'est calculé">
      <div className="space-y-2 text-[10px] leading-relaxed text-[#a89b86]">
        <p>
          <strong className="text-[#f5efe3]">Formule :</strong> Taux final = Taux de base ×
          multiplicateur de PP × (1 + Bonus de challenge / 100) × (1 + Anomalie
          temporelle / 100), plafonné à 100 %.
        </p>
        <p>
          <strong className="text-[#f5efe3]">Multiplicateur de PP :</strong> 0,74 + 1,755 /
          (1 + e^((250 − PP) / 85)), plafonné à ×2,5. Bonus Ankama Shield = +5 %.
        </p>
        <p>
          <strong className="text-[#f5efe3]">Chance « au moins une » :</strong> 1 − (1 − taux
          ajusté)^(runs × joueurs), calculée salle par salle.
        </p>
        <p>
          <strong className="text-[#f5efe3]">Quantité estimée :</strong> quantité moyenne par
          salle × multiplicateur × joueurs × runs.
        </p>
        <p className="text-[#d8b45a]">
          Note : les drops marqués « affectedByPp: false » (légendaires) ne subissent que
          l'anomalie et le challenge.
        </p>
        <p className="text-[9px] leading-relaxed text-[#6f6556]">{DATA_NOTE}</p>
      </div>
    </AccordionCard>
  );
}