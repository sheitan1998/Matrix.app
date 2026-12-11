import React, { useState } from "react";
import {
  Bone,
  Coins,
  Crown,
  Drumstick,
  Feather,
  Flower2,
  Footprints,
  Gem,
  Heart,
  Package,
  Pickaxe,
  Scroll,
  Shield,
  Shirt,
  Skull,
  Snowflake,
  Sparkles,
  Sprout,
  TreePine,
} from "lucide-react";
import { DROP_IMAGES } from "@/lib/dungeonVisuals";

export const RARITY_STYLES = {
  Commun: { color: "#d8b45a", border: "#7a5a20", background: "#1b1409" },
  Rare: { color: "#7fc7e8", border: "#2d5566", background: "#0d1a20" },
  Épique: { color: "#c49bff", border: "#5b3a8a", background: "#170f24" },
  Légendaire: { color: "#f3c34b", border: "#7a5a20", background: "#1b1409" },
};

const DEFAULT_RARITY = RARITY_STYLES.Commun;

const ICON_RULES = [
  [/crâne/i, Skull],
  [/os|dent|corne/i, Bone],
  [/viande|bidoche|groin/i, Drumstick],
  [/fleur/i, Flower2],
  [/graine|spore|bulbe|carotte|racine/i, Sprout],
  [/bois|épine|feuille/i, TreePine],
  [/plume|poil|laine|étoffe|peau|écaille/i, Feather],
  [/glace/i, Snowflake],
  [/pierre|silex|corail/i, Gem],
  [/chapeau|couronne/i, Crown],
  [/bottes/i, Footprints],
  [/cape|ceinture/i, Shirt],
  [/amulette|bandelette/i, Scroll],
  [/pièce/i, Coins],
  [/pince/i, Pickaxe],
  [/carapace/i, Shield],
  [/fragment/i, Sparkles],
  [/cœur/i, Heart],
];

function pickIcon(name) {
  const found = ICON_RULES.find(([pattern]) => pattern.test(name || ""));
  return found ? found[1] : Package;
}

export default function DropIcon({ drop, size = 28 }) {
  const [failed, setFailed] = useState(false);
  const style = RARITY_STYLES[drop?.rarity] || DEFAULT_RARITY;
  const image = drop?.img || DROP_IMAGES[drop?.itemId];
  const Icon = pickIcon(drop?.name);

  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden rounded-full border"
      style={{
        width: size,
        height: size,
        borderColor: style.border,
        backgroundColor: "#0f0c07",
        color: style.color,
      }}
    >
      {image && !failed ? (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-0.5"
        />
      ) : (
        <Icon style={{ width: size * 0.55, height: size * 0.55 }} aria-hidden="true" />
      )}
    </span>
  );
}