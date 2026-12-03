const caveauCommon = {
  engloutiIntro: `Faire le donjon Merkator, puis interroger le boss en fin de donjon : « Demander son aide pour localiser le puits de pouvoir englouti ».`,
  seisde: [
    `Prévoir une grosse équipe (environ 8 personnages) et parler au Seigneur Seisde : « Passer à l'attaque » (les personnages qui ne lancent pas le combat répondent « Partir cherche des renforts » pour que la quête avance chez tous).`,
    `Combat contre 7 monstres (jusqu'à 8 joueurs). Reparler ensuite au Seigneur Seisde : le puits est asséché.`
  ],
  seisdeFight: { text: `Seigneur Seisde, Comte Ess, Konkass, Tête d'Os, Ossendre, Krémasse et Ribfou (7 monstres) au puits du cimetière des Torturés [-14,35]`, mode: `groupe (jusqu'à 8)` },
  captainFight: { text: `Captain Chafer, puits du cimetière des Héros [-21,-60] (« Se défendre pour tenter de briser l'enchantement »)`, mode: `solo` },
  captainTips: [
    `Captain Chafer : frappé à distance, il devient invulnérable aux frappes à distance (et inversement s'il est frappé au corps à corps en premier). Alterner corps à corps puis distance dans le même tour ; l'effet se réinitialise à chaque tour. Privilégier la distance.`,
    `Sorts du Captain Chafer : Harcèlement (140 feu sur deux lignes, retire 3 PM 1 tour, poison 21 à 26 feu 2 tours), Valse infernale (600 feu à courte distance, vole 100 intelligence/force 1 tour), La fête du slip (370 terre à courte distance), Ruse du Captain (invoque 4 chafers invisibles qui meurent après un tour, il devient invisible).`
  ],
  seisdeTips: [
    `Combat de Seigneur Seisde : soigner ses alliés soigne aussi les monstres de quelques PV.`,
    `Seigneur Seisde frappe tous vos personnages d'un coup lorsqu'il en touche un seul ; Comte Ess devient invulnérable 1 tour quand un allié meurt ; Konkass se met un bouclier d'environ 1500 PB ; Ossendre rend plusieurs personnages insoignables ; Ribfou échange de place avec vos personnages, rend pacifistes plusieurs personnages et devient invulnérable 1 tour s'il est mis en état pesanteur.`
  ],
  levierTip: `Pour chaque puits, un personnage de chaque ordre (3 au total, Bontariens ou Brâkmariens, au même stade de la quête ou l'ayant terminée) doit réussir le combat de sa tombe/salle, puis les trois activent le levier de leur salle presque simultanément pour ouvrir la grille. Le combat doit être fait même si la grille est déjà ouverte.`,
  ordreTip: `L'ordre des trois puits de pouvoir n'a pas d'importance.`
};

const common5Resources = [
  { qty: 1, name: `Accélérateur de propulsion`, note: `` },
  { qty: 3, name: `Personnages de chaque ordre`, note: `Un membre de chaque ordre (Bontarien ou Brâkmarien), au même stade de la quête ou l'ayant terminée, pour ouvrir les grilles des puits.` }
];

