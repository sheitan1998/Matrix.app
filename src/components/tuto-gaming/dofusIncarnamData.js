// Donnees structurees des succes et quetes d'Incarnam (releve de travail du 2026-12-03, source non officielle).
// Les textes sont reformules ; les URL sources sont conservees en attribution. Inconnu => null ou "À vérifier".
import { questSlug } from './dofusQuestListing.js';

export const INCARNAM_VERIFIED_AT = '2026-12-03';
export const INCARNAM_SOURCE_BASE = 'https://www.dofuspourlesnoobs.com/';
export const INCARNAM_SOURCE_LISTING = 'https://www.dofuspourlesnoobs.com/classeacutees-par-succegraves.html';
export const NO_PREREQ = 'Aucun prérequis indiqué par la source';
export const TO_CHECK = 'À vérifier';

const slug = (title) => questSlug(title);
const I = (qty, name) => ({ qty, name });
const R = (name, qty, method, kind = 'ressource') => ({ name, qty, method, kind });

const EN_ROUTE = "En route pour l'aventure";
const POUSSE = 'Poussé par le vent';
const MILICE = 'Service dans la milice';
const METIER = "C'est le métier qui rentre";
const RAMDAM = 'Ramdam sur Incarnam';

export const INCARNAM_SUCCESSES = [
  {
    title: EN_ROUTE, source: 'en-route-pour-laventure.html',
    quests: ['Réponses à tout', 'Le village dans les nuages', 'Espoirs et tragédies', 'Dans la gueule du Milimilou', 'Destination Astrub'],
    rewards: { xp: 23168, kamas: 280, items: [I(5, "Reliques d'Incarnam"), I(5, 'Plumes Chimériques'), I(5, 'Feux Intérieurs'), I(5, 'Baves de Bouftou')] },
    globalNeeds: ['4 combats seul', '1 combat seul évitable'],
    toVerify: ["Le récapitulatif annonce 4 combats seul + 1 évitable, mais les pages de quêtes ne décrivent que 1 combat (Espoirs et tragédies) et 1 combat évitable (Dans la gueule du Milimilou) : écart à vérifier."],
  },
  {
    title: POUSSE, source: 'pousseacute-par-le-vent.html',
    quests: ['Transport peu commun', 'Des vestiges de légende', 'Vu du ciel'],
    rewards: { xp: 11581, kamas: null, items: [I(10, 'Pétales Diaphanes'), I(10, 'Baves de Bouftou')] },
    globalNeeds: ['Aucune ressource particulière', "Rencontres de PNJ d'Incarnam"],
    toVerify: ['Kamas du succès non indiqués dans le relevé : À vérifier.'],
  },
  {
    title: MILICE, source: 'service-dans-la-milice.html',
    quests: ['Mise à l\'épreuve', 'Champs de bataille', "Coups d'épée dans l'eau", 'Décime-moi des bouftous', 'Chasse aux chapardams', "Leçon d'humilité", 'Des chafers qui marchent'],
    rewards: { xp: 19116, kamas: 241, items: [I(10, 'Os de Chafer'), I(10, "Volves d'Aminite")] },
    globalNeeds: ['3 combats seul', "Combats contre des monstres d'une zone"],
    toVerify: [],
  },
  {
    title: METIER, source: 'cest-le-meacutetier-qui-rentre.html',
    quests: ['Produits naturels', 'Le métier des aventuriers', 'La hache et la pioche', 'Boune un jour, boune toujours', 'Préparation au combat'],
    rewards: { xp: 16951, kamas: 204, items: [I(10, 'Peaux de Gloot'), I(10, 'Laines Célestes'), I(10, 'Cendres Éternelles')] },
    globalNeeds: ['10 Bois de Frêne', '10 Fer', '8 Orties', '8 Goujons', '8 Blés', '7 Cendres Éternelles', '4 Viandes Intangibles', "3 Reliques d'Incarnam", '2 Plumes Chimériques', '2 Feux Intérieurs', '2 Pétales Diaphanes', '2 Peaux de Gloot', '2 Laines Célestes', '1 Ferrite', '1 Planche Agglomérée', '1 Viande Intangible ou combats dans une zone'],
    toVerify: ['Ferrite et Planche Agglomérée sont fabriquées dans La hache et la pioche puis réclamées de nouveau dans Préparation au combat : consommation exacte à vérifier.', 'Viande Intangible : 4 pour Préparation au combat + 1 (ou combats) pour Le métier des aventuriers ; détail exact à vérifier par quête.'],
  },
  {
    title: RAMDAM, source: 'ramdam-sur-incarnam.html',
    quests: ['La galette secrète', 'Mort au rat !', 'Cryptologie', 'Un peu de pigment'],
    rewards: { xp: 5791, kamas: null, items: [I(5, "Reliques d'Incarnam"), I(5, 'Plumes Chimériques')] },
    globalNeeds: ['1 combat seul', 'Donjon Crypte de Kardorim', "Combats contre des monstres d'une zone", '10 Blés', '4 Poudres de Perlinpainpain', '2 Œufs Chimériques', '1 Lailait', '4 Cendres Éternelles', '4 Baves de Bouftou', '5 Orties'],
    toVerify: ["3 Poudres d'Aminite (Un peu de pigment) absentes du récapitulatif global : objet de quête obtenu en combat, à vérifier.", 'Kamas du succès non indiqués dans le relevé : À vérifier.'],
  },
];

const FIGHT_LIST_TBD = 'Liste exacte des monstres non lisible dans le texte de la page source (présentée en image) : À vérifier.';

