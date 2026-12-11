import React from "react";
import AccordionCard from "@/components/tuto-gaming/donjon-drop/AccordionCard";
import { DATA_NOTE } from "@/lib/dungeonsData";

export default function CalculationNote() {
  return (
    <AccordionCard title="Comment c'est calculé">
      <div className="space-y-2 text-[10px] leading-relaxed text-[#a89b86]">
        <p>
          <strong className="text-[#f5efe3]">Formule :</strong> Taux final = Taux de base ×
          multiplicateur de prospection × (1 + Bonus de challenge / 100) × (1 + Anomalie
          temporelle / 100), plafonné à 100 %.
        </p>
        <p>
          <strong className="text-[#f5efe3]">Chance « au moins une » :</strong> 1 − (1 − taux
          ajusté)^(quantité moyenne × runs), calculée salle par salle.
        </p>
        <p>
          <strong className="text-[#f5efe3]">Prospection :</strong> multiplicateur =
          Prospection / 100, plafonné à ×2,5. Bonus Ankama Shield = +5 % au multiplicateur.
        </p>
        <p className="text-[#d8b45a]">
          Note : certains drops rares (légendaires) ne sont pas affectés par la prospection.
        </p>
        <p className="text-[9px] leading-relaxed text-[#6f6556]">{DATA_NOTE}</p>
      </div>
    </AccordionCard>
  );
}