import BONTA_HEADERS from './bonta/headers.js';
import { BRAKMAR_APPRENTICESHIPS, BRAKMAR_QUESTS } from './brakmar/headers.js';
import { FRIGOST_CHILD_QUESTS } from './frigost/children.js';
import { PANDALA_CHILD_QUESTS } from './pandala/children.js';
import { DIMENSIONS_CHILD_QUESTS } from './dimensions/children.js';
import { MONDIALES_CHILD_QUESTS } from './mondiales/children.js';
import { ELIOCALYPSE_CHILD_QUESTS, VALONIA_CHILD_QUESTS } from './eliocalypse/children.js';
import { ASTRUB_CHILD_QUESTS, AMAKNA_CHILD_QUESTS, SUFOKIA_CHILD_QUESTS, BONTA_BRAKMAR_CHILD_QUESTS, FORET_CHILD_QUESTS, KOALAKS_CHILD_QUESTS } from './zones/children.js';
import { REMAINING_CHILD_ENTRIES } from './zones/remainingChildren.js';
import { REMAINING_EXTRA_ENTRIES } from './zones/remainingExtra.js';

export const CHILD_GROUP_PREFIX = 'Quêtes de ';
const FRIGOST_CHILD_ENTRIES = (() => {
  const out = [];
  let group = '';
  for (const k of FRIGOST_CHILD_QUESTS) {
    if (k.group !== group) { group = k.group; out.push(`# ${CHILD_GROUP_PREFIX}« ${k.group} »`); }
    out.push(k.title);
  }
  return out;
})();
const groupedChildren = (list) => {
  const out = [];
  let group = '';
  for (const k of list) {
    if (k.group !== group) { group = k.group; out.push(`# ${CHILD_GROUP_PREFIX}« ${k.group} »`); }
    out.push(k.title);
  }
  return out;
};
const ELIOCALYPSE_CHILD_ENTRIES = groupedChildren(ELIOCALYPSE_CHILD_QUESTS);
const VALONIA_CHILD_ENTRIES = groupedChildren(VALONIA_CHILD_QUESTS);
const ASTRUB_CHILD_ENTRIES = groupedChildren(ASTRUB_CHILD_QUESTS);
const AMAKNA_CHILD_ENTRIES = groupedChildren(AMAKNA_CHILD_QUESTS);
const SUFOKIA_CHILD_ENTRIES = groupedChildren(SUFOKIA_CHILD_QUESTS);
const BONTA_BRAKMAR_CHILD_ENTRIES = groupedChildren(BONTA_BRAKMAR_CHILD_QUESTS);
const FORET_CHILD_ENTRIES = groupedChildren(FORET_CHILD_QUESTS);
const KOALAKS_CHILD_ENTRIES = groupedChildren(KOALAKS_CHILD_QUESTS);
const MONDIALES_CHILD_ENTRIES = (() => {
  const out = [];
  let group = '';
  for (const k of MONDIALES_CHILD_QUESTS) {
    if (k.group !== group) { group = k.group; out.push(`# ${CHILD_GROUP_PREFIX}« ${k.group} »`); }
    out.push(k.title);
  }
  return out;
})();
const DIMENSIONS_CHILD_ENTRIES = (() => {
  const out = [];
  let group = '';
  for (const k of DIMENSIONS_CHILD_QUESTS) {
    if (k.group !== group) { group = k.group; out.push(`# ${CHILD_GROUP_PREFIX}« ${k.group} »`); }
    out.push(k.title);
  }
  return out;
})();
const PANDALA_CHILD_ENTRIES = (() => {
  const out = [];
  let group = '';
  for (const k of PANDALA_CHILD_QUESTS) {
    if (k.group !== group) { group = k.group; out.push(`# ${CHILD_GROUP_PREFIX}« ${k.group} »`); }
    out.push(k.title);
  }
  return out;
})();

// Fiches d'alignement Bonta : 100 quêtes principales (groupes de 10) puis les 15 apprentissages des ordres.
const BONTA_ENTRIES = (() => {
  const out = [];
  let group = '';
  for (const h of BONTA_HEADERS) {
    const start = Math.floor((h.n - 1) / 10) * 10 + 1;
    const name = h.kind === 'quest' ? `Quêtes ${start} à ${start + 9}` : h.order;
    if (name !== group) { group = name; out.push(`# ${name}`); }
    out.push(h.kind === 'quest' ? `${h.title} ~ Quête ${h.n}` : `${h.title} ~ Rang ${h.rank}`);
  }
  return out;
})();

// Fiches d'alignement Brâkmar : 100 emplacements de quêtes (groupes de 10) puis les 15 apprentissages des ordres.
const BRAKMAR_ENTRIES = (() => {
  const out = [];
  let group = '';
  const push = (name, entry) => { if (name !== group) { group = name; out.push(`# ${name}`); } out.push(entry); };
  for (const q of BRAKMAR_QUESTS) {
    const start = Math.floor((q.n - 1) / 10) * 10 + 1;
    push(`Quêtes ${start} à ${start + 9}`, `${q.title} ~ Quête ${q.n}`);
  }
  for (const a of BRAKMAR_APPRENTICESHIPS) push(a.order, `${a.title} ~ Rang ${a.rank}`);
  return out;
})();