// Chaque quete : prereqs/discoveredVia/related = titres de quetes existantes (relations explicites uniquement).
export const INCARNAM_QUESTS = [
  {
    title: 'Réponses à tout', success: EN_ROUTE, source: 'reacuteponses-agrave-tout.html', min: 1, reco: null,
    prereqs: ['Sous le regard des dieux'], giver: 'Ganymède', launch: { place: 'Temple Céleste', xy: [1, 1] },
    conditions: ['Avoir terminé Sous le regard des dieux.'],
    steps: [
      'Auprès de Ganymède, accepter de découvrir votre destinée : consulter les statues des six Dofus (Émeraude, Pourpre, Turquoise, Ocre, Ivoire, Ébène).',
      'Passer sur la carte à droite et inspecter le Livre du Temple Céleste pour voir la carte du Monde des Douze (carte non à jour selon la source).',
      "Reparler à Ganymède, qui vous envoie vers Incarnam : la quête est terminée et Le village dans les nuages se débloque.",
    ],
    resources: [], fights: [], dungeon: null,
    rewards: { xp: 197, kamas: 12, items: [] },
    notes: ["Bonus : Andrée Inkarnay (entrée du Temple Céleste) peut remettre 1 Philtre de changement de classe, utilisable jusqu'au niveau 20."],
    toVerify: [],
  },
  {
    title: 'Le village dans les nuages', success: EN_ROUTE, source: 'le-village-dans-les-nuages.html', min: null, reco: 3,
    prereqs: ['Réponses à tout'], giver: 'Lykhen', launch: { place: 'Incarnam', xy: [-2, -3] },
    conditions: ['Avoir terminé Réponses à tout.'],
    related: [
      { title: 'Produits naturels', note: "Berb Nhin (0,-3) propose cette quête lors des présentations ; relation de découverte, pas un prérequis." },
      { title: "Mise à l'épreuve", note: "Le Capitaine des Kerubims (0,-4) propose cette quête lors des présentations ; relation de découverte, pas un prérequis." },
    ],
    steps: [
      'Parler à Lykhen en (-2,-3) (répondre que vous préférez apprendre seul), puis demander où trouver Ternette.',
      'Rejoindre Ternette, maire du village, près du zaap en (-1,-3) ; elle vous demande de rencontrer quatre personnalités locales.',
      "Berb Nhin en (0,-3) : il tient le titre Fils d'Incarnam et peut vous proposer Produits naturels.",
      'Grobid, le tavernier, à la taverne (0,-3).',
      'Hollie en (1,-3), commerçante Eniripsa : elle explique l\'équipement, les ressources et les hôtels de vente.',
      "Capitaine des Kerubims dans la milice en (0,-4) : il peut vous proposer Mise à l'épreuve.",
      'Retourner voir Ternette en (-1,-3), qui vous oriente vers Fécaline.',
      'Entrer dans la bibliothèque en (2,-3) et parler à Fécaline : la quête est terminée et Espoirs et tragédies se débloque.',
    ],
    resources: [], fights: [], dungeon: null,
    rewards: { xp: 673, kamas: 14, items: [I(5, 'Cendres Éternelles')] },
    notes: ['La source écrit « (2-,3) » pour la bibliothèque à une étape : la position (2,-3) est confirmée par les autres pages.'],
    toVerify: ['Coordonnées de la taverne non précisées sur cette page ; (0,-3) tiré des pages Mort au rat ! et Produits naturels.'],
  },
  {
    title: 'Espoirs et tragédies', success: EN_ROUTE, source: 'espoirs-et-trageacutedies.html', min: null, reco: 5,
    prereqs: ['Le village dans les nuages'], giver: 'Fécaline', launch: { place: 'Incarnam (bibliothèque)', xy: [2, -3] },
    conditions: ['Avoir terminé Le village dans les nuages.'],
    steps: [
      "Écouter Fécaline puis lire le livre sur la légende de Rykke Errel, dans le coin bas de la bibliothèque.",
      'Reparler à Fécaline, qui vous demande de rencontrer trois chercheurs de Dofus.',
      'Lykhen Lesurviven en (-2,-3).',
      'Aléha, Ecaflip, dans la taverne (0,-3) : lancer les dés avec elle.',
      "Oskar Khas en (2,-1) : un Feu Maléfique apparaît et vous attaque — combat seul.",
      'Revenir voir Fécaline en (2,-3) : la quête est terminée et Dans la gueule du Milimilou se débloque.',
    ],
    resources: [], fights: [{ text: 'Feu Maléfique (1 combat), à (2,-1)', mode: 'seul' }], dungeon: null,
    rewards: { xp: 2576, kamas: 63, items: [I(5, 'Queues de Chapardam')] },
    notes: [], toVerify: [],
  },
  {
    title: 'Dans la gueule du Milimilou', success: EN_ROUTE, source: 'dans-la-gueule-du-milimilou.html', min: null, reco: 8,
    prereqs: ['Espoirs et tragédies'], giver: 'Fécaline', launch: { place: 'Incarnam (bibliothèque)', xy: [2, -3] },
    conditions: ['Avoir terminé Espoirs et tragédies.', "Le combat contre le Milimilou peut être évité en lui offrant un Pot de Confiture, obtenu via La galette secrète (à terminer avant de le donner)."],
    related: [{ title: 'La galette secrète', note: 'Fournit le Pot de Confiture qui permet d\'éviter le combat ; relation facultative, pas un prérequis.' }],
    steps: [
      'Fécaline vous parle de Hargnok et du Milimilou et vous envoie questionner le fossoyeur.',
      'Rejoindre Klasmor, le fossoyeur, en (5,-1) et l\'interroger sur le Milimilou.',
      "Aller sur la carte de gauche et cliquer sur la grille du tombeau pour entrer (alternative : traverser le donjon gardé par Klasmor).",
      'Parler au Milimilou pour lancer le combat (seul) — ou le contourner avec le Pot de Confiture.',
      'Après le combat, Hargnok apparaît : le Milimilou n\'était autre que lui.',
      'Retourner voir Fécaline en (2,-3) : la quête est terminée et Destination Astrub se débloque.',
    ],
    resources: [R('Pot de Confiture', 1, 'Optionnel : récompense de la quête La galette secrète ; permet d\'éviter le combat.', 'objet de quête')],
    fights: [{ text: 'Milimilou (1 combat) ; sorts connus : Grognement (+2 PM, 1 tour), Éventration (neutre, corps à corps uniquement)', mode: 'seul', optional: true }],
    dungeon: null,
    rewards: { xp: 5085, kamas: 122, items: [I(1, 'Tête de Marteau en Jade')] },
    notes: ['Rester hors de portée de corps à corps du Milimilou évite ses dégâts, selon la source.'],
    toVerify: ['Coordonnées de la grille du tombeau non indiquées : À vérifier.'],
  },
  {
    title: 'Destination Astrub', success: EN_ROUTE, source: 'destination-astrub.html', min: null, reco: 10,
    prereqs: ['Dans la gueule du Milimilou'], giver: 'Fécaline', launch: { place: 'Incarnam (bibliothèque)', xy: [2, -3] },
    conditions: ['Avoir terminé Dans la gueule du Milimilou.'],
    unlocksText: ["Les principes d'Archie m'aident (quête d'Astrub, sans fiche dédiée sur le site)."],
    steps: [
      'Fécaline confirme que vous pouvez quitter Incarnam (ou finir d\'abord les autres quêtes de l\'île).',
      'Rejoindre Maître Anemo en (4,-3), répondre que vous voulez explorer le Monde des Douze, puis s\'approcher du portail.',
      'Cliquer sur le Portail vers Astrub : vous arrivez au Temple des Douze.',
      "Parler à l'Envoyée des Douze pour terminer la quête.",
    ],
    resources: [], fights: [], dungeon: null,
    rewards: { xp: 3474, kamas: 84, items: [I(1, "Bouclier d'Incarnam")] },
    notes: [], toVerify: [],
  },
  {
    title: 'Transport peu commun', success: POUSSE, source: 'transport-peu-commun.html', min: null, reco: 3,
    prereqs: [], giver: 'Ternette', launch: { place: 'Incarnam', xy: [-1, -3] }, conditions: [],
    steps: [
      "Dire à Ternette (-1,-3) que vous voulez explorer l'île : elle vous explique les zaaps.",
      'Rejoindre Xélora Fistol au zaap des Pâturages en (2,-5) et l\'interroger sur l\'origine des zaaps.',
      'Examiner le zaap (clic) — découverte du zaap.',
      'Retourner voir Ternette en (-1,-3) : la quête est terminée et Des vestiges de légende se débloque.',
    ],
    resources: [], fights: [], dungeon: null,
    rewards: { xp: 556, kamas: 24, items: [I(5, 'Pétales Diaphanes')] },
    notes: [], toVerify: [],
  },
  {
    title: 'Des vestiges de légende', success: POUSSE, source: 'des-vestiges-de-leacutegende.html', min: null, reco: 5,
    prereqs: ['Transport peu commun'], giver: 'Ternette', launch: { place: 'Incarnam', xy: [-1, -3] },
    conditions: ['Avoir terminé Transport peu commun.', "Visiter au moins 5 des 12 vestiges, situés dans 5 zones différentes de l'île."],
    steps: [
      'Ternette vous demande de visiter des vestiges laissés par les Dieux ; la stèle raconte leur histoire.',
      'Exemple de parcours : Sacrieur en (-2,-2) (lac), Crâ en (1,-1) (forêt), Pandawa en (0,-3) (taverne / route des âmes), Ecaflip en (0,-5) (champs), Féca en (1,-5) (pâturages).',
      'Retourner voir Ternette en (-1,-3) : la quête est terminée et Vu du ciel se débloque.',
    ],
    resources: [], fights: [], dungeon: null,
    rewards: { xp: 2127, kamas: 52, items: [I(5, 'Baves de Bouftou')] },
    notes: [], toVerify: [],
  },
  {
    title: 'Vu du ciel', success: POUSSE, source: 'vu-du-ciel.html', min: null, reco: 6,
    prereqs: ['Des vestiges de légende'], giver: 'Ternette', launch: { place: 'Incarnam', xy: [-1, -3] },
    conditions: ['Avoir terminé Des vestiges de légende.'],
    steps: [
      'Interroger Ternette sur le Monde des Douze : elle vous envoie voir Matu Vuh et Galilea.',
      "Matu Vuh en (-1,-6) : regarder dans sa lunette (île de Moon, île des Wabbits, Sufokia, Astrub).",
      "Galilea en (-1,1) : regarder dans sa lunette (île d'Otomaï, Frigost, Amakna).",
      'Retourner voir Ternette en (-1,-3) pour terminer la quête.',
    ],
    resources: [], fights: [], dungeon: null,
    rewards: { xp: 2867, kamas: 68, items: [I(5, 'Queues de Chapardam')] },
    notes: [], toVerify: [],
  },
  {
    title: "Mise à l'épreuve", success: MILICE, source: 'mise-agrave-leacutepreuve.html', min: null, reco: 3,
    prereqs: [], giver: 'Capitaine des Kerubims', launch: { place: 'Incarnam (milice)', xy: [0, -4] },
    conditions: [], discoveredVia: ['Le village dans les nuages'],
    steps: [
      'Proposer vos services au Capitaine des Kerubims (0,-4).',
      "Monter à l'étage de la tour et annoncer à la Caporale Mynerve que vous passez le test d'aptitude.",
      'La battre en combat (seul) ; elle utilise Bourrasque (neutre, en ligne, repousse de 3 cases).',
      'Le Capitaine confirme votre entrée dans la milice : la quête est terminée et Champs de bataille se débloque.',
    ],
    resources: [], fights: [{ text: 'Caporale Mynerve (1 combat)', mode: 'seul' }], dungeon: null,
    rewards: { xp: 556, kamas: 12, items: [I(5, 'Feux Intérieurs')] },
    notes: [], toVerify: [],
  },
  {
    title: 'Champs de bataille', success: MILICE, source: 'champs-de-bataille.html', min: null, reco: 5,
    prereqs: ["Mise à l'épreuve"], giver: 'Capitaine des Kerubims', launch: { place: 'Incarnam (milice)', xy: [0, -4] },
    conditions: ["Avoir terminé Mise à l'épreuve."],
    steps: [
      'Le Capitaine vous charge de nettoyer les champs des créatures non réincarnées.',
      'Vaincre une créature de chaque espèce listée dans la zone Champs.',
      'Faire son rapport au Capitaine en (0,-4) : la quête est terminée et Coups d\'épée dans l\'eau se débloque.',
    ],
    resources: [], fights: [{ text: `1 victoire par espèce listée, zone Champs. ${FIGHT_LIST_TBD}`, mode: TO_CHECK }], dungeon: null,
    rewards: { xp: 2127, kamas: 52, items: [I(5, 'Pétales Diaphanes')] },
    notes: [], toVerify: [FIGHT_LIST_TBD],
  },
  {
    title: "Coups d'épée dans l'eau", success: MILICE, source: 'coups-deacutepeacutee-dans-leau.html', min: null, reco: 6,
    prereqs: ['Champs de bataille'], giver: 'Capitaine des Kerubims', launch: { place: 'Incarnam (milice)', xy: [0, -4] },
    conditions: ['Avoir terminé Champs de bataille.'],
    steps: [
      'Le Capitaine veut calmer les Gloots qui gênent les habitants.',
      'Dans la zone Lac, vaincre 2 Petits Gloots, 2 Plikplok et 1 Grand Splatch.',
      "Rendre compte au Capitaine en (0,-4) : la quête est terminée et Décime-moi des bouftous se débloque.",
    ],
    resources: [], fights: [{ text: '2 Petits Gloots, 2 Plikplok, 1 Grand Splatch (zone Lac)', mode: TO_CHECK }], dungeon: null,
    rewards: { xp: 2867, kamas: 68, items: [I(5, 'Peaux de Gloot')] },
    notes: [], toVerify: ['Mode solo/groupe des combats non précisé par la source.'],
  },
  {
    title: 'Décime-moi des bouftous', success: MILICE, source: 'deacutecime-moi-des-bouftous.html', min: null, reco: 7,
    prereqs: ["Coups d'épée dans l'eau"], giver: 'Capitaine des Kerubims', launch: { place: 'Incarnam (milice)', xy: [0, -4] },
    conditions: ["Avoir terminé Coups d'épée dans l'eau."],
    steps: [
      'Le Capitaine souhaite pousser les bouftous vers la réincarnation.',
      'Dans la zone Pâturages, vaincre un Bouftou de chaque race listée.',
      'Retourner voir le Capitaine en (0,-4) : la quête est terminée et Chasse aux chapardams se débloque.',
    ],
    resources: [], fights: [{ text: `1 Bouftou de chaque race listée, zone Pâturages. ${FIGHT_LIST_TBD}`, mode: TO_CHECK }], dungeon: null,
    rewards: { xp: 3330, kamas: 84, items: [I(5, 'Laines Célestes')] },
    notes: [], toVerify: [FIGHT_LIST_TBD],
  },
  {
    title: 'Chasse aux chapardams', success: MILICE, source: 'chasse-aux-chapardams.html', min: null, reco: 8,
    prereqs: ['Décime-moi des bouftous'], giver: 'Capitaine des Kerubims', launch: { place: 'Incarnam (milice)', xy: [0, -4] },
    conditions: ['Avoir terminé Décime-moi des bouftous.'],
    steps: [
      'Le Capitaine craint que les Chapardams ne s\'en prennent aux habitants.',
      'Vaincre 2 Ronronchons, 2 Tigrimas et 2 Chakrobats.',
      'Faire son rapport en (0,-4) : la quête est terminée et Leçon d\'humilité se débloque.',
    ],
    resources: [], fights: [{ text: '2 Ronronchons, 2 Tigrimas, 2 Chakrobats', mode: TO_CHECK }], dungeon: null,
    rewards: { xp: 4197, kamas: 102, items: [I(5, 'Queues de Chapardam')] },
    notes: [], toVerify: ['Mode solo/groupe des combats non précisé par la source.'],
  },
  {
    title: "Leçon d'humilité", success: MILICE, source: 'leccedilon-dhumiliteacute.html', min: null, reco: 8,
    prereqs: ['Chasse aux chapardams'], giver: 'Capitaine des Kerubims', launch: { place: 'Incarnam (milice)', xy: [0, -4] },
    conditions: ['Avoir terminé Chasse aux chapardams.'],
    steps: [
      "Le Capitaine vous demande de neutraliser une Osamodas qui attaque les aventuriers.",
      'Trouver Kruella Freuz en (1,0) et la défier.',
      "Elle lance Souffle Empoisonné (neutre) et invoque un Bouftou, qu'elle peut renforcer ; l'invocation utilise Contusion (neutre, état pesanteur).",
      'Rapporter votre victoire au Capitaine en (0,-4) : la quête est terminée et Des chafers qui marchent se débloque.',
    ],
    resources: [], fights: [{ text: 'Kruella Freuz, Osamodas (1 combat), à (1,0)', mode: 'seul (cohérent avec le récapitulatif du succès ; À vérifier)' }], dungeon: null,
    rewards: { xp: 4197, kamas: 102, items: [I(5, "Volves d'Aminite")] },
    notes: [], toVerify: ['Mode solo non indiqué explicitement sur la page de la quête.'],
  },
  {
    title: 'Des chafers qui marchent', success: MILICE, source: 'des-chafers-qui-marchent.html', min: null, reco: 9,
    prereqs: ["Leçon d'humilité"], giver: 'Capitaine des Kerubims', launch: { place: 'Incarnam (milice)', xy: [0, -4] },
    conditions: ["Avoir terminé Leçon d'humilité."],
    unlocksText: ["Valide le succès Service dans la milice."],
    steps: [
      "Le Capitaine explique que la malédiction du cimetière crée des chafers ; l'un d'eux a volé un sac de bijoux.",
      'Vaincre un chafer de chaque espèce, puis trouver le Tombeau de Percy Klop en (4,1).',
      'Entrer dans le tombeau, cliquer sur la tombe et parler à Percy Klop pour le combattre (Estocrâme feu, Coup du Chafer terre au corps à corps).',
      'Récupérer le Sac de Bijoux, le rendre au Capitaine en (0,-4) : la quête est terminée et le succès est débloqué.',
    ],
    resources: [R('Sac de Bijoux', 1, 'Récupéré sur Percy Klop à la fin du combat.', 'objet de quête')],
    fights: [{ text: `Un chafer de chaque espèce (${TO_CHECK}) puis Percy Klop (1 combat), tombeau en (4,1)`, mode: 'seul (cohérent avec le récapitulatif du succès ; À vérifier)' }], dungeon: null,
    rewards: { xp: 4733, kamas: 120, items: [I(5, 'Os de Chafer')] },
    notes: [], toVerify: ['Liste des espèces de chafers à vaincre non lisible dans le texte de la source.', 'Mode solo non indiqué explicitement.'],
  },
  {
    title: 'Produits naturels', success: METIER, source: 'produits-naturels.html', min: null, reco: 5,
    prereqs: [], giver: 'Berb Nhin', launch: { place: 'Incarnam', xy: [0, -3] },
    conditions: ["Demander à Berb Nhin comment devenir Fils d'Incarnam, puis dire que vous êtes prêt à prouver votre valeur."],
    discoveredVia: ['Le village dans les nuages'],
    steps: [
      "Parler à Berb Nhin en (0,-3) : il évaluera vos talents d'artisan pour le titre Fils d'Incarnam.",
      'Réunir 4 Blés, 4 Goujons et 4 Orties (métiers niveau 1 suffisants).',
      "Atelier des Paysans en (-1,-4) : cuire le Pain d'Incarnam au four (Blé).",
      'Atelier des Alchimistes en (-2,-2) : fabriquer la Potion de Mini Soin à l\'alambic (Orties).',
      'Atelier des Pêcheurs en (0,-1) : préparer le Goujon en Tranche au plan de travail (Goujons).',
      'Rapporter les trois produits à Berb Nhin en (0,-3) : la quête est terminée et Le métier des aventuriers se débloque.',
    ],
    resources: [
      R('Blé', 4, "Récolte, surtout au nord d'Incarnam et dans les Champs (nord-ouest), ou achat en HDV."),
      R('Goujon', 4, "Pêche au bord du Lac d'Incarnam (sud-ouest), ou achat en HDV."),
      R('Ortie', 4, "Récolte partout à Incarnam sauf au cimetière (plus fréquente en Forêt), ou achat en HDV."),
    ],
    fights: [], dungeon: null,
    rewards: { xp: 1748, kamas: 38, items: [I(5, 'Eaux Potables'), I(5, 'Poudres de Perlinpainpain')] },
    notes: [], toVerify: [],
  },
  {
    title: 'Le métier des aventuriers', success: METIER, source: 'le-metier-des-aventuriers.html', min: 1, reco: null,
    prereqs: ['Produits naturels'], giver: 'Berb Nhin', launch: { place: 'Incarnam (devant la taverne)', xy: [0, -3] },
    conditions: ['Avoir terminé Produits naturels.', "Équiper le Couteau de chasse de Berb Nhin à la place de l'arme de corps à corps."],
    steps: [
      'Berb Nhin (0,-3) vous confie un couteau de chasse : équipez-le à la place de votre arme.',
      "Obtenir 1 Viande Intangible en combattant des créatures d'Incarnam avec le couteau équipé.",
      "Atelier des chasseurs en (-1,-2) : « Préparer une viande » au plan de travail pour fabriquer 1 Bouillon de chair.",
      'Montrer le bouillon à Berb Nhin en (0,-3) : la quête est terminée et La hache et la pioche se débloque.',
    ],
    resources: [R('Viande Intangible', 1, "Environ 59 % de base sur n'importe quelle créature d'Incarnam, couteau équipé (ou combats dans une zone).", 'ressource')],
    fights: [{ text: "Combats contre des monstres d'une zone d'Incarnam pour obtenir la viande", mode: TO_CHECK }], dungeon: null,
    rewards: { xp: 2146, kamas: 52, items: [I(5, 'Plumes Chimériques'), I(5, 'Laines Célestes')] },
    notes: ['Le Couteau de chasse est remis par Berb Nhin (et retiré à la fin de Préparation au combat).'], toVerify: ['Zone de combat exacte non précisée par la source.'],
  },
  {
    title: 'La hache et la pioche', success: METIER, source: 'la-hache-et-la-pioche.html', min: null, reco: 6,
    prereqs: ['Le métier des aventuriers'], giver: 'Berb Nhin', launch: { place: 'Incarnam', xy: [0, -3] },
    conditions: ['Avoir terminé Le métier des aventuriers.'],
    steps: [
      'Berb Nhin (0,-3) vous demande 1 Planche Agglomérée et 1 Ferrite.',
      'Réunir 10 Bois de Frêne et 10 Fer.',
      'Atelier des mineurs en (2,-4) : fondre les 10 Fer au moule pour obtenir la Ferrite.',
      'Atelier des Bûcherons en (2,-2) : scier les 10 Bois de Frêne pour obtenir la Planche Agglomérée.',
      'Apporter les deux objets à Berb Nhin en (0,-3) : la quête est terminée et Boune un jour, boune toujours se débloque.',
    ],
    resources: [
      R('Bois de Frêne', 10, 'Récolte dans la zone Forêt (très convoité) ou HDV des bûcherons à Astrub.'),
      R('Fer', 10, "Mine d'Incarnam, entrée en (2,-4) ou (3,-4), ou HDV des mineurs à Astrub."),
    ],
    fights: [], dungeon: null,
    rewards: { xp: 2893, kamas: 68, items: [I(5, "Volves d'Aminite"), I(5, 'Feux Intérieurs')] },
    notes: ['Produit 1 Planche Agglomérée et 1 Ferrite (réutilisées dans Préparation au combat).'], toVerify: [],
  },
  {
    title: 'Boune un jour, boune toujours', success: METIER, source: 'boune-un-jour-boune-toujours.html', min: null, reco: 7,
    prereqs: ['La hache et la pioche'], giver: 'Berb Nhin', launch: { place: 'Incarnam', xy: [0, -3] },
    conditions: ['Avoir terminé La hache et la pioche.', 'Métiers de niveau 1 suffisants.'],
    steps: [
      'Berb Nhin (0,-3) demande la panoplie du Boune complète (6 pièces : amulette, anneau, bottes, ceinture, cape, coiffe).',
      'Réunir les ressources (voir la liste ci-dessous).',
      "Atelier des bijoutiers en (1,-4) : fabriquer Le S'Mesme (2 Goujons + 2 Plumes Chimériques) et Le Plussain (2 Blés + 2 Feux Intérieurs).",
      'Atelier des cordonniers en (0,-2) : Les Incrustes (2 Goujons + 2 Pétales Diaphanes) et La Spamette (2 Peaux de Gloot + 2 Orties).',
      'Atelier des tailleurs en (0,-2) : La Cape S\'loque (2 Blés + 2 Cendres Éternelles) et Le Floude (2 Laines Célestes + 2 Orties).',
      "Montrer la panoplie à Berb Nhin en (0,-3) : la quête est terminée et Préparation au combat se débloque.",
    ],
    resources: [
      R('Ortie', 4, 'Récolte partout à Incarnam sauf au cimetière, ou HDV.'),
      R('Goujon', 4, "Pêche au Lac d'Incarnam, ou HDV."),
      R('Blé', 4, "Récolte (nord d'Incarnam / Champs), ou HDV."),
      R('Plume Chimérique', 2, 'Drop uniquement sur le Tofu Chimérique des Champs (~49 % de base), ou HDV.'),
      R('Feu Intérieur', 2, 'Drop sur les créatures de la Route des âmes (~49 % de base), ou HDV.'),
      R('Pétale Diaphane', 2, "Drop sur les monstres des Champs d'Incarnam (~48-49 % de base), ou HDV."),
      R('Peau de Gloot', 2, 'Drop sur les monstres de la zone Lac (~48-49 % de base), ou HDV.'),
      R('Cendres Éternelles', 2, 'Drop sur les monstres de la Route des âmes et de la Forêt (~48-49 % de base), ou HDV.'),
      R('Laine Céleste', 2, "Drop sur les Bouftous des Pâturages d'Incarnam (~48 % de base), ou HDV."),
    ],
    fights: [{ text: 'Combats facultatifs pour obtenir les drops listés', mode: TO_CHECK }], dungeon: null,
    rewards: { xp: 6724, kamas: 169, items: [I(5, 'Cendres Éternelles'), I(5, 'Queues de Chapardam')] },
    notes: ['Les ressources peuvent toutes être achetées en HDV ou à d\'autres joueurs.'], toVerify: [],
  },
  {
    title: 'Préparation au combat', success: METIER, source: 'preparation-au-combat.html', min: 1, reco: null,
    prereqs: ['Boune un jour, boune toujours'], giver: 'Berb Nhin', launch: { place: 'Incarnam', xy: [0, -3] },
    conditions: ['Avoir terminé Boune un jour, boune toujours.'],
    unlocksText: ["Valide le succès C'est le métier qui rentre ; le couteau de chasse est retiré en fin de quête."],
    steps: [
      "Berb Nhin (0,-3) demande d'ajouter une épée et un bouclier à la panoplie du Boune, plus la clef de la Crypte de Kardorim.",
      'Réunir 5 Cendres Éternelles, 4 Viandes Intangibles, 3 Reliques d\'Incarnam, 1 Ferrite et 1 Planche Agglomérée.',
      'Atelier des Façonneurs en (3,-3) : La Halte Efkat (bouclier) = 2 Viandes Intangibles + 1 Planche Agglomérée.',
      'Atelier des Forgerons en (2,-4) : Bounihimée (épée) = 2 Viandes Intangibles + 1 Ferrite (à l\'enclume).',
      'Atelier des Bricoleurs en (1,-2) : Clef de la Crypte de Kardorim = 3 Reliques d\'Incarnam + 5 Cendres Éternelles (à l\'établi).',
      'Montrer les trois objets à Berb Nhin en (0,-3) : la quête est terminée et le succès est débloqué.',
    ],
    resources: [
      R('Cendres Éternelles', 5, 'Drop sur les monstres de la Route des âmes et de la Forêt, ou HDV.'),
      R('Viande Intangible', 4, "Drop sur les créatures d'Incarnam avec le couteau de chasse équipé (~59 % de base), ou HDV."),
      R("Relique d'Incarnam", 3, "Méthode d'obtention non précisée par la source : À vérifier."),
      R('Ferrite', 1, 'Fabriquée dans La hache et la pioche.', 'ressource fabriquée'),
      R('Planche Agglomérée', 1, 'Fabriquée dans La hache et la pioche.', 'ressource fabriquée'),
    ],
    fights: [], dungeon: null,
    rewards: { xp: 4236, kamas: 102, items: [I(5, 'Os de Chafer'), I(5, "Reliques d'Incarnam")] },
    notes: [], toVerify: ["Origine des Reliques d'Incarnam à vérifier.", 'Ferrite/Planche : consommation exacte à vérifier (voir La hache et la pioche).'],
  },
  {
    title: 'La galette secrète', success: RAMDAM, source: 'la-galette-secregravete.html', min: null, reco: 7,
    prereqs: [], giver: 'Anta Brok', launch: { place: 'Incarnam', xy: [1, -2] }, conditions: [],
    steps: [
      'Anta Brok (1,-2) a besoin d\'aide pour réussir un dessert et vous remet une recette secrète.',
      'Réunir 10 Blés, 4 Poudres de Perlinpainpain, 2 Œufs Chimériques, 1 Lailait, 4 Cendres Éternelles et 4 Baves de Bouftou.',
      "Lire la recette dans l'inventaire de quête AVANT de fabriquer la galette, sinon la quête ne progresse pas (il faudrait relire puis refaire une galette).",
      "Atelier des Paysans en (-1,-4) : cuire les ingrédients de la recette (un mauvais placement ne fait pas perdre les ingrédients).",
      'Rapporter la galette à Anta Brok (1,-2).',
      'Aller chez Pipelette en (2,-3) : elle donne un pot de confiture contre 5 Orties.',
      'Rapporter le Pot de Confiture à Anta Brok (1,-2) : la quête est terminée.',
    ],
    resources: [
      R('Blé', 10, "Récolte, principalement au nord d'Incarnam, ou HDV."),
      R('Poudre de Perlinpainpain', 4, 'Drop ~10-14 % de base sur les monstres des Champs (hors Tofus), ou HDV.'),
      R('Œuf Chimérique', 2, 'Drop ~49 % sur le Tofu Chimérique des Champs, uniquement quête en cours.', 'objet de quête'),
      R('Lailait', 1, 'Achat à Grobid, taverne (0,-3), pour 4 kamas.'),
      R('Cendres Éternelles', 4, "Drop ~50-54 % de base dans la Forêt d'Incarnam, ou HDV."),
      R('Bave de Bouftou', 4, "Drop ~50-54 % de base sur les Bouftous des Pâturages, ou HDV."),
      R('Ortie', 5, "Récolte partout à Incarnam ; remises à Pipelette pour le Pot de Confiture."),
    ],
    fights: [{ text: 'Combats facultatifs pour les drops listés', mode: TO_CHECK }], dungeon: null,
    rewards: { xp: 3330, kamas: 84, items: [I(5, 'Œufs de Tofu')] },
    notes: ['Goûter la confiture donne la malédiction Nausée (vert) jusqu\'au prochain combat. Le Pot de Confiture permet d\'éviter le combat de Dans la gueule du Milimilou.'],
    toVerify: [],
  },
  {
    title: 'Mort au rat !', success: RAMDAM, source: 'mort-au-rat.html', min: null, reco: 7,
    prereqs: [], giver: "Offre d'emploi sur la façade de la taverne (Grobid pour la suite)", launch: { place: 'Incarnam (taverne)', xy: [0, -3] }, conditions: [],
    steps: [
      "Lire l'offre d'emploi sur la façade de la taverne (0,-3) et l'accepter.",
      "Entrer, parler à Grobid et acheter une Limonade pour 1 kama.",
      'Descendre à la cave, cibler la tireuse avec la limonade et cliquer sur la tireuse : le Rat Soiffé sort.',
      'Le combattre (Mordillage : neutre, corps à corps uniquement).',
      'Remonter annoncer à Grobid que le rat a disparu : la quête est terminée.',
    ],
    resources: [R('Limonade d\'Incarnam', 1, 'Achat à Grobid pour 1 kama.', 'objet de quête')],
    fights: [{ text: 'Rat Soiffé (1 combat), cave de la taverne', mode: 'seul (cohérent avec le récapitulatif du succès ; À vérifier)' }], dungeon: null,
    rewards: { xp: 3330, kamas: 84, items: [I(2, 'Poudres de Perlinpainpain'), I(2, 'Pétales Diaphanes')] },
    notes: [], toVerify: ['Mode solo non indiqué explicitement sur la page de la quête.'],
  },
  {
    title: 'Cryptologie', success: RAMDAM, source: 'cryptologie.html', min: null, reco: 10,
    prereqs: [], giver: TO_CHECK, launch: { place: 'Incarnam (cimetière)', xy: [5, -1] },
    conditions: ['Entrer dans le donjon avec le Trousseau de Clef ou une clef (la Clef de la Crypte de Kardorim se fabrique dans Préparation au combat — lien non confirmé comme prérequis).'],
    steps: [
      'Terminer le donjon Crypte de Kardorim (avec trousseau ou clef).',
      'Avant de sortir, parler à Kardorim et lui demander qui il est : la quête est terminée.',
    ],
    resources: [R('Clef de la Crypte de Kardorim ou Trousseau de Clef', 1, 'Clef : fabriquée dans Préparation au combat ; Trousseau : récompense du succès Sur de bonnes bases (1 utilisation par semaine).', 'objet d\'accès')],
    fights: [{ text: 'Combats du donjon Crypte de Kardorim', mode: TO_CHECK }],
    dungeon: { name: 'Crypte de Kardorim', condition: 'Terminer le donjon puis parler à Kardorim avant de sortir.' },
    rewards: { xp: 11473, kamas: 280, items: [I(5, 'Os de Chafer')] },
    notes: [], toVerify: ['PNJ donneur non nommé par la page (position (5,-1) = fossoyeur Klasmor selon Dans la gueule du Milimilou).', 'Détail des combats du donjon et mode solo/groupe : À vérifier.'],
  },
  {
    title: 'Un peu de pigment', success: RAMDAM, source: 'un-peu-de-pigment.html', min: null, reco: 10,
    prereqs: [], giver: 'Marylork', launch: { place: 'Incarnam', xy: [3, -5] }, conditions: [],
    steps: [
      "Parler à Marylork (3,-5) : il n'a plus de gouache verte et demande de la Poudre d'Aminite.",
      "Entrer dans la mine d'Incarnam en (2,-4) et battre des Aminites jusqu'à obtenir 3 Poudres d'Aminite.",
      'Ramener les poudres à Marylork en (3,-5) : la quête est terminée.',
    ],
    resources: [R("Poudre d'Aminite", 3, "Drop ~40-44 % sur les Aminites de la mine d'Incarnam (entrée (2,-4)), uniquement quête en cours.", 'objet de quête')],
    fights: [{ text: "Combats contre des Aminites dans la mine d'Incarnam", mode: TO_CHECK }], dungeon: null,
    rewards: { xp: 2867, kamas: 68, items: [I(5, 'Plumes Chimériques')] },
    notes: [], toVerify: ['Mode solo/groupe non précisé par la source.'],
  },
];

