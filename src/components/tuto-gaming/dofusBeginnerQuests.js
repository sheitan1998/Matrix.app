import { buildIncarnamDetails } from './dofusIncarnamData.js';
import { buildBontaDetails } from './dofusBontaAlignment.js';
import { FRIGOST_DETAILS } from './dofusFrigostData.js';
import { FRIGOST_QUEST_DETAILS } from './dofusFrigostQuests.js';
import { BRAKMAR_QUEST_DETAILS } from './dofusBrakmarQuests.js';
import { PANDALA_QUEST_DETAILS } from './dofusPandalaQuests.js';
import { DIMENSIONS_QUEST_DETAILS } from './dofusDimensionsQuests.js';
import { MONDIALES_QUEST_DETAILS } from './dofusMondialesQuests.js';
import { ELIOCALYPSE_QUEST_DETAILS } from './dofusEliocalypseQuests.js';
import { GENERATED_QUEST_DETAILS } from './dofusGeneratedQuests.js';
import { ZONES_QUEST_DETAILS } from './dofusZonesQuests.js';
import { LEGACY_QUEST_DETAILS } from './dofusLegacyQuests.js';

// Fiches des quetes debutants (tutoriel guide, Incarnam, Astrub). Les liens [texte](/dofus/quetes/<slug>) sont rendus comme liens internes.
const q = (slug) => (title) => `[${title}](/dofus/quetes/${slug})`;
const PREMIERS_PAS = q('premiers-pas')('Premiers pas');
const PREMIERES_ARMES = q('premieres-armes')('Premières armes');
const ANNEAU = q('lanneau-de-tous-les-dangers')("L'anneau de tous les dangers");
const REGARD = q('sous-le-regard-des-dieux')('Sous le regard des dieux');
const REPONSES = q('reponses-a-tout')('Réponses à tout');
const EN_ROUTE = q('en-route-pour-laventure')("En route pour l'aventure");
const MILICE = q('service-dans-la-milice')('Service dans la milice');
const CITOYEN = q('un-citoyen-modele')('Un citoyen modèle');
const LARRON = q('loccasion-fait-le-larron')("L'occasion fait le larron");
const SERVICE = '[Service de dépannage](/dofus/succes/service-de-depannage)';
const MERCENAIRE = q('mercenaire-dacier')("Mercenaire d'acier");
const s = (slug) => (title) => `[${title}](/dofus/succes/${slug})`;
const NOUVEAU_MONDE = q('le-nouveau-monde')('Le nouveau monde');
const NAUFRAGES = q('l-ile-des-naufragés')("L'île des naufragés");
const SCAERO = q('scaeroplane-a-tres-grande-vitesse')('Scaéroplane à très grande vitesse');
const TRANSPORT = q('un-autre-moyen-de-transport')('Un autre moyen de transport');
const KRADOC = s('la-grande-kradoc')('La grande kradoc');
const SACREE = s('sacree-tourbiere')('Sacrée Tourbière');
const GARDIEN = q('le-gardien-du-pont-de-la-mort')('Le Gardien du Pont de la Mort');
const KITO = q('la-vengeance-du-kito')('La vengeance du Kito');
const PEGGY = q('la-vengeance-de-peggy-la-porkass')('La vengeance de Peggy la Porkass');
const CHEVALIER = q('le-chevalier-noir-et-rose')('Le Chevalier Noir et Rose');
const VOLTIGE = s('haute-voltige')('Haute voltige');