// Format des entrées : "Titre ~ annotation ~ badge". Une entrée "# Nom" ouvre un sous-groupe dans la catégorie.
const RAW_SECTIONS = [
  {
    id: 'succes', roman: 'I', title: 'Quêtes par succès',
    intro: "Le nombre de quêtes disponibles dans Dofus est impressionnant et ne cesse d'augmenter au fil des mises à jour. En jeu, la grande majorité des quêtes sont nécessaires pour valider des succès. Dans cette section, nous avons regroupé les quêtes par succès et par zones (certaines quêtes présentes dans plusieurs zones spécifiques sont uniquement accessibles en tant que quêtes mondiales).",
    categories: [
      ['Général', ['Premier temps', 'Second temps']],
      ['Quêtes Mondiales', ['Mais où sont les Dofus ?', 'Vert émeraude', 'Pourpre profond', 'Bleu turquoise', "Ocre d'ambre", "La fin de l'éternité", 'Quatre sur six', 'Blanc Ivoire', "Noir d'ébène", 'Six sur six', 'Le secret des Dofus : Prologue', 'En attendant le printemps', 'La Fratrie des Oubliés', 'Rêves de dragons', 'Le tour du monde en 27 donjons', 'Première édition de donjons', 'Donjons avancés', 'Donjons trois point cinq', 'Le siège des donjons', 'La tornade des donjons', 'La bonne attitude', 'Faire le keke', "L'osmose", 'La reine noire de la cité blanche ~ ~ Nouveau !'].concat(MONDIALES_CHILD_ENTRIES)],
      ['Alignement', ['Garde à vous. ~ Alignement 1 à 10', 'Chef oui chef. ~ Alignement 11 à 20', 'Adjugé glandu. ~ Alignement 21 à 30', 'Major de promotion canapé. ~ Alignement 31 à 40', 'Aspirateur. ~ Alignement 41 à 50', 'Lieutenant Colon. ~ Alignement 51 à 60', 'Ohé, ohé, capitaine abandonné. ~ Alignement 61 à 70', 'Commande et ment. ~ Alignement 71 à 80', 'Colonel Chachabert. ~ Alignement 81 à 90', "Travail d'intérêt général. ~ Alignement 91 à 100", 'À vos Ordres ! ~ Ordre 1 : Titres', "Mot d'Ordre. ~ Ordre 1 : Ornements", "Jusqu'à nouvel Ordre. ~ Ordre 2 : Titres", 'Ordre du jour. ~ Ordre 2 : Ornements', "Maintien de l'Ordre. ~ Ordre 3 : Titres", 'Mettre en Ordre. ~ Ordre 3 : Ornements', 'Tout est en Ordre. ~ Ordre 4 : Titres', "Dans l'Ordre des choses. ~ Ordre 4 : Ornements", 'Vos désirs sont des Ordres. ~ Ordre 5 : Titres', 'Vos désirs font désordre. ~ Ordre 5 : Ornements']],
      ['Alignement Bonta', BONTA_ENTRIES],
      ['Alignement Brâkmar', BRAKMAR_ENTRIES],
      ['Almanax', ['Le repos du dragon']],
      ['Avis de recherche', ['Nourri, logé, blanchi', 'Balle aux prisonniers', 'Une chambre douillette', 'Perdu de recherche', "L'institut pisteur", 'Le plein de super-vilains', 'Dimension carcérale', 'Les sept saloupiots', 'Un tour en cellule', 'Maison de correction', "Au pain mouillé et surtout à l'eau", 'Un peu de soleil derrière les barreaux', 'Repris de justesse']],
      ['Archipel des Écailles', ['Larmes de crocodaille']],
      ['Dimensions Divines', ['# Dofus des Veilleurs (multi-dimensions)', "D'un monde à l'autre", 'Aux portes de la nuit', 'Générations futures', 'Par-delà les apparences', '# Enutrosor', 'Même pas malle', 'Après les phorreurs, le réconfort', 'Le roi et moi', 'Raisons de retraite', '# Srambad', 'Sauvé par le gong', 'Crache ton venin', 'Le jeu du trône', 'Les voleurs de Srambad', '# Xélorium', 'Les temps qui courent', 'Carpe Diem', 'Les puits du fou', "Moments d'égarement", "Je rêvais d'un autre monde ~ Nébuleux", '# Ecaflipus', 'Errances félines', 'Tu peux toujours te gratter', 'Angoraphobie', 'On va tout défausser', '# Osavora', "Question d'équilibre", 'On se fait la bzzzbz', 'Le goût de la vie sauvage', 'La part du Rhoarim', 'À la petite semaine'].concat(DIMENSIONS_CHILD_ENTRIES)],
      ['Justiciers', ['Ça va faire du vilain', 'Bizutage', 'Formation pratique', 'Nouvelle fournée de Justiciers', 'Mort ou vif']],
      ['Tours de la Fratrie', ["L'armée des morts", 'Marche et crève', 'Cimetière marin']],
      ['Astrub', ['Un citoyen modèle', "L'occasion fait le larron", 'La grande biblioquête', "Mercenaire d'acier", 'Pas le temps de chômer', "L'habitat urbain", 'Escapades et embuscades'].concat(ASTRUB_CHILD_ENTRIES)],
      ['Atoll des Possédés', ["D'autres mœurs", 'Ravagés']],
      ['Camps des Bworks et des Gobelins', ['Le théâtre des gobelins', 'Kaïra']],
      ['Cania', ['La voyageuse imprudente', 'Caniablanca', 'Ça en valait la plaine']],
      ['Cauchemar des Ravageurs', ['Démons et merveilles']],
      ["Île d'Otomaï", ['Le nouveau monde', "L'île des naufragés", 'La grande kradoc', 'Scaéroplane à très grande vitesse', 'Un autre moyen de transport', 'Haute voltige', 'Service de dépannage', 'Paulette Pain-bèche la boulangère', 'Polka Merer a besoin de vous', 'La Potion Bulbique', 'Le fils caché', 'La femme perdue', 'Les Chasses de Crocodaille Dandi', 'Le Gardien du Pont de la Mort', 'La vengeance du Kito', 'La vengeance de Peggy la Porkass', 'Le Chevalier Noir et Rose', 'Sacrée Tourbière']],
      ['Île de Frigost', ['Jouer au docteur', 'Les survivants de Frigost', 'Agriculture ou alchimie', 'Problèmes et solutions', 'Fri carré', 'Objets trouvés', 'Halte au péage', "L'heure, c'est l'heure", 'Forage à tout va', 'La maire dénie', 'Les carrières de glace', "L'hiver arrive", "L'âme de glace", 'Ongles incarnés', 'Fraîchement pondu', 'Épilogue hivernal', 'Chahuteur clandestin', 'Chasse gardée', 'Tire la chasse', 'Une piqûre de plus', "L'hiver sera rude", 'Tourisme hivernal', 'Parent indigne', 'Dans les dents', 'Porte, monstre, trésor', 'Intérimaire frigostien', 'Ondine ensemble ce soir', 'Slip ou caleçon ?', "Mais où qu'ils sont les Frigostiens ?", 'La glace répare, la glace remplace', 'Noblesse oblige', 'Carnage de glace', "Donjons à l'ancienne", "Regarde ce que j'ai trouvé", "C'est assez", 'Là-bas sous la montagne'].concat(FRIGOST_CHILD_ENTRIES)],
      ['Île de Moon', ['Koko Boy', 'Monnaie de singe']],
      ['Île des Wabbits', ['Rusé comme une Lenalde', 'Lancer de Wabbit', 'Un Wa de pacotille', 'Poil de Cawotte', 'Partie prise', 'Wabbit en feu']],
      ['Incarnam', ["En route pour l'aventure", 'Réponses à tout', 'Poussé par le vent', 'Service dans la milice', 'C\'est le métier qui rentre', 'Ramdam sur Incarnam', 'Le village dans les nuages', 'Espoirs et tragédies', 'Dans la gueule du Milimilou', 'Destination Astrub', 'Transport peu commun', 'Des vestiges de légende', 'Vu du ciel', "Mise à l'épreuve", 'Champs de bataille', "Coups d'épée dans l'eau", 'Décime-moi des bouftous', 'Chasse aux chapardams', "Leçon d'humilité", 'Des chafers qui marchent', 'Produits naturels', 'Le métier des aventuriers', 'La hache et la pioche', 'Boune un jour, boune toujours', 'Préparation au combat', 'La galette secrète', 'Mort au rat !', 'Cryptologie', 'Un peu de pigment']],
      ['Montagne des Koalaks', ['Convoyeur de fond en comble'].concat(KOALAKS_CHILD_ENTRIES)],
      ["Royaume d'Amakna", ['Le vallon du château', 'Destinations Aventure', 'Être plus royaliste que le roi', 'Léchage de bottes', "L'arbre qui cache la forêt"].concat(AMAKNA_CHILD_ENTRIES)],
      ['Nimotopia', ['La chasse aux chasseurs']],
      ['Saharach', ["Le plein d'Épice", 'Privé de désert', 'Au clair de la dune', 'Sous le soleil de Saharach', 'Que cherche la Corporation ?']],
      ['Sidimote', ['Les landes mortes', 'Hurlements de rire', 'Le double effet Gisgoul', "Les spores, c'est la santé", 'Vampyre, vous avez dit Vampyre ?']],
      ['Sufokia', ["Test d'étanchéité", 'Plouf !', 'La mer en héritage', 'La guerre des profondeurs', "L'appel de Koutoulou", 'Vous ne descendrez pas plus bas', 'Silence on coule', "Le bon air de la mer d'Asse", 'Sufokons ensemble'].concat(SUFOKIA_CHILD_ENTRIES)],
      ['Île de Pandala', ['Toutes les quêtes de Pandala', 'Toutes les quêtes du Pandamonium', 'Les grands esprits se rencontrent', 'Suivre la voie', 'Nature spirituelle', 'De quel bois je me chauffe', 'Des larmes de pierre', 'Sous des nuages de cendre', "Le gardien de l'immaculé", 'À tombeaux ouverts', 'Un rêve en clair-obscur', 'Deux dragons entrent dans un bar...', 'Les secrets du Pandawushu', 'Après la pluie'].concat(PANDALA_CHILD_ENTRIES)],
      ['Eliocalypse', ['Je suis malade, complètement malade', 'La guerre éternelle', 'Prisonniers de la mer', 'Jugement dernier', 'La chevauchée fantastique', "L'avenir du futur", 'Eliocalypse : Résonance', 'Eliocalypse : Résilience', 'Eliocalypse : Réminiscence'].concat(ELIOCALYPSE_CHILD_ENTRIES)],
      ['Bonta et Brâkmar', ['Toutes les quêtes de Bonta et Brâkmar', 'Frères ennemis'].concat(BONTA_BRAKMAR_CHILD_ENTRIES)],
      ['Forêt Maléfique', ['Toutes les quêtes de la Forêt Maléfique', 'Cherche et trouve', 'Mortelle randonnée'].concat(FORET_CHILD_ENTRIES)],
      ['Archipel de Valonia', ["Toutes les quêtes de l'archipel de Valonia", "L'enfant regardait tomber la neige", 'Un clan hétéroclite', 'Conseiller en patrimoine', 'Le bouquet final'].concat(VALONIA_CHILD_ENTRIES)],
    ],
  },
  {
    id: 'evenements', roman: 'II', title: 'Quêtes événementielles par succès',
    intro: "Dans Dofus il existe de nombreux événements plus ou moins longs. Parmi eux on en remarque 4 importants avec des séries de quêtes, il s'agit de Pwâk, Vulkania, Halouine et Nowel. Mais il existe également d'autres événements uniques ou annuels.",
    categories: [
      ['Île de Nowel', ['Toutes les quêtes : Nowel', 'Sourire sous cape', 'Sourire jaune', 'Sourire aux éclats', 'Sourire en boîte', 'À fond les ballons', 'Un drôle de Nowel', 'Des chants de Nowel']],
      ['Archipel de Vulkania', ['Toutes les quêtes : Vulkania', 'Kohrog en force', 'Lantamaï en force', 'Trophée de chasse', 'Tampon saisonnier', "L'envers du décor"]],
      ['Halouine', ['Toutes les quêtes : Halouine', 'Même pas peur']],
      ['Île de Pwâk', ['Toutes les quêtes : Île de Pwâk', 'Un brin de mystère', 'Promenades digestives']],
    ],
  },
  {
    id: 'hors-succes', roman: 'III', title: 'Quêtes non disponibles dans les succès',
    notes: [
      "NOTE : les quêtes sont ici classées selon leur catégorie dans le journal de quêtes en jeu.",
      "NOTE 2 : les quêtes listées ci-dessous ne sont présentes dans aucun succès.",
    ],
    categories: [
      ['Mondiales', ['Comment perdre ses plumes', "Ennemis d'état", 'La Malle aux trésors', "Le Dofus et l'alchimiste", 'Les marcheurs blancs', "L'ombre et la proie", 'Terra Carta', "Le silence est d'Aure", 'Au détour d\'un rêve perdu', 'Entretemps, une renaissance', "Le cœur d'un compagnon est fait comme une auberge...", "Question d'évolution", 'Les animaux fantastiques', "Rencontres d'un soir"]],
      ['Astrub', ['Les touffes des héros']],
      ['Almanax', ["L'Almanax du Mage Ax", 'Farine assassine ~ 06 Janvier', "Qui vole un oeuf cherche l'embrouille ~ date de Pâques", "Le fabuleux festin d'Amélie Poêlon ~ 08 Mai", 'Que le Gwan Kwic me cwoque ~ 25 Mai', 'Bon comme du bon pain ~ 03 Août', 'Troubles à Bonta ~ 12 Septembre', 'Troubles à Brâkmar ~ 12 Septembre', 'La fête aux tire-fesses ~ 03 Octobre', 'Vols à la charrette ~ 15 Novembre', 'Contrôles anti-baston ~ 12 Décembre', 'Retour en avant ~ très rare']],
      ['Avis de recherche', ['On recherche Atcham']],
      ['Bonta', ['Chargez !', "L'appel de la cité blanche"]],
      ['Brâkmar', ['Piétine titine', "L'appel de la cité sombre"]],
      ['Cania', ['Le petit Manitou', 'Le Grand Manitou', 'Chasse au trésor quotidienne', 'Chasse au trésor archéologique ~ tablette de Totankama', 'Chasse au trésor de Güss ~ 15 Février', 'Chasse au trésor de Scheik ~ 21 Avril', 'Chasse au trésor de Sad ~ 28 Septembre', 'Chasse au trésor de Milivar ~ 24 Décembre']],
      ["Château d'Amakna", ["De la viande pour la tablée d'Allister"]],
      ['Événements', ['Coeur brisé', 'Le pouvoir des fleurs', 'Le monde à l\'envers (partie 1)', "Le monde à l'envers (partie 2)", "Le monde à l'envers (partie 3)", 'Haché parlé', 'Les oeufs oubliés', 'La vie en mauve', 'Une boufette nommée Blanquette', 'Peluchez-les toutes', "En manque d'inspiration", 'Simulations périlleuses', 'Simulation de Tiwotokar', 'Simulation de Tiwaapi', 'Simulation de Tiwagrum', 'Le serveur est actuellement en cours de maintenance', 'Foire en question', 'Les paris sont ouverts', 'Simulations infinies', 'Où est Leonzi Trool ?', "Gladiateur dans l'âme", 'Chasse au trésor des pirates ~ alentours du 19 Septembre', "Chasse à l'ambre fossile ~ Saison Ocre", 'Coquetel gratuit']],
      ['Île de Frigost', ['La garde meurt mais ne se rend pas', 'La Pêche à Mel', 'Mel au drame', 'Mel Odieuse', "L'arène et le roi", 'Monarchie absolue', 'Monarchie parlementaire', 'Piwates des sept mers et demies', 'Pour qui sonne le glagla', 'Guerriers foux', 'Donjon sans dragon', "C'est Rébro", 'Glourson et Lumière', 'Un chasseur qui a du coffre', 'Premier postage', 'Deuxième postage', 'Troisième postage', 'Quatrième postage', 'Cinquième postage', 'Sixième postage', 'Septième postage', 'Huitième postage', 'Neuvième postage', 'Dixième postage', 'Onzième postage', 'Douzième postage', 'Treizième postage', 'Quatorzième postage', 'Mer il et foux !', 'Qpvsrvpj ubou ef ibjof ?']],
      ['Île des Wabbits', ["Wogew l'hewmite"]],
      ['Justiciers', ["L'école fantastique"]],
      ['Krosmoz', ['Balade en Ecaflipus', "Barnabé dans l'espace", 'Ecaflip sourit aux audacieux', 'Il faut que cha brille', 'Le secret des Flaqueux', 'Un œuf pour Ecaflip', 'Le divin enfant', 'Laisse pas trainer tes fils']],
      ['Montagne des Koalaks', ['Des fleurs épineuses', 'Le cimetière primitif', 'Visite non guidée']],
      ['Port de Madrestam', ['Comment mettre un requin en bière']],
      ["Province d'Amakna", ['Ça est frugal, une fois', 'La faux Maudite', 'Allez hue !']],
      ['Quêtes de temple', ['Quêtes de dévotion', 'Quêtes de temple ~ Chasse au dopeul...', 'Chasse au Dopeul Forgelance']],
      ['Saharach', ['Le bout du tunnel', 'Sur la piste de Droupik', "L'ombre du duel"]],
      ['Sufokia', ["Bûcher, c'est votre métier", "Chasser, c'est votre métier", "Cueillir, c'est votre métier", "Faucher, c'est votre métier", "Pêcher, c'est votre métier", "Piocher, c'est votre métier"]],
      ['Tutoriel guidé', ['Bien débuter', 'Premiers pas', 'Premières armes', "L'anneau de tous les dangers", 'Sous le regard des dieux']],
      ['Campement des Gobelins', ['De joyeux petits arbres']],
      ['La Source', ['Open Source ~ ~ Nouveau', 'La Bellaphone endormie ~ ~ Nouveau']],
    ],
  },
  {
    id: 'anciennes', roman: 'IV', title: 'Anciennes quêtes de Dofus',
    intro: "Dans cette partie, vous pouvez retrouver nos pages de quêtes et de succès de quêtes archivées. La liste de quêtes ci-dessous n'existe plus sur la version actuelle de Dofus PC. Certaines de ces quêtes peuvent néanmoins toujours être présentes dans des versions comme Dofus Retro ou Dofus Touch.",
    categories: [
      ['Anciennes quêtes', ['Arrivée discrète', "L'avis d'Archie m'aide", 'Quête de classe ~ Sram : Le dur labeur de Sram', 'Quête de classe ~ Sadida : Initiation à la nature... des Sadidas', 'Quête de classe ~ Huppermage : Les paroles s\'envolent, les aigris restent', 'Quête de dévotion ~ Sram : Dévotion à Sram', 'Quête de dévotion ~ Sadida : Dévotion à Sadida', 'Rumeurs astrubiennes', "L'arche de Nowa", 'À la recherche des Enus disparus', 'Le Dofus et le Pandawa', 'Pauvre Kwikwi', 'Ruée sur les gardiens', 'Ruée sur le Bouftou Royal', 'Ruée sur Kankreblath', 'Ruée sur le Mantiscore', 'Ruée sur Moon', 'Ruée sur le Koulosse', 'Ruée sur Fraktale', 'Ruée sur le Tanukouï San', 'Ruée sur Dramak', 'Ruée sur le Bworker', 'Ruée sur le Kimbo', 'Ruée sur Crocabulia', 'Ruée sur le Comte Harebourg', 'Ruée sur les vilains', 'Ruée sur le Wa Wobot', 'Ruée sur le Dragon Cochon', 'Ruée sur Skeunk', 'Ruée sur le Péki Péki', 'Ruée sur le Korriandre', 'Ruée sur la Reine des Voleurs', 'Open Source', 'La Bellaphone endormie', 'La fureur de la protectrice', 'Un vent de liberté', 'En quête de ses racines', 'Les fleurs du mal', 'La justice est aveugle', "La mémoire de l'eau", 'Le nouveau gardien', 'Chasse au Dopeul Bellaphone', 'Patt patrouille', 'Dévotion aux dragons primordiaux', 'Quêtes du Dofus de la Source', 'Quêtes de la Source', 'Un disciple modèle', 'Astrub ô mon pays', 'Astrub history X', 'Baston', 'Pôle emploi', 'Les miséroïdes', 'Les branquignoles', 'Cultures et moisissures', 'Manque de peaux ~ Supprimé en 2.63', 'Culture et élevage. ~ Supprimé lors de 2.62 !', 'La plume est plus forte... parfois. ~ Supprimé lors de 2.62 !', 'Compagnonnage', 'Disciple Pandawushuka', 'Pandavignon', 'Pandala : une île pas comme les autres', "Pandawa et fier de l'être", 'Sources étranges', 'Le choix des armes ~ supprimé à la 3.0', "T'as le blop coco ~ supprimé à la 3.0", 'Blop indigo, go, go ~ supprimé à la 3.0', 'Le blop griotte entre les repas ~ supprimé à la 3.0', "Blop de reinette sans blop d'api ~ supprimé à la 3.0", 'Fête de la Fanfon', "Quêtes d'Osavora", 'Un problème de taille', 'Ça barde là-haut', 'Quarante rugissants', 'Des petites bêtes qui font bzzzbz', 'Le vol des bourdons', 'Le gourmet solitaire', 'Une petite démangeaison', 'Que la chasse commence !', 'La proie des vérités', 'Trois cœurs, un roi', 'Quand on la cherche, on finit par tomber dessus', 'Un hôte de marque', 'Têtes de ponte', 'Dérive insectaire', 'Les gloutons des dimensions', "L'union sacrée", 'Destructeur de mondes', 'Le roi balafré', 'Parler aux reines des Kabombz', 'Suivre son instinct', 'Un divin nectar', 'On recherche Ganos']],
    ],
  },
];