// Prerequis externes : fiches existantes (Tutoriel guide), seulement enrichies de relations/source.
export const INCARNAM_EXTERNAL_QUESTS = [
  {
    title: "L'anneau de tous les dangers", source: 'l-anneau-de-tous-les-dangers.html', min: 1, reco: null,
    prereqs: ['Premières armes'], giver: 'Ganymède puis Maître Hoboulo', launch: { place: 'Temple Céleste (tutoriel guidé)', xy: null },
    unlocksText: [],
    resourcesSummary: '1 Ortie, 1 Goujon, 1 Bois de Frêne, 1 Fer, 1 Blé (récoltés dans la salle), puis fabrication d\'un anneau.',
    rewardsText: 'Aucune',
  },
  {
    title: 'Sous le regard des dieux', source: 'sous-le-regard-des-dieux.html', min: 1, reco: null,
    prereqs: ["L'anneau de tous les dangers"], giver: 'Maître Hoboulo', launch: { place: 'Temple Céleste (tutoriel guidé)', xy: null },
    unlocksText: ['Succès Sur de bonnes bases (Trousseau de Clef).'],
    resourcesSummary: 'Aucune.',
    rewardsText: 'Aucune (débloque le succès Sur de bonnes bases)',
  },
];

// --- Construction des fiches ---------------------------------------------------------------
const fmtNum = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const link = (title) => `[${title}](/dofus/quetes/${slug(title)})`;
const xyText = (xy) => (xy ? `(${xy[0]},${xy[1]})` : null);
const itemsText = (items) => items.map((i) => `${i.qty} x ${i.name}`);

