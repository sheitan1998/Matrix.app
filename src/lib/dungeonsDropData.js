/**
 * Catalogue modulaire des donjons et de leurs drops.
 *
 * Pour ajouter un donjon : copiez un bloc de DUNGEONS_DROP_DATA, ajustez son
 * `level`, son `element` et ses monstres. Les helpers gardent le fichier lisible.
 *
 * drop(name, type, baseRate, minPp = 0, rollsPerKill = 1)
 *   type : "resource" | "equipment"
 * monster(id, name, kind, drops)
 *   kind : "monster" | "boss"
 */

const slugify = (value) =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const drop = (name, type, baseRate, minPp = 0, rollsPerKill = 1) => ({
  id: slugify(name),
  name,
  type,
  baseRate,
  minPp,
  rollsPerKill,
});

const monster = (id, name, kind, drops) => ({ id, name, kind, drops });

export const LEVEL_BRACKETS = [
  { id: "all", label: "Tous", min: 0, max: Infinity },
  { id: "1-50", label: "1-50", min: 1, max: 50 },
  { id: "51-100", label: "51-100", min: 51, max: 100 },
  { id: "101-150", label: "101-150", min: 101, max: 150 },
  { id: "151-199", label: "151-199", min: 151, max: 199 },
  { id: "200+", label: "200+", min: 200, max: Infinity },
];