const HIDE_CHILD_CATEGORIES = new Set();
for (const section of RAW_SECTIONS) {
  for (const category of section.categories) {
    const extra = (REMAINING_CHILD_ENTRIES[`${section.id}|${category[0]}`] || []).concat(REMAINING_EXTRA_ENTRIES[`${section.id}|${category[0]}`] || []);
    if (!extra.length) continue;
    category[1] = category[1].concat(extra);
    HIDE_CHILD_CATEGORIES.add(`${section.id}|${category[0]}`);
  }
}

export const QUEST_LISTING_BASE = '/dofus/quetes';
export const LEGACY_QUEST_LISTING_BASE = '/dofus/quetes-par-succes';
export const QUEST_SINGULAR_BASE = '/dofus/quete';

// Slugs canoniques du catalogue non deductibles du titre, et alias historiques (301).
const CANONICAL_OVERRIDES = {
  'chasse au tresor archeologique': 'chasse-au-tresor-archeologique-tablette-de-totankama',
  'je revais d un autre monde': 'je-revais-dun-autre-monde-nebuleux',
  'l ile des naufrages': 'l-ile-des-naufragés',
};
// Succès : pages servies sous /dofus/succes/<slug> au lieu de /dofus/quetes/<slug>.
export const SUCCESS_BASE = '/dofus/succes';
export const SUCCESS_SLUGS = ['la-grande-kradoc', 'haute-voltige', 'service-de-depannage', 'sacree-tourbiere'];
// Zones dont le listing de premier niveau n'affiche que les succès (les quêtes restent dans la page du succès et sur leur route).
export const SUCCESS_ONLY_CATEGORIES = ["Île d'Otomaï", 'Île de Frigost'];
export const QUEST_SLUG_ALIASES = {
  'dofus-emeraude': 'vert-emeraude',
  'dofus-pourpre': 'pourpre-profond',
  'dofus-turquoise': 'bleu-turquoise',
  'dofus-ocre': 'ocre-dambre',
  'dofus-ivoire': 'blanc-ivoire',
  'dofus-ebene': 'noir-debene',
  'chasse-au-tresor-archeologique': 'chasse-au-tresor-archeologique-tablette-de-totankama',
  'je-revais-dun-autre-monde': 'je-revais-dun-autre-monde-nebuleux',
  'l-anneau-de-tous-les-dangers': 'lanneau-de-tous-les-dangers',
  'licircle-des-naufrageacutes': 'l-ile-des-naufragés',
  'l-ile-des-naufrages': 'l-ile-des-naufragés',
  'scaeacuteroplane-agrave-tregraves-grande-vitesse': 'scaeroplane-a-tres-grande-vitesse',
  'paulette-pain-begraveche-la-boulangegravere': 'paulette-pain-beche-la-boulangere',
  'le-fils-cacheacute': 'le-fils-cache',
  'service-de-deacutepannage': 'service-de-depannage',
  'sacreacutee-tourbiegravere': 'sacree-tourbiere',
};