export function rewardsLines(r) {
  return [r.xp != null ? `${fmtNum(r.xp)} XP` : null, r.kamas != null ? `${fmtNum(r.kamas)} kamas` : `Kamas : ${TO_CHECK}`, ...itemsText(r.items)].filter(Boolean);
}

const levelText = (q) => [q.min != null ? `Niveau minimum : ${q.min}` : null, q.reco != null ? `Niveau recommandé : ${q.reco}` : null].filter(Boolean).join(' · ') || `Niveau : ${TO_CHECK}`;

const allSuccessTitles = INCARNAM_SUCCESSES.map((s) => s.title);
const allQuests = [...INCARNAM_QUESTS, ...INCARNAM_EXTERNAL_QUESTS];

// Relation inverse (quetes debloquees) calculee depuis les prerequis explicites.
export function unlockedBy(title) {
  return allQuests.filter((q) => (q.prereqs || []).includes(title)).map((q) => q.title);
}
const questSuccess = (q) => INCARNAM_SUCCESSES.find((s) => s.title === q.success) || null;
const nextSuccessUnlock = { 'Préparation au combat': METIER, 'Des chafers qui marchent': MILICE };

export function buildQuestExtra(q) {
  const unlocks = unlockedBy(q.title);
  const status = (q.toVerify && q.toVerify.length) ? 'partielle' : 'complète';
  return {
    kind: 'quest',
    zone: q.success ? 'Incarnam' : 'Incarnam — Temple Céleste (tutoriel guidé)',
    parent: q.success ? { slug: slug(q.success), title: q.success } : null,
    minLevel: q.min, recommendedLevel: q.reco,
    giver: q.giver || TO_CHECK,
    launchXY: xyText(q.launch.xy), launchPlace: q.launch.place,
    prerequisites: (q.prereqs || []).map((t) => ({ slug: slug(t), title: t })),
    conditions: q.conditions || [],
    unlocks: [...unlocks.map((t) => ({ slug: slug(t), title: t })), ...(nextSuccessUnlock[q.title] ? [{ slug: slug(nextSuccessUnlock[q.title]), title: nextSuccessUnlock[q.title] }] : [])],
    unlocksText: q.unlocksText || [],
    related: [...(q.discoveredVia || []).map((t) => ({ slug: slug(t), title: t, note: 'Quête où cette fiche est présentée ; relation de découverte, pas un prérequis.' })), ...(q.related || []).map((r) => ({ slug: slug(r.title), title: r.title, note: r.note }))],
    resources: q.resources || [],
    resourcesSummary: q.resourcesSummary || null,
    fights: q.fights || [], dungeon: q.dungeon || null,
    rewards: q.rewards ? rewardsLines(q.rewards) : [q.rewardsText],
    notes: q.notes || [],
    toVerify: q.toVerify || [],
    status,
    sourceUrl: `${INCARNAM_SOURCE_BASE}${q.source}`, verifiedAt: INCARNAM_VERIFIED_AT,
  };
}

