export const LEVEL_BRACKET_OPTIONS = [
  { id: "all", label: "Tous niveaux" },
  { id: "1-50", label: "1 – 50" },
  { id: "51-100", label: "51 – 100" },
  { id: "101-150", label: "101 – 150" },
  { id: "151-199", label: "151 – 199" },
  { id: "200+", label: "200 +" },
];

export const DUNGEON_BRACKET_IMAGES = {
  "1-50": [
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/26b3d3360ed269e456099dcb85b9c63c_generated_image.png",
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/8b4a01a510f7b3d6df8ac27a8b87fb32_generated_image.png",
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/3976a4d576d4d56a8e63e53258621799_generated_image.png",
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/d92a4da7e589ab211c27708e7ea65b96_generated_image.png",
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/b289448f21fd852d8d0e42fe0bb25eb7_generated_image.png",
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/028f752ffe2855bc0740e1112e6aaed9_generated_image.png",
  ],
  "51-100":
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/d692cf4825cae23d3570e445b8199021_generated_image.png",
  "101-150":
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/61c1b86eb9967f8dfba30a6cb8da8775_generated_image.png",
  "151-199":
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/a2e9a37684299c5c187d9432c0518594_generated_image.png",
  "200+":
    "https://media.base44.com/images/public/69e14a987a927963a9924d5a/fd2a2faa49a36acb2db3430bf43f814e_generated_image.png",
};

/** Illustrations DofusDB disponibles pour les ressources. */
export const DROP_IMAGES = {
  "os-chafer": "https://api.dofusdb.fr/img/items/47015.png",
  "relique-incarnam": "https://api.dofusdb.fr/img/items/164068.png",
  "viande-intangible": "https://api.dofusdb.fr/img/items/63407.png",
  "crane-kardorim": "https://api.dofusdb.fr/img/items/47845.png",
  "bidoche-intangible": "https://api.dofusdb.fr/img/items/63470.png",
  "laine-bouftou": "https://api.dofusdb.fr/img/items/57056.png",
  "plume-tofu": "https://api.dofusdb.fr/img/items/53014.png",
  "plume-batofu": "https://api.dofusdb.fr/img/items/53120.png",
  "fleur-blop": "https://api.dofusdb.fr/img/items/35008.png",
};

export const DATA_NOTE =
  "Les 105 donjons, leurs salles et leurs taux sont fournis dans dungeonsData.js. Les résultats sont recalculés par simulateDungeon() à chaque changement de team ou de runs.";