export const QUEST_LISTING_BANNERS = [
  { id: 'nowel', title: 'Île de Nowel', text: "L'événement de fin d'année est en cours.", cta: 'Voir le guide complet' },
  { id: 'ebene', title: 'Saison Ébène', text: 'La saison Ébène est en cours.', cta: "Voir le guide de l'événement" },
];

export const QUEST_LISTING_SUMMARY = {
  succes: { badges: { 'Quêtes Mondiales': { label: 'nouveau', tone: 'info' } } },
  evenements: { badges: {
    'Île de Pwâk': { label: 'Zone fermée', tone: 'closed' },
    'Archipel de Vulkania': { label: 'Zone fermée', tone: 'closed' },
    Halouine: { label: 'Zone fermée', tone: 'closed' },
    'Île de Nowel': { label: 'Zone ouverte', tone: 'open' },
  } },
  'hors-succes': { badge: { label: 'Nouveau 3.6', tone: 'info' } },
};

export function slugify(value) {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[œŒ]/g, 'oe').replace(/[æÆ]/g, 'ae').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'quete';
}

export function questSlug(value) {
  return slugify(String(value).replace(/['\u2019]/g, ''));
}

function parseEntry(raw) {
  const [title, note = '', badge = ''] = raw.split(' ~ ').map((part) => part.trim());
  return { title, note, badge };
}

export function buildQuestListing(rawSections = RAW_SECTIONS) {
  const used = new Set();
  const usedLegacy = new Set();
  return rawSections.map((section) => ({
    ...section,
    categories: section.categories.map(([name, entries]) => {
      const categorySlug = slugify(name);
      const groups = [];
      let current = { name: '', quests: [] };
      groups.push(current);
      for (const raw of entries) {
        if (raw.startsWith('# ')) { current = { name: raw.slice(2), quests: [] }; groups.push(current); continue; }
        const entry = parseEntry(raw);
        const legacyBase = `${section.id}-${categorySlug}-${slugify(entry.title + (entry.note ? ` ${entry.note}` : ''))}`;
        let legacySlug = legacyBase;
        for (let n = 2; usedLegacy.has(legacySlug); n += 1) legacySlug = `${legacyBase}-${n}`;
        usedLegacy.add(legacySlug);
        const plain = questSlug(entry.title);
        let base = CANONICAL_OVERRIDES[slugify(entry.title).replace(/-/g, ' ')] || plain;
        if (used.has(base)) base = `${plain}-${categorySlug}`;
        let slug = base;
        for (let n = 2; used.has(slug); n += 1) slug = `${base}-${n}`;
        used.add(slug);
        current.quests.push({ ...entry, slug, legacySlug, sectionId: section.id, sectionTitle: section.title, category: name, group: current.name });
      }
      const visible = groups.filter((group) => group.quests.length);
      return { name, slug: categorySlug, groups: visible, quests: visible.flatMap((group) => group.quests) };
    }),
  }));
}

export const QUEST_LISTING = buildQuestListing();
export const ALL_LISTED_QUESTS = QUEST_LISTING.flatMap((section) => section.categories.flatMap((category) => category.quests));
export const findListedQuest = (slug) => ALL_LISTED_QUESTS.find((quest) => quest.slug === slug) || null;
SUCCESS_SLUGS.push(...ALL_LISTED_QUESTS.filter((quest) => quest.sectionId === 'succes' && quest.category === 'Alignement').map((quest) => quest.slug));
SUCCESS_SLUGS.push(...ALL_LISTED_QUESTS.filter((quest) => quest.sectionId === 'succes' && quest.category === 'Île de Frigost' && !quest.group).map((quest) => quest.slug));
SUCCESS_SLUGS.push(...ALL_LISTED_QUESTS.filter((quest) => quest.sectionId === 'succes' && (quest.category === 'Dimensions Divines' || quest.category === 'Quêtes Mondiales' || quest.category === 'Eliocalypse') && !(quest.group || '').startsWith(CHILD_GROUP_PREFIX)).map((quest) => quest.slug));
const VALONIA_AGGREGATES = ["Toutes les quêtes de l'archipel de Valonia"].map(questSlug);
SUCCESS_SLUGS.push(...ALL_LISTED_QUESTS.filter((quest) => quest.sectionId === 'succes' && quest.category === 'Archipel de Valonia' && !(quest.group || '').startsWith(CHILD_GROUP_PREFIX) && !VALONIA_AGGREGATES.includes(quest.slug)).map((quest) => quest.slug));
const ZONE_SUCCESS_CATEGORIES = ['Astrub', "Royaume d'Amakna", 'Sufokia', 'Bonta et Brâkmar', 'Forêt Maléfique', 'Montagne des Koalaks'];
const ZONE_AGGREGATES = ['Toutes les quêtes de Bonta et Brâkmar', 'Toutes les quêtes de la Forêt Maléfique'].map(questSlug);
SUCCESS_SLUGS.push(...ALL_LISTED_QUESTS.filter((quest) => quest.sectionId === 'succes' && ZONE_SUCCESS_CATEGORIES.includes(quest.category) && !(quest.group || '').startsWith(CHILD_GROUP_PREFIX) && !ZONE_AGGREGATES.includes(quest.slug)).map((quest) => quest.slug));
const PANDALA_AGGREGATES = ['Toutes les quêtes de Pandala', 'Toutes les quêtes du Pandamonium'].map(questSlug);
SUCCESS_SLUGS.push(...ALL_LISTED_QUESTS.filter((quest) => quest.sectionId === 'succes' && quest.category === 'Île de Pandala' && !quest.group && !PANDALA_AGGREGATES.includes(quest.slug)).map((quest) => quest.slug));
const REMAINING_GROUP_TITLES = new Set();
for (const [key, entries] of Object.entries(REMAINING_CHILD_ENTRIES)) if (!key.startsWith('anciennes|')) for (const entry of entries) if (entry.startsWith('# ')) REMAINING_GROUP_TITLES.add(questSlug(entry.slice(2).replace(/^Quêtes de « | »$/g, '').replace(/ »$/, '')));
SUCCESS_SLUGS.push(...ALL_LISTED_QUESTS.filter((quest) => quest.slug === 'second-temps' || quest.slug === 'poil-de-cawotte' || (HIDE_CHILD_CATEGORIES.has(`${quest.sectionId}|${quest.category}`) && !quest.group && REMAINING_GROUP_TITLES.has(quest.slug))).filter((quest) => !SUCCESS_SLUGS.includes(quest.slug)).map((quest) => quest.slug));
export const isSuccessSlug = (slug) => SUCCESS_SLUGS.includes(slug);
export const questListingPath = (slug) => `${isSuccessSlug(slug) ? SUCCESS_BASE : QUEST_LISTING_BASE}/${slug}`;

export function resolveQuestSlug(slug) {
  return QUEST_SLUG_ALIASES[slug] || ALL_LISTED_QUESTS.find((quest) => quest.legacySlug === slug)?.slug || null;
}

// Quêtes Incarnam routables et recherchables, masquées du listing (qui garde ses 6 entrées d'origine).
export const INCARNAM_HIDDEN_QUESTS = ['Le village dans les nuages', 'Espoirs et tragédies', 'Dans la gueule du Milimilou', 'Destination Astrub', 'Transport peu commun', 'Des vestiges de légende', 'Vu du ciel', "Mise à l'épreuve", 'Champs de bataille', "Coups d'épée dans l'eau", 'Décime-moi des bouftous', 'Chasse aux chapardams', "Leçon d'humilité", 'Des chafers qui marchent', 'Produits naturels', 'Le métier des aventuriers', 'La hache et la pioche', 'Boune un jour, boune toujours', 'Préparation au combat', 'La galette secrète', 'Mort au rat !', 'Cryptologie', 'Un peu de pigment'].map(questSlug);

export function successOnlyListing(listing = QUEST_LISTING) {
  return listing.map((section) => ({
    ...section,
    categories: section.categories.map((category) => {
      if (section.id === 'succes' && category.name === 'Incarnam') {
        const groups = category.groups.map((group) => ({ ...group, quests: group.quests.filter((quest) => !INCARNAM_HIDDEN_QUESTS.includes(quest.slug)) })).filter((group) => group.quests.length);
        return { ...category, groups, quests: groups.flatMap((group) => group.quests) };
      }
      if (section.id === 'succes' && (category.name === 'Île de Pandala' || category.name === 'Dimensions Divines' || category.name === 'Quêtes Mondiales' || category.name === 'Eliocalypse' || category.name === 'Archipel de Valonia' || ZONE_SUCCESS_CATEGORIES.includes(category.name))) {
        const groups = category.groups.filter((group) => !group.name.startsWith(CHILD_GROUP_PREFIX));
        return { ...category, groups, quests: groups.flatMap((group) => group.quests) };
      }
      if (HIDE_CHILD_CATEGORIES.has(`${section.id}|${category.name}`)) {
        const groups = category.groups.filter((group) => !group.name.startsWith(CHILD_GROUP_PREFIX));
        return { ...category, groups, quests: groups.flatMap((group) => group.quests) };
      }
      if (section.id !== 'succes' || !SUCCESS_ONLY_CATEGORIES.includes(category.name)) return category;
      const groups = category.groups.map((group) => ({ ...group, quests: group.quests.filter((quest) => isSuccessSlug(quest.slug)) })).filter((group) => group.quests.length);
      return { ...category, groups, quests: groups.flatMap((group) => group.quests) };
    }).filter((category) => category.quests.length),
  }));
}

export function searchListedQuests(query, listing = QUEST_LISTING) {
  const needle = slugify(query).replace(/-/g, ' ');
  if (!needle) return listing;
  const matches = (text) => slugify(text).replace(/-/g, ' ').includes(needle);
  return listing.map((section) => ({
    ...section,
    categories: section.categories.map((category) => {
      const wholeCategory = matches(category.name) || matches(section.title);
      const groups = category.groups.map((group) => ({ ...group, quests: wholeCategory ? group.quests : group.quests.filter((quest) => matches(`${quest.title} ${quest.note}`) || matches(group.name)) })).filter((group) => group.quests.length);
      return { ...category, groups, quests: groups.flatMap((group) => group.quests) };
    }).filter((category) => category.quests.length),
  })).filter((section) => section.categories.length);
}