const lk = (t) => `[${t}](/dofus/quetes/${slug(t)})`;

function questDetails(q) {
  const x = buildQuestExtra(q);
  const prereq = x.prerequisites.length ? x.prerequisites.map((p) => `Quête : ${lk(p.title)}.`) : [NO_PREREQ];
  const planParts = [
    q.resources?.length ? `Ressources : ${q.resources.map((r) => `${r.qty} x ${r.name}`).join(', ')}` : null,
    q.fights?.length ? `Combats : ${q.fights.map((f) => f.text).join(' ; ')}` : null,
    q.dungeon ? `Donjon : ${q.dungeon.name}` : null,
  ].filter(Boolean);
  return {
    level: levelText(q),
    prerequisites: [...prereq, ...x.conditions],
    launch: `${q.launch.place} ${xyText(q.launch.xy) || ''} — ${x.giver}.`.replace(/\s+/g, ' '),
    reward: x.rewards.join(' ; '),
    plan: planParts.join(' ; ') || 'Aucun objet ni combat indiqué par la source.',
    important: [...x.notes, ...(x.toVerify.length ? [`À vérifier : ${x.toVerify.join(' ')}`] : [])].join('\n') || 'Aucune condition spéciale indiquée par la source.',
    steps: q.steps,
    extra: x,
  };
}

