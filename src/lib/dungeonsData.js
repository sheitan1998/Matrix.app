/**
 * Source de données du simulateur de drops Dofus.
 *
 * Pour ajouter ou corriger un donjon : modifiez simplement son bloc dans
 * DUNGEONS_DATA. Les niveaux, tranches, salles et ressources sont lus ici.
 *
 * drop(itemId, name, rarity, baseRatePercent, avgPerRoom, affectedByPp)
 * room(name, isBossRoom, monsters, drops)
 */

const bossImage = (gfxId) => `https://api.dofusdb.fr/img/monsters/${gfxId}.png`;

const drop = (itemId, name, rarity, baseRatePercent, avgPerRoom, affectedByPp = true) => ({
  itemId,
  name,
  rarity,
  baseRatePercent,
  avgPerRoom,
  affectedByPp,
});

const room = (name, isBossRoom, monsters, drops) => ({
  name,
  isBossRoom,
  monsters,
  drops,
});

const dungeon = (id, name, boss, level, levelBracket, zone, gfxId, rooms) => ({
  id,
  name,
  boss,
  level,
  levelBracket,
  zone,
  image: bossImage(gfxId),
  rooms,
});

export const LEVEL_BRACKETS = [
  { id: "all", label: "Tous niveaux" },
  { id: "1-50", label: "1 – 50" },
  { id: "51-100", label: "51 – 100" },
  { id: "101-150", label: "101 – 150" },
  { id: "151-199", label: "151 – 199" },
  { id: "200+", label: "200 +" },
];

export const DEFAULT_SETTINGS = {
  playersCount: 1,
  prospecting: 100,
  perCharacterPpEnabled: false,
  runs: 1,
  durationMinutes: 0,
  anomalyPercent: 0,
  challengePercent: 0,
  ankamaShieldBonus: false,
};

export const DATA_NOTE =
  "Les taux de drop et salles sont modélisés pour le simulateur (ajustables directement dans dungeonsData.js). Vérifiez les taux exacts selon la mise à jour Dofus active.";

/** Illustrations DofusDB disponibles pour les ressources. */
export const DROP_IMAGES = {
  "os-de-chafer": "https://api.dofusdb.fr/img/items/47015.png",
  "relique-incarnam": "https://api.dofusdb.fr/img/items/164068.png",
  "viande-intangible": "https://api.dofusdb.fr/img/items/63407.png",
  "crane-de-kardorim": "https://api.dofusdb.fr/img/items/47845.png",
  "bidoche-intangible": "https://api.dofusdb.fr/img/items/63470.png",
  "laine-bouftou": "https://api.dofusdb.fr/img/items/57056.png",
  "plume-tofu": "https://api.dofusdb.fr/img/items/53014.png",
  "plume-batofu": "https://api.dofusdb.fr/img/items/53120.png",
  "fleur-blop": "https://api.dofusdb.fr/img/items/35008.png",
};