export const DUNGEONS_DROP_DATA = [
  {
    id: "donjon-des-bouftous",
    name: "Donjon des Bouftous",
    level: 20,
    element: "Terre",
    monsters: [
      monster("bouftou", "Bouftou", "monster", [
        drop("Laine de Bouftou", "resource", 24, 0, 2),
        drop("Corne de Bouftou", "resource", 12),
        drop("Anneau de Bouftou", "equipment", 1.5, 100),
      ]),
      monster("bouftou-noir", "Bouftou Noir", "monster", [
        drop("Laine Noire de Bouftou", "resource", 18),
        drop("Dent de Bouftou", "resource", 8, 50),
        drop("Bottes de Bouftou", "equipment", 1, 100),
      ]),
      monster("chef-de-guerre-bouftou", "Chef de Guerre Bouftou", "boss", [
        drop("Laine du Chef de Guerre", "resource", 30),
        drop("Cape du Chef de Guerre", "equipment", 1.2, 100),
        drop("Épée du Chef de Guerre", "equipment", 0.5, 150),
      ]),
    ],
  },
  {
    id: "donjon-des-larves",
    name: "Donjon des Larves",
    level: 30,
    element: "Terre",
    monsters: [
      monster("larve-bleue", "Larve Bleue", "monster", [
        drop("Patte de Larve Bleue", "resource", 20, 0, 2),
        drop("Antennes Bleues", "resource", 10),
      ]),
      monster("larve-verte", "Larve Verte", "monster", [
        drop("Patte de Larve Verte", "resource", 20),
        drop("Peau de Larve", "resource", 6, 50),
      ]),
      monster("larve-orange", "Larve Orange", "monster", [
        drop("Patte de Larve Orange", "resource", 18),
        drop("Mandibule de Larve", "resource", 5, 100),
      ]),
      monster("larve-de-kolerat", "Larve de Kolerat", "boss", [
        drop("Œuf de Larve", "resource", 2, 150),
        drop("Amulette Larvaire", "equipment", 0.8, 200),
      ]),
    ],
  },
  {
    id: "donjon-des-bworks",
    name: "Donjon des Bworks",
    level: 40,
    element: "Feu",
    monsters: [
      monster("bwork", "Bwork", "monster", [
        drop("Poil de Bwork", "resource", 22, 0, 2),
        drop("Dent de Bwork", "resource", 9, 50),
      ]),
      monster("bworkette", "Bworkette", "monster", [
        drop("Poil de Bworkette", "resource", 16),
        drop("Marteau de Bworkette", "equipment", 1.2, 100),
      ]),
      monster("bwork-mage", "Bwork Mage", "monster", [
        drop("Plume de Bwork Mage", "resource", 12, 50),
        drop("Bâton de Bwork", "equipment", 0.9, 150),
      ]),
      monster("bwork-celeste", "Bwork Céleste", "boss", [
        drop("Poil Céleste", "resource", 8, 100),
        drop("Cape Céleste", "equipment", 0.4, 200),
      ]),
    ],
  },
  {
    id: "donjon-des-scarafeuilles",
    name: "Donjon des Scarafeuilles",
    level: 45,
    element: "Air",
    monsters: [
      monster("scarafeuille-bleu", "Scarafeuille Bleu", "monster", [
        drop("Aile de Scarafeuille Bleue", "resource", 20, 0, 2),
        drop("Antenne Bleue", "resource", 10),
      ]),
      monster("scarafeuille-rouge", "Scarafeuille Rouge", "monster", [
        drop("Aile de Scarafeuille Rouge", "resource", 20),
        drop("Carapace Rouge", "resource", 7, 50),
      ]),
      monster("scarafeuille-vert", "Scarafeuille Vert", "monster", [
        drop("Aile de Scarafeuille Verte", "resource", 20),
        drop("Carapace Verte", "resource", 7, 50),
      ]),
      monster("scarafeuille-dore", "Scarafeuille Doré", "boss", [
        drop("Aile Dorée", "resource", 4, 150),
        drop("Élytres Dorées", "equipment", 0.6, 200),
      ]),
    ],
  },
  {
    id: "donjon-des-tofus",
    name: "Donjon des Tofus",
    level: 60,
    element: "Air",
    monsters: [
      monster("tofu", "Tofu", "monster", [
        drop("Plume de Tofu", "resource", 30, 0, 2),
        drop("Bec de Tofu", "resource", 12),
      ]),
      monster("tofu-malefique", "Tofu Maléfique", "monster", [
        drop("Plume Noire de Tofu", "resource", 14, 50),
        drop("Œil de Tofu", "resource", 5, 100),
      ]),
      monster("tofu-royal", "Tofu Royal", "boss", [
        drop("Plume Royale", "resource", 10, 100),
        drop("Couronne de Tofu", "equipment", 0.7, 200),
      ]),
    ],
  },
  {
    id: "donjon-des-prespics",
    name: "Donjon des Prespics",
    level: 70,
    element: "Terre",
    monsters: [
      monster("prespic", "Prespic", "monster", [
        drop("Pic de Prespic", "resource", 22, 0, 2),
        drop("Peau de Prespic", "resource", 9, 50),
      ]),
      monster("prespic-dominant", "Prespic Dominant", "monster", [
        drop("Pic Dominant", "resource", 10, 100),
        drop("Épine Dorsale", "resource", 4, 150),
      ]),
      monster("prespic-chef", "Prespic Chef", "boss", [
        drop("Pic du Chef", "equipment", 1.1, 150),
        drop("Cape de Prespic", "equipment", 0.8, 200),
      ]),
    ],
  },
  {
    id: "donjon-des-kanigs",
    name: "Donjon des Kanigs",
    level: 80,
    element: "Feu",
    monsters: [
      monster("kanigrou", "Kanigrou", "monster", [
        drop("Poil de Kanigrou", "resource", 24, 0, 2),
        drop("Dent de Kanigrou", "resource", 8, 50),
      ]),
      monster("kanigrou-dechaine", "Kanigrou Déchaîné", "monster", [
        drop("Poil Hérissé", "resource", 12, 100),
        drop("Griffe de Kanigrou", "resource", 5, 150),
      ]),
      monster("kanigrou-chef", "Kanigrou Chef", "boss", [
        drop("Fourrure du Chef", "resource", 14, 100),
        drop("Masque de Kanigrou", "equipment", 0.6, 250),
      ]),
    ],
  },
  {
    id: "donjon-des-blops",
    name: "Donjon des Blops",
    level: 90,
    element: "Eau",
    monsters: [
      monster("blop-coco", "Blop Coco", "monster", [
        drop("Feuille de Blop Coco", "resource", 20, 0, 2),
        drop("Pétale Coco", "resource", 8, 50),
      ]),
      monster("blop-griotte", "Blop Griotte", "monster", [
        drop("Feuille de Blop Griotte", "resource", 20, 0, 2),
        drop("Pétale Griotte", "resource", 8, 50),
      ]),
      monster("blop-indigo", "Blop Indigo", "monster", [
        drop("Feuille de Blop Indigo", "resource", 20, 0, 2),
        drop("Pétale Indigo", "resource", 8, 50),
      ]),
      monster("blop-multicolore", "Blop Multicolore", "boss", [
        drop("Pétale Multicolore", "resource", 6, 150),
        drop("Fleur de Blop", "equipment", 0.5, 250),
      ]),
    ],
  },
  {
    id: "donjon-des-abraknydes",
    name: "Donjon des Abraknydes",
    level: 110,
    element: "Terre",
    monsters: [
      monster("abrakne", "Abrakne", "monster", [
        drop("Bois d'Abrakne", "resource", 18, 0, 2),
        drop("Écorce d'Abrakne", "resource", 8, 50),
      ]),
      monster("abrakne-sombre", "Abrakne Sombre", "monster", [
        drop("Bois Sombre", "resource", 12, 100),
        drop("Racine Noire", "resource", 5, 150),
      ]),
      monster("abraknyde-ancestral", "Abraknyde Ancestral", "boss", [
        drop("Racine Ancestrale", "resource", 8, 200),
        drop("Bâton d'Abraknyde", "equipment", 0.4, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-dragoeufs",
    name: "Donjon des Dragoeufs",
    level: 130,
    element: "Feu",
    monsters: [
      monster("dragoeuf", "Dragoeuf", "monster", [
        drop("Écaille de Dragoeuf", "resource", 20, 0, 2),
        drop("Dent de Dragoeuf", "resource", 8, 50),
      ]),
      monster("dragoeuf-blanc", "Dragoeuf Blanc", "monster", [
        drop("Écaille Blanche", "resource", 12, 100),
        drop("Aile Blanche", "resource", 4, 200),
      ]),
      monster("dragoeuf-noir", "Dragoeuf Noir", "monster", [
        drop("Écaille Noire", "resource", 12, 100),
        drop("Aile Noire", "resource", 4, 200),
      ]),
      monster("dragoeuf-de-feu", "Dragoeuf de Feu", "boss", [
        drop("Écaille de Feu", "resource", 7, 150),
        drop("Cœur de Dragoeuf", "equipment", 0.3, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-kitsounes",
    name: "Donjon des Kitsounes",
    level: 140,
    element: "Air",
    monsters: [
      monster("kitsoune", "Kitsoune", "monster", [
        drop("Poil de Kitsoune", "resource", 18, 0, 2),
        drop("Plume de Kitsoune", "resource", 7, 100),
      ]),
      monster("kitsoune-nakwa", "Kitsoune Nakwa", "monster", [
        drop("Poil Nakwa", "resource", 10, 150),
        drop("Croc Nakwa", "resource", 4, 200),
      ]),
      monster("kitsoune-nereid", "Kitsoune Nereid", "boss", [
        drop("Larme de Nereid", "resource", 6, 200),
        drop("Fourrure de Nereid", "equipment", 0.4, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-fungus",
    name: "Donjon des Fungus",
    level: 150,
    element: "Eau",
    monsters: [
      monster("fungus", "Fungus", "monster", [
        drop("Spore de Fungus", "resource", 22, 0, 2),
        drop("Chapeau de Fungus", "resource", 9, 50),
      ]),
      monster("fungus-rouge", "Fungus Rouge", "monster", [
        drop("Spore Rouge", "resource", 12, 100),
        drop("Lamelle Rouge", "resource", 5, 150),
      ]),
      monster("fungus-bleu", "Fungus Bleu", "monster", [
        drop("Spore Bleue", "resource", 12, 100),
        drop("Lamelle Bleue", "resource", 5, 150),
      ]),
      monster("fungus-geant", "Fungus Géant", "boss", [
        drop("Spore Géante", "resource", 8, 200),
        drop("Chapeau Géant", "equipment", 0.3, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-ouginaks",
    name: "Donjon des Ouginaks",
    level: 160,
    element: "Terre",
    monsters: [
      monster("ouginak", "Ouginak", "monster", [
        drop("Fourrure d'Ouginak", "resource", 20, 0, 2),
        drop("Croc d'Ouginak", "resource", 8, 100),
      ]),
      monster("ouginak-noir", "Ouginak Noir", "monster", [
        drop("Fourrure Noire", "resource", 10, 150),
        drop("Griffe Noire", "resource", 4, 200),
      ]),
      monster("ouginak-roux", "Ouginak Roux", "monster", [
        drop("Fourrure Rousse", "resource", 10, 150),
        drop("Griffe Rousse", "resource", 4, 200),
      ]),
      monster("ouginak-alpha", "Ouginak Alpha", "boss", [
        drop("Croc d'Alpha", "resource", 6, 250),
        drop("Cape d'Alpha", "equipment", 0.3, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-harpies",
    name: "Donjon des Harpies",
    level: 170,
    element: "Air",
    monsters: [
      monster("harpie", "Harpie", "monster", [
        drop("Plume de Harpie", "resource", 22, 0, 2),
        drop("Serre de Harpie", "resource", 8, 100),
      ]),
      monster("harpie-noire", "Harpie Noire", "monster", [
        drop("Plume Noire", "resource", 10, 150),
        drop("Serre Noire", "resource", 4, 200),
      ]),
      monster("harpie-blanche", "Harpie Blanche", "monster", [
        drop("Plume Blanche", "resource", 10, 150),
        drop("Serre Blanche", "resource", 4, 200),
      ]),
      monster("reine-des-harpies", "Reine des Harpies", "boss", [
        drop("Plume Royale", "resource", 6, 250),
        drop("Couronne de la Reine", "equipment", 0.3, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-sphincters",
    name: "Donjon des Sphincters",
    level: 180,
    element: "Eau",
    monsters: [
      monster("sphincter", "Sphincter", "monster", [
        drop("Membrane de Sphincter", "resource", 18, 0, 2),
        drop("Œil de Sphincter", "resource", 7, 100),
      ]),
      monster("sphincter-de-kript", "Sphincter de Kript", "monster", [
        drop("Membrane de Kript", "resource", 10, 150),
        drop("Œil de Kript", "resource", 4, 200),
      ]),
      monster("sphincter-ancestral", "Sphincter Ancestral", "boss", [
        drop("Membrane Ancestrale", "resource", 6, 250),
        drop("Cœur de Sphincter", "equipment", 0.3, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-chuchoteurs",
    name: "Donjon des Chuchoteurs",
    level: 190,
    element: "Feu",
    monsters: [
      monster("chuchoteur", "Chuchoteur", "monster", [
        drop("Voile de Chuchoteur", "resource", 18, 0, 2),
        drop("Langue de Chuchoteur", "resource", 7, 100),
      ]),
      monster("chuchoteur-sombre", "Chuchoteur Sombre", "monster", [
        drop("Voile Sombre", "resource", 10, 150),
        drop("Langue Sombre", "resource", 4, 200),
      ]),
      monster("grand-chuchoteur", "Grand Chuchoteur", "boss", [
        drop("Langue du Grand", "resource", 6, 250),
        drop("Voile du Grand", "equipment", 0.3, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-tourments",
    name: "Donjon des Tourments",
    level: 200,
    element: "Terre",
    monsters: [
      monster("tourment", "Tourment", "monster", [
        drop("Os de Tourment", "resource", 20, 0, 2),
        drop("Âme de Tourment", "resource", 8, 100),
      ]),
      monster("tourment-d-os", "Tourment d'Os", "monster", [
        drop("Os Ancien", "resource", 10, 150),
        drop("Âme Ancienne", "resource", 4, 200),
      ]),
      monster("tourment-des-sables", "Tourment des Sables", "boss", [
        drop("Âme du Sable", "resource", 6, 250),
        drop("Sceptre de Tourment", "equipment", 0.2, 300),
      ]),
    ],
  },
  {
    id: "donjon-du-dragon-cochon",
    name: "Donjon du Dragon Cochon",
    level: 200,
    element: "Feu",
    monsters: [
      monster("cochon-de-lait", "Cochon de Lait", "monster", [
        drop("Groin de Cochon", "resource", 20, 0, 2),
        drop("Soie de Cochon", "resource", 8, 100),
      ]),
      monster("cochon-noir", "Cochon Noir", "monster", [
        drop("Groin Noir", "resource", 10, 150),
        drop("Soie Noire", "resource", 4, 200),
      ]),
      monster("dragon-cochon", "Dragon Cochon", "boss", [
        drop("Groin du Dragon", "resource", 6, 250),
        drop("Défense de Dragon Cochon", "equipment", 0.2, 300),
      ]),
    ],
  },
  {
    id: "donjon-de-nowel",
    name: "Donjon de Nowel",
    level: 200,
    element: "Eau",
    monsters: [
      monster("nowel", "Nowel", "monster", [
        drop("Bonnet de Nowel", "resource", 20, 0, 2),
        drop("Étoile de Nowel", "resource", 8, 100),
      ]),
      monster("cadeau", "Cadeau", "monster", [
        drop("Ruban de Cadeau", "resource", 10, 150),
        drop("Papier Cadeau", "resource", 4, 200),
      ]),
      monster("papa-nowel", "Papa Nowel", "boss", [
        drop("Barbe de Papa Nowel", "resource", 6, 250),
        drop("Hotte de Papa Nowel", "equipment", 0.2, 300),
      ]),
    ],
  },
  {
    id: "donjon-des-tenebres",
    name: "Donjon des Ténèbres",
    level: 200,
    element: "Air",
    monsters: [
      monster("ombre", "Ombre", "monster", [
        drop("Voile d'Ombre", "resource", 20, 0, 2),
        drop("Éclat d'Ombre", "resource", 8, 100),
      ]),
      monster("ombre-nocturne", "Ombre Nocturne", "monster", [
        drop("Voile Nocturne", "resource", 10, 150),
        drop("Éclat Nocturne", "resource", 4, 200),
      ]),
      monster("seigneur-des-tenebres", "Seigneur des Ténèbres", "boss", [
        drop("Éclat du Seigneur", "resource", 6, 250),
        drop("Cape des Ténèbres", "equipment", 0.2, 300),
      ]),
    ],
  },
];

export function getBracketForLevel(level) {
  const value = Number(level) || 0;
  return (
    LEVEL_BRACKETS.find(
      (bracket) => bracket.id !== "all" && value >= bracket.min && value <= bracket.max
    ) || LEVEL_BRACKETS[0]
  );
}

export function getDungeonsForBracket(bracketId) {
  if (!bracketId || bracketId === "all") return DUNGEONS_DROP_DATA;
  const bracket = LEVEL_BRACKETS.find((item) => item.id === bracketId);
  if (!bracket) return DUNGEONS_DROP_DATA;
  return DUNGEONS_DROP_DATA.filter(
    (dungeon) => dungeon.level >= bracket.min && dungeon.level <= bracket.max
  );
}

export function getDungeonById(id) {
  return DUNGEONS_DROP_DATA.find((dungeon) => dungeon.id === id) || null;
}

export function getEffectiveProspection(mode, members = []) {
  const values = members.map((member) => Math.max(0, Number(member?.pp) || 0));
  if (!values.length) return 100;
  return mode === "team" ? values.reduce((sum, value) => sum + value, 0) : values[0];
}

export function computeAdjustedRate(drop, pp, bonusPercent = 0) {
  const prospection = Math.max(0, Number(pp) || 0);
  const minimum = Math.max(0, Number(drop?.minPp) || 0);
  if (prospection < minimum) return 0;
  const base = Math.max(0, Number(drop?.baseRate) || 0);
  const bonus = Math.max(0, Number(bonusPercent) || 0);
  return Math.min(100, base * (prospection / 100) * (1 + bonus / 100));
}

export function computeDropChance(ratePercent, rollsPerKill = 1, runs = 1) {
  const probability = Math.min(1, Math.max(0, (Number(ratePercent) || 0) / 100));
  const rolls = Math.max(0, Number(rollsPerKill) || 0) * Math.max(1, Number(runs) || 1);
  if (rolls <= 0 || probability <= 0) return 0;
  return 1 - Math.pow(1 - probability, rolls);
}

export function computeExpectedCopies(ratePercent, rollsPerKill = 1, runs = 1) {
  const probability = Math.min(1, Math.max(0, (Number(ratePercent) || 0) / 100));
  const rolls = Math.max(0, Number(rollsPerKill) || 0) * Math.max(1, Number(runs) || 1);
  return probability * rolls;
}

export function countDungeonDrops(dungeon) {
  return (dungeon?.monsters || []).reduce(
    (total, current) => total + (current.drops?.length || 0),
    0
  );
}

export function formatPercent(value, digits = 2) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return "0 %";
  if (number < 0.01) return "< 0,01 %";
  if (number >= 100) return "100 %";
  return `${number.toLocaleString("fr-FR", { maximumFractionDigits: digits })} %`;
}

export function formatNumber(value, digits = 2) {
  return (Number(value) || 0).toLocaleString("fr-FR", { maximumFractionDigits: digits });
}