export function buildSuccessExtra(s) {
  const quests = s.quests.map((title) => INCARNAM_QUESTS.find((q) => q.title === title));
  return {
    kind: 'success', zone: 'Incarnam', parent: null,
    quests: quests.map((q) => ({ slug: slug(q.title), title: q.title, level: levelText(q), rewards: rewardsLines(q.rewards), status: buildQuestExtra(q).status })),
    rewards: rewardsLines(s.rewards), globalNeeds: s.globalNeeds,
    toVerify: s.toVerify,
    status: s.toVerify.length ? 'partielle' : 'complète',
    sourceUrl: `${INCARNAM_SOURCE_BASE}${s.source}`, listingUrl: INCARNAM_SOURCE_LISTING, verifiedAt: INCARNAM_VERIFIED_AT,
    notes: ['Ressources et besoins du récapitulatif = total pour le succès ; ne pas les ajouter une seconde fois aux besoins de chaque quête.'],
  };
}

const successLevelText = (s) => {
  const recos = s.quests.map((t) => INCARNAM_QUESTS.find((q) => q.title === t)).map((q) => q.reco).filter((n) => n != null);
  const mins = s.quests.map((t) => INCARNAM_QUESTS.find((q) => q.title === t)).map((q) => q.min).filter((n) => n != null);
  return `Niveaux recommandés des quêtes : ${Math.min(...recos)} à ${Math.max(...recos)}${mins.length ? ` · Niveau minimum 1 pour ${mins.length} quête(s)` : ' · Aucun niveau minimum indiqué'}`;
};