export const DUNGEONS_DATA = [
  dungeon("crypte-de-kardorim", "Crypte de Kardorim", "Kardorim", 10, "1-50", "Incarnam", 1287, [
    room("Salle 1", false, ["Chafer Fantassin", "Chafer Archer"], [
      drop("os-de-chafer", "Os de Chafer", "Commun", 57.5, 2.3),
      drop("relique-incarnam", "Relique d'Incarnam", "Commun", 57.5, 2.3),
      drop("viande-intangible", "Viande Intangible", "Commun", 58.0, 2.3),
    ]),
    room("Salle 2", false, ["Chafer Fantassin", "Chafer Lanceur"], [
      drop("os-de-chafer", "Os de Chafer", "Commun", 57.5, 2.3),
      drop("relique-incarnam", "Relique d'Incarnam", "Commun", 57.5, 2.3),
      drop("viande-intangible", "Viande Intangible", "Commun", 58.0, 2.3),
    ]),
    room("Salle 3", false, ["Chafer Archer", "Chafer Invisible"], [
      drop("os-de-chafer", "Os de Chafer", "Commun", 57.5, 2.3),
      drop("relique-incarnam", "Relique d'Incarnam", "Commun", 57.5, 2.3),
      drop("viande-intangible", "Viande Intangible", "Commun", 58.0, 2.3),
    ]),
    room("Salle 4", false, ["Chafer Fantassin", "Chafer Invisible"], [
      drop("os-de-chafer", "Os de Chafer", "Commun", 57.5, 2.3),
      drop("relique-incarnam", "Relique d'Incarnam", "Commun", 57.5, 2.3),
      drop("viande-intangible", "Viande Intangible", "Commun", 58.0, 2.3),
    ]),
    room("Salle Boss", true, ["Kardorim", "Chafers d'accompagnement"], [
      drop("os-de-chafer", "Os de Chafer", "Commun", 57.5, 2.3),
      drop("relique-incarnam", "Relique d'Incarnam", "Commun", 57.5, 2.3),
      drop("viande-intangible", "Viande Intangible", "Commun", 58.0, 1.7),
      drop("crane-de-kardorim", "Crâne de Kardorim", "Commun", 57.0, 0.57),
      drop("bidoche-intangible", "Bidoche Intangible", "Légendaire", 1.0, 0.01, false),
    ]),
  ]),
  dungeon("grange-du-tournesol-affame", "Grange du Tournesol Affamé", "Tournesol Affamé", 20, "1-50", "Incarnam", 445, [
    room("Salle 1", false, ["Pissenlit Infernal", "Rose Démoniaque"], [
      drop("fleur-tournesol", "Fleur de Tournesol Sauvage", "Commun", 45.0, 1.8),
      drop("graine-tournesol", "Graine de Tournesol Affamé", "Rare", 22.0, 0.9),
    ]),
    room("Salle Boss", true, ["Tournesol Affamé"], [
      drop("fleur-tournesol", "Fleur de Tournesol Sauvage", "Commun", 48.0, 1.4),
      drop("graine-tournesol", "Graine de Tournesol Affamé", "Rare", 24.0, 0.7),
    ]),
  ]),
  dungeon("chateau-ensable", "Château Ensablé", "Mob l'Éponge", 20, "1-50", "Les Champs", 513, [
    room("Salle 1", false, ["Rose Démoniaque", "Pissenlit Infernal"], [
      drop("epine-rose", "Épine de Rose Démoniaque", "Commun", 40.0, 1.6),
    ]),
    room("Salle Boss", true, ["Mob l'Éponge"], [
      drop("morceau-eponge", "Morceau d'Éponge de Mob l'Éponge", "Commun", 32.0, 1.1),
      drop("etoffe-mob-eponge", "Étoffe de Mob l'Éponge", "Rare", 16.0, 0.4),
    ]),
  ]),
  dungeon("cour-du-bouftou-royal", "Cour du Bouftou Royal", "Bouftou Royal", 30, "1-50", "Plaines de Cania", 74, [
    room("Salle 1", false, ["Bouftou", "Bouftou Noir"], [
      drop("laine-bouftou", "Laine de Bouftou", "Commun", 45.0, 2.0),
      drop("corne-bouftou", "Corne de Bouftou", "Commun", 38.0, 1.5),
    ]),
    room("Salle Boss", true, ["Bouftou Royal"], [
      drop("peau-bouftou-royal", "Peau de Bouftou Royal", "Commun", 30.0, 1.0),
      drop("corne-bouftou-royal", "Corne de Bouftou Royal", "Rare", 18.0, 0.5),
    ]),
  ]),
  dungeon("donjon-des-tofus", "Donjon des Tofus", "Batofu", 40, "1-50", "Plaines de Cania", 446, [
    room("Salle 1", false, ["Tofu", "Tofu Noir"], [
      drop("plume-tofu", "Plume de Tofu", "Commun", 46.0, 2.1),
    ]),
    room("Salle Boss", true, ["Batofu"], [
      drop("plume-batofu", "Plume de Batofu", "Rare", 20.0, 0.6),
    ]),
  ]),
  dungeon("cache-de-kankreblath", "Cache de Kankreblath", "Kankreblath", 40, "1-50", "Plaines de Cania", 1245, [
    room("Salle 1", false, ["Scarabosse"], [
      drop("carapace-scarabosse", "Carapace de Scarabosse", "Commun", 42.0, 1.7),
    ]),
    room("Salle Boss", true, ["Kankreblath"], [
      drop("pince-kankreblath", "Pince de Kankreblath", "Rare", 19.0, 0.55),
    ]),
  ]),
  dungeon("caverne-du-bulbifleur", "Caverne du Bulbifleur", "Bulbazor", 60, "51-100", "Landes de Sidimote", 389, [
    room("Salle 1", false, ["Bulbig"], [
      drop("fleur-bulbig", "Fleur de Bulbig", "Commun", 36.0, 1.5),
    ]),
    room("Salle Boss", true, ["Bulbazor"], [
      drop("racine-bulbazor", "Racine de Bulbazor", "Rare", 22.0, 0.65),
    ]),
  ]),
  dungeon("donjon-des-blops", "Donjon des Blops", "Blop Multicolore Royal", 75, "51-100", "Clos des Blops", 649, [
    room("Salle 1", false, ["Blop Coco", "Blop Griotte"], [
      drop("fleur-blop", "Fleur de Blop", "Commun", 34.0, 1.4),
    ]),
    room("Salle Boss", true, ["Blop Multicolore Royal"], [
      drop("fleur-blop-royal", "Fleur de Blop Royal", "Rare", 20.0, 0.6),
    ]),
  ]),
  dungeon("donjon-des-craqueleurs", "Donjon des Craqueleurs", "Craqueleur Légendaire", 85, "51-100", "Montagne des Craqueleurs", 183, [
    room("Salle 1", false, ["Craqueleur des Plaines"], [
      drop("pierre-craqueleur", "Pierre de Craqueleur", "Commun", 33.0, 1.3),
    ]),
    room("Salle Boss", true, ["Craqueleur Légendaire"], [
      drop("silex-legendaire", "Silex Légendaire", "Rare", 15.0, 0.45),
    ]),
  ]),
  dungeon("sanctuaire-des-dragoeufs", "Sanctuaire des Dragoeufs", "Dragon Cochon", 95, "51-100", "Montagne des Koalaks", 60, [
    room("Salle 1", false, ["Dragoeuf Blanc", "Dragoeuf Noir"], [
      drop("ecaille-dragoeuf", "Écaille de Dragoeuf", "Commun", 30.0, 1.2),
    ]),
    room("Salle Boss", true, ["Dragon Cochon"], [
      drop("peau-dragon-cochon", "Peau de Dragon Cochon", "Rare", 18.0, 0.5),
    ]),
  ]),
  dungeon("chateau-du-wa-wabbit", "Château du Wa Wabbit", "Wa Wabbit", 110, "101-150", "Île des Wabbits", 101, [
    room("Salle 1", false, ["Wabbit", "Wo Wabbit"], [
      drop("poil-wabbit", "Poil de Wabbit", "Commun", 32.0, 1.3),
    ]),
    room("Salle Boss", true, ["Wa Wabbit"], [
      drop("carotte-doree-wa", "Carotte Dorée du Wa", "Rare", 14.0, 0.4),
    ]),
  ]),
  dungeon("caverne-des-fungus", "Caverne des Fungus", "Toutou le Fungus", 130, "101-150", "Tourbière Sans Fond", 350, [
    room("Salle 1", false, ["Champignon", "Bwak"], [
      drop("spore-fungus", "Spore de Fungus", "Commun", 28.0, 1.1),
    ]),
    room("Salle Boss", true, ["Toutou le Fungus"], [
      drop("chapeau-fungus", "Chapeau Fungus", "Rare", 12.0, 0.35),
    ]),
  ]),
  dungeon("repaire-du-bworker", "Repaire du Bworker", "Bworker", 145, "101-150", "Forêt de Malice", 264, [
    room("Salle 1", false, ["Bwork Mage", "Bwork Archer"], [
      drop("etoffe-bwork", "Étoffe de Bwork", "Commun", 26.0, 1.0),
    ]),
    room("Salle Boss", true, ["Bworker"], [
      drop("bulbe-bworker", "Bulbe du Bworker", "Rare", 11.0, 0.32),
    ]),
  ]),
  dungeon("hypogee-de-l-obsidiantre", "Hypogée de l'Obsidiantre", "Obsidiantre", 170, "151-199", "Plage de Corail", 825, [
    room("Salle 1", false, ["Crabe", "Poulpe"], [
      drop("corail-obsidiantre", "Corail d'Obsidiantre", "Commun", 22.0, 0.9),
    ]),
    room("Salle Boss", true, ["Obsidiantre"], [
      drop("pierre-obsidiantre", "Pierre d'Obsidiantre", "Rare", 12.0, 0.35),
    ]),
  ]),
  dungeon("antre-du-korriandre", "Antre du Korriandre", "Korriandre", 185, "151-199", "Frigost II", 841, [
    room("Salle 1", false, ["Korriandre Junior"], [
      drop("bois-korriandre", "Bois de Korriandre", "Commun", 20.0, 0.8),
    ]),
    room("Salle Boss", true, ["Korriandre"], [
      drop("bottes-korriandre", "Bottes du Korriandre", "Rare", 9.5, 0.28),
    ]),
  ]),
  dungeon("caverne-de-missiz-freezz", "Caverne de Missiz Freezz", "Missiz Freezz", 195, "151-199", "Frigost III", 970, [
    room("Salle 1", false, ["Givrefoux"], [
      drop("glace-missiz-freezz", "Glace de Missiz Freezz", "Commun", 18.0, 0.75),
    ]),
    room("Salle Boss", true, ["Missiz Freezz"], [
      drop("ceinture-missiz-freezz", "Ceinture de Missiz Freezz", "Rare", 8.0, 0.25),
    ]),
  ]),
  dungeon("trone-de-la-cour-sombre", "Trône de la Cour Sombre", "Gardien de la Cour Sombre", 200, "200+", "Enutrosor", 1141, [
    room("Salle 1", false, ["Gardien Sombre"], [
      drop("fragment-cour-sombre", "Fragment de Cour Sombre", "Commun", 16.0, 0.65),
    ]),
    room("Salle Boss", true, ["Gardien de la Cour Sombre"], [
      drop("amulette-cour-sombre", "Amulette de la Cour Sombre", "Rare", 7.0, 0.2),
    ]),
  ]),
  dungeon("antre-de-tal-kasha", "Antre de Tal Kasha", "Tal Kasha", 200, "200+", "Saharach", 1547, [
    room("Salle 1", false, ["Momie de Saharach"], [
      drop("bandelette-tal-kasha", "Bandelette de Tal Kasha", "Commun", 15.0, 0.6),
    ]),
    room("Salle Boss", true, ["Tal Kasha"], [
      drop("cape-tal-kasha", "Cape de Tal Kasha", "Rare", 6.5, 0.18),
    ]),
  ]),
  dungeon("temple-du-roi-nidas", "Temple du Roi Nidas", "Roi Nidas", 200, "200+", "Srambad", 1106, [
    room("Salle 1", false, ["Ombre de Srambad"], [
      drop("piece-nidas", "Pièce du Roi Nidas", "Commun", 14.5, 0.58),
    ]),
    room("Salle Boss", true, ["Roi Nidas"], [
      drop("bottes-roi-nidas", "Bottes du Roi Nidas", "Rare", 6.0, 0.16),
    ]),
  ]),
];