export default {
  101: {
    steps: [
      `Lancer la quête à la tour des ordres [-34,-58], au premier étage à droite : depuis l'entrée principale, monter les escaliers et aller tout droit jusqu'à Jerhyn Gholein.`,
      `Parler à Jerhyn Gholein : « Rejoindre l'Ordre du Cœur Vaillant ». Il demande d'abord de retrouver le greffier.`,
      `Aller à la taverne de la Bagrutte [-29,-59] voir Tabach, qui confie son badge comme preuve.`,
      `Retourner voir Jerhyn Gholein au premier étage [-34,-58] : « Rejoindre l'Ordre du Cœur Vaillant », montrer le badge du greffier, puis confirmer de nouveau « Rejoindre l'Ordre du Cœur Vaillant ».`,
      `Se rendre au Palais de Bonta [-36,-60] pour obtenir une attestation du Roi Beldarion.`,
      `Retourner voir Jerhyn Gholein au premier étage [-34,-58] : « Donner l'attestation royale ». Vous devenez Disciple du Cœur Vaillant.`
    ],
    npcs: [
      { name: `Jerhyn Gholein`, role: `Maître de l'Ordre du Cœur Vaillant`, place: `Tour des ordres, premier étage [-34,-58]` },
      { name: `Tabach`, role: `Greffier, donne son badge`, place: `Taverne de la Bagrutte [-29,-59]` },
      { name: `Roi Beldarion`, role: `Délivre l'attestation royale`, place: `Palais de Bonta [-36,-60]` }
    ],
    fights: [],
    resources: [],
    dungeon: null,
    choices: [`Ne pas appartenir à un autre ordre est exigé pour rejoindre celui-ci.`],
    tips: [
      `Le niveau 60 est recommandé et il ne faut pas avoir déjà rejoint un autre ordre.`,
      `La fin de quête débloque un ornement.`
    ],
    annex: [],
    nextNote: null,
    rankNote: `40 quêtes d'alignement Bontarien à avoir faites pour débloquer l'ordre 2 : Apprentissage : Écuyer`
  },
  102: {
    steps: [
      `Lancer la quête à la tour des ordres [-34,-58], au premier étage à droite, auprès de Jerhyn Gholein : « Devenir Écuyer ». Les Brâkmariens ont brûlé des entrepôts de nourriture pour dragodindes ; il faut faire pousser de nouvelles céréales vite.`,
      `Voir l'alchimiste Merlan l'Enchaîneur [-29,-54] : il prépare un sort de Transgénèse et réclame 40 Edelweiss et 10 Bourgeons de Fourbasse.`,
      `Rapporter les ressources à Merlan l'Enchaîneur [-29,-54] : il remet une mixture à mélanger avec des champignons de l'antre du Koulosse.`,
      `Se placer devant la Caverne du Koulosse [-17,8] (il faut être devant le PNJ pour entrer dans le donjon) et y entrer.`,
      `Passer les deux premières salles jusqu'à l'espace libre « L'Antre du Koulosse ».`,
      `Dans la première salle (en bas à gauche), cliquer sur les champignons pour les ramasser.`,
      `Avancer jusqu'à la sixième salle et cliquer sur le socle à flamme (à droite) pour brûler champignons et mixture ensemble. Inutile de finir le donjon : on peut sortir.`,
      `Rendre la mixture brûlée à Merlan l'Enchaîneur [-29,-54] : il explique comment l'utiliser pour accélérer la pousse de l'avoine.`,
      `Aller en [-30,-44] lancer le sort de Transgénèse sur les céréales : 3 Alchimistes niveau 80 ou plus sur les marques noires, 3 Paysans niveau 40 ou plus sur les marques blanches (vous pouvez être l'un d'eux).`,
      `Une fois tout le monde en place, parler à Mac Ronald pour lancer la transgénèse. Il conseille d'aller voir Raymond Santho à Astrub.`,
      `Aller à Astrub [5,-21] voir Raymond Santho pour lui annoncer l'amélioration de ses cultures.`,
      `Retourner voir Jerhyn Gholein au premier étage [-34,-58] pour annoncer le succès. Vous obtenez le rang d'Écuyer.`
    ],
    npcs: [
      { name: `Jerhyn Gholein`, role: `Maître de l'ordre`, place: `Tour des ordres, premier étage [-34,-58]` },
      { name: `Merlan l'Enchaîneur`, role: `Alchimiste de la cité`, place: `Atelier des alchimistes [-29,-54]` },
      { name: `Mac Ronald`, role: `Lance la transgénèse sur les céréales`, place: `[-30,-44]` },
      { name: `Raymond Santho`, role: `Cultivateur à informer`, place: `Astrub [5,-21]` }
    ],
    fights: [],
    resources: [
      { qty: 40, name: `Edelweiss`, note: `À remettre à Merlan l'Enchaîneur.` },
      { qty: 10, name: `Bourgeon de Fourbasse`, note: `À remettre à Merlan l'Enchaîneur.` },
      { qty: 3, name: `Alchimiste niveau 80 ou plus`, note: `Se place sur les marques noires pour la transgénèse en [-30,-44] ; peut être vous.` },
      { qty: 3, name: `Paysan niveau 40 ou plus`, note: `Se place sur les marques blanches pour la transgénèse en [-30,-44] ; peut être vous.` }
    ],
    dungeon: { name: `Caverne du Koulosse`, condition: `Entrée en [-17,8]. Faire les deux premières salles jusqu'à « L'Antre du Koulosse », ramasser les champignons dans la première salle (en bas à gauche), puis dans la sixième salle cliquer sur le socle à flamme (à droite) pour brûler champignons et mixture. Pas besoin de finir le donjon.` },
    choices: [],
    tips: [
      `Niveau 100 recommandé.`,
      `Quelques salles seulement de la Caverne du Koulosse sont nécessaires.`
    ],
    annex: [],
    nextNote: null,
    rankNote: null
  },
  103: {
    steps: [
      `Lancer la quête à la tour des ordres [-34,-58], premier étage, auprès de Jerhyn Gholein : « Devenir Chevalier de l'Espoir ». Deux statuettes liées à la famille Terra sont à retrouver.`,
      `Aller au temple Enutrof [-1,-4] voir Setag, qui parle de la famille Terra contre 50 Bauxites.`,
      `Rapporter les 50 Bauxites à Setag [-1,-4] : il révèle que son ami Terra Cogita a été enlevé par les Bworks.`,
      `Se rendre au Campement des Bworks [-7,7] et parler à Terra Cogita.`,
      `Lui proposer de le libérer : « Se débarrasser des gardes ». Combat (possible en groupe).`,
      `Après le combat, reparler à Terra Cogita pour l'escorter jusqu'au temple Enutrof [-1,-4].`,
      `Aller en [3,-2] et cliquer sur la dalle au coin bas droite du pont pour trouver la tombe de Terra Tibya. Combat en solo.`,
      `Ramener Terra Cogita à Jerhyn Gholein, premier étage de la tour des ordres [-34,-58]. Vous obtenez le rang de Chevalier de l'Espoir.`
    ],
    npcs: [
      { name: `Jerhyn Gholein`, role: `Maître de l'ordre`, place: `Tour des ordres, premier étage [-34,-58]` },
      { name: `Setag`, role: `Informateur sur la famille Terra`, place: `Temple Enutrof [-1,-4]` },
      { name: `Terra Cogita`, role: `Prisonnier des Bworks à libérer`, place: `Campement des Bworks [-7,7]` }
    ],
    fights: [
      { text: `Gardes Bworks au Campement des Bworks [-7,7] (après « Se débarrasser des gardes »)`, mode: `solo ou groupe` },
      { text: `Combat à la tombe de Terra Tibya [3,-2] (dalle au coin bas droite du pont)`, mode: `solo` }
    ],
    resources: [
      { qty: 50, name: `Bauxite`, note: `À donner à Setag au temple Enutrof [-1,-4].` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Niveau 140 recommandé.`,
      `Combat des gardes Bworks : Invocation de Tofu Maléfique, Éclair en Série (60 feu, cercle rayon 2), Tornade (60 air au corps à corps, repousse 1 case), Couperet (90 air en ligne, +200 puissance 2 tours), Cri de Reconstitution (soin d'environ 2000 PV, insoignable 3 tours), Cri Revitalisant (soin d'environ 110 PV, cercle rayon 3), Maîtrise des Armes de Jet (+60 dommages 3 tours), Flèche Trouveuse (150 air), Projectile Puissance (+250 puissance aux sorts 3 tours).`,
      `Autres sorts du combat : Flammèches (Terreuse, Fumeuse, Aqueuse, Venteuse) qui explosent au corps à corps en dommages terre/feu/eau/air selon leurs PV, Communion Élémentaire (+50% vitalité sur une invocation 4 tours), Épée du Bwork (300 terre en croix de 3, 20% érosion 2 tours), Poussière Temporelle Bwork (300 feu, cercle rayon 2, 4 PA 1 tour), Larme Bwork (300 eau, retire 2 PM esquivables), Rage (+9 dommages 3 tours), Soufflette (repousse 1 case), Éventration (200 neutre au corps à corps), Épée Céleste Bwork (300 air, cercle rayon 2, malus 200 puissance 1 tour).`,
      `Combat de la tombe de Terra Tibya : Tromperie (150 air et 150 terre, 15% érosion, vole 50 agilité/force 3 tours), Taloche Sournoise (300 feu), Jeu de la Boule (+450 intelligence/force/chance/agilité ou +2 PM 1 tour), Flair Exacerbé (alliés en PA/PM 3 tours), Elotcap (200 feu).`
    ],
    annex: [],
    nextNote: null,
    rankNote: null
  },
  104: {
    steps: [
      `Lancer la quête à la tour des ordres [-34,-58], premier étage, auprès de Jerhyn Gholein : « Devenir Champion Merveilleux ». Il demande de surveiller la statuette de Sumens au sous-sol de la tour.`,
      `Depuis l'entrée de la tour, passer derrière les escaliers puis descendre au sous-sol.`,
      `Parler à la Statuette de Sumens pour la protéger de la Brâkmarienne présente. Combat en solo.`,
      `Remonter au premier étage voir Jerhyn Gholein : il veut entraîner un commando piou et a besoin de graines de sésanabolisant.`,
      `Aller voir Merlan l'Enchaîneur [-29,-54] pour obtenir la recette : il faut 1 Ougahstrique et 1 Potion de Sésanabolisant.`,
      `Fabriquer d'abord 1 Brochet farceur (pêcheur niveau 180 minimum) avec 1 Bave de Champ à Gnons, 5 Brochets, 7 Tanches, 1 Viande Gâtée et 2 Viscères de Tanuki.`,
      `Fabriquer ensuite la Potion de Sésanabolisant (alchimiste niveau 180 minimum) avec 1 Aile de Puceronde, 7 Graines de Sésame, 14 Millets, 14 Mandragores, 14 Bois d'Orme, 1 Brochet farceur et 10 Eaux Potables.`,
      `Obtenir l'Ougahstrique en battant l'Ougah dans son donjon, entrée en [-9,29] (au moins quatre joueurs pour franchir une salle du donjon).`,
      `Rapporter la potion et l'Ougahstrique à Merlan l'Enchaîneur [-29,-54] pour qu'il confectionne les graines.`,
      `Donner le sachet de graines à Jerhyn Gholein, premier étage [-34,-58]. Vous obtenez le rang de Champion Merveilleux.`
    ],
    npcs: [
      { name: `Jerhyn Gholein`, role: `Maître de l'ordre`, place: `Tour des ordres, premier étage [-34,-58]` },
      { name: `Statuette de Sumens`, role: `À protéger de la Brâkmarienne`, place: `Sous-sol de la tour des ordres [-34,-58]` },
      { name: `Merlan l'Enchaîneur`, role: `Alchimiste, fournit la recette des graines`, place: `Atelier des alchimistes [-29,-54]` }
    ],
    fights: [
      { text: `Brâkmarienne au sous-sol de la tour des ordres (près de la Statuette de Sumens)`, mode: `solo` },
      { text: `Ougah dans le Temple du Grand Ougah [-9,29]`, mode: `groupe (4 joueurs minimum pour une salle)` },
      { text: `Combats contre les Tanukis de la zone Terrdala pour les Viscères de Tanuki (si non achetées)`, mode: `solo ou groupe` }
    ],
    resources: [
      { qty: 1, name: `Ougahstrique`, note: `Butin en battant l'Ougah dans le Temple du Grand Ougah.` },
      { qty: 1, name: `Potion de Sésanabolisant`, note: `Alchimiste niveau 180 minimum, voir ingrédients ci-dessous.` },
      { qty: 1, name: `Brochet farceur`, note: `Pêcheur niveau 180 minimum ; sert à la Potion de Sésanabolisant.` },
      { qty: 1, name: `Bave de Champ à Gnons`, note: `Pour le Brochet farceur.` },
      { qty: 5, name: `Brochet`, note: `Pour le Brochet farceur.` },
      { qty: 7, name: `Tanche`, note: `Pour le Brochet farceur.` },
      { qty: 1, name: `Viande Gâtée`, note: `Pour le Brochet farceur.` },
      { qty: 2, name: `Viscères de Tanuki`, note: `Pour le Brochet farceur ; échangeables, achetables en HDV ; drop sur les Tanukis de la zone Terrdala (base 12%) uniquement si cette étape de la quête est en cours.` },
      { qty: 1, name: `Aile de Puceronde`, note: `Pour la Potion de Sésanabolisant.` },
      { qty: 7, name: `Graine de Sésame`, note: `Pour la Potion de Sésanabolisant.` },
      { qty: 14, name: `Millet`, note: `Pour la Potion de Sésanabolisant.` },
      { qty: 14, name: `Mandragore`, note: `Pour la Potion de Sésanabolisant.` },
      { qty: 14, name: `Bois d'Orme`, note: `Pour la Potion de Sésanabolisant.` },
      { qty: 10, name: `Eau Potable`, note: `Pour la Potion de Sésanabolisant.` }
    ],
    dungeon: { name: `Temple du Grand Ougah`, condition: `Entrée en [-9,29]. Vaincre l'Ougah pour obtenir l'Ougahstrique. Il faut être au moins quatre pour franchir l'une des salles.` },
    choices: [],
    tips: [
      `Niveau 180 recommandé.`,
      `Brâkmarienne du sous-sol : Coup Handicapant (230 terre), Coup Mortel (350 air), Poussière Aveuglante (retire 2 PA et 2 PO 2 tours, la rend invisible).`
    ],
    annex: [],
    nextNote: null,
    rankNote: null
  },
  105: {
    steps: [
      `Lancer la quête à la tour des ordres [-34,-58], premier étage, auprès de Jerhyn Gholein : « Devenir Héros Légendaire ».`,
      `Voir Ulgrude dans la salle des protecteurs (depuis l'entrée principale, salle de droite où se trouve aussi la concierge de la tour) : il faut détruire trois puits de pouvoir avant que les Brâkmariens s'en emparent.`,
      `Puits englouti : faire le donjon Merkator, puis interroger le boss en fin de donjon : « Demander son aide pour localiser le puits de pouvoir englouti ».`,
      `Aller au puits des Abysses de Sufokia [20,29] : entrer dans la salle, puis prendre la faille à gauche.`,
      `Réunir une personne de chaque ordre (3 au total, Bontariens ou Brâkmariens) pour ouvrir la grille de la salle principale. Lancer le combat contre 2 chafers (solo) ; chaque ordre fait son combat puis tous activent le levier en même temps.`,
      `Une fois la grille ouverte, passer et parler à Bwalatas pour assécher le puits.`,
      `Puits du cimetière des Héros : entrer dans la crypte en [-21,-60]. Chaque ordre descend dans l'une des trois tombes et réussit son combat en solo ; les trois activent ensuite presque simultanément le levier de leur salle.`,
      `Remonter, passer la grille ouverte et parler au Captain Chafer : « Se défendre pour tenter de briser l'enchantement » (solo). Reparler ensuite au Captain Chafer pour assécher le puits.`,
      `Puits du cimetière des Torturés : entrer par la porte de la crypte en [-14,35]. Chaque ordre descend dans une tombe et parle à Ivolash pour le combattre en solo ; les trois activent ensuite le levier.`,
      `Remonter, passer la grille et parler au Seigneur Seisde : « Passer à l'attaque » (équipe d'environ 8). Combat contre 7 monstres, puis reparler à Seisde : le puits est asséché.`,
      `Les trois puits asséchés (ordre libre), retourner voir Ulgrude [-34,-58] pour annoncer la réussite.`,
      `Retourner voir Jerhyn Gholein au premier étage [-34,-58] : « Annoncer la réussite de votre mission ».`
    ],
    npcs: [
      { name: `Jerhyn Gholein`, role: `Maître de l'ordre`, place: `Tour des ordres, premier étage [-34,-58]` },
      { name: `Ulgrude`, role: `Confie la mission des puits de pouvoir`, place: `Salle des protecteurs, tour des ordres [-34,-58]` },
      { name: `Bwalatas`, role: `Assèche le puits englouti`, place: `Abysses de Sufokia [20,29]` },
      { name: `Captain Chafer`, role: `Boss du puits du cimetière des Héros`, place: `Cimetière des Héros [-21,-60]` },
      { name: `Seigneur Seisde`, role: `Chef du puits du cimetière des Torturés`, place: `Cimetière des Torturés [-14,35]` }
    ],
    fights: [
      { text: `2 chafers (Pipirate et Pérate) au puits englouti, Abysses de Sufokia [20,29]`, mode: `solo` },
      { text: `Combat de tombe (Denisova, Toumaï, Orrorrin, Lucy) au cimetière des Héros [-21,-60]`, mode: `solo` },
      caveauCommon.captainFight,
      { text: `Ivolash, tombe du cimetière des Torturés [-14,35]`, mode: `solo` },
      caveauCommon.seisdeFight
    ],
    resources: [
      ...common5Resources
    ],
    dungeon: { name: `Donjon Merkator (Aquadôme de Merkator)`, condition: `À finir en premier ; à la fin, interroger le boss : « Demander son aide pour localiser le puits de pouvoir englouti ».` },
    choices: [
      `Seigneur Seisde : « Passer à l'attaque » pour lancer le combat, « Partir cherche des renforts » pour les personnages qui ne le lancent pas.`
    ],
    tips: [
      `Niveau 200 recommandé.`,
      caveauCommon.ordreTip,
      caveauCommon.levierTip,
      `Combat du puits englouti : Pipirate lance Plostron (bouclier 1100 PB, 1650 en critique, 1 tour, deux fois par tour sur lui et son allié) ; Pérate : Poudre Aquatique (+20 puissance par tour, infini), Pétard Mouillé (+40% critique 1 tour), Petbulle (retire 3 PM esquivables 2 tours), Bombe Artisanale (700 feu).`,
      `Combat des tombes du cimetière des Héros : Denisova (Hel : 1 PM utilisé fait perdre 6 PV air 1 tour ; Mjöllnir 100 air ; Do Fus Rah ! vole 10 résistance à la poussée 6 tours et pousse), Toumaï (Élancé de Couteau : -10 fuite et -10 résistance eau 2 tours ; Curare 100 eau), Orrorrin (Camouflage invisible ; Pantalonnade 120 terre ; Coup du Chafer 200 terre).`,
      ...caveauCommon.captainTips,
      `Ivolash : Vision Morte (+200 puissance infini, poison fort s'il n'a pas de ligne de vue sur vous), Poursuite Inlassable (500 air, +2 PM, indéplaçable 1 tour), Lame Tronçonnante (20% érosion 2 tours, 470 terre), Désenvoûtement Handicapant (-2 durée des effets, retire 6 PA esquivables 2 tours).`,
      ...caveauCommon.seisdeTips
    ],
    annex: [
      { title: `Examen de passage`, note: `Quête suivante débloquée après cet apprentissage ; à faire ensuite.` }
    ],
    nextNote: `Débloque aussi [[Examen de passage]].`,
    rankNote: null
  },
  106: {
    steps: [
      `Lancer la quête au sous-sol de la tour des ordres [-34,-58] : depuis l'entrée principale, salle de droite, descendre les escaliers puis aller directement dans la salle de gauche. Raccourci : entrée basse de la tour en [-34,-57], tout droit puis à gauche.`,
      `Parler à Ebru of El : « Rejoindre l'Ordre de l'œil Attentif ». Il demande de retrouver le greffier qui écume les tavernes.`,
      `Aller à la taverne de la Tabasse [-35,-55] voir Aigurraf le Greffier, qui confie son badge.`,
      `Retourner voir Ebru of El au sous-sol [-34,-58] : « Rejoindre l'Ordre de l'œil Attentif », montrer le badge, puis confirmer de nouveau « Rejoindre l'Ordre de l'œil Attentif ».`,
      `Se rendre au Palais de Bonta [-36,-60] pour obtenir l'attestation du Roi Beldarion.`,
      `Retourner voir Ebru of El au sous-sol [-34,-58] : « Donner l'attestation royale ». Vous devenez Disciple de l'œil Attentif.`
    ],
    npcs: [
      { name: `Ebru of El`, role: `Maître de l'Ordre de l'Œil Attentif`, place: `Sous-sol de la tour des ordres [-34,-58]` },
      { name: `Aigurraf le Greffier`, role: `Greffier, donne son badge`, place: `Taverne de la Tabasse [-35,-55]` },
      { name: `Roi Beldarion`, role: `Délivre l'attestation royale`, place: `Palais de Bonta [-36,-60]` }
    ],
    fights: [],
    resources: [],
    dungeon: null,
    choices: [],
    tips: [
      `Niveau 60 recommandé.`,
      `Entrée alternative du sous-sol : l'entrée basse de la tour en [-34,-57], puis tout droit et à gauche.`
    ],
    annex: [],
    nextNote: null,
    rankNote: null
  },
  107: {
    steps: [
      `Lancer la quête au sous-sol de la tour des ordres [-34,-58] (ou via l'entrée basse [-34,-57], tout droit puis à gauche) auprès d'Ebru of El : « Devenir Espion Silencieux ». Des Bontariens ont aidé les Brâkmariens à incendier l'entrepôt de nourriture des dragodindes.`,
      `Aller à Brâkmar [-28,32] voir le Guerrier Bishom Pot : les renégats sont trois et se cachent chez les Porkoss.`,
      `Se rendre en [1,32] et parler à l'un des Renégats bontariens : « Leur annoncer qu'ils sont morts mais qu'ils ne le savent pas encore ». Combat contre 3 Renégats bontariens.`,
      `Rattraper les renégats enfuis en [0,26] et leur reparler : « Les combattre ». Nouveau combat.`,
      `Aller en [14,21] voir le Chef des renégats bontariens : « Le combattre ». Combat.`,
      `Retourner voir Ebru of El au sous-sol de la tour des ordres [-34,-58] pour annoncer l'élimination des miliciens renégats. Vous obtenez le rang d'Espion Silencieux.`
    ],
    npcs: [
      { name: `Ebru of El`, role: `Maître de l'ordre`, place: `Sous-sol de la tour des ordres [-34,-58]` },
      { name: `Bishom Pot`, role: `Guerrier espion`, place: `Brâkmar [-28,32]` },
      { name: `Renégat bontarien`, role: `Renégat à combattre (deux fois)`, place: `[1,32] puis [0,26]` },
      { name: `Chef des renégats bontariens`, role: `Chef à combattre`, place: `[14,21]` }
    ],
    fights: [
      { text: `3 Renégats bontariens en [1,32]`, mode: `solo ou groupe` },
      { text: `3 Renégats bontariens en fuite en [0,26]`, mode: `solo ou groupe` },
      { text: `Chef des renégats bontariens en [14,21]`, mode: `solo ou groupe` }
    ],
    resources: [],
    dungeon: null,
    choices: [],
    tips: [
      `Niveau 100 recommandé.`,
      `Renégats : Laminage (70 terre), Virevolte (80 air), Lancer de Hachette (100 terre, retire 1 PM esquivable).`,
      `Chef des renégats : Intensité (+300 puissance aux alliés 2 tours), Laminage (90 terre), Virevolte (90 air).`
    ],
    annex: [],
    nextNote: null,
    rankNote: null
  },
  108: {
    steps: [
      `Lancer la quête au sous-sol de la tour des ordres [-34,-58] (ou via l'entrée basse [-34,-57], tout droit puis à gauche) auprès d'Ebru of El : « Devenir Chasseur de Renégats ». Mission secrète : retrouver Roidébur Ghonde, chargé de la sécurité du roi, enfui avec un objet magique détectant le poison.`,
      `Aller voir Jed Reivrepel [-36,-60] : il connaît peu le traître et conseille d'interroger le personnel du palais.`,
      `Descendre les escaliers du palais et parler à l'un des Gardes du Palais (il n'en sait guère plus : Roidébur serait malade).`,
      `Remonter et aller dans la salle de droite : parler à Rei Rosert (ne sait rien).`,
      `Dans la même salle, parler à l'intendant Danathor : Roidébur volait de la nourriture et s'entendait bien avec le roi.`,
      `Revenir dans la salle précédente et parler au Roi Beldarion : « Poser des questions sur Roidébur Ghonde ». Il serait malade, confiné chez lui, et dans les pattes du cuisinier.`,
      `Aller à la milice de Bonta [-32,-57] : depuis la salle d'Amayiro, aller deux fois à droite pour atteindre les cuisines et parler à Rei Nisuc, qui indique que Roidébur est en convalescence en Amakna.`,
      `Voir Bol Pokuz en [-2,-1] : il nie le connaître jusqu'à ce qu'on lui apporte 2 Viandes Macérées, 16 Pommes de Terre et 2 Haricots pour un panier repas.`,
      `Lui rapporter les ingrédients en [-2,-1] : il remet un panier repas et indique où trouver Roidébur.`,
      `Aller en [-3,-4] et prendre le passage secret à gauche du temple sacrieur.`,
      `Dans le labyrinthe, passer les deux premières cartes, puis aller deux fois vers le haut, une fois vers la droite, une fois vers le haut.`,
      `Parler à Roidébur Ghonde, qui refuse de revenir à Bonta : « Le raisonner par la force ». Combat.`,
      `Après le combat, cliquer sur le coffre à droite de la pièce pour récupérer la Cuillère Magique.`,
      `Donner la cuillère à Ebru of El au sous-sol de la tour des ordres [-34,-58]. Vous obtenez le rang de Chasseur de Renégats.`
    ],
    npcs: [
      { name: `Ebru of El`, role: `Maître de l'ordre`, place: `Sous-sol de la tour des ordres [-34,-58]` },
      { name: `Jed Reivrepel`, role: `Premier informateur`, place: `Palais de Bonta [-36,-60]` },
      { name: `Garde du Palais`, role: `Informateur`, place: `Sous-sol du palais [-36,-60]` },
      { name: `Rei Rosert`, role: `Ne sait rien`, place: `Palais, salle de droite [-36,-60]` },
      { name: `Danathor`, role: `Intendant`, place: `Palais, salle de droite [-36,-60]` },
      { name: `Roi Beldarion`, role: `Roi`, place: `Palais de Bonta [-36,-60]` },
      { name: `Rei Nisuc`, role: `Cuisinier`, place: `Cuisines de la milice de Bonta [-32,-57]` },
      { name: `Bol Pokuz`, role: `Fournit le panier repas`, place: `[-2,-1]` },
      { name: `Roidébur Ghonde`, role: `Fuyard à capturer`, place: `Labyrinthe derrière le temple sacrieur [-3,-4]` }
    ],
    fights: [
      { text: `Roidébur Ghonde dans le labyrinthe [-3,-4]`, mode: `solo ou groupe` }
    ],
    resources: [
      { qty: 2, name: `Viande Macérée`, note: `Pour Bol Pokuz.` },
      { qty: 16, name: `Pomme de Terre`, note: `Collecte possible dans les milices.` },
      { qty: 2, name: `Haricot`, note: `Drop dans les conteneurs de certains monstres.` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Niveau 140 recommandé.`,
      `Roidébur Ghonde : Bavouille des Cavernes (retire 2 PA esquivables), Crachouille des Cavernes (retire 2 PM esquivables), Morsure du Bouftou des Cavernes (200 neutre au corps à corps), Crasse Piration (50 en vol de vie), Malédiction du Tofulailler Royal (25% érosion et -40 agilité 2 tours), Bénédiction du Tofulailler Royal (+85 vitalité, +34 agilité, +1 PA 4 tours), Couillère (300 terre en vol de vie), Beuuurp (140 eau, demi-cercle inversé rayon 3).`
    ],
    annex: [],
    nextNote: null,
    rankNote: null
  },
  109: {
    steps: [
      `Lancer la quête au sous-sol de la tour des ordres [-34,-58] (ou via l'entrée basse [-34,-57], tout droit puis à gauche) auprès d'Ebru of El : « Devenir Assassin Suprême ». Dike Tarak, neveu d'Amayiro, a été enlevé.`,
      `Interroger le milicien Niamuh Boulkier en [-29,-53] : une lumière éblouissante et de petites formes sombres sont apparues.`,
      `Aller sur le lieu de l'enlèvement [-11,-59] : un Objet étrange s'y trouve.`,
      `Aller en [-9,-60] et cliquer sur le gros rocher à droite. Combat en solo.`,
      `Après le combat, vous obtenez une Bourse de 10 000 kamas (double-clic pour l'ouvrir) et des Poils de Brâkmartien.`,
      `Retourner voir Ebru of El [-34,-58] : Dike a été aperçu dans le temple du Grand Ougah.`,
      `Se rendre devant le Temple du Grand Ougah [-9,29] et vaincre l'Ougah dans son donjon (au moins quatre joueurs pour une salle).`,
      `Une fois l'Ougah vaincu, ne pas sortir : parler à Dike Tarak, qui a suivi des aventuriers dans le donjon et reste dans les environs pour s'entraîner avec Ernesto.`,
      `Retourner voir Ebru of El [-34,-58] pour annoncer que Dike va bien : nouvelle mission sur la statuette de Sumens que les Brâkmariens auraient obtenue.`,
      `Aller voir l'espion Guerrier Bishom Pot en [-28,32], qui conseille la taverne de Djaul.`,
      `Aller à la Taverne de Djaul [-25,37] et proposer 1000 kamas à Ichassi Djaul : la statuette est gardée dans la tour de Brâkmar.`,
      `Se rendre à la Tour de Brâkmar [-22,33], monter au premier étage et aller à gauche.`,
      `Parler à la Statuette de Sumens cachée dans le coin du haut : « Affronter les gardes pour voler la statuette ». Combat contre des guerriers.`,
      `Rapporter la Statuette de Sumens à Ebru of El, sous-sol de la tour des ordres [-34,-58]. Vous obtenez le rang d'Assassin Suprême.`
    ],
    npcs: [
      { name: `Ebru of El`, role: `Maître de l'ordre`, place: `Sous-sol de la tour des ordres [-34,-58]` },
      { name: `Niamuh Boulkier`, role: `Milicien témoin de l'enlèvement`, place: `[-29,-53]` },
      { name: `Dike Tarak`, role: `Neveu d'Amayiro, enlevé`, place: `Temple du Grand Ougah [-9,29]` },
      { name: `Bishom Pot`, role: `Guerrier espion`, place: `Brâkmar [-28,32]` },
      { name: `Ichassi Djaul`, role: `Tavernier informateur (1000 kamas)`, place: `Taverne de Djaul [-25,37]` },
      { name: `Statuette de Sumens`, role: `À voler`, place: `Tour de Brâkmar, premier étage à gauche [-22,33]` }
    ],
    fights: [
      { text: `Petit géant vert (extraterrestre) au gros rocher en [-9,-60]`, mode: `solo` },
      { text: `Ougah dans le Temple du Grand Ougah [-9,29]`, mode: `groupe (4 joueurs minimum pour une salle)` },
      { text: `Gardes guerriers de la Tour de Brâkmar [-22,33]`, mode: `solo ou groupe` }
    ],
    resources: [
      { qty: 1000, name: `kamas`, note: `À proposer à Ichassi Djaul, Taverne de Djaul [-25,37] (la Bourse de 10 000 kamas du combat du rocher les couvre).` }
    ],
    dungeon: { name: `Temple du Grand Ougah`, condition: `Entrée en [-9,29]. Vaincre l'Ougah puis, avant de sortir, parler à Dike Tarak. Il faut être au moins quatre pour franchir l'une des salles.` },
    choices: [],
    tips: [
      `Niveau 180 recommandé.`,
      `Petit géant vert : se soigne de 500 PV, +1000 vitalité (infini), +200 puissance, +2 PM, +30% résistance feu 5 tours (mais -30% résistance neutre) ; Laser Spatial (200 feu), Bombardement (160 neutre), Rencontre du deuxième type (état OVNI 4 tours, invoque un Deuxième type qui donne +2 PA 2 tours), Rencontre du troisième type (sort de l'état OVNI, invoque un troisième type : +50 agilité/intelligence/chance/force, -6% résistance 3 tours).`,
      `Gardes de la tour de Brâkmar : Virevolte (400 air, repousse), Laminage (280 terre), Rage du Chaos (800 feu, +150 puissance 3 tours, +75 intelligence), Force du Chaos (500 terre, +10% critique 2 tours, +50 force), Vents du Chaos (400 air, +75 agilité), Flammes du Chaos (200 feu), Épée du Chaos (200 neutre et 200 eau en vol de vie).`
    ],
    annex: [],
    nextNote: null,
    rankNote: null
  },
  110: {
    steps: [
      `Lancer la quête au sous-sol de la tour des ordres [-34,-58] (ou via l'entrée basse [-34,-57], tout droit puis à gauche) auprès d'Ebru of El : « Devenir Maître des Illusions ».`,
      `Aller dans la salle des protecteurs (depuis l'entrée principale, salle de droite où se trouve la concierge) : il faut détruire trois puits de pouvoir avant que les Brâkmariens s'en emparent.`,
      `Puits englouti : faire le donjon Merkator, puis interroger le boss en fin de donjon : « Demander son aide pour localiser le puits de pouvoir englouti ».`,
      `Aller au puits des Abysses de Sufokia [20,29] : entrer dans la salle, puis monter les escaliers.`,
      `Réunir une personne de chaque ordre (3 au total, Bontariens ou Brâkmariens) pour ouvrir la grille. Lancer le combat contre 7 chafers (solo) : il suffit de tuer Édouard Bas pour gagner. Chaque ordre fait son combat, puis tous activent le levier en même temps.`,
      `Une fois la grille ouverte, passer et parler à Bwalatas pour assécher le puits.`,
      `Puits du cimetière des Héros : entrer dans la crypte en [-21,-60]. Chaque ordre descend dans une tombe et parle à l'une des boules pour lancer le combat (solo) ; les trois activent ensuite presque simultanément le levier.`,
      `Remonter, passer la grille et parler au Captain Chafer : « Se défendre pour tenter de briser l'enchantement » (solo). Reparler ensuite au Captain Chafer pour assécher le puits.`,
      `Puits du cimetière des Torturés : entrer par la porte de la crypte en [-14,35]. Chaque ordre descend dans une tombe et parle à Llerk pour le combattre (solo) ; les trois activent ensuite le levier.`,
      `Remonter, passer la grille et parler au Seigneur Seisde : « Passer à l'attaque » (équipe d'environ 8). Combat contre 7 monstres, puis reparler à Seisde : le puits est asséché.`,
      `Les trois puits asséchés (ordre libre), retourner voir le PNJ de la salle des protecteurs en [-34,-58] pour annoncer la réussite.`,
      `Retourner voir Ebru of El au sous-sol [-34,-58] : « Annoncer la réussite de la mission ».`
    ],
    npcs: [
      { name: `Ebru of El`, role: `Maître de l'ordre`, place: `Sous-sol de la tour des ordres [-34,-58]` },
      { name: `PNJ de la salle des protecteurs`, role: `Confie la mission des puits de pouvoir`, place: `Salle des protecteurs, tour des ordres [-34,-58]` },
      { name: `Bwalatas`, role: `Assèche le puits englouti`, place: `Abysses de Sufokia [20,29]` },
      { name: `Captain Chafer`, role: `Boss du puits du cimetière des Héros`, place: `Cimetière des Héros [-21,-60]` },
      { name: `Seigneur Seisde`, role: `Chef du puits du cimetière des Torturés`, place: `Cimetière des Torturés [-14,35]` }
    ],
    fights: [
      { text: `7 chafers dont Édouard Bas (tuer Édouard Bas suffit) au puits englouti, Abysses de Sufokia [20,29]`, mode: `solo` },
      { text: `Boules invulnérables invoquant tourelles et harponeuses, tombe du cimetière des Héros [-21,-60]`, mode: `solo` },
      caveauCommon.captainFight,
      { text: `Llerk, tombe du cimetière des Torturés [-14,35]`, mode: `solo` },
      caveauCommon.seisdeFight
    ],
    resources: [
      ...common5Resources
    ],
    dungeon: { name: `Donjon Merkator (Aquadôme de Merkator)`, condition: `À finir en premier ; à la fin, interroger le boss : « Demander son aide pour localiser le puits de pouvoir englouti ».` },
    choices: [
      `Seigneur Seisde : « Passer à l'attaque » pour lancer le combat, « Partir cherche des renforts » pour les personnages qui ne le lancent pas.`
    ],
    tips: [
      `Niveau 200 recommandé.`,
      caveauCommon.ordreTip,
      caveauCommon.levierTip,
      `Combat des boules (cimetière des Héros) : elles sont invulnérables ; pour en tuer une, finir son tour à son corps à corps. Attention aux pièges de la map.`,
      ...caveauCommon.captainTips,
      `Llerk : privilégier la distance et se cacher derrière les obstacles. Combat Chaotique (+400 puissance 1 tour), Crâne Corne (200 à 300 feu ou eau, indéplaçable 1 tour), Coup Aléatoire (550 à 750 terre ou air, retire 1 tour d'envoûtements).`,
      ...caveauCommon.seisdeTips
    ],
    annex: [
      { title: `Examen de passage`, note: `Quête suivante débloquée après cet apprentissage ; à faire ensuite.` }
    ],
    nextNote: `Débloque aussi [[Examen de passage]].`,
    rankNote: null
  },
  111: {
    steps: [
      `Lancer la quête au deuxième étage de la tour des ordres [-34,-58] : depuis l'entrée principale, monter au premier étage, aller dans la salle de gauche, remonter au second étage et aller tout droit jusqu'à Elviana Tirips.`,
      `Parler à Elviana Tirips : « Rejoindre l'Ordre de l'Esprit Salvateur ». Elle demande de retrouver la greffière qui écume les tavernes.`,
      `Aller à la Taverne Alakarte [-36,-58] voir Ybaul : elle cherche ses deux frères et laisse son badge. Vous obtenez le Badge de Ybaul.`,
      `Retourner voir Elviana Tirips [-34,-58] (second étage, à droite) : « Rejoindre l'Ordre de l'Esprit Salvateur », montrer le badge, puis « Rejoindre l'Ordre de l'Esprit Salvateur ». Il faut ensuite l'accord du roi.`,
      `Voir le Roi Beldarion [-36,-60] (au fond du palais de Bonta) pour obtenir l'Attestation Royale.`,
      `Retourner voir Elviana Tirips [-34,-58] : « Donner l'attestation royale ». Vous êtes membre de l'Ordre de l'Esprit Salvateur.`
    ],
    npcs: [
      { name: `Elviana Tirips`, role: `Maîtresse de l'Ordre de l'Esprit Salvateur`, place: `Tour des ordres, second étage à droite [-34,-58]` },
      { name: `Ybaul`, role: `Greffière, donne son badge`, place: `Taverne Alakarte [-36,-58]` },
      { name: `Roi Beldarion`, role: `Délivre l'attestation royale`, place: `Palais de Bonta [-36,-60]` }
    ],
    fights: [],
    resources: [],
    dungeon: null,
    choices: [],
    tips: [
      `Niveau 60 recommandé.`
    ],
    annex: [],
    nextNote: null,
    rankNote: `Niveau d'alignement supérieur ou égal à 40 pour débloquer l'ordre 2 : Apprentissage : Apprenti Éclairé`
  },
  112: {
    steps: [
      `Lancer la quête au deuxième étage de la tour des ordres [-34,-58] auprès d'Elviana Tirips : « Devenir Apprenti Éclairé ». Bonta a récupéré les corps de trois traîtres à ressusciter pour les interroger ; il faut un livre sur la bénédiction d'Erazal.`,
      `Aller à la bibliothèque de Bonta [-35,-57] et demander à Marcelle Rouste le livre La bénédiction d'Erazal.`,
      `Montrer le livre à Elviana Tirips [-34,-58] (second étage, à droite) : elle y trouve le rituel et les ressources nécessaires.`,
      `Réunir 1 Potion de Guérisseur, 15 Poudres de Perlinpainpain et 1 Amulette de Lear (obtenue sur les Gloutovores de la Jungle Interdite à Moon).`,
      `Donner les ressources à Elviana Tirips [-34,-58] : elle fabrique une Potion de Résurrection Forcée.`,
      `Aller à la prison de Bonta [-32,-57] (depuis la map d'Amayiro, descendre les escaliers vers les cellules) et parler à la Dépouille de renégat pour accomplir le rituel d'Erazal.`,
      `Retourner voir Elviana Tirips [-34,-58] pour annoncer que la potion a été utilisée sur le renégat.`
    ],
    npcs: [
      { name: `Elviana Tirips`, role: `Maîtresse de l'ordre`, place: `Tour des ordres, second étage à droite [-34,-58]` },
      { name: `Marcelle Rouste`, role: `Bibliothécaire, remet le livre`, place: `Bibliothèque de Bonta [-35,-57]` },
      { name: `Dépouille de renégat`, role: `Corps à ressusciter`, place: `Prison de Bonta [-32,-57]` }
    ],
    fights: [
      { text: `Gloutovores de la Jungle Interdite à Moon pour l'Amulette de Lear`, mode: `solo ou groupe` }
    ],
    resources: [
      { qty: 1, name: `Potion de Guérisseur`, note: `` },
      { qty: 15, name: `Poudre de Perlinpainpain`, note: `` },
      { qty: 1, name: `Amulette de Lear`, note: `Objet de quête : drop de base 25% sur les Gloutovores de la Jungle Interdite à Moon (prospection ou idoles conseillées).` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Niveau 100 recommandé.`,
      `Équiper de la prospection ou des idoles augmente les chances d'obtenir l'Amulette de Lear.`
    ],
    annex: [],
    nextNote: null,
    rankNote: `Niveau d'alignement supérieur ou égal à 60 pour débloquer l'ordre 3 : Apprentissage : Adepte des Écrits`
  },
  113: {
    steps: [
      `Lancer la quête au deuxième étage de la tour des ordres [-34,-58] auprès d'Elviana Tirips : « Devenir Adepte des Écrits ». Elle demande d'interroger les renégats ressuscités.`,
      `Aller à la prison de Bonta [-32,-57] (depuis la salle d'Amayiro, escaliers vers les cellules) et parler à un Renégat bontarien : l'interrogatoire échoue.`,
      `Retourner voir Elviana Tirips [-34,-58] (second étage, à droite) : elle conseille de faire venir l'Eni Hoube.`,
      `Aller voir l'Eni Hoube en [4,-21] et répondre à toutes ses questions comme indiqué dans les choix.`,
      `Retourner voir Elviana Tirips [-34,-58] : l'Eni Hoube a fait un détour par la forêt sombre pour prouver que le chêne mou n'existe pas.`,
      `Aller à l'entrée du donjon Clairière du Chêne Mou [-14,-13], entrer et sauver l'Eni Hoube dans la salle 4. Il veut rencontrer Elya Wood avant Bonta.`,
      `Finir le donjon Clairière du Chêne Mou en vainquant le Chêne Mou.`,
      `Accompagner l'Eni Hoube auprès d'Elya Wood [7,1] (première salle du temple eniripsa) : elle refuse de le voir.`,
      `Conduire l'Eni Hoube auprès des renégats à la prison [-32,-57] et le laisser leur parler.`,
      `Reparler au Renégat bontarien : excédé, il accepte de tout révéler.`,
      `Retourner voir Elviana Tirips [-34,-58] pour annoncer que les renégats ont accepté de parler.`
    ],
    npcs: [
      { name: `Elviana Tirips`, role: `Maîtresse de l'ordre`, place: `Tour des ordres, second étage à droite [-34,-58]` },
      { name: `Renégat bontarien`, role: `Prisonnier à interroger`, place: `Prison de Bonta [-32,-57]` },
      { name: `Eni Hoube`, role: `Novice à escorter`, place: `[4,-21]` },
      { name: `Elya Wood`, role: `Refuse de rencontrer l'Eni Hoube`, place: `Temple eniripsa, première salle [7,1]` }
    ],
    fights: [
      { text: `Chêne Mou, fin du donjon Clairière du Chêne Mou [-14,-13]`, mode: `solo ou groupe` }
    ],
    resources: [],
    dungeon: { name: `Clairière du Chêne Mou`, condition: `Entrée en [-14,-13]. Sauver l'Eni Hoube dans la salle 4, puis finir le donjon (vaincre le Chêne Mou). En cas de mort, retourner dans la salle de la défaite et reparler à l'Eni Hoube qui y attend.` },
    choices: [
      `Eni Hoube, kamas : « Une autre fois peut-être ».`,
      `Eni Hoube, accès à son compte en banque : « Non… ».`,
      `Eni Hoube, demande de stuff : « Tape des pious ».`,
      `Eni Hoube, conseiller quelqu'un pour l'amener en donjon : « Non. ».`,
      `Eni Hoube, affirmation sur le dieu Xélor et les Fécas : « Je ne suis pas d'accord avec toi ».`,
      `Eni Hoube, conseil de panoplie bouftou : « Mais bien sûr ».`,
      `Eni Hoube, ce qu'est un Dofus : « Un Dofus c'est un gros monsieur barbu ».`,
      `Eni Hoube, histoire de vol d'identité : « Oui, oui, très fou ».`
    ],
    tips: [
      `Niveau 140 recommandé.`,
      `En cas de mort dans le donjon, vous revenez dans la salle où vous êtes mort ; reparler à l'Eni Hoube qui vous y attend.`
    ],
    annex: [],
    nextNote: null,
    rankNote: `Niveau d'alignement supérieur ou égal à 80 pour débloquer l'ordre 4 : Apprentissage : Maître des Parchemins`
  },
  114: {
    steps: [
      `Lancer la quête au deuxième étage de la tour des ordres [-34,-58] auprès d'Elviana Tirips : « Devenir Maître des Parchemins ». Après l'interrogatoire, un Enutrof libéré détiendrait la position des statuettes de Sumens.`,
      `Aller à la Taverne de la Bagrutte [-29,-59] voir l'Enutrof Terra Cogita : il ne se souvient plus de l'emplacement.`,
      `Voir Merlan l'Enchaîneur à l'atelier des alchimistes [-29,-54] pour une potion de souvenir mémoire : il réclame 5 Potions de Vieillesse, 10 Poudres de Perlinpainpain, 14 Mandragores, 14 Millets, 14 Tanches et 4 Écorces d'Abrakne Sombre.`,
      `Rapporter les ressources à Merlan l'Enchaîneur [-29,-54] : il manque de l'eau enchantée et remet une potion inachevée.`,
      `Aller en [-15,-5] (zone des lacs enchantés) avec 2 personnages sans corde et 4 personnages avec chacun 1 Corde d'escalade (vous compris : 6 joueurs au total dont 4 avec corde) pour récupérer l'eau enchantée.`,
      `Placer les deux personnages sans corde sur les deux dalles de la map supérieure : ils y restent.`,
      `Descendre dans le souterrain à 4 personnages (vous compris), chacun avec une Corde d'escalade, et se placer chacun sur l'une des 4 dalles.`,
      `Les deux grilles s'ouvrent : emprunter le passage de gauche.`,
      `Se placer sur la dalle d'eau enchantée pour récupérer l'eau, puis l'ajouter à la potion de souvenir.`,
      `Retourner à la Taverne de la Bagrutte [-29,-59] et faire boire la potion à Terra Cogita : une statuette de Sumens serait dans la caverne de l'Ougah.`,
      `Retourner voir Elviana Tirips [-34,-58] (second étage, à droite) pour lui rapporter l'information : elle remet une Potion de remouflage améliorée.`,
      `Se rendre devant le Temple du Grand Ougah [-9,29] et vaincre l'Ougah dans son donjon (au moins quatre joueurs pour une salle).`,
      `Le donjon fini, ne pas sortir : parler à la Statuette de Sumens qui a l'apparence d'un wabbit.`,
      `Rapporter la statuette à Elviana Tirips [-34,-58] (second étage, à droite).`
    ],
    npcs: [
      { name: `Elviana Tirips`, role: `Maîtresse de l'ordre`, place: `Tour des ordres, second étage à droite [-34,-58]` },
      { name: `Terra Cogita`, role: `Enutrof amnésique`, place: `Taverne de la Bagrutte [-29,-59]` },
      { name: `Merlan l'Enchaîneur`, role: `Alchimiste, prépare la potion de souvenir`, place: `Atelier des alchimistes [-29,-54]` },
      { name: `Statuette de Sumens`, role: `Statuette en forme de wabbit`, place: `Temple du Grand Ougah [-9,29]` }
    ],
    fights: [
      { text: `Ougah dans le Temple du Grand Ougah [-9,29]`, mode: `groupe (4 joueurs minimum pour une salle)` }
    ],
    resources: [
      { qty: 5, name: `Potion de Vieillesse`, note: `Pour Merlan l'Enchaîneur.` },
      { qty: 10, name: `Poudre de Perlinpainpain`, note: `Pour Merlan l'Enchaîneur.` },
      { qty: 14, name: `Mandragore`, note: `Pour Merlan l'Enchaîneur.` },
      { qty: 14, name: `Millet`, note: `Pour Merlan l'Enchaîneur.` },
      { qty: 14, name: `Tanche`, note: `Pour Merlan l'Enchaîneur.` },
      { qty: 4, name: `Écorce d'Abrakne Sombre`, note: `Pour Merlan l'Enchaîneur.` },
      { qty: 1, name: `Corde d'escalade`, note: `Pour vous.` },
      { qty: 3, name: `Corde d'escalade`, note: `Une pour chacun des 3 autres personnages qui descendent dans le souterrain (soit 4 cordes au total avec la vôtre).` },
      { qty: 2, name: `Personnage pour se placer sur des dalles`, note: `Sans corde, reste sur les dalles de la map supérieure.` }
    ],
    dungeon: { name: `Temple du Grand Ougah`, condition: `Entrée en [-9,29]. Vaincre l'Ougah puis, avant de sortir, parler à la Statuette de Sumens (apparence de wabbit). Il faut être au moins quatre pour franchir l'une des salles.` },
    choices: [],
    tips: [
      `Niveau 180 recommandé.`,
      `Lacs enchantés : en tout 6 joueurs, dont 4 avec une Corde d'escalade ; 2 restent sur les dalles du haut, les 4 autres descendent sur les 4 dalles du souterrain ; prendre ensuite le passage de gauche.`,
      `Le personnage qui fait la quête semble devoir se placer sur la dalle la plus proche de la grille à franchir (celle à côté du rocher pointu).`
    ],
    annex: [],
    nextNote: null,
    rankNote: `Niveau d'alignement supérieur ou égal à 100 pour débloquer l'ordre 5 : Apprentissage : Gardien du Savoir`
  },
  115: {
    steps: [
      `Lancer la quête au deuxième étage de la tour des ordres [-34,-58] auprès d'Elviana Tirips : « Devenir Gardien du Savoir ».`,
      `Aller dans la salle des protecteurs (depuis l'entrée principale, à droite où se trouve la concierge) : il faut détruire trois puits de pouvoir avant que les Bontariens s'en emparent.`,
      `Puits englouti : faire le donjon Merkator, puis interroger le boss en fin de donjon : « Demander son aide pour localiser le puits de pouvoir englouti ».`,
      `Aller au puits des Abysses de Sufokia [20,29] : entrer dans la salle, puis descendre les escaliers.`,
      `Réunir une personne de chaque ordre (3 au total, Bontariens ou Brâkmariens) pour ouvrir la grille. Lancer le combat (solo, accompagné de Palégère) ; chaque ordre fait son combat, puis tous activent le levier en même temps.`,
      `Une fois la grille ouverte, passer et parler à Bwalatas pour assécher le puits.`,
      `Puits du cimetière des Héros : entrer dans la crypte en [-21,-60]. Chaque ordre descend dans une tombe et réussit son combat en solo ; les trois activent ensuite presque simultanément le levier.`,
      `Remonter, passer la grille et parler au Captain Chafer : « Se défendre pour tenter de briser l'enchantement » (solo). Reparler ensuite au Captain Chafer pour assécher le puits.`,
      `Puits du cimetière des Torturés : entrer par la porte de la crypte en [-14,35]. Chaque ordre descend dans une tombe et combat Tsugrumo en solo ; les trois activent ensuite le levier.`,
      `Remonter, passer la grille et parler au Seigneur Seisde : « Passer à l'attaque » (équipe d'environ 8). Combat contre 7 monstres, puis reparler à Seisde : le puits est asséché.`,
      `Les trois puits asséchés (ordre libre), retourner voir le PNJ de la salle des protecteurs en [-34,-58] pour annoncer la réussite.`,
      `Retourner voir Elviana Tirips au second étage [-34,-58] : « Annoncer la réussite de votre mission ».`
    ],
    npcs: [
      { name: `Elviana Tirips`, role: `Maîtresse de l'ordre`, place: `Tour des ordres, second étage [-34,-58]` },
      { name: `PNJ de la salle des protecteurs`, role: `Confie la mission des puits de pouvoir`, place: `Salle des protecteurs, tour des ordres [-34,-58]` },
      { name: `Bwalatas`, role: `Assèche le puits englouti`, place: `Abysses de Sufokia [20,29]` },
      { name: `Palégère`, role: `Alliée du combat du puits englouti`, place: `Abysses de Sufokia [20,29]` },
      { name: `Captain Chafer`, role: `Boss du puits du cimetière des Héros`, place: `Cimetière des Héros [-21,-60]` },
      { name: `Seigneur Seisde`, role: `Chef du puits du cimetière des Torturés`, place: `Cimetière des Torturés [-14,35]` }
    ],
    fights: [
      { text: `2 Pêcheurs Canondorf et 2 Pêcheurs Ricanif invulnérables (seule Palégère peut les frapper : la protéger jusqu'à leur élimination), puits englouti [20,29]`, mode: `solo (avec Palégère)` },
      { text: `4 chafers invoqués par 4 flammes purificatrices (8 chafers et 4 flammes), tombe du cimetière des Héros [-21,-60]`, mode: `solo` },
      caveauCommon.captainFight,
      { text: `Tsugrumo (100% de résistances), tombe du cimetière des Torturés [-14,35]`, mode: `solo` },
      caveauCommon.seisdeFight
    ],
    resources: [
      ...common5Resources
    ],
    dungeon: { name: `Donjon Merkator (Aquadôme de Merkator)`, condition: `À finir en premier ; à la fin, interroger le boss : « Demander son aide pour localiser le puits de pouvoir englouti ».` },
    choices: [
      `Seigneur Seisde : « Passer à l'attaque » pour lancer le combat, « Partir cherche des renforts » pour les personnages qui ne le lancent pas.`
    ],
    tips: [
      `Niveau 200 recommandé.`,
      caveauCommon.ordreTip,
      caveauCommon.levierTip,
      `Combat de Palégère : équiper un Dofus des Veilleurs pour la soigner ; la booster pour qu'elle frappe plus fort, ou en PA pour qu'elle frappe plus de fois par tour.`,
      `Combat des flammes purificatrices : tous les monstres et les flammes sont invulnérables ; les flammes sont en état lourd et téléportées sur une case précise au lancement. Pour rendre un chafer vulnérable, finir son tour au moins une fois au corps à corps de chacune des 4 flammes (vous êtes soigné de 20% de vos PV max à chaque fois). Chaque flamme crée un glyphe rouge de rayon 3 : +600% de dommages reçus par les monstres dedans, -20% de dégâts subis et +10% de soins reçus pour vous. Utiliser les glyphes pour frapper plus fort.`,
      ...caveauCommon.captainTips,
      `Tsugrumo : retirer 10% de résistance (infini) en finissant son tour en ligne avec lui ; sinon il ne perd rien et devient en plus invulnérable 1 tour. Il frappe fort en feu et en air : prévoir plus de résistances dans ces éléments, et du stuff de protection (par exemple dokoko pour le soin).`,
      ...caveauCommon.seisdeTips
    ],
    annex: [
      { title: `Examen de passage`, note: `Quête suivante débloquée après cet apprentissage ; à faire ensuite.` }
    ],
    nextNote: `Débloque aussi [[Examen de passage]].`,
    rankNote: null
  }
};