export const BEGINNER_QUESTS = {
  'bien-debuter': {
    level: 'Niveau 1 et +',
    prerequisites: ['Aucun prérequis de quête.'],
    launch: 'Temple céleste (tutoriel guidé, auprès de Ganymède).',
    reward: "Initiation au jeu / progression du tutoriel guidé.",
    plan: "Tutoriel guidé de prise en main (skip possible en haut à droite après le premier dialogue ; passage direct possible via le fond du Temple Céleste d'Incarnam en [1,1] pour les personnages d'avant la 3.6).",
    important: "Si vous avez déjà un personnage créé avant la 3.6, vous pouvez passer / valider l'accès au fond du Temple Céleste d'Incarnam sur la map du Dofusarium en [1,1].",
    steps: ['Démarrer le tutoriel guidé et parler à Ganymède.', `Suivre les indications d'interface, de déplacement et d'initiation pour enchaîner sur ${PREMIERS_PAS}.`],
  },
  'premiers-pas': {
    level: 'Niveau 1 et +',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: 'Devant la statue du Dieu de votre classe (Tutoriel guidé).',
    reward: 'Aucune',
    plan: '1 x combat (seul)',
    important: "Cette quête fait partie du tutoriel guidé (suite linéaire de 4 quêtes en parallèle de la quête Bien débuter). Le tutoriel guidé peut être passé à tout moment via le bouton en haut à droite après le premier dialogue (attention : quitter le tutoriel empêche d'y revenir et valide automatiquement les quêtes liées dans le journal). Pour les personnages créés avant la 3.6, la quête se valide directement au fond du Temple Céleste d'Incarnam sur la map du Dofusarium en [1,1].",
    steps: [
      'Dès votre incarnation devant la statue de votre Dieu, écoutez la Voix mystérieuse et avancez de 3 cases devant vous pour valider l\'apprentissage du déplacement.',
      'Reparlez à la Voix mystérieuse qui vous présente la statue de votre Dieu et évoque les Dofus, puis changez de map en allant sur la droite.',
      'Parlez à Ganymède qui vous accueille sur Incarnam et vous propose un premier entraînement.',
      'Cliquez sur le Poutch Céleste pour lancer le combat (combat solo très simple : utilisez vos sorts, le Poutch ne réplique pas).',
      `Une fois le Poutch vaincu, la quête se termine et débloque la quête suivante : ${PREMIERES_ARMES}.`,
    ],
  },
  'premieres-armes': {
    level: 'Niveau 1 et +',
    prerequisites: [`Quête prérequise : ${PREMIERS_PAS}.`],
    launch: 'Dans le tutoriel guidé du Temple Céleste (auprès de Ganymède).',
    reward: 'Aucune',
    plan: '1 x combat (seul)',
    important: "Pour les personnages créés avant la 3.6, vous pouvez valider cette quête directement en allant tout au fond du Temple Céleste d'Incarnam sur la map du Dofusarium en [1,1].",
    steps: [
      'Après avoir vaincu le Poutch, reparlez à Ganymède qui vous félicite et vous remet vos premiers équipements (coiffe, cape, amulette, bague, ceinture, bottes).',
      'Ouvrez votre inventaire (icône sac ou raccourci I) et équipez tous les objets reçus.',
      'Une fois équipé, passez sur la map directement à droite pour affronter deux monstres.',
      'Lancez et remportez le combat solo contre le Bouftou Céleste et le Tiboufton Céleste (vous dropez le bouclier assorti à votre panoplie à la fin du combat).',
      'Reparlez à Ganymède pour valider la quête et débloquer le succès Premier temps. Récupérez la récompense du succès et ouvrez l\'onglet des caractéristiques à droite pour répartir vos points.',
      `Poursuivez avec la quête suivante : ${ANNEAU}.`,
    ],
  },
  // Le succès « Premier temps » (catégorie Général) se débloque via Premières armes.
  get 'premier-temps'() { return this['premieres-armes']; },
  'lanneau-de-tous-les-dangers': {
    level: 'Niveau 1 et +',
    prerequisites: [`Quête prérequise : ${PREMIERES_ARMES}.`],
    launch: 'Dans le tutoriel guidé du Temple Céleste (auprès de Ganymède puis Maître Hoboulo).',
    reward: 'Aucune',
    plan: "Récolte de ressources de base et confection d'un anneau à l'atelier.",
    important: "Aucun prérequis de métier préalable n'est nécessaire : toutes les ressources se récoltent directement dans la salle auprès de Maître Hoboulo.",
    steps: [
      'Parlez à Ganymède pour lancer la leçon suivante, puis allez sur la map à droite pour parler à Maître Hoboulo qui vous initie aux métiers et vous demande de fabriquer un anneau.',
      'Récoltez 1 ressource de chaque type directement dans la salle (positions indiquées sur la map) jusqu\'à obtenir dans votre inventaire : 1 x Ortie, 1 x Goujon, 1 x Bois de Frêne, 1 x Fer, 1 x Blé.',
      "Approchez-vous de l'atelier dans la salle, double-cliquez sur la recette de l'anneau à gauche pour placer automatiquement les ressources dans les cases, puis cliquez sur Fusionner.",
      `Reparlez à Maître Hoboulo pour lui montrer votre anneau : la quête se termine et en poursuivant le dialogue vous débloquez la quête suivante : ${REGARD}.`,
    ],
  },
  'sous-le-regard-des-dieux': {
    level: 'Niveau 1 et +',
    prerequisites: [`Quête prérequise : ${ANNEAU}.`],
    launch: 'Dans le tutoriel guidé du Temple Céleste (auprès de Maître Hoboulo).',
    reward: 'Aucune (débloque le succès Sur de bonnes bases offrant le Trousseau de Clef, utilisable une fois par semaine pour entrer dans tous les donjons sans clef).',
    plan: '1 x combat (seul, accompagné de Maître Darm)',
    important: `Tant que vous restez novice, vous pouvez changer de classe à volonté auprès d'Andrée Inkarnay à l'entrée du Temple Céleste. À l'issue de cette quête, Ganymède vous oriente vers la suite des Dofus avec la quête ${REPONSES}.`,
    steps: [
      'Parlez à Maître Hoboulo pour lancer la quête : il vous invite à éprouver votre équipement en combat aux côtés de Maître Darm.',
      'Passez dans la salle de combat à droite et parlez à Maître Darm, qui vous propose d\'affronter un groupe ensemble.',
      'Parlez au Chafer Éclaireur Céleste en face de vous et choisissez « Engager le combat contre les trois monstres ».',
      'Remportez le combat contre les Chafers Célestes avec l\'aide de Maître Darm (qui dispose de fortes résistances pour vous soutenir).',
      'Une fois les monstres vaincus, reparlez à Maître Darm qui vous félicite, puis discutez avec Ganymède qui réapparaît.',
      `Validez la quête auprès de Ganymède : vous débloquez le succès Sur de bonnes bases (et le Trousseau de Clef), et vous pouvez enchaîner sur la suite vers les Dofus : ${REPONSES}.`,
    ],
  },
  'en-route-pour-laventure': {
    level: 'Niveau 1 à 20',
    prerequisites: [`Quête : ${REGARD}.`],
    launch: "Incarnam (trame principale d'Incarnam).",
    reward: "23 168 XP, 280 Kamas, 5 x Relique d'Incarnam, 5 x Plume Chimérique, 5 x Feu Intérieur, 5 x Bave de Bouftou.",
    plan: '4 x combats (seul) et 1 x combat (seul) évitable.',
    important: "Vous pouvez faire les quêtes annexes d'Incarnam en parallèle de la trame principale avant de descendre vers Astrub.",
    steps: [
      'Enchaîner les quêtes principales de la série (Réponses à tout, Le village dans les nuages, Espoirs et tragédies, Dans la gueule du Milimilou, Destination Astrub).',
      `Effectuer en parallèle ${q('pousse-par-le-vent')('Poussé par le vent')}, ${MILICE}, ${q('cest-le-metier-qui-rentre')("C'est le métier qui rentre")} et ${q('ramdam-sur-incarnam')('Ramdam sur Incarnam')}, puis rejoindre ${CITOYEN} à Astrub.`,
    ],
  },
  'pousse-par-le-vent': {
    level: 'Niveau 1 à 20 (débutant Incarnam)',
    prerequisites: [`Quête : ${EN_ROUTE}.`],
    launch: 'Incarnam [-1,-3] (Ternette).',
    reward: "XP, Kamas et ressources d'Incarnam.",
    plan: "Découverte du Zaap ([2,-5]) et observation des vestiges d'Incarnam.",
    important: "Activez bien le Zaap en [2,-5] lors de votre passage pour faciliter vos déplacements sur l'île.",
    steps: ['Parler à Ternette en [-1,-3], aller voir Xélora Fistol en [2,-5] et examiner le Zaap.', 'Visiter les vestiges demandés et valider la suite de la série auprès de Ternette.'],
  },
  'service-dans-la-milice': {
    level: 'Niveau 1 à 20 (débutant Incarnam)',
    prerequisites: [`Quête : ${EN_ROUTE}.`],
    launch: "Milice d'Incarnam [0,-4] (Capitaine des Kerubims).",
    reward: "XP, Kamas et ressources d'Incarnam.",
    plan: "Combats d'initiation dans les zones d'Incarnam (dont Caporale Mynerve à l'étage de la milice).",
    important: "Pensez à monter à l'étage de la milice pour affronter la Caporale Mynerve.",
    steps: ['Parler au Capitaine des Kerubims en [0,-4] et affronter la Caporale Mynerve.', "Accomplir les missions de combat dans les zones d'Incarnam et faire son rapport en [0,-4]."],
  },
  'cest-le-metier-qui-rentre': {
    level: 'Niveau 1 à 20 (débutant Incarnam)',
    prerequisites: [`Quête : ${EN_ROUTE} (recommandé en parallèle de ${MILICE}).`],
    launch: 'Incarnam [0,-3] (Berb Nhin).',
    reward: 'XP, Kamas et initiation aux métiers / crafts.',
    plan: "Récolte de ressources et crafts aux ateliers d'Incarnam.",
    important: 'Gardez les ressources récoltées et fabriquées durant la quête pour éviter des allers-retours inutiles.',
    steps: ["Parler à Berb Nhin en [0,-3] pour lancer les quêtes d'artisanat/récolte.", 'Récolter et fabriquer les objets/équipements demandés puis valider auprès de Berb Nhin.'],
  },
  'ramdam-sur-incarnam': {
    level: 'Niveau 1 à 20 (débutant Incarnam)',
    prerequisites: [`Quête : ${EN_ROUTE}.`],
    launch: 'Incarnam (PNJ locaux).',
    reward: "XP, Kamas et ressources d'Incarnam.",
    plan: "Combats, drops/récoltes et donjon d'Incarnam.",
    important: "Regroupez les objectifs de collecte et de combat dans les mêmes zones d'Incarnam pour gagner du temps.",
    steps: ["Accomplir les quêtes annexes d'Incarnam (La galette secrète, Un peu de pigment, Mort au rat !, Cryptologie).", 'Valider les objectifs de collecte, de combat et de donjon.'],
  },
  'un-citoyen-modele': {
    level: 'Niveau ~15–30',
    prerequisites: [`Quête : ${EN_ROUTE}.`],
    launch: 'Astrub [4,-19] (conseillère Archie).',
    reward: '254 268 XP, 2 380 kamas et progression sur le Dofus Argenté.',
    plan: '3 x combats (réalisable en groupe), 1 x combat (seul), 40 x Kamas.',
    important: 'Gardez au moins 40 Kamas sur vous et prévoyez d\'être bien équipé avant les combats sur Astrub.',
    steps: [
      "Parler à la conseillère Archie en [4,-19] et enchaîner Les principes d'Archie m'aident, On marche sur des œufs, Conseil de classe et Quête de classe.",
      `Terminer Ça sent le gaz et Balade en forêt pour ouvrir la suite d'Astrub (${LARRON}, ${q('la-grande-biblioquete')('La grande biblioquête')}, ${q('pas-le-temps-de-chomer')('Pas le temps de chômer')}, ${q('lhabitat-urbain')("L'habitat urbain")}, ${q('escapades-et-embuscades')('Escapades et embuscades')}).`,
    ],
  },
  'loccasion-fait-le-larron': {
    level: 'Niveau ~20–35',
    prerequisites: [`Quête : ${CITOYEN}.`],
    launch: 'Astrub.',
    reward: `XP, Kamas et déblocage vers ${MERCENAIRE}.`,
    plan: "Combats solo et passage par la mine d'Astrub.",
    important: "Anticipez l'entrée dans la mine d'Astrub et les combats en solo avant de lancer la dernière étape.",
    steps: ['Enchaîner Ça tombe à l\'eau, Six pieds sous terre et Tel est pris qui croyait prendre.', `Terminer l'enquête/combat dans la mine d'Astrub pour débloquer ${MERCENAIRE}.`],
  },
  'la-grande-biblioquete': {
    level: 'Niveau ~20–35',
    prerequisites: [`Quête : ${CITOYEN}.`],
    launch: "Bibliothèque d'Astrub [7,-19] (Aisling).",
    reward: "XP, Kamas et progression du lore d'Astrub.",
    plan: 'Recherches, combats et ressources/drops.',
    important: "Vérifiez bien les objets/ressources demandés à chaque étape pour éviter de revenir inutilement à la bibliothèque en [7,-19].",
    steps: ["Parler à Aisling en [7,-19] et enchaîner L'histoire en mouvement, Restauration rapide, De vrais rats de bibliothèque et Légende d'automne."],
  },
  'mercenaire-dacier': {
    level: 'Niveau ~20–40',
    prerequisites: [`Quête : ${LARRON}.`],
    launch: 'Astrub [5,-19] (Badufron).',
    reward: 'XP, Kamas et progression sur le Dofus Argenté.',
    plan: "Combats dans les environs d'Astrub et objets/ressources demandés.",
    important: "Assurez-vous d'avoir les ressources ou objets requis avant de valider chaque étape auprès de Badufron.",
    steps: ["Parler à Badufron en [5,-19] et réaliser Bière qui roule n'amasse pas mousse, Combat de rue et Comme un pichon hors de l'eau.", "Compléter Déjeuner à la fourchette, La coupe des vices et Les as de la cambriole."],
  },
  'pas-le-temps-de-chomer': {
    level: 'Niveau ~25–40',
    prerequisites: [`Quête : ${CITOYEN}.`],
    launch: 'Astrub.',
    reward: 'XP, Kamas et progression sur le Dofus Argenté.',
    plan: 'Crafts/ressources et combat solo.',
    important: 'Préparez les crafts/ressources en avance pour ne pas être bloqué lors des livraisons et combats solo.',
    steps: ['Enchaîner Crise sanitaire, Livraison par intérim, Golémancien et Le rebelle de la forêt.'],
  },
  'lhabitat-urbain': {
    level: 'Niveau ~25–40',
    prerequisites: [`Quête : ${CITOYEN}.`],
    launch: 'Astrub.',
    reward: 'XP, Kamas et découverte des cités/alignements.',
    plan: 'Étapes de dialogue et combats sur Astrub.',
    important: "Lisez attentivement les dialogues d'orientation pour ne pas rater les étapes d'observation et de combat.",
    steps: ["Enchaîner Chacha Blues, Les deux font l'impair et Attention à la Bête !."],
  },
  'escapades-et-embuscades': {
    level: 'Niveau ~30–45',
    prerequisites: [`Quête : ${CITOYEN}.`],
    launch: 'Astrub (prairies, forêt et cimetière).',
    reward: 'XP, Kamas et progression sur le Dofus Argenté.',
    plan: 'Combats solo et en groupe.',
    important: "Les zones d'Astrub (forêt et cimetière) demandent un meilleur équipement ; pensez à demander de l'aide pour les combats de groupe.",
    steps: ["Enchaîner La petite mission dans la prairie, Qui sème le vent récolte l'Artempeth, Bûcherons en détresse et Le génie se meut.", "Terminer par L'invasion des profanateurs de sépulture et Le repos est dans le champ."],
  },
  'les-touffes-des-heros': {
    level: 'Niveau débutant / Astrub',
    prerequisites: [`Quête : ${CITOYEN}.`],
    launch: 'Astrub (quête annexe hors succès).',
    reward: "Récompense d'étape / cosmétique ou ressource selon mise à jour.",
    plan: "Étapes d'exploration / interaction à Astrub.",
    important: "Quête hors succès : vérifiez bien les conditions d'apparition/validation sur Astrub.",
    steps: ['Localiser et accomplir les étapes de la quête annexe à Astrub.'],
  },
  'paulette-pain-beche-la-boulangere': {
    level: 'Niveau recommandé 40',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: "Île d'Otomaï — Plaines herbeuses en [-50,20] auprès de Paulette Pain-Bèche.",
    reward: '127 134 XP ; 2 380 Kamas ; 5 x Plume de fesse du Kido.',
    plan: '20 x Blé (Paysan niv. 1), 18 x Orge (niv. 20), 16 x Avoine (niv. 40), 14 x Houblon (niv. 60), 12 x Lin (niv. 80), 10 x Seigle (niv. 100), 8 x Malt (niv. 120), 6 x Chanvre (niv. 140), 4 x Millet (niv. 180), 2 x Frostiz (niv. 200).',
    important: `Vous pouvez récolter les céréales selon votre niveau de Paysan ou les acheter directement en HDV. Cette quête contribue au succès ${SERVICE}.`,
    steps: [
      "Rendez-vous sur l'île d'Otomaï (Plaines herbeuses en [-50,20]) et parlez à Paulette Pain-Bèche, qui cherche des céréales pour préparer une farine de qualité.",
      'Réunissez l\'ensemble des céréales demandées (20 x Blé, 18 x Orge, 16 x Avoine, 14 x Houblon, 12 x Lin, 10 x Seigle, 8 x Malt, 6 x Chanvre, 4 x Millet, 2 x Frostiz).',
      `Rapportez toutes les céréales à Paulette Pain-Bèche en [-50,20] pour valider la quête et poursuivre le succès ${SERVICE}.`,
    ],
  },
  'polka-merer-a-besoin-de-vous': {
    level: 'Niveau recommandé 40',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: "Le village des éleveurs en [-54,5] auprès de Polka Merer.",
    reward: '127 134 XP ; 2 380 Kamas ; 1 x Bâton du Kilibriss ; 1 x Bec du Kido.',
    plan: '5 x Minuscule Extrait de Maturité ; 5 x Minuscule Extrait d\'Expérience de monture ; 5 x Minuscule Extrait de perte de Sérénité ; 5 x Minuscule Extrait d\'Endurance ; 10 x Planche Agglomérée.',
    important: `Polka Merer reste en [-54,5] au village des éleveurs. Cette quête fait partie du succès ${SERVICE}.`,
    steps: [
      "Allez au village des éleveurs en [-54,5] et parlez à Polka Merer (assistante d'Otomaï), dont les enclos manquent de carburant.",
      "Rassemblez 5 x Minuscule Extrait de Maturité, 5 x Minuscule Extrait d'Expérience de monture, 5 x Minuscule Extrait de perte de Sérénité, 5 x Minuscule Extrait d'Endurance et 10 x Planche Agglomérée.",
      `Retournez voir Polka Merer en [-54,5] pour lui remettre les ressources et valider la quête (suite via le succès ${SERVICE}).`,
    ],
  },
  'la-potion-bulbique': {
    level: 'Niveau recommandé 45',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: 'Plaines herbeuses en [-48,19] auprès du Professeur Fournesol.',
    reward: '160 408 XP ; 2 905 kamas ; 2 x Corail usé.',
    plan: '1 x Potion Bulbique (craftable Alchimiste niv. 140+ avec 6 x Ginseng, 1 x Malt [Paysan niv. 120+] et 1 x Poudre de perlinpainpain, ou achetable).',
    important: `Le Professeur Fournesol a besoin de cette potion pour soigner les corailleurs de la plage de corail. Cette quête contribue au succès ${SERVICE}.`,
    steps: [
      'Rendez-vous en [-48,19] (Plaines herbeuses) et parlez au Professeur Fournesol.',
      'Procurez-vous ou faites fabriquer 1 x Potion Bulbique (6 x Ginseng, 1 x Malt, 1 x Poudre de perlinpainpain).',
      `Remettez la potion au Professeur Fournesol pour valider la quête et poursuivre le succès ${SERVICE}.`,
    ],
  },
  'le-fils-cache': {
    level: 'Niveau recommandé 90',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: 'Plaines herbeuses en [-55,4] auprès du Docteur Nauch.',
    reward: '790 326 XP ; 9 880 kamas ; 1 x Boule polie.',
    plan: '4 x combats (réalisables en groupe).',
    important: `Après la quête, vous pouvez refaire le mini-donjon (seul ou pour aider un ami) afin d'obtenir un fragment de cerveau poli. Cette quête fait partie du succès ${SERVICE}.`,
    steps: [
      'Parlez au Docteur Nauch en [-55,4], qui a perdu son fils Jean Nauh dans un laboratoire envahi de créatures.',
      'Traversez le laboratoire en remportant les 4 combats (réalisables en groupe) jusqu\'à retrouver Jean Nauh.',
      `Parlez à Jean Nauh, puis retournez faire le point auprès du Docteur Nauch pour valider la quête et avancer sur ${SERVICE}.`,
    ],
  },
  'la-femme-perdue': {
    level: 'Niveau recommandé 120',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: "Feuillage de l'arbre Hakam en [-52,16] auprès du Docteur Morose.",
    reward: '1 618 218 XP ; 16 780 Kamas ; 1 x Écorce de Floribonde.',
    plan: '6 x combats (réalisables en groupe).',
    important: `Depuis le Village de la Canopée, descendez les escaliers deux fois puis passez sur la map suivante pour atteindre le Docteur Morose. Cette quête contribue au succès ${SERVICE}.`,
    steps: [
      "Rendez-vous en [-52,16] (Feuillage de l'arbre Hakam) et parlez au Docteur Morose pour retrouver sa femme Jeanne Morose.",
      'Entrez dans le mini-donjon et remportez les 6 combats (réalisables en groupe) contre les monstres présents.',
      'Une fois les monstres éliminés, parlez à Jeanne Morose.',
      `Retournez voir le Docteur Morose pour lui expliquer la situation et valider la quête (suite via le succès ${SERVICE}).`,
    ],
  },
  'les-chasses-de-crocodaille-dandi': {
    level: 'Niveau recommandé 50-150',
    prerequisites: ['Quête prérequise : Aucune (accès à la Tourbière sans fond via la quête Le Gardien du Pont de la Mort).'],
    launch: 'Village de Canopée en [-52,17] auprès de Crocodaille Dandi.',
    reward: '5 956 565 XP ; 68 625 kamas ; 1 x Coccyx du Corailleur ; 3 x Aile du Bitouf des Plaines ; 3 x Étoffe de Ouassingue ; 4 x Graine de l\'Abrakleur sombre ; 5 x Étoffe du Roissingue.',
    plan: "Combats contre différents monstres de l'île d'Otomaï (1 victoire par monstre listé ; Le Gardien du Pont de la Mort pour accéder à la première tourbière).",
    important: `Le Roissingue dans la Tourbière est assez rare et son temps de repop est long. La quête se valide automatiquement une fois le dernier monstre vaincu et alimente le succès ${SERVICE}.`,
    steps: [
      'Parlez à Crocodaille Dandi au Village de Canopée en [-52,17] pour lancer la chasse.',
      'Plage de Corail (1 victoire chacun) : Coraileur, Crustorail Kouraçao, Crustorail Malibout, Crustorail Morito, Crustorail Passaoh, Palmifleur Kouraçao, Palmifleur Malibout, Palmifleur Morito, Palmifleur Passaoh.',
      'Plaines herbeuses (1 victoire chacun) : Bitouf des Plaines, Craqueboule Poli, Craqueleur Poli, Kido, Kilibriss, Mufafah.',
      'Tourbière sans fond / Tourbière nauséabonde (1 victoire chacun) : Bourbassingue, Roissingue, Tourbassingue.',
      'Jungle obscure (1 victoire chacun) : Abrakleur Sombre, Bitouf Sombre, Brouture, Chiendent, Floribonde, Fécorce, Nerbe.',
      `Tronc de l'arbre Hakam (1 victoire chacun) : Abrakleur Clair, Bitouf Aérien, Kaskargo, Meupette, Poolay — la quête se valide automatiquement à la fin de ce dernier combat et alimente le succès ${SERVICE}.`,
    ],
  },
  'service-de-depannage': {
    level: 'Niveau recommandé 40-150',
    prerequisites: [
      `Quêtes associées : ${q('paulette-pain-beche-la-boulangere')('Paulette Pain-bèche la boulangère')}`,
      `Quêtes associées : ${q('polka-merer-a-besoin-de-vous')('Polka Merer a besoin de vous')}`,
      `Quêtes associées : ${q('la-potion-bulbique')('La Potion Bulbique')}`,
      `Quêtes associées : ${q('le-fils-cache')('Le fils caché')}`,
      `Quêtes associées : ${q('la-femme-perdue')('La femme perdue')}`,
      `Quêtes associées : ${q('les-chasses-de-crocodaille-dandi')('Les Chasses de Crocodaille Dandi')}`,
    ],
    launch: "Île d'Otomaï (Plaines herbeuses, Village des éleveurs, Feuillage de l'arbre Hakam, Village de Canopée).",
    reward: '4 431 000 XP ; 25 480 kamas ; 1 x Coquille du Kaskargo ; 1 x Coco du Bitouf Sombre ; 1 x Rotule du Disciple Zoth ; 1 x Bec du Kido ; 1 x Corail usé.',
    plan: "Céréales (20 Blé, 18 Orge, 16 Avoine, 14 Houblon, 12 Lin, 10 Seigle, 8 Malt, 6 Chanvre, 4 Millet, 2 Frostiz) ; Extraits & planches (5 Minuscule Extrait de Maturité, 5 d'Expérience de monture, 5 de perte de Sérénité, 5 d'Endurance, 10 Planche Agglomérée) ; 1 x Potion Bulbique ; 10 x combats (réalisables en groupe) + chasses sur l'île.",
    important: "Ce succès regroupe l'ensemble des 6 quêtes d'entraide et de chasse sur Otomaï ci-dessus.",
    steps: [
      `Complétez ${q('paulette-pain-beche-la-boulangere')('Paulette Pain-bèche la boulangère')}.`,
      `Complétez ${q('polka-merer-a-besoin-de-vous')('Polka Merer a besoin de vous')}.`,
      `Complétez ${q('la-potion-bulbique')('La Potion Bulbique')}.`,
      `Complétez ${q('le-fils-cache')('Le fils caché')}.`,
      `Complétez ${q('la-femme-perdue')('La femme perdue')}.`,
      `Complétez ${q('les-chasses-de-crocodaille-dandi')('Les Chasses de Crocodaille Dandi')} pour valider le succès.`,
    ],
        },
  'le-nouveau-monde': {
    level: 'Niveau recommandé : 35',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: 'Sufokia en [15,28] auprès du Capitaine Kradoc.',
    reward: '95 458 XP ; 1 905 kamas.',
    plan: "2 x Miséricorde du Chafer d'Élite ; 1 x Gros Boulet ; 1 x Oreille de Foufayteur ; 1 x Huile de Sésame",
    important: "Donner les ressources au Capitaine Kradoc permet de préparer l'armement du navire, mais il faudra ensuite lui reparler pour traverser vers l'île d'Otomaï et lancer la suite.",
    steps: [
      'Rendez-vous à Sufokia en [15,28] et parlez au Capitaine Kradoc, qui accepte de vous mener sur une île déserte contre des munitions, des flèches et de quoi préparer son repas.',
      "Réunissez 2 x Miséricorde du Chafer d'Élite, 1 x Gros Boulet, 1 x Oreille de Foufayteur et 1 x Huile de Sésame.",
      'Retournez voir le Capitaine Kradoc en [15,28] et remettez-lui toutes les ressources demandées.',
      `Reparlez-lui ensuite pour lancer la traversée vers l'île d'Otomaï et enchaîner sur ${NAUFRAGES}.`,
    ],
  },
  'l-ile-des-naufragés': {
    level: 'Niveau recommandé : 35',
    prerequisites: [`Quête prérequise : ${NOUVEAU_MONDE}.`],
    launch: 'Sufokia en [15,28] auprès du Capitaine Kradoc (après avoir terminé Le nouveau monde).',
    reward: `95 458 XP ; 1 905 kamas (débloque le succès ${KRADOC} et l'accès à l'île d'Otomaï).`,
    plan: '1 x Tronc de Kokoko ; 1 x Tranche de Nodkoko ; 1 x Kokopaille ; 1 x Coffret maudit du Flib ; 3 x combats (réalisables en groupe)',
    important: "Les combats de la traversée peuvent se faire à plusieurs (un ami ayant déjà fait la quête peut vous accompagner en parlant au Capitaine Kradoc). Il est conseillé de prévoir les 4 ressources avant de partir pour gagner du temps. Pensez à enregistrer le zaap du village côtier d'Otomaï en [-46,18] dès votre arrivée.",
    steps: [
      `Une fois ${NOUVEAU_MONDE} terminé, reparlez au Capitaine Kradoc en [15,28] pour entamer la traversée vers l'île d'Otomaï.`,
      'Remportez les 3 combats pour défendre le navire : combat 1 contre un Boomba rachitique (frappe ~60 Feu à distance, peut devenir invisible 1 tour) ; combat 2 contre un Nakumbra rachitique (frappe ~30 Neutre, attire de 3 cases à PO infinie et peut OS en mêlée sous 50 % PV) ; combat 3 contre un Canon Dorf rachitique (frappe ~30 Feu, repousse de 2 cases à PO infinie, applique un malus de résistance et repousse au corps-à-corps).',
      "Après chaque combat, reparlez au Capitaine Kradoc pour poursuivre le voyage jusqu'à échouer sur l'île des Naufragés.",
      "Parlez au Capitaine Kradoc sur l'île : il vous demande de réunir de quoi réparer le bateau et le nourrir (1 x Tronc de Kokoko, 1 x Coffret maudit du Flib, 1 x Kokopaille, 1 x Tranche de Nodkoko), droppables sur les monstres de l'île.",
      `Apportez les 4 ressources au Capitaine Kradoc en [-43,2] pour réparer le navire, valider la quête et débloquer le succès ${KRADOC}.`,
      "Reparlez au Capitaine pour rejoindre l'île d'Otomaï et prenez le zaap du village côtier en [-46,18].",
    ],
  },
  'la-grande-kradoc': {
    level: 'Niveau recommandé : 35',
    prerequisites: [`Quêtes associées : ${NOUVEAU_MONDE} et ${NAUFRAGES}`],
    launch: 'Sufokia en [15,28] (Capitaine Kradoc).',
    reward: '95 458 XP ; 1 905 kamas ; 1 x Tranche de Nodkoko ; 10 x Noix de Kokoko ; 1 x Kokopaille.',
    plan: "2 x Miséricorde du Chafer d'Élite ; 1 x Gros Boulet ; 1 x Oreille de Foufayteur ; 1 x Huile de Sésame ; 1 x Tronc de Kokoko ; 1 x Tranche de Nodkoko ; 1 x Kokopaille ; 1 x Coffret maudit du Flib ; 3 x combats (réalisables en groupe)",
    important: "Ce succès regroupe l'embarquement vers Otomaï et l'échouage sur l'île des Naufragés.",
    steps: [`Validez ${NOUVEAU_MONDE}.`, `Complétez ${NAUFRAGES} pour débloquer le succès et l'accès à Otomaï.`],
  },
  'scaeroplane-a-tres-grande-vitesse': {
    level: 'Niveau recommandé : 65',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: 'Village de la Canopée en [-54,19] (devant le scaéroplane, auprès de Spitte Fayeur).',
    reward: "362 278 XP ; 5 505 Kamas ; 5 x Moustache de Mufafah ; accès au Scaéroplane du village de la Canopée.",
    plan: '1 x Ailes en bois améliorées (craftable Tailleur niveau 30 : 4 x Patte d\'Arakne, 1 x Écaille poisseuse, 1 x Substrat de Bocage) ; 1 x Casque amélioré (craftable Tailleur niveau 30 : 4 x Intestin d\'Araknosé, 4 x Crocs de Rats, 1 x Substrat de Bocage)',
    important: `Pour atteindre le scaéroplane, grimpez l'Arbre Hakam jusqu'au Village de la Canopée (zaap du village, puis descendez de 3 maps). Cette quête contribue au succès ${VOLTIGE}.`,
    steps: [
      'Rendez-vous au Village de la Canopée en [-54,19] et parlez à Spitte Fayeur, pilote de scaéroplane qui cherche un équipement amélioré.',
      'Procurez-vous ou faites fabriquer (Tailleur niv. 30) 1 x Ailes en bois améliorées et 1 x Casque amélioré.',
      `Rapportez les deux équipements à Spitte Fayeur en [-54,19] pour valider la quête et poursuivre le succès ${VOLTIGE}.`,
    ],
  },
  'un-autre-moyen-de-transport': {
    level: 'Niveau recommandé : 40',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: 'Plaines herbeuses en [-56,22] auprès de Flip Flap.',
    reward: '127 134 XP ; 2 380 Kamas ; 1 x Crinière fleurie ; 1 x Coeur de pierre poli ; accès au Scaéroplane des Plaines herbeuses.',
    plan: '1 x Dragodinde Rousse ; 1 x Dragodinde Amande ; filet(s) de capture (ex. Filet de capture universel, équipable dès le niveau 1 d\'éleveur, ou Filet à Dragodinde renforcé au niveau 150+ d\'éleveur)',
    important: `Vous pouvez acheter les deux dragodindes à l'HDV ou les capturer vous-même. Équipez le filet dans vos consommables de combat pour obtenir le sort Apprivoisement de monture ; une fois le combat gagné avec la capture réussie, les dragodindes passent directement dans votre inventaire. Cette quête fait partie du succès ${VOLTIGE}.`,
    steps: [
      'Rendez-vous dans les Plaines herbeuses en [-56,22] et parlez à Flip Flap, qui souhaite développer son élevage de dragodindes.',
      'Obtenez 1 x Dragodinde Rousse et 1 x Dragodinde Amande (en HDV ou en les capturant sur le Territoire des dragodindes sauvages avec un filet équipé dans vos consommables de combat et le sort Apprivoisement de monture).',
      'Rapportez les deux dragodindes à Flip Flap en [-56,22].',
      `Validez la quête pour débloquer l'accès gratuit à son Scaéroplane et poursuivre le succès ${VOLTIGE}.`,
    ],
  },
  'le-gardien-du-pont-de-la-mort': {
    level: 'Niveau recommandé 80',
    prerequisites: ['Quête prérequise : Aucune.'],
    launch: 'Plage de Corail en [-56,0] auprès du Gardien du Pont de la Mort.',
    reward: '148 743 XP ; accès à la Tourbière sans fond.',
    plan: 'Réponses exactes aux énigmes du gardien (une mauvaise réponse déclenche un combat punitif avec le sort Doom).',
    important: `Les réponses dépendent de votre personnage / situation :
- Couleur préférée : n'importe quelle couleur, mais ne pas répondre « J'aime une autre couleur ».
- Enfant des parents ni frère ni sœur : le sexe de votre personnage en jeu.
- Attitude « Croiser les Bras » : répondre Oui si vous la connaissez, sinon Non.
- Corails Morito / pods libres : selon vos pods libres (0-499 → 100 coraux ; 500-1499 → 200 ; 1500-2499 → 400 ; 2500+ → 600). Éviter la dernière proposition (mort assurée).
- Dragodinde blanche d'Henry Kard : blanche.
- Noix de grokoko / Corbac : demander s'il s'agit d'un Corbac normal ou d'un vilain petit Corbac.
Cette quête débloque l'accès à la Tourbière sans fond pour le succès ${SACREE}.`,
    steps: [
      'Rendez-vous à la Plage de Corail en [-56,0] et parlez au Gardien du Pont de la Mort.',
      'Répondez correctement à chacune de ses énigmes sans faire d\'erreur afin d\'éviter le combat punitif.',
      `Validez la quête pour obtenir l'accès à la Tourbière sans fond et poursuivre le succès ${SACREE}.`,
    ],
  },
  'la-vengeance-du-kito': {
    level: 'Niveau recommandé 80',
    prerequisites: [`Quête prérequise : ${GARDIEN} (pour accéder à la cale/donjon de l'arche d'Otomaï)`],
    launch: 'Plaines herbeuses en [-49,14] auprès de Kito (pilote du scaéroplane du village côtier).',
    reward: '594 972 XP ; 7 980 kamas ; 5 x Barbe inexistante du Barbroussa ; accès au Scaéroplane du village côtier.',
    plan: "Combats contre 1 x Sparo, 1 x Barboussa et 1 x Flib (cale/donjon de l'arche d'Otomaï ou arène).",
    important: 'Le Barbroussa tape à longue distance et échange de place avec sa cible, le Sparo retire de l\'agilité/esquive PM à distance et retire 1 PM au contact, et le Flib rend ses alliés invisibles 1 tour et fait passer le tour de sa cible au corps-à-corps.',
    steps: [
      "Parlez à Kito dans les Plaines herbeuses en [-49,14], qui vous demande de corriger les pirates de l'arche d'Otomaï.",
      `Vainquez au moins 1 Sparo, 1 Barboussa et 1 Flib (cale ou donjon de l'arche d'Otomaï — après ${GARDIEN} — ou en arène).`,
      `La quête se valide automatiquement une fois chaque type de monstre vaincu et débloque le scaéroplane de Kito ainsi que la progression vers ${SACREE}.`,
    ],
  },
  'la-vengeance-de-peggy-la-porkass': {
    level: 'Niveau recommandé 100',
    prerequisites: [`Quête prérequise : ${GARDIEN} (pour accéder au Chevalier Noir et Rose en [-58,-5])`],
    launch: 'Plaines herbeuses en [-57,4] auprès de Peggy la Porkass.',
    reward: '1 023 750 XP ; 11 980 kamas ; 1 x Jus de Ouassingue ; accès au Scaéroplane du village côtier.',
    plan: '1 x combat (réalisable en groupe) contre le Chevalier Noir et Rose en [-58,-5].',
    important: `En parlant au Chevalier Noir et Rose en [-58,-5], vous pouvez lancer en parallèle la quête ${CHEVALIER}. Le combat peut se faire à plusieurs ; le boss frappe ~200 à 300 dégâts par sort (Vague à lame Eau, Pandatak Terre, Flasque explosive Feu, Boomerang perfide vol de vie à distance).`,
    steps: [
      'Parlez à Peggy la Porkass dans les Plaines herbeuses en [-57,4], qui vous charge d\'affronter le Chevalier Noir et Rose.',
      `Rendez-vous en [-58,-5] (accès via ${GARDIEN}) et lancez le combat contre le Chevalier Noir et Rose (réalisable en groupe).`,
      `Remportez le combat pour valider la quête et poursuivre le succès ${SACREE}.`,
    ],
  },
  'le-chevalier-noir-et-rose': {
    level: 'Niveau recommandé 100',
    prerequisites: [`Quête prérequise : ${GARDIEN}`],
    launch: 'Tourbière sans fond en [-58,-5] auprès du Chevalier Noir et Rose.',
    reward: '1 023 750 XP ; 11 980 kamas ; 1 x Faux menton du Bourbassingue ; accès à la Tourbière nauséabonde.',
    plan: '1 x combat (réalisable en groupe, sans restriction particulière) contre le Chevalier Noir et Rose.',
    important: `Pensez à récupérer au préalable ${PEGGY} afin qu'elle soit mise à jour et validée en même temps que ce combat. Combat faisable en groupe ; ~200-300 dégâts par sort (Vague à lame Eau en ligne perpendiculaire, Pandatak Terre en ligne, Flasque explosive Feu zone circulaire taille 2, Boomerang perfide vol de vie à distance).`,
    steps: [
      `Rendez-vous dans la Tourbière sans fond en [-58,-5] (après ${GARDIEN}) et parlez au Chevalier Noir et Rose qui bloque l'accès à la Tourbière nauséabonde.`,
      'Engagez et remportez le combat contre le Chevalier Noir et Rose (réalisable en groupe).',
      `La quête se termine immédiatement après la victoire (ainsi que ${PEGGY} si active), ouvrant l'accès à la Tourbière nauséabonde et au succès ${SACREE}.`,
    ],
  },
  'sacree-tourbiere': {
    level: 'Niveau recommandé 80-100',
    prerequisites: [
      `Quêtes associées : ${GARDIEN}`,
      `Quêtes associées : ${KITO}`,
      `Quêtes associées : ${PEGGY}`,
      `Quêtes associées : ${CHEVALIER}`,
    ],
    launch: "Île d'Otomaï (Plage de Corail en [-56,0], Plaines herbeuses en [-49,14] et [-57,4], Tourbière sans fond en [-58,-5]).",
    reward: '2 047 500 XP ; 11 980 kamas ; 1 x Jus de Ouassingue ; 1 x Faux menton du Bourbassingue ; 1 x Tourbe séchée de Troubassingue.',
    plan: 'Combats contre des monstres de zone + 1 x combat (réalisable en groupe) contre le Chevalier Noir et Rose.',
    important: "Ce succès regroupe l'ouverture de la Tourbière et les quêtes associées autour d'Otomaï.",
    steps: [
      `Complétez ${GARDIEN}.`,
      `Complétez ${KITO}.`,
      `Complétez ${PEGGY}.`,
      `Complétez ${CHEVALIER} pour débloquer le succès.`,
    ],
  },
  'haute-voltige': {
    level: 'Niveau recommandé : 65',
    prerequisites: [`Quêtes associées : ${SCAERO} et ${TRANSPORT}`],
    launch: "Otomaï (Village de la Canopée en [-54,19] et Plaines herbeuses en [-56,22]).",
    reward: '127 134 XP ; 2 380 kamas ; 1 x Coco du Bitouf des Plaines ; 10 x Aile du Bitouf des Plaines.',
    plan: '1 x Ailes en bois améliorées ; 1 x Casque amélioré ; 1 x Dragodinde Rousse ; 1 x Dragodinde Amande',
    important: "Valider les quêtes liées aux scaéroplanes d'Otomaï permet de compléter ce succès.",
    steps: [`Complétez ${SCAERO}.`, `Complétez ${TRANSPORT}.`, 'Récupérez les récompenses du succès Haute voltige.'],
  },
};

