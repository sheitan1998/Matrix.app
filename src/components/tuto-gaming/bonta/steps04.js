export default {
  61: {
    steps: [
      `Lancer la quête auprès d'Amayiro à la Milice de Bonta [-32,-57] : il évoque une rumeur sur une corne magique à récupérer avant Brâkmar.`,
      `Aller à la taverne du Ripate [12,24] et parler au Tavernier du Ripate : « Se renseigner sur la corne ». L'information est payante.`,
      `Réunir 1 Griffe de Phorrêveur, 1 Peau de Métaphorreur, 1 Corne de Père Phorreur et 1 Œil de Phozami.`,
      `Retourner voir le Tavernier du Ripate [12,24] : « Donner les restes de Phorreurs ». Il indique que la corne est sur une île et qu'une bibliothèque en dira plus.`,
      `Voir Harry Stote [4,1] : « Lui parler d'une corne magique sur une île », puis « Écouter l'histoire » (un Pandawa mort avec la corne d'une créature de Pandala, corne ensuite volée, utilisée par Moon pour dominer son île puis abandonnée).`,
      `Aller à la taverne d'Amakna [2,-1] : prendre l'entrée du centre puis la salle de droite.`,
      `Parler à Laura Soho : « Se renseigner sur la Corne Edfrit ». Elle explique qu'on a vu la corne sur l'île de Moon avec une coiffe de fourbasse et après avoir bu du gloutoburg, et donne la recette du Gloutoburg.`,
      `Rapporter ces informations à Amayiro [-32,-57] pour terminer la quête.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Tavernier du Ripate`, role: `Vend l'information contre des restes de Phorreurs`, place: `Taverne du Ripate [12,24]` },
      { name: `Harry Stote`, role: `Raconte l'histoire de la corne`, place: `[4,1]` },
      { name: `Laura Soho`, role: `Donne la recette du Gloutoburg`, place: `Taverne d'Amakna [2,-1] (salle de droite)` }
    ],
    fights: [],
    resources: [
      { qty: 1, name: `Griffe de Phorrêveur`, note: `Donnée au Tavernier du Ripate` },
      { qty: 1, name: `Peau de Métaphorreur`, note: `Donnée au Tavernier du Ripate` },
      { qty: 1, name: `Corne de Père Phorreur`, note: `Donnée au Tavernier du Ripate` },
      { qty: 1, name: `Œil de Phozami`, note: `Donné au Tavernier du Ripate` }
    ],
    dungeon: null,
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  62: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : trouver le gardien de la Corne Edfrit sur Moon.`,
      `Préparer la Fourbacoiffe et une Bouteille de Gloutoburg (voir ressources).`,
      `Aller sur l'île de Moon [31,8]. Équiper la Fourbacoiffe puis utiliser la Bouteille de Gloutoburg pour obtenir la Fièvre de Gloutoburg.`,
      `Cliquer sur la cellule à droite de la map, derrière l'arbre, pour accéder à une map secrète.`,
      `Parler à Turorte : « Demander comment le convaincre » (il refuse de révéler l'emplacement de la corne).`,
      `Retourner voir Amayiro [-32,-57] pour lui rapporter que le gardien refuse de parler.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Turorte`, role: `Gardien de la Corne Edfrit (tortue)`, place: `Map secrète de Moon, accès depuis [31,8]` }
    ],
    fights: [],
    resources: [
      { qty: 1, name: `Fourbacoiffe`, note: `Achat en HDV ou craft par un tailleur niveau 100 minimum : 5 Kole, 13 Feuille de Fourbasse, 3 Dent du Kharnozor, 4 Plume de Domoizelle, 4 Peau de Moon, 2 Substrat de Bosquet` },
      { qty: `1 (ou 2)`, name: `Bouteille de Gloutoburg`, note: `Craft par un alchimiste niveau 151 minimum : 5 Pandaburg + 1 Glouto Rhum + 10 Feuille de Salace. Une seule suffit ici, une autre servira dans une quête ultérieure` },
      { qty: 5, name: `Pandaburg`, note: `Taverne du Pandazaap à Hinticou [20,-29], 40 kamas l'unité` },
      { qty: 1, name: `Glouto Rhum`, note: `Pour la Bouteille de Gloutoburg` },
      { qty: 10, name: `Feuille de Salace`, note: `Pour la Bouteille de Gloutoburg` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Si l'île de Moon n'a jamais été visitée, faire d'abord la quête [[Partir un jour sans retour]] pour y accéder.`
    ],
    annex: [
      { title: `Partir un jour sans retour`, note: `Requise uniquement si l'accès à l'île de Moon n'est pas encore débloqué.` }
    ],
    nextNote: null
  },
  63: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : amadouer la tortue en se renseignant auprès des habitants de Moon.`,
      `Aller en [33,12] et parler à Gropinson Cruaulé : « Demander des informations sur l'alimentation des tortues » pour obtenir la recette d'un plat préféré des tortues.`,
      `Faire fabriquer la Salace de poissons par un pêcheur niveau 153 minimum (voir ressources).`,
      `Retourner en [31,8], rééquiper la Fourbacoiffe et reboire une Bouteille de Gloutoburg si les effets de la précédente ont disparu.`,
      `Reprendre le passage secret en cliquant sur la cellule à droite de la map, derrière l'arbre.`,
      `Parler à Turorte : « Offrir la salace de poissons ». Il apprécie mais refuse toujours de révéler la corne.`,
      `Retourner voir Amayiro [-32,-57] pour lui dire que le plan a échoué.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Gropinson Cruaulé`, role: `Donne la recette du plat des tortues`, place: `Moon [33,12]` },
      { name: `Turorte`, role: `Tortue gardienne de la corne`, place: `Map secrète de Moon, accès depuis [31,8]` }
    ],
    fights: [],
    resources: [
      { qty: 12, name: `Requin Marteau-Faucille`, note: `Pour la Salace de poissons (pêcheur niveau 153 minimum)` },
      { qty: 3, name: `Bâton de Crabe`, note: `Pour la Salace de poissons` },
      { qty: 2, name: `Citron`, note: `Pour la Salace de poissons` },
      { qty: 4, name: `Feuille de Salace`, note: `Pour la Salace de poissons` },
      { qty: 1, name: `Huile de Fantimonier`, note: `Pour la Salace de poissons` },
      { qty: 10, name: `Cerise`, note: `Pour la Salace de poissons` },
      { qty: 1, name: `Fourbacoiffe`, note: `À rééquiper sur Moon` },
      { qty: 1, name: `Bouteille de Gloutoburg`, note: `Seulement si les effets de la précédente ont expiré : 5 Fiole de Pandaburg + 1 Glouto Rhum + 10 Feuille de Salace` }
    ],
    dungeon: null,
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  64: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : il conseille de consulter un spécialiste des animaux.`,
      `Voir Oshimo [9,21] : « Demander des précisions sur Turorte ». Il exige d'abord qu'on sauve un petit bwak piégé sur un îlot.`,
      `Fabriquer 1 Corde d'escalade (voir ressources).`,
      `Aller en [11,19], se placer à gauche du ponton et parler au Bwak de feu pour l'aider à traverser : un combat se déclenche.`,
      `Après le combat, retourner voir Oshimo [9,21] : « Demander des précisions sur Turorte ». Il raconte le passé de la tortue (abandonnée dans les égouts, amie du Sphincter Cell, vainqueur du Lelievwe Pâle Pitane lors d'un marathon, vécue sur l'île des wabbits peuplée de Lenalds avant de partir vers Moon). Choisir « S'en aller ».`,
      `Aller voir Lenald des Temps Anciens [25,-4] : la tortue est passée par là et aurait laissé un objet à son ami le Sphincter Cell, utile pour gagner ses faveurs.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Oshimo`, role: `Spécialiste des animaux`, place: `[9,21]` },
      { name: `Bwak de feu`, role: `Animal à secourir`, place: `Îlot [11,19], à gauche du ponton` },
      { name: `Lenald des Temps Anciens`, role: `Révèle que la tortue a laissé un objet au Sphincter Cell`, place: `[25,-4]` }
    ],
    fights: [
      { text: `Combat déclenché en parlant au Bwak de feu. Sorts : Lancer de Hachette (30 terre, retire 1 PM esquivable) ; Persécution (80 neutre au corps à corps).`, mode: `solo ou groupe` }
    ],
    resources: [
      { qty: 1, name: `Corde d'escalade`, note: `Craft par un bricoleur niveau 1 minimum : 30 Chanvre + 5 Fil de Soie + 1 Fil de Néfileuse` }
    ],
    dungeon: null,
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  65: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : vaincre le Sphincter Cell pour récupérer le bandana de Turorte.`,
      `Entrer dans le Repaire de Sphincter Cell en [5,-8] et battre le boss pour obtenir un Bandana Troué.`,
      `Rapporter le Bandana Troué à Amayiro [-32,-57] : il est trop abîmé et doit être réparé.`,
      `Voir la tailleur Paro Cabanne [-33,-54] : « Demander à arranger le Bandana Troué » (elle refuse).`,
      `Voir le tailleur Sosh [2,2] : « Demander à arranger le Bandana Troué ». Il accepte contre un manuel du tailleur.`,
      `Aller en [13,21], entrer dans le Donjon des Forgerons et vaincre le Coffre des Forgerons pour obtenir un Manuel du tailleur pour les Nuls.`,
      `Retourner voir Sosh [2,2] : « Donner le Manuel du tailleur pour les nuls ». Il réclame 1 Tissu de Rapiéçage et 1 Teinture Orange Sanguine.`,
      `Faire fabriquer le Tissu de Rapiéçage (tailleur niveau 1 minimum) et la Teinture Orange Sanguine (alchimiste niveau 155 minimum).`,
      `Retourner voir Sosh [2,2] : « Donner de quoi arranger le Bandana Troué ». Il l'améliore (sans pouvoir supprimer l'odeur).`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Paro Cabanne`, role: `Tailleur, refuse de réparer le bandana`, place: `[-33,-54]` },
      { name: `Sosh`, role: `Tailleur qui répare le bandana`, place: `[2,2]` }
    ],
    fights: [
      { text: `Sphincter Cell (boss du donjon) pour obtenir le Bandana Troué.`, mode: `selon le donjon` },
      { text: `Coffre des Forgerons (boss du Donjon des Forgerons) pour obtenir le Manuel du tailleur pour les Nuls.`, mode: `selon le donjon` }
    ],
    resources: [
      { qty: 1, name: `Tissu de Rapiéçage`, note: `Tailleur niveau 1 minimum : 5 Étoffe de Kurookin, 1 Fil de Soie, 3 Duvet du Kilibriss, 1 Étoffe de Firefoux, 5 Concombre` },
      { qty: 1, name: `Teinture Orange Sanguine`, note: `Alchimiste niveau 155 minimum : 30 Lotte, 1 Teinture Magique Orange, 1 Teinture Magique de Rougeur, 3 Sang de Wabbit Garou` },
      { qty: 5, name: `Étoffe de Kurookin`, note: `Tissu de Rapiéçage` },
      { qty: 5, name: `Concombre`, note: `Tissu de Rapiéçage` },
      { qty: 3, name: `Duvet du Kilibriss`, note: `Tissu de Rapiéçage` },
      { qty: 1, name: `Étoffe de Firefoux`, note: `Tissu de Rapiéçage` },
      { qty: 1, name: `Fil de Soie`, note: `Tissu de Rapiéçage` },
      { qty: 1, name: `Teinture Magique de Rougeur`, note: `Teinture Orange Sanguine` },
      { qty: 1, name: `Teinture Magique Orange`, note: `Teinture Orange Sanguine` },
      { qty: 3, name: `Sang de Wabbit Garou`, note: `Teinture Orange Sanguine` },
      { qty: 30, name: `Lotte`, note: `Teinture Orange Sanguine` }
    ],
    dungeon: { name: `Repaire de Sphincter Cell [5,-8] et Donjon des Forgerons [13,21]`, condition: `Battre le Sphincter Cell pour le Bandana Troué, puis le Coffre des Forgerons pour le Manuel du tailleur pour les Nuls.` },
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  66: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : un espion de Brâkmar a volé les documents sur la corne Edfrit, à récupérer au plus vite. Une lettre de Danathor glissée dans votre sac propose de lui rapporter les documents plutôt qu'à Amayiro, pour une meilleure récompense.`,
      `Aller en [-27,-31] et parler à l'Agent de Brâkmar : combat.`,
      `Après le combat, remettre les documents soit à Danathor [-36,-60], soit à Amayiro [-32,-57].`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Agent de Brâkmar`, role: `Détient les documents volés`, place: `[-27,-31]` },
      { name: `Danathor`, role: `Alternative de remise des documents`, place: `[-36,-60]` }
    ],
    fights: [
      { text: `Agent de Brâkmar. Sorts : Cri de l'Ours (+30 dommages, 35 en critique, 2 tours à un allié) ; Injection Motivante (+2 PA, 3 tours) ; Frappe du Craquelave (150 feu, zone cercle rayon 2) ; Griffe Cinglante (130 eau) ; Escroquerie (300 air) ; Poison Sournois (poison 11 à 12 air, 2 tours).`, mode: `solo ou groupe` }
    ],
    resources: [],
    dungeon: null,
    choices: [
      `Donner les documents à Danathor [-36,-60] : il offre 5000 kamas. Il faut ensuite retourner voir Amayiro [-32,-57] et lui mentir en prétendant ne pas avoir récupéré les documents.`,
      `Donner les documents à Amayiro [-32,-57] : la quête se termine sans récompense supplémentaire.`
    ],
    tips: [],
    annex: [],
    nextNote: null
  },
  67: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : son espion envoyé à Brâkmar a disparu, il faut le sauver.`,
      `Aller en [-25,13], rencontrer l'Espion en fuite : « Couvrir la fuite de l'espion ». Combat.`,
      `Après le combat, vous obtenez les documents volés et un ordre de mission indiquant le commanditaire des poursuivants et le destinataire des documents.`,
      `Reparler à l'Espion en fuite : il propose de remettre de faux documents au destinataire.`,
      `Aller voir Seci Ves en [-22,34] pour lui donner les faux documents brâkmariens.`,
      `Retourner voir Amayiro [-32,-57] pour lui remettre les documents de recherche sur la corne de Brâkmar.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Espion en fuite`, role: `Espion de Bonta poursuivi`, place: `[-25,13]` },
      { name: `Seci Ves`, role: `Destinataire des faux documents`, place: `[-22,34]` }
    ],
    fights: [
      { text: `Poursuivants brâkmariens. Sorts : Voltige (téléportation, malus de 115 % des dommages subis pendant 1 tour aux personnages adjacents à l'arrivée) ; Lame Destructrice (240 feu en croix de taille 1, malus 3 % critique 2 tours) ; Tension (230 terre, malus 15 % d'érosion, 20 en critique, 2 tours).`, mode: `solo ou groupe` }
    ],
    resources: [],
    dungeon: null,
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  68: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : récupérer enfin la Corne Edfrit avant Brâkmar.`,
      `Aller en [31,8], équiper la Fourbacoiffe et utiliser une Bouteille de Gloutoburg.`,
      `Cliquer sur la case de droite derrière l'arbre pour emprunter le passage secret.`,
      `Parler à Turorte : « Proposer son bandana en échange de la Corne Edfrit ». Il indique un passage secret vers la corne.`,
      `Aller en [32,4] et cliquer sur la case cachée derrière le tronc pour descendre par le passage secret.`,
      `Suivre le chemin tout droit jusqu'à un îlot, puis enchaîner : bas, bas, droite, droite, bas, gauche.`,
      `Parler à l'Iop en cape brâkmarienne présent sur la map : combat en solo.`,
      `Après le combat, cliquer sur les objets au centre de la map pour récupérer la Corne Edfrit.`,
      `Rapporter la Corne Edfrit à Amayiro [-32,-57].`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Turorte`, role: `Tortue gardienne, révèle le passage vers la corne`, place: `Map secrète de Moon, accès depuis [31,8]` },
      { name: `Iop en cape brâkmarienne`, role: `Adversaire gardant la corne`, place: `Îlot atteint depuis [32,4]` }
    ],
    fights: [
      { text: `Iop en cape brâkmarienne. Sorts : Intensité (+300 puissance, 450 en critique, 2 tours) ; Lame Divine (+20 dommages 4 tours, 200 air en croix de taille 3 centrée sur lui) ; Tempête Intense (400 feu) ; Joute (30 % des PV érodés, retire 10 PM 1 tour, état pesanteur 1 tour).`, mode: `solo` }
    ],
    resources: [
      { qty: 1, name: `Bouteille de Gloutoburg`, note: `5 Pandaburg (taverne [20,-29]) + 1 Glouto Rhum + 10 Feuille de Salace` },
      { qty: 1, name: `Fourbacoiffe`, note: `À équiper sur Moon` }
    ],
    dungeon: null,
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  69: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : il veut connaître le pouvoir de la corne et conseille de consulter un alchimiste.`,
      `Aller à Astrub [3,-21] et parler au Mage Ax : « *fredonner*… comme des casseroles… ». Il aide si vous le rejoignez au sous-sol avec les ressources demandées.`,
      `Réunir les ressources et l'aide de deux personnages. Ne pas avoir de Blague de souffre dans l'inventaire (risque d'explosion).`,
      `Retourner en [3,-21] et descendre à la cave par les escaliers.`,
      `Se placer sur la case devant la porte du passage secret, puis passer dans l'autre pièce avec les amis.`,
      `Placer un ami devant le bac de lave, un autre devant le four, et se placer soi-même devant le bac d'eau.`,
      `Parler au Mage Ax : « Demander si le rituel a marché ». Il remet un parchemin avec les résultats.`,
      `En sortant de l'atelier par l'étoile, deux chasseurs d'âmes agressent : combat.`,
      `Retourner voir Amayiro [-32,-57] : la magie de la corne ne sert qu'à sortir des patates frites.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Mage Ax`, role: `Alchimiste qui réalise le rituel`, place: `Atelier des alchimistes d'Astrub [3,-21]` }
    ],
    fights: [
      { text: `Deux chasseurs d'âmes à la sortie de l'atelier. Sorts : Roue du Destin (+300 puissance alliés, 3 tours) ; Discernement (+20 dommages alliés 3 tours, révèle les invisibles rayon 5) ; Griffe Spéculatrice (240 terre) ; Muraille (-7 dommages, 2 tours) ; Trombe (vol 60 agilité 3 tours, 170 air) ; Attaque Vaporeuse (vol 80 chance 3 tours, 300 eau).`, mode: `solo` }
    ],
    resources: [
      { qty: 5, name: `Potion de Crachin`, note: `` },
      { qty: 10, name: `Eau potable`, note: `` },
      { qty: 10, name: `Graine de Pandouille`, note: `` },
      { qty: 4, name: `Poudre de Perlinpainpain`, note: `` },
      { qty: 2, name: `Bois de Charme`, note: `` },
      { qty: 4, name: `Potion de Courant d'air`, note: `` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Prévoir l'aide de deux autres personnages pour le rituel.`,
      `Ne surtout pas avoir de Blague de souffre sur soi, sous peine d'exploser.`
    ],
    annex: [],
    nextNote: null
  },
  70: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : faire croire à Brâkmar que la corne a un grand pouvoir, avec l'aide de personnes de confiance.`,
      `Prévenir Capitaine Koda en [-32,-57] (monter à l'étage depuis Amayiro).`,
      `Prévenir Ture Inge en [-32,-57] (étage, pièce de droite).`,
      `Prévenir Marge Gondersun à l'atelier des bijoutiers [-33,-55].`,
      `Prévenir Niamuh Boulkier à l'entrée sud de Bonta [-29,-53].`,
      `Retourner voir Amayiro [-32,-57] : il expose son plan (feindre que la corne détruit les murailles et paralyse), et demande des miteters pour rendre la roche friable et de la graisse mammaire pour des potions de paralysie.`,
      `Obtenir 3 Miteters et 1 Graisse mammaire de Kanig, puis les donner à Amayiro [-32,-57].`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Capitaine Koda`, role: `Allié à prévenir`, place: `Milice de Bonta [-32,-57], étage` },
      { name: `Ture Inge`, role: `Allié à prévenir`, place: `Milice de Bonta [-32,-57], étage, pièce de droite` },
      { name: `Marge Gondersun`, role: `Alliée à prévenir`, place: `Atelier des bijoutiers [-33,-55]` },
      { name: `Niamuh Boulkier`, role: `Allié à prévenir`, place: `Entrée sud de Bonta [-29,-53]` }
    ],
    fights: [
      { text: `Kanigroula, pour obtenir automatiquement la Graisse mammaire de Kanig. Quelques combats contre des Alhyène pour les Miteters.`, mode: `solo ou groupe` }
    ],
    resources: [
      { qty: 3, name: `Miteter`, note: `Drop à taux de base de 10 à 14 % sur les Alhyène de la zone des Dents de Pierre` },
      { qty: 1, name: `Graisse mammaire de Kanig`, note: `Obtenue automatiquement sur Kanigroula, Grotte de Kanigroula [-5,-54]` }
    ],
    dungeon: { name: `Grotte de Kanigroula [-5,-54]`, condition: `Battre Kanigroula pour obtenir la Graisse mammaire de Kanig.` },
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  71: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : son ami Trev est accusé de trahison et emprisonné, il faut l'innocenter.`,
      `Depuis la salle principale de la milice, descendre les escaliers de droite jusqu'à la prison.`,
      `Parler à Trev Pelsantery : il explique avoir été arrêté à la taverne, des documents confidentiels trouvés dans son sac, et donne son emploi du temps.`,
      `Mener trois actions d'enquête, dans n'importe quel ordre : [-30,-57], cliquer sur les lanières au-dessus d'Alphonse Mel dans l'atelier des cordonniers pour obtenir un bout de lanière ; [-30,-56], atelier des forgerons, interroger Kosuke Ichazum (rien vu d'étrange) ; [-31,-52], parler à Noep (il a vu quelqu'un suivre Trev).`,
      `Montrer le bout de lanière à Trev Pelsantery [-32,-57] : elle ressemble à celle de son sac, intacte selon lui.`,
      `Monter à l'étage de la milice, pièce de droite, parler à Ture Inge pour examiner le sac de Trev : la lanière correspond bien.`,
      `Rapporter l'avancée à Amayiro : cela ne prouve pas encore l'innocence de Trev.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Trev Pelsantery`, role: `Milicien accusé, en prison`, place: `Prison de la Milice de Bonta [-32,-57]` },
      { name: `Alphonse Mel`, role: `Cordonnier (lanières à cliquer au-dessus de lui)`, place: `Atelier des cordonniers [-30,-57]` },
      { name: `Kosuke Ichazum`, role: `Forgeron interrogé`, place: `Atelier des forgerons [-30,-56]` },
      { name: `Noep`, role: `Témoin`, place: `[-31,-52]` },
      { name: `Ture Inge`, role: `Montre le sac de Trev`, place: `Milice de Bonta [-32,-57], étage, pièce de droite` }
    ],
    fights: [],
    resources: [],
    dungeon: null,
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  72: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : le juge veut juger Trev rapidement, il faut obtenir un délai.`,
      `Depuis la salle principale de la milice, monter l'escalier et aller dans la salle du centre en face. Parler à Satirev Onivin : il n'accorde un délai qu'en échange d'alcool et d'une femme.`,
      `Chercher une femme à Astrub, en demandant à chacun « Lui parler du juge Satirev Onivin » (tous refusent et donnent une lettre de refus) : Montrakwartz [4,-19] ; Gwenolaz Barmumuze [6,-20] ; Maskara [6,-21] ; Nepra Lido [3,-21] ; Enileda [2,-16].`,
      `Pour l'alcool, voir Bol Pokuz [-2,-1] qui conseille de se servir soi-même.`,
      `Fabriquer 1 Mauvaise Pioche et 1 Tonneau en Bombu (voir ressources).`,
      `Aller en [-2,3], équiper la Mauvaise Pioche en arme de corps à corps et cliquer sur le petit rocher pour ouvrir un passage secret.`,
      `Parler au Buveur égaré : « S'en débarrasser pour accéder à l'hydre au miel ». Combat.`,
      `Après le combat, cliquer sur le tonneau au fond de la grotte pour récupérer un tonneau d'hydre au miel.`,
      `Donner l'alcool et les lettres de refus au juge Satirev Onivin [-32,-57] : il accorde le délai.`,
      `Annoncer le délai à Amayiro.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Satirev Onivin`, role: `Juge`, place: `Milice de Bonta [-32,-57], étage, salle du centre` },
      { name: `Montrakwartz`, role: `Femme sollicitée (refus)`, place: `Astrub [4,-19]` },
      { name: `Gwenolaz Barmumuze`, role: `Femme sollicitée (refus)`, place: `Astrub [6,-20]` },
      { name: `Maskara`, role: `Femme sollicitée (refus)`, place: `Astrub [6,-21]` },
      { name: `Nepra Lido`, role: `Femme sollicitée (refus)`, place: `Astrub [3,-21]` },
      { name: `Enileda`, role: `Femme sollicitée (refus)`, place: `Astrub [2,-16]` },
      { name: `Bol Pokuz`, role: `Conseille de se servir en alcool`, place: `[-2,-1]` }
    ],
    fights: [
      { text: `Buveur égaré. Sorts : Buvette (+75 % de résistances 3 tours à lui et aux alliés au corps à corps) ; Daudoh (retire 3 PA et 3 PM 1 tour aux ennemis, soigne les alliés de 100 PV en cercle de rayon 5) ; Parchotage (200 eau en vol de vie sur les personnages au corps à corps, repousse de 5 cases).`, mode: `solo ou groupe (2 joueurs maximum)` }
    ],
    resources: [
      { qty: 1, name: `Mauvaise Pioche`, note: `Forgeron niveau 6 minimum : 10 Bois de Frêne + 5 Fer` },
      { qty: 10, name: `Bois de Frêne`, note: `Mauvaise Pioche` },
      { qty: 5, name: `Fer`, note: `Mauvaise Pioche` },
      { qty: 1, name: `Tonneau en Bombu`, note: `Bricoleur niveau 172 minimum : 80 Bois de Bombu + 3 Ebonite` },
      { qty: 80, name: `Bois de Bombu`, note: `Tonneau en Bombu` },
      { qty: 3, name: `Ebonite`, note: `Tonneau en Bombu` }
    ],
    dungeon: null,
    choices: [],
    tips: [],
    annex: [],
    nextNote: null
  },
  73: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : trouver la personne qui a accusé Trev.`,
      `Aller à la taverne Alakarte [-36,-58] et parler à S'maid : « Demander pourquoi elle épiait leur conversation » puis « Demander pourquoi elle a accusé Trev sans attendre l'arrivée de son contact ». Elle n'a pas prévenu la milice par peur d'être accusée.`,
      `Montrer le témoignage de S'maid à Amayiro [-32,-57] : il demande de refaire le trajet de Trev.`,
      `Parler à Noep [-31,-52] (rien de nouveau).`,
      `Retracer le chemin de Trev : passer sur la map de garde de Trev [-30,-53] (simple passage) ; parler à Kosuke Ichazum [-30,-56] ; interroger Milie Reilloc [-31,-55] ; parler à Clara Daule [-33,-54] ; parler à Vicky Facheyon devant la fontaine [-33,-59] ; parler à Nissacram [-28,-54] (Trev a discuté avec un inconnu à propos de Brâkmar et de documents ; description peu sûre).`,
      `Retourner voir Ture Inge [-32,-57] (étage, pièce de droite) : Nissacram cache quelque chose par peur.`,
      `Retourner voir Nissacram [-28,-54] : « Proposer des Kamas en échange d'informations », puis « Le laisser tranquille », puis « Menacer de confisquer ses sangliers s'il ne finit pas sa phrase ». Il se tait par peur pour son élevage.`,
      `Demander à Amayiro [-32,-57] qu'un milicien garde l'enclos de Nissacram.`,
      `Aller à la taverne Alakarte [-36,-58] demander à Rues Nefèd de protéger Nissacram et ses bêtes.`,
      `Retourner voir Nissacram [-28,-54] : Trev a seulement parlé à un vendeur cordonnier avant de rejoindre la taverne ; un homme gris masqué, puant le pichon, l'a menacé pour l'inciter à donner une fausse piste et a aussi importuné Clara Daule.`,
      `Voir Clara Daule [-33,-54] : l'homme, un Sram puant, lui a proposé de passer la nuit chez Heticili Ofut (jeux d'argent, combats de tofus).`,
      `Aller chez Heticili Ufot [-34,-55] et descendre à la cave. Les PNJ ne parlent qu'après 20 heures (cela a fonctionné dès 19 heures).`,
      `Dans le créneau horaire : parler à Guf Ruheu (Sram puant ; il oriente vers l'Ecaflip qui côtoie des Srams) ; Jeff Marte (parle aux Srams pour jouer seulement, renvoie à Rei) ; Rei Rosert (affaires importantes avec des Srams, renvoie à Mente Heur) ; Mente Heur : le Sram puant s'appelle Gnerah.`,
      `Donner le nom de Gnerah à Amayiro [-32,-57] : il demande de le trouver et de le ramener.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `S'maid`, role: `Témoin de l'accusation`, place: `Taverne Alakarte [-36,-58]` },
      { name: `Noep`, role: `Témoin`, place: `[-31,-52]` },
      { name: `Kosuke Ichazum`, role: `Forgeron`, place: `[-30,-56]` },
      { name: `Milie Reilloc`, role: `Enfant du quartier`, place: `[-31,-55]` },
      { name: `Clara Daule`, role: `Témoin du quartier ouest`, place: `[-33,-54]` },
      { name: `Vicky Facheyon`, role: `Témoin devant la fontaine`, place: `[-33,-59]` },
      { name: `Nissacram`, role: `Éleveur de sangliers, témoin apeuré`, place: `[-28,-54]` },
      { name: `Ture Inge`, role: `Conseiller de la milice`, place: `Milice de Bonta [-32,-57], étage, pièce de droite` },
      { name: `Rues Nefèd`, role: `Milicien chargé de protéger Nissacram`, place: `Taverne Alakarte [-36,-58]` },
      { name: `Guf Ruheu`, role: `Joueur de la cave`, place: `Cave d'Heticili Ufot [-34,-55]` },
      { name: `Jeff Marte`, role: `Ecaflip de la cave`, place: `Cave [-34,-55]` },
      { name: `Rei Rosert`, role: `Ecaflip qui traite des affaires avec les Srams`, place: `Cave [-34,-55]` },
      { name: `Mente Heur`, role: `Donne le nom du Sram puant : Gnerah`, place: `Cave [-34,-55]` }
    ],
    fights: [],
    resources: [
      { qty: 1, name: `Lait de Dragodinde Dorée`, note: `Alternative horaire : objet de quête dropé à 100 % sur le monstre Dragodinde Dorée` },
      { qty: 1, name: `Sac d'épices amaknéennes`, note: `Alternative horaire : objet à cliquer dans la maison en [-5,25]` },
      { qty: 1, name: `Filet Mignon`, note: `Alternative horaire : viande comestible` }
    ],
    dungeon: null,
    choices: [
      `Alternative pour contourner la contrainte horaire : après avoir parlé à tous les PNJ de la cave, remettre à Ala Raine [-30,-52] 1 Lait de Dragodinde Dorée, 1 Sac d'épices amaknéennes et 1 Filet Mignon contre 1 Jambon d'Ala Raine ; donner le jambon à Jett Marte [-31,-58] ; voir Rei Rosert [-36,-60] (salle à droite de la salle du trône), puis Mente Heur [-34,-55].`
    ],
    tips: [
      `Trouver Nissacram sous la menace directe suffirait probablement : proposer des kamas ne semble pas nécessaire.`
    ],
    annex: [],
    nextNote: null
  },
  74: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : descendre dans les égouts pour ramener de force le Sram Gnerah.`,
      `Aller à la bouche d'égout [-29,-58] et descendre par l'échelle.`,
      `Suivre le chemin gauche puis bas pour rejoindre [-31,-54].`,
      `Parler à Gnerah : combat.`,
      `Après le combat, montrer Gnerah à Amayiro [-32,-57]. Il apprend que Danathor veut vous voir.`,
      `Voir Danathor [-36,-60] : il croit à la trahison de Trev et demande de soutenir cette version au procès pour une récompense.`,
      `Voir le juge Satirev Onivin [-32,-57] (étage, salle du milieu en face) : son marteau est cassé, il en demande un nouveau.`,
      `Acheter en HDV ou fabriquer 1 Marteau de Raclage (voir ressources) et le rapporter à Satirev Onivin : le procès peut commencer.`,
      `Annoncer le procès à Amayiro. Il envoie voir Ture Inge pour l'interrogatoire de Gnerah et fera retarder le procès par la femme de ménage du tribunal.`,
      `Voir Ture Inge (étage, salle de droite) : Gnerah ne parle pas, il faut un Chacharlatan à dresser pour l'hypnotiser.`,
      `Aller en [9,21] voir Oshimo : « Demander des précisions sur les chacharlatans » (il n'en a pas mais indique où en trouver).`,
      `Aller en [3,17] et cliquer sur l'étoile cachée dans les arbres en haut à droite pour une map secrète. Entrer dans la maison et monter à l'étage.`,
      `Parler au Chacharlatan : « Le prendre par la force ». Combat contre lui et ses acolytes.`,
      `Une fois le chacha capturé, l'amener à Riyou Tchevlakouk [-30,-58] : « Demander le dressage du chacharlatan ». Il le dressera et préviendra Ture Inge.`,
      `Prévenir Ture Inge [-32,-57] : il faut encore retarder le procès.`,
      `Prévenir Amayiro [-32,-57] : il retarde davantage le procès.`,
      `Revoir Ture Inge : le chacha est dressé, il va interroger Gnerah au plus vite.`,
      `Retourner voir Amayiro : trop tard, il faut aller au procès sans les aveux de Gnerah.`,
      `Aller dans la salle du procès (étage, directement à gauche) et parler au juge Satirev Onivin : répondre à votre guise pour fixer la culpabilité de Trev.`,
      `Parler à Danathor (mécontent si Trev est innocenté), puis à Amayiro : récompense de 10 Brioche Dorée.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Gnerah`, role: `Sram puant à capturer`, place: `Égouts [-31,-54]` },
      { name: `Danathor`, role: `Demande de soutenir la culpabilité de Trev`, place: `[-36,-60]` },
      { name: `Satirev Onivin`, role: `Juge`, place: `Milice de Bonta [-32,-57], étage` },
      { name: `Ture Inge`, role: `Organise l'interrogatoire`, place: `Milice de Bonta [-32,-57], étage, salle de droite` },
      { name: `Oshimo`, role: `Éleveur, indice sur les chacharlatans`, place: `[9,21]` },
      { name: `Chacharlatan`, role: `Monstre à capturer`, place: `Maison à l'étage, map secrète depuis [3,17]` },
      { name: `Riyou Tchevlakouk`, role: `Dresseur du chacha`, place: `[-30,-58]` }
    ],
    fights: [
      { text: `Gnerah, accompagné de 3 monstres. Sorts : Inapparence (invisible 3 tours, +2 PM 4 tours) ; Piège de Zone (piège cercle rayon 2, 200 terre) ; Taloche Sournoise (300 feu, repousse de 3 cases).`, mode: `solo` },
      { text: `Chacharlatan et ses acolytes (capture du chacha). Sorts notables : Chataprendra (renvoie les sorts de rang 6 maximum pendant 3 tours : ne pas le frapper tant qu'il l'a) ; Chypnotisme (malus 2 à 3 PO, PA ou PM) ; Chachatouilles (annule le tour de la cible, jusqu'à 5 PO) ; Réactif (280 air, malus d'érosion) ; Bleuph (300 eau ou air) ; Elotcap (230 feu) ; Lame Destructrice (350 feu) ; Tailler (260 feu, retire 3 PM) ; invocations Solitaire (soigne 100 PV) et Sacrifiée (explose au corps à corps) ; soins : Tige Apaisante (550 PV), Mot Périodique (230 PV), Mot Exclu (250 PV).`, mode: `solo ou groupe` }
    ],
    resources: [
      { qty: 1, name: `Marteau de Raclage`, note: `HDV ou craft : 1 Sourcil de Moskito + 3 Plume de Piou Vert` },
      { qty: 1, name: `Sourcil de Moskito`, note: `Marteau de Raclage` },
      { qty: 3, name: `Plume de Piou Vert`, note: `Marteau de Raclage` },
      { qty: 1, name: `Chacharlatan`, note: `À capturer au combat puis à confier à Riyou Tchevlakouk` }
    ],
    dungeon: null,
    choices: [
      `Procès pour innocenter Trev, répondre dans l'ordre : « Oui, la version de Trev est crédible » ; « Le témoignage de S'maid n'est pas crédible et indigne de confiance » ; « Oui, malgré la nullité de ce Sram, c'est fort probable » ; « Innocent ! ».`,
      `Rendre Trev coupable satisfait Danathor ; l'innocenter satisfait Amayiro (récompense : 10 Brioche Dorée).`
    ],
    tips: [],
    annex: [],
    nextNote: null
  },
  75: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : des objets magiques ont été volés par Brâkmar.`,
      `Aller voir Ebru of El à la Tour des ordres [-34,-58] (entrée du bas [-34,-57], tout droit puis à gauche) : le Marteau de Lumière a été volé et son esprit détruit. Il faut trouver comment en refaire un.`,
      `Interroger les maîtres de temples « À propos du Marteau de Lumière » : Chaki Triss [-3,-4] (rien) ; Filgar Feel [1,-5] (rien) ; Edrige Valling [0,3] (rien) ; Rish Claymore [1,3] (connaît les marteaux : l'un offert à Bonta, volé, un autre utilisé pour sceller un vampire, dont la prise libère le vampire) ; Elya Wood [7,1] (rien) ; Hugo Bélo [12,5] (rien).`,
      `Aller à la bibliothèque de Brâkmar [-24,39] : parler à Jean-Sol Patre du Marteau de Lumière puis de la crypte scellée du vampire. Les Huppermages auraient enfermé un nécromancien ; le culte de Julith détient des documents, et ses moines se réunissent dans les égouts autour d'une machine.`,
      `Entrer dans les égouts de Brâkmar par [-21,36] et rejoindre [-22,36] via le chemin indiqué.`,
      `Parler au Moine Occulte : il donne le livre contre du fluide d'une machine semblable dans les égouts de Bonta.`,
      `À Bonta, entrer dans les égouts par la bouche d'égout [-32,-58] et rejoindre [-32,-56].`,
      `Cliquer sur la chaîne à côté de la machine : combat.`,
      `Retourner à Brâkmar, égouts [-21,36], puis [-22,36] : donner le fluide au Moine Occulte et recevoir une Vieille copie usée du livre.`,
      `Montrer le livre à Rish Claymore au temple Iop [1,3] : « Donner le livre traitant du marteau de Lumière ». Il faut un morceau de bois, le faire tailler par un sculpteur, puis ouvrir avec des amis la grille d'une crypte d'Amakna.`,
      `Récupérer l'Écorce sombre pétrifiée sur le tronc qui dépasse de la neige, dans la Forêt pétrifiée de Frigost [-78,-68].`,
      `Aller à l'atelier des sculpteurs [3,12] : Abely Bobeule sculpte l'écorce contre 500 kamas (« Donner les 500 kamas »).`,
      `Se rendre en [9,15] avec trois autres personnages. Entrer dans la crypte de droite et cliquer sur la torche la plus à gauche du pan de mur de droite : un passage secret s'ouvre sous une tombe.`,
      `Dans la salle suivante, placer les 4 personnages chacun sur une dalle pour ouvrir la grille, puis passer la porte.`,
      `Parler au Saigneur Vampire : « Demander où se trouve le Marteau de Lumière », puis « Adopter une posture de combat ». Combat.`,
      `Après le combat, reparler au Saigneur Vampire (« Demander où se trouve le Marteau de Lumière ») : il donne le Marteau de Lumière sans esprit.`,
      `Rapporter le marteau à Ebru of El, Tour des ordres [-34,-58].`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Ebru of El`, role: `Demande de recréer le Marteau de Lumière`, place: `Tour des ordres [-34,-58]` },
      { name: `Chaki Triss`, role: `Maître de temple (ne sait rien)`, place: `[-3,-4]` },
      { name: `Filgar Feel`, role: `Maître de temple (ne sait rien)`, place: `[1,-5]` },
      { name: `Edrige Valling`, role: `Maîtresse de temple (ne sait rien)`, place: `[0,3]` },
      { name: `Rish Claymore`, role: `Maître du temple Iop, informateur`, place: `[1,3]` },
      { name: `Elya Wood`, role: `Maîtresse de temple (ne sait rien)`, place: `[7,1]` },
      { name: `Hugo Bélo`, role: `Maître de temple (ne sait rien)`, place: `[12,5]` },
      { name: `Jean-Sol Patre`, role: `Bibliothécaire de Brâkmar`, place: `Bibliothèque de Brâkmar [-24,39]` },
      { name: `Moine Occulte`, role: `Détient le livre`, place: `Égouts de Brâkmar [-22,36]` },
      { name: `Abely Bobeule`, role: `Sculptrice, façonne l'écorce`, place: `Atelier des sculpteurs [3,12]` },
      { name: `Saigneur Vampire`, role: `Détenteur du Marteau de Lumière`, place: `Crypte d'Amakna [9,15]` }
    ],
    fights: [
      { text: `Machine des égouts de Bonta (clic sur la chaîne). Sorts : Plof (400 eau, cercle rayon 2) ; Plaf (soin 400 PV, cercle rayon 2) ; Spleutch (300 eau, ligne perpendiculaire de 3, retire 1 PM esquivable) ; Splitch (intercepte les dommages des alliés 2 tours) ; Gloutelette (280 eau en ligne) ; Gougoutte (250 eau, repousse de 2, ligne, 2 PO maximum).`, mode: `solo ou groupe` },
      { text: `Saigneur Vampire. Sorts : Éventration (650 neutre au corps à corps) ; Obscurité Aveuglante (boosts alliés, retire 10 PO 5 tours à la cible) ; Suçon Sanglant (350 eau en vol de vie) ; Sombre Serviteur (+400 puissance illimité) ; Disruption (renvoie 15 dommages, 2 tours) ; Emrochement (60 neutre, repousse de 2) ; Coup du Chafer (270 terre au corps à corps) ; Coup Affaiblissant (170 multi-éléments, état affaibli 1 tour).`, mode: `groupe (recommandé)` }
    ],
    resources: [
      { qty: 500, name: `kamas`, note: `Donnés à Abely Bobeule pour sculpter l'écorce` },
      { qty: 1, name: `Fluide de la machine des égouts de Bonta`, note: `Obtenu après le combat de la machine, à remettre au Moine Occulte` },
      { qty: 1, name: `Vieille copie usée du livre`, note: `Remise par le Moine Occulte` },
      { qty: 1, name: `Écorce sombre pétrifiée`, note: `Forêt pétrifiée de Frigost [-78,-68], sur le tronc qui dépasse de la neige` }
    ],
    dungeon: { name: `Crypte d'Amakna [9,15]`, condition: `Avec 3 autres personnages : entrer dans la crypte de droite, cliquer sur la torche la plus à gauche du mur de droite, puis placer les 4 personnages sur les dalles de la salle suivante pour ouvrir la grille.` },
    choices: [],
    tips: [
      `Prévoir l'aide de trois personnages, nécessaires à l'ouverture de la crypte.`,
      `Le combat contre le Saigneur Vampire est conseillé en groupe.`
    ],
    annex: [],
    nextNote: null
  },
  76: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : Ebru of El souhaite vous voir au sujet du marteau.`,
      `Aller à la Tour des ordres [-34,-58] (entrée du bas [-34,-57], tout droit puis à gauche) et parler à Ebru of El : ses émissaires n'ont pas retrouvé l'esprit de Lumière.`,
      `Depuis Ebru : monter l'escalier, gauche, monter, gauche, monter, puis tout droit pour voir Elviana Tirips. Elle parle d'une médium disparue ; son amie d'enfance Xélora Busai peut renseigner.`,
      `Voir Xélora Busai [-32,-55] : « Lui parler d'une médium qu'elle aurait connue étant enfant ». La médium est Nosilla Budois, partie d'elle-même à cause de visions trop fréquentes.`,
      `Aller à la taverne d'Amakna [2,-1] (escalier de gauche) et parler à Grizmine : « Poser des questions sur Nosilla Budois ». Nosilla est enfermée dans une grotte par une Xélor et un Enutrof ; il faut trouver trois dalles et des ressources spécifiques pour désactiver leur magie. Il donne la position de la dalle de l'île du Minotoror.`,
      `Voir Montrakwartz à Astrub [4,-19] : « Parler de Grizmine et Nosilla ». Il révèle une autre dalle si l'on promet que Nosilla ne reviendra jamais à Astrub.`,
      `Voir Grepin [-18,8] : « Nier chasser les dragodindes » (il refuse de donner la dalle par peur pour sa fortune cachée).`,
      `Parler à sa femme Annapelle : « Conclure le marché » (promesse de faire avouer à Nosilla où se cache la fortune). Position de la dernière dalle, non loin de leur maison.`,
      `Avec les ressources dans l'inventaire, se placer sur chaque dalle : dalle Enutrof [-17,7] avec 1 Dent en Or de Craqueleur, sur la dalle marquée « E » ; dalle Xélor [14,-33] avec 10 Poudre Temporelle, sur la dalle « X » ; dalle Ecaflip [-42,-17] avec 1 Pièce du Trésor du Badoul, sur la dalle « E ».`,
      `Aller devant la grotte [-14,-31] et actionner le levier pour ouvrir le passage (venir avec des amis, un ou plusieurs pandas appréciés).`,
      `Parler à Tuck Letonrose : « Parler de Nosilla Budois ». Il indique que la grotte de Nosilla est à côté et aide à l'ouvrir contre le contenu d'un coffiot : « Tenter sa chance ». Combat à 4 minimum.`,
      `Après le combat, reparler à Tuck Letonrose : « Donner le Coffiot déverrouillé ». Le mécanisme de l'autre grotte est caché par des buissons.`,
      `Retourner devant la grotte [-14,-31] et cliquer sur la plante pour ouvrir l'autre grotte.`,
      `Parler à Nosilla Budois : « Expliquer comment vous l'avez retrouvée », puis « Demander des informations sur l'Esprit de Lumière ». Elle a une vision.`,
      `Aller en [-14,40] et parler à l'Esprit de Lumière : il veut récupérer sa poupée.`,
      `À Astrub [6,-21], parler à Maskara : « Lui expliquer pour la poupée de l'esprit ». Elle fabrique une poupée Féca contre ressources.`,
      `Lui apporter 35 Or, 35 Maïs, 1 Cuir de Maho Givrefoux et 10 Laine de Yokaï Givrefoux : elle fabrique une Poupée de Remplacement.`,
      `Donner la poupée à l'Esprit de Lumière [-14,40] : il accepte de suivre.`,
      `Confier l'Esprit de Lumière à Ebru of El, Tour des ordres [-34,-58].`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Ebru of El`, role: `Gardien de la Tour des ordres`, place: `Tour des ordres [-34,-58]` },
      { name: `Elviana Tirips`, role: `Parle de la médium`, place: `Tour des ordres, plusieurs étages au-dessus d'Ebru [-34,-58]` },
      { name: `Xélora Busai`, role: `Amie d'enfance de la médium`, place: `[-32,-55]` },
      { name: `Grizmine`, role: `Indique la grotte et les dalles`, place: `Taverne d'Amakna [2,-1], étage` },
      { name: `Montrakwartz`, role: `Révèle une dalle`, place: `Astrub [4,-19]` },
      { name: `Grepin`, role: `Chasseur de dragodindes`, place: `[-18,8]` },
      { name: `Annapelle`, role: `Épouse de Grepin, révèle la dernière dalle`, place: `Près de la maison de Grepin [-18,8]` },
      { name: `Tuck Letonrose`, role: `Ouvre la grotte contre un coffiot`, place: `Grotte [-14,-31]` },
      { name: `Nosilla Budois`, role: `Médium enfermée`, place: `Grotte voisine [-14,-31]` },
      { name: `Esprit de Lumière`, role: `Esprit à ramener`, place: `[-14,40]` },
      { name: `Maskara`, role: `Fabrique la poupée`, place: `Astrub [6,-21]` }
    ],
    fights: [
      { text: `Combat des coffiots chez Tuck Letonrose : 5 coffres dont un seul contient le trésor ; ouvrir un coffre en passant un tour en l'encerclant avec un personnage joueur sur chacune de ses 4 cellules adjacentes (compagnons et invocations ne comptent pas). Les pandas aident à déplacer les deux coffres des extrémités. Une ligne de glyphes jaunes est devant la ligne de pelles : un coffre dessus est détruit (si c'est le bon, recommencer) ; un monstre dessus revient à sa cellule de début de tour. Chaque tour, les coffres avancent d'une case vers le glyphe ; on peut bloquer en se plaçant sur leur trajectoire. Monstres : Phonceur (repousse de 2 les personnages autour d'un coffre), Dopeul Reitrac (minimise les effets aléatoires, retire 2 PM, état pesanteur, retire 2 PA, téléporte la cible à sa position de début de tour), Chachahuteur (frappe simplement).`, mode: `groupe (4 joueurs minimum, compagnons non comptés)` }
    ],
    resources: [
      { qty: 1, name: `Dent en Or de Craqueleur`, note: `À avoir sur soi sur la dalle Enutrof [-17,7]` },
      { qty: 10, name: `Poudre Temporelle`, note: `À avoir sur soi sur la dalle Xélor [14,-33]` },
      { qty: 1, name: `Pièce du Trésor du Badoul`, note: `À avoir sur soi sur la dalle Ecaflip [-42,-17]` },
      { qty: 35, name: `Or`, note: `Poupée de Remplacement (Maskara)` },
      { qty: 35, name: `Maïs`, note: `Poupée de Remplacement (Maskara)` },
      { qty: 1, name: `Cuir de Maho Givrefoux`, note: `Poupée de Remplacement (Maskara)` },
      { qty: 10, name: `Laine de Yokaï Givrefoux`, note: `Poupée de Remplacement (Maskara)` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Prévoir au moins trois autres joueurs pour le combat des coffiots ; un ou plusieurs pandas sont très utiles.`
    ],
    annex: [],
    nextNote: null
  },
  77: {
    steps: [
      `Lancer la quête auprès d'Amayiro [-32,-57] : Danathor veut vous voir pour préparer un cadeau magique.`,
      `Voir Danathor [-36,-60] (se placer sur la case juste devant lui) : il n'a pas décrypté le grimoire du bwork mage et doit offrir à Jiva une arme surpuissante contre Djaul. Il demande de remettre une lettre à une huppermage de l'île du rok.`,
      `Utiliser le portail vers le temple Huppermage [-4,-2].`,
      `Aller en [38,-20] : « Donner le document de Danathor » à Maha Shoja. Elle explique qu'un fragment de temps est nécessaire et cite Rob Mirbelec.`,
      `Retourner voir Danathor [-36,-60] : les roublards commercent avec les démons des heures, un fragment de temps peut s'échanger.`,
      `Aller devant le Temple Roublard [10,16] et parler à Boude Spenssour : il ne conduira à Vil Smisse que si une serveuse accepte de venir et qu'on lui apporte un sanglier des plaines.`,
      `À Bonta : parler à Kate Woumane [-29,-59] (elle accepte d'aller au cimetière d'Amakna) ; parler à Nissacram [-28,-54] : « En demander un pas cher » (prix réduit à 1000 kamas) pour obtenir un sanglier.`,
      `Retourner voir Boude Spenssour [10,16] : « Se faire conduire auprès de Vil Smisse ».`,
      `Parler à Vil Smisse : « Écouter le service », puis « Accepter le marché » (rapporter une caisse protégée par magie dans la tour de Bonta).`,
      `Aller à la Tour des ordres [-34,-58] avec trois personnes. Entrer par l'entrée principale haute, tout droit, puis descendre les escaliers.`,
      `Accéder à une map secrète en allant sur la cellule à côté du pilier le plus à droite.`,
      `Parler à la Caisse Mystérieuse : « Tenter de forcer le champ de force ». Combat.`,
      `Après le combat, reparler à la Caisse Mystérieuse pour l'emporter.`,
      `Retourner en [10,16] : parler d'abord à Boude Spenssour, puis donner la caisse à Vil Smisse. Les démons des heures échangent des âmes de Hordémons contre des fragments de temps.`,
      `Dans la dimension divine du Xélorium, capturer une âme de chaque Hordémon : Seith, Trantroa, Vindeux et Trezz (voir ressources).`,
      `Donner les 4 âmes à Vil Smisse [10,15] contre un Fragment de Temps volé.`,
      `Rapporter le fragment à Danathor [-36,-60]. Il a fait accuser d'autres personnes du vol de la caisse.`
    ],
    npcs: [
      { name: `Amayiro`, role: `Donneur de quête`, place: `Milice de Bonta [-32,-57]` },
      { name: `Danathor`, role: `Commanditaire`, place: `[-36,-60]` },
      { name: `Maha Shoja`, role: `Huppermage`, place: `Île du rok [38,-20]` },
      { name: `Boude Spenssour`, role: `Garde du Temple Roublard`, place: `Temple Roublard [10,16]` },
      { name: `Kate Woumane`, role: `Serveuse à convaincre`, place: `[-29,-59]` },
      { name: `Nissacram`, role: `Vend le sanglier des plaines`, place: `[-28,-54]` },
      { name: `Vil Smisse`, role: `Contact des démons des heures`, place: `[10,16]` },
      { name: `Caisse Mystérieuse`, role: `Caisse protégée par magie`, place: `Map secrète sous la Tour des ordres [-34,-58]` }
    ],
    fights: [
      { text: `Caisse Mystérieuse : 4 Huppermèches (feu, terre, air, eau) invulnérables, comme la caisse, centrée sur la map avec un glyphe marron carré de taille 5 autour : y entrer est mortel. Frapper une Huppermèche renvoie 100 % des dommages partagés sur tous vos personnages et donne l'état silencieux (un seul coup par tour). But : placer les 4 Huppermèches sur le glyphe, au moins une au corps à corps de la caisse. Déplacement : frapper une Huppermèche dans son élément attire d'une case toutes celles alignées ; dans l'élément opposé (feu/eau, terre/air) les repousse d'une case ; dans l'un des deux autres éléments, échange sa place avec une autre alignée.`, mode: `groupe (4 maximum)` }
    ],
    resources: [
      { qty: 4, name: `Énorme pierre d'âme`, note: `À équiper en consommables de combat ; le sort de capture d'âme est nécessaire` },
      { qty: 1, name: `Âme de Seith`, note: `Dimension divine du Xélorium` },
      { qty: 1, name: `Âme de Trantroa`, note: `Dimension divine du Xélorium` },
      { qty: 1, name: `Âme de Vindeux`, note: `Dimension divine du Xélorium` },
      { qty: 1, name: `Âme de Trezz`, note: `Dimension divine du Xélorium` },
      { qty: 1, name: `Sanglier des plaines`, note: `Acheté à Nissacram, 1000 kamas après négociation` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Combat de la caisse : réfléchir avant de frapper. Former d'abord un carré avec les Huppermèches, placer un personnage de chaque côté de la caisse entre deux Huppermèches, les attirer une par une au corps à corps de vos personnages, puis les placer sur le glyphe avec le bon élément.`,
      `Les Huppermèches semblent parfois bouger d'elles-mêmes.`,
      `Une seule capture d'âme est possible par combat, même avec plusieurs exemplaires du monstre visé.`
    ],
    annex: [],
    nextNote: null
  },
  78: {
    steps: [
      `La quête démarre à la suite de la précédente auprès de Danathor [-36,-60] : rapporter des Éclats de Souvenir d'un dragon.`,
      `Retourner en [-14,-31] et cliquer sur la plante pour ouvrir la grotte de gauche.`,
      `Parler à Nosilla Budois : « L'interroger sur les souvenirs de dragon ». Elle évoque la psychine, objet qui conserve les souvenirs, et conseille un Osamodas.`,
      `Aller au temple Osamodas [8,2] : parler à Zeurg « Se renseigner sur les dragons et les psychines » ; il oriente vers un expert en dragonologie.`,
      `Aller chez Pouere Fettard [-17,1] (entrer dans la maison en haut à droite et descendre à la cave). Il est absent : cliquer sur le livre entrouvert au sol pour trouver un ordre de mission déchiré (il a été conduit aux geôles de Brâkmar).`,
      `Aller à la milice de Brâkmar [-25,33], monter au deuxième étage jusqu'à la prison : Pouere Fettard est emprisonné.`,
      `Cliquer sur le levier et choisir « Utiliser » (pas « Actionner ») pour le libérer.`,
      `Le rejoindre en [-17,1] (maison en haut à droite, cave) et l'interroger sur les dragons et les psychines : les psychines sont rares et Dardondakal le Sage en possédait plusieurs ; il reste un repaire non vérifié, probablement dégagé par les Kanigs.`,
      `Préparer 5 Larme d'Eniripsa, 5 Pain des Champs et 1 Corde d'escalade.`,
      `Aller aux Dents de Pierre [-2,-52] et parler à Nyangaspar : il a trouvé une grotte aux traces de griffes et conduit à l'entrée du repaire contre des ressources.`,
      `Lui donner 5 Larme d'Eniripsa et 5 Pain des Champs, puis lui reparler (avec la Corde d'escalade) pour descendre dans la grotte.`,
      `Dans la grotte, cliquer sur la petite zone d'eau pour récupérer un seau de Psychine.`,
      `Montrer la Psychine à Pouere Fettard [-17,1].`,
      `Donner la psychine à Danathor [-36,-60] en lui expliquant son utilisation.`
    ],
    npcs: [
      { name: `Danathor`, role: `Donneur de quête`, place: `[-36,-60]` },
      { name: `Nosilla Budois`, role: `Médium`, place: `Grotte de gauche [-14,-31]` },
      { name: `Zeurg`, role: `Osamodas du temple`, place: `Temple Osamodas [8,2]` },
      { name: `Pouere Fettard`, role: `Expert en dragonologie`, place: `Cave de la maison [-17,1]` },
      { name: `Nyangaspar`, role: `Guide vers le repaire du dragon`, place: `Dents de Pierre [-2,-52]` }
    ],
    fights: [],
    resources: [
      { qty: 5, name: `Larme d'Eniripsa`, note: `Donnée à Nyangaspar` },
      { qty: 5, name: `Pain des Champs`, note: `Donné à Nyangaspar` },
      { qty: 1, name: `Corde d'escalade`, note: `Nécessaire pour descendre dans la grotte` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Pour libérer Pouere Fettard, choisir « Utiliser » sur le levier et non « Actionner », sinon cela ne fonctionne pas.`
    ],
    annex: [],
    nextNote: null
  },
  79: {
    steps: [
      `La quête démarre à la suite de la précédente auprès de Danathor [-36,-60] : récupérer les pensées de Solar pour les placer dans l'Éclat de l'Aube.`,
      `Voir l'alchimiste Merlan l'Enchaîneur [-29,-54] : il ignore comment faire et oriente vers son confrère d'Astrub.`,
      `Aller à l'atelier des alchimistes d'Astrub [3,-21] : « L'interroger sur les pensées perdues » auprès du Mage Ax, qui renvoie vers le village des éleveurs.`,
      `Aller en [-18,8] : parler à Grepin « Nier chasser les dragodindes », puis « L'interroger au sujet des pensepillons ». Il oriente vers un Enu en cure à Pandala.`,
      `Voir Meuh Sieurchance en [20,-27] : il a perdu la mémoire.`,
      `Sur la même map, parler à Surivitna pour un remède : « Demander où se procurer de l'Eau Sacrée » puis « Lui demander d'indiquer le passage sur la carte ».`,
      `Aller en [18,-24] avec un Pandawa. Entrer sur la map cachée en se plaçant sur la cellule indiquée.`,
      `Faire cliquer le Pandawa sur la tireuse pour ouvrir la porte en bambou, descendre l'échelle et se placer sur la dalle pour récupérer l'Eau Sacrée. Pour sortir : remonter l'échelle et cliquer sur la porte en bambou si elle est refermée.`,
      `À Astrub [3,-21], faire transmuter l'eau sacrée avec de l'eau de lune par Nibé Lulle : obtention d'Eau transmutée.`,
      `Faire fabriquer une Pelle Hectrochoc par un forgeron niveau 179 minimum (1 Eau transmutée + 1 Planche à Pain + 1 Pyrute).`,
      `Retourner voir Surivitna [20,-27] pour lui donner l'Eau Sacrée, la Pelle Hectrochoc et son mode d'emploi.`,
      `Aller en [-14,2] voir si Meuh Sieurchance est bien rentré chez lui : « L'interroger au sujet des pensepillons ». Les pensepillons sont des larves près de la Vallée de la Morh'Kitu.`,
      `Voir Greu Nouille [-20,9] : « Demander la capturer d'un pensepillon de Solar ». Il monte la tour et ramène une Pensée perdue.`,
      `Voir Danathor [-36,-60] : « Monter la Pensée perdue ».`
    ],
    npcs: [
      { name: `Danathor`, role: `Donneur de quête`, place: `[-36,-60]` },
      { name: `Merlan l'Enchaîneur`, role: `Alchimiste de Bonta`, place: `[-29,-54]` },
      { name: `Mage Ax`, role: `Alchimiste d'Astrub`, place: `Atelier des alchimistes d'Astrub [3,-21]` },
      { name: `Grepin`, role: `Chasseur de dragodindes`, place: `[-18,8]` },
      { name: `Meuh Sieurchance`, role: `Enu amnésique, puis guéri`, place: `Pandala [20,-27] puis [-14,2]` },
      { name: `Surivitna`, role: `Soigneur de Meuh Sieurchance`, place: `Pandala [20,-27]` },
      { name: `Nibé Lulle`, role: `Transmute l'eau sacrée`, place: `Astrub [3,-21]` },
      { name: `Greu Nouille`, role: `Capture le pensepillon de Solar`, place: `[-20,9]` }
    ],
    fights: [],
    resources: [
      { qty: 1, name: `Planche à Pain`, note: `Pelle Hectrochoc` },
      { qty: 1, name: `Pyrute`, note: `Pelle Hectrochoc` },
      { qty: 1, name: `Eau transmutée`, note: `Eau sacrée transmutée avec de l'eau de lune par Nibé Lulle ; sert à la Pelle Hectrochoc` },
      { qty: 1, name: `Pelle Hectrochoc`, note: `Forgeron niveau 179 minimum : 1 Eau transmutée + 1 Planche à Pain + 1 Pyrute` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Prévoir un personnage Pandawa pour l'Eau Sacrée.`
    ],
    annex: [],
    nextNote: null
  },
  80: {
    steps: [
      `La quête démarre à la suite de la précédente auprès de Danathor [-36,-60] : trouver des Larmes de la déesse Sacrieur.`,
      `Au temple Sacrieur [-3,-4], interroger Chaki Triss : « Le questionner sur les Larmes de Sacrieur ». Une larme serait tombée au sud-ouest de Brâkmar sur des terres arides.`,
      `Aller en [-32,40] et parler à Pu Shan : la zone derrière lui est impraticable sans masque à zag à cause des gaz.`,
      `Aller à Pandala [24,-27] et demander à Zag Edratoum comment fabriquer un masque à zag (il donne la recette).`,
      `Faire fabriquer le masque par un tailleur niveau 180 minimum (voir ressources).`,
      `Retourner en [-32,40] avec le masque à zag dans l'inventaire et cliquer sur la case derrière le PNJ.`,
      `Suivre le chemin indiqué dans le labyrinthe (monstres agressifs sur certaines maps).`,
      `Arrivé dans la zone de verdure, se placer sur la dalle pour obtenir des Larmes de Sacrieur.`,
      `Rapporter les larmes à Danathor [-36,-60] : il faut revoir Maha Shoja.`,
      `Utiliser le portail du temple Huppermage [-4,-2].`,
      `Aller en [38,-20] : parler à Maha Shoja de la forge de l'Éclat de l'Aube (« Parler de la forger de l'Éclat de l'Aube »). Elle demande d'aller chercher des documents de Nileza sur l'îlot Estitch et donne 4 passes.`,
      `Venir avec trois amis (combat à quatre). Aller en [-36,-10], parler à Nikos Monote : « Demander un aller pour l'îlot Estitch ».`,
      `Fouiller en [-45,-68] et cliquer sur les fioles pour récupérer une fiole de l'îlot Estitch contenant une petite créature qui veut retrouver son maître.`,
      `Aller en [-47,-69] et cliquer sur le trèfle pour ouvrir la grille.`,
      `Face à Rob Mirbelec : « Commencer la forge ». Combat.`,
      `Après le combat, reparler à Rob Mirbelec : la forge a réussi, il demande de taire sa présence. Vous obtenez l'Éclat de l'Aube.`,
      `Donner l'Éclat de l'Aube à Danathor [-36,-60].`
    ],
    npcs: [
      { name: `Danathor`, role: `Donneur de quête`, place: `[-36,-60]` },
      { name: `Chaki Triss`, role: `Raconte la légende des Larmes de Sacrieur`, place: `Temple Sacrieur [-3,-4]` },
      { name: `Pu Shan`, role: `Garde l'entrée de la zone gazeuse`, place: `[-32,40]` },
      { name: `Zag Edratoum`, role: `Donne la recette du masque à zag`, place: `Pandala [24,-27]` },
      { name: `Maha Shoja`, role: `Huppermage`, place: `Île du rok [38,-20]` },
      { name: `Nikos Monote`, role: `Passeur vers l'îlot Estitch`, place: `[-36,-10]` },
      { name: `Rob Mirbelec`, role: `Forgeron grâce à son dofus primordial`, place: `Îlot Estitch, grille [-47,-69]` }
    ],
    fights: [
      { text: `Rob Mirbelec (forge). Sorts : Rituel de Tansmutation (la cible meurt dans 2 tours, signalée par une tête de mort, malus 50 % d'érosion 2 tours) ; Entrave Chimique (poison : 20 PV feu par PM utilisé, 1 tour) ; Périmètre de Sécurité (180 feu en croix de taille 2, vole 2 PM esquivables) ; Formule Instable (230 feu, malus 400 puissance ou 4 PO/PA/PM, 1 tour) ; Fuite du Cerveau (téléportation).`, mode: `groupe (4 maximum)` }
    ],
    resources: [
      { qty: 1, name: `Masque à Zag`, note: `Tailleur niveau 180 minimum ; peut s'acheter en HDV, il n'est pas perdu à la fin de la quête` },
      { qty: 2, name: `Pyrute`, note: `Masque à Zag` },
      { qty: 20, name: `Fibre de Chanvre`, note: `Masque à Zag` },
      { qty: 20, name: `Cuir de Bouftou Noir`, note: `Masque à Zag` },
      { qty: 1, name: `Caleçon Brun`, note: `Masque à Zag` },
      { qty: 2, name: `Volve de Fongeur`, note: `Masque à Zag` }
    ],
    dungeon: null,
    choices: [],
    tips: [
      `Le Masque à Zag est conservé après la quête : les joueurs l'ayant fini le revendent souvent à bas prix en HDV.`,
      `Il semblerait qu'il suffise désormais de parler à Pu Shan pour entrer dans le labyrinthe, sans cliquer sur la cellule derrière lui.`,
      `Pour obtenir les Larmes de Sacrieur, il semblerait qu'il faille désormais cliquer sur un élément dans l'eau plutôt que se placer sur la case indiquée.`,
      `En cas de défaite au combat, des passes peuvent être rachetées à Nikos Monote pour retourner sur l'îlot.`
    ],
    annex: [],
    nextNote: `Débloque aussi l'accès aux trois ordres de niveau 4 : [[Apprentissage : Champion Merveilleux]] (Ordre du Coeur Vaillant), [[Apprentissage : Assassin Suprême]] (Ordre de l'Oeil Attentif) et [[Apprentissage : Maître des Parchemins]] (Ordre de l'Esprit Salvateur).`
  }
};