// Fusionne les donnees structurees avec les fiches existantes (conserve les champs existants non remplaces).
export function buildIncarnamDetails(existing = {}) {
  const out = {};
  for (const q of INCARNAM_QUESTS) out[slug(q.title)] = questDetails(q);
  for (const q of INCARNAM_EXTERNAL_QUESTS) {
    const key = slug(q.title);
    out[key] = { ...(existing[key] || {}), extra: buildQuestExtra(q) };
  }
  for (const s of INCARNAM_SUCCESSES) {
    const key = slug(s.title);
    const base = existing[key] || {};
    const first = s.quests[0];
    out[key] = {
      ...base,
      level: successLevelText(s),
      prerequisites: [s === INCARNAM_SUCCESSES[0] ? `Première quête : ${lk(first)} (prérequis explicite de cette quête : ${lk('Sous le regard des dieux')}).` : NO_PREREQ],
      reward: rewardsLines(s.rewards).join(' ; '),
      plan: s.globalNeeds.join(' ; '),
      steps: s.quests.map((t) => `${lk(t)}.`),
      extra: buildSuccessExtra(s),
    };
  }
  return out;
}

export const INCARNAM_QUEST_TITLES = INCARNAM_QUESTS.map((q) => q.title);
export { allSuccessTitles as INCARNAM_SUCCESS_TITLES, link as incarnamQuestLink };