// Fiches Incarnam (5 succès, 24 quêtes, 2 prérequis externes) générées depuis dofusIncarnamData.js.
Object.assign(BEGINNER_QUESTS, buildIncarnamDetails(BEGINNER_QUESTS));
Object.assign(BEGINNER_QUESTS, buildBontaDetails());
Object.assign(BEGINNER_QUESTS, FRIGOST_DETAILS, FRIGOST_QUEST_DETAILS, BRAKMAR_QUEST_DETAILS, PANDALA_QUEST_DETAILS, DIMENSIONS_QUEST_DETAILS, MONDIALES_QUEST_DETAILS, ELIOCALYPSE_QUEST_DETAILS, ZONES_QUEST_DETAILS);

// Fiches générées depuis DofusDB : ne remplacent jamais une fiche rédigée à la main.
for (const [slug, details] of Object.entries(GENERATED_QUEST_DETAILS)) {
  if (!BEGINNER_QUESTS[slug]) BEGINNER_QUESTS[slug] = details;
}

// Pages de regroupement et anciennes quêtes retirées du jeu (exceptions documentées).
for (const [slug, details] of Object.entries(LEGACY_QUEST_DETAILS)) {
  if (!BEGINNER_QUESTS[slug]) BEGINNER_QUESTS[slug] = details;
}
