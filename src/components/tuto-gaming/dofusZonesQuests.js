// Fiches des quêtes et succès d'Astrub, du Royaume d'Amakna, de Sufokia, de Bonta et Brâkmar, de la Forêt Maléfique et de la Montagne des Koalaks.
export const ZONES_QUEST_DETAILS = {
 "les-touffes-des-heros": {
  "level": "Niveau 15 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 15"
  ],
  "launch": "Astrub, Cité d'Astrub [2,-19], auprès de Phite Pouque.",
  "reward": "10 378 XP, 252 kamas et 4 Plumes de Piou Rouge.",
  "plan": "Fabriquer une paire de ciseaux, collecter une touffe de cheveux sur chaque classe de joueur, puis tout rapporter à Phite Pouque.",
  "important": "Une seule touffe par classe est utile : en récolter plusieurs d'une même classe ne sert à rien. Les touffes vont dans l'inventaire de quête.",
  "steps": [
   "Parlez à Phite Pouque en [2,-19] et proposez de l'aider : il veut un échantillon de cheveux de chaque classe pour fabriquer des perruques.",
   "Allez à l'atelier des forgerons en [7,-16] et utilisez l'enclume pour fabriquer 1 Paire de ciseaux en fer (1 Huile de Sésame et 5 Fer).",
   "Placez les ciseaux, présents dans votre inventaire de quête, dans la barre d'accès rapide par glisser-déposer.",
   "Ciblez avec les ciseaux un joueur de chaque classe (Crâ, Ecaflip, Eliotrope, Eniripsa, Enutrof, Feca, Forgelance, Huppermage, Iop, Ouginak, Osamodas, Pandawa, Roublard, Sacrieur, Sadida, Sram, Steamer, Xélor, Zobal) pour obtenir sa touffe.",
   "Retournez voir Phite Pouque en [2,-19] pour lui remettre toutes les touffes et terminer la quête."
  ]
 },
 "lappel-de-la-cite-blanche": {
  "level": "Niveau 30 — Bonta",
  "prerequisites": [
   "Niveau recommandé : 30"
  ],
  "launch": "Bonta, Cœur immaculé, devant le zaap [-31,-56], auprès de la Capitaine Relcora.",
  "reward": "Aucune récompense indiquée dans la source.",
  "plan": "Un dialogue puis un unique combat en solo contre la Capitaine Relcora ; les neutres doivent en plus voir Amayiro.",
  "important": "Le dialogue dépend de votre alignement, mais le combat est identique. Si vous êtes neutre, la quête ne se termine pas avec Relcora : il faut encore parler à Amayiro.",
  "steps": [
   "Parlez à la Capitaine Relcora devant le zaap de Bonta en [-31,-56] : elle s'occupe du recrutement des recrues bontariennes.",
   "Selon votre alignement : Brâkmarien, montrez votre badge puis choisissez « Se tenir prêt à l'affronter » ; Bontarien, choisissez « Accepter avec un plaisir non dissimulé » ; neutre, choisissez « Demander comment rejoindre l'armée de Bonta ».",
   "Affrontez-la seule dans un même combat quel que soit l'alignement : elle utilise Puissance bontarienne (boost de 50 dommages poussée, 2 tours), Poussée bontarienne (frappe d'environ 400 air et repousse de 6 cases, en mêlée) et Embrochement bontarien (frappe d'environ 400 air et s'attire de 2 cases, en ligne de 2 à 3 PO).",
   "Après le combat, reparlez à la Capitaine Relcora pour terminer la quête.",
   "Si vous êtes neutre, allez ensuite voir Amayiro en [-32,-57] pour finir la quête."
  ]
 },
 "des-fleurs-epineuses": {
  "level": "Niveau 30 — Astrub / Montagne des Koalaks",
  "prerequisites": [
   "Niveau supérieur à 29",
   "Être Alchimiste de niveau 80 minimum",
   "Quête journalière"
  ],
  "launch": "Astrub, Cité d'Astrub [6,-21], auprès de Maskara.",
  "reward": "101 707 XP, 2 380 kamas et 1 Parchemin d'Alchimiste.",
  "plan": "Récolter 20 Orchidées Sauvages pour Maskara ; la quête peut être refaite chaque jour.",
  "important": "Les Orchidées Sauvages sont des objets de quête absents de l'HDV, et il faut être alchimiste niveau 80 pour récolter les plantes qui les donnent.",
  "steps": [
   "Parlez à Maskara à Astrub en [6,-21] et acceptez d'aider cette alchimiste (« Je suis prêt à aider une consoeur ! ») : elle veut des plantes de la Montagne des Koalaks.",
   "Rapportez-lui 20 Orchidées Sauvages. Chaque Orchidée Freyesque récoltée dans la zone du Territoire des Dragodindes Sauvages en donne une.",
   "Retournez voir Maskara en [6,-21] pour lui remettre les 20 orchidées et terminer la quête."
  ]
 },
 "ca-tombe-a-leau": {
  "level": "Niveau 15 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 15",
   "Quête précédente : [Les principes d'Archie m'aident](/dofus/quetes/les-principes-darchie-maident)"
  ],
  "launch": "Astrub, Cité d'Astrub [4,-19], auprès de la Conseillère Archie.",
  "reward": "10 378 XP, 252 kamas et 4 Plumes de Piou Jaune.",
  "plan": "Enquête à Astrub pour retrouver un faux notaire, avec un combat en solo contre un Crâ et deux Iops.",
  "important": "Le combat contre les gredins se fait seul. Continuez à discuter avec Kaulysse Himo à la fin pour obtenir la quête suivante.",
  "steps": [
   "Parlez à la Conseillère Archie en [4,-19] et suivez son conseil d'aller visiter l'étang d'Astrub.",
   "Rendez-vous en [2,-20] au bord du lac et parlez à Didier Jean, qui prétend que le lac lui appartient (« Discuter avec les mercenaires »).",
   "Sur la même map, parlez au Mercenaire agacé : trois individus affirment que le lac est leur propriété. Reparlez ensuite à Didier Jean, qui vous montre un acte de notaire.",
   "Retournez voir Archie en [4,-19] : elle ne connaît pas ce notaire et vous demande de lui amener les individus. Proposez alors à Didier Jean, en [2,-20], de la rencontrer.",
   "À la taverne en [6,-18], interrogez Tek Abir en décrivant Maître Larry Heux sans le nommer : ce faux notaire est en réalité le Duc de Sidimote, parti, mais son serviteur est encore là.",
   "Allez voir Camille Démouleur en [4,-17], importuné par des individus. Parlez au Gredin Crâ pour « S'interposer ».",
   "Combattez seul deux Iops et un Crâ : Tension (frappe d'environ 20 terre et 15 % d'érosion, 2 tours), Lame Divine (frappe d'environ 10 air et boost de 20 dommages, 4 tours) et Trait Magique (frappe d'environ 20 feu et vol de 2 PO, 1 tour).",
   "Reparlez à Camille Démouleur : il travaille pour le Duc, qui a traité une affaire importante avec les banquiers.",
   "Dans la banque en [4,-18], parlez à Al Etsop (« Poser des questions sur le Duc de Sidimote ») : le Duc l'a arnaqué avec les mines de sidimotes et le vrai duc est mort depuis longtemps. Delcour Vitt arrive et évoque une bibliothécaire arnaquée par un antiquaire.",
   "Allez voir Aisling en [7,-19] (« Discuter de l'escroquerie dont elle prétend être victime ») : les livres achetés sur une ancienne civilisation sont arrivés en miettes.",
   "Parlez à Rodrigue Olpa, envoyé par l'intendant d'Amakna pour retrouver l'ambassadeur Kiefer Rayro, autre identité de l'escroc, puis à Kaulysse Himo, qui a livré les livres et les a réceptionnés au zaap. La quête se termine et continuer la discussion avec Kaulysse Himo donne la quête suivante.",
   "Cette quête débloque : [Six pieds sous terre](/dofus/quetes/six-pieds-sous-terre).",
   "Cette quête compte pour le succès : [L'occasion fait le larron](/dofus/succes/loccasion-fait-le-larron)."
  ]
 },
 "combat-de-rue": {
  "level": "Niveau 20-40 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 20 à 40",
   "Quête précédente : [Bière qui roule n'amasse pas mousse](/dofus/quetes/biere-qui-roule-namasse-pas-mousse)"
  ],
  "launch": "Astrub, Cité d'Astrub [5,-19], auprès de Badufron, directement à la suite de la quête précédente.",
  "reward": "254 268 XP, 4 760 kamas et 4 Antennes de Vilinsekt.",
  "plan": "Accomplir quatre quêtes confiées par quatre habitants d'Astrub, puis faire son rapport à Badufron.",
  "important": "Les quatre quêtes peuvent être faites dans l'ordre de votre choix, mais toutes sont nécessaires avant de retourner voir Badufron.",
  "steps": [
   "Parlez à Badufron en [5,-19] : acquiescez, puis prenez la liste des personnes à aider.",
   "En [5,-17], parlez à Cindy Cah et faites la quête « Les as de la cambriole ».",
   "En [5,-22], parlez à Vaiguy et faites la quête « Déjeuner à la fourchette ».",
   "En [11,-24], parlez à Bart Cousti et faites la quête « Comme un pichon hors de l'eau ».",
   "En [2,-31], parlez à Jeffrey Baratourte et faites la quête « La coupe des vices ».",
   "Une fois les quatre quêtes terminées, retournez voir Badufron en [5,-19] pour le rapport : la quête se termine et débloque le succès Mercenaire d'acier.",
   "Cette quête compte pour le succès : [Mercenaire d'acier](/dofus/succes/mercenaire-dacier)."
  ]
 },
 "le-rebelle-de-la-foret": {
  "level": "Niveau 30 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 30",
   "Être Golémancien"
  ],
  "launch": "Astrub, Cité d'Astrub [4,-19], auprès de Paule Amploa.",
  "reward": "71 795 XP, 1 480 kamas et 1 Rune Cri.",
  "plan": "Retrouver Vangey, l'apprenti disparu d'Hel Munster, en suivant ses traces dans la forêt, avec un combat en solo contre 4 ruffians.",
  "important": "Le combat contre les Ruffians se fait seul, accompagné de Vangey qu'il faudra ensuite escorter jusqu'à Astrub.",
  "steps": [
   "Parlez à Paule Amploa en [4,-19] (« Demander du travail ») : l'apprenti Vangey, attendu à Astrub, a disparu près de la forêt. Proposez de partir à sa recherche.",
   "Voyez Badufron en [5,-19] pour savoir où des ruffians ont été vus.",
   "Allez en [-3,-15] et parlez à un Enfant insouciant : ils ont vu la personne partir vers le nord, vers Astrub.",
   "En [-2,-18], cliquez sur le livre sous la tente pour être téléporté sur une map secrète et parlez à Fée Brèze : Vangey a participé malgré lui à une partie de mulou-garou et le groupe est parti vers le camp des bandits manchots.",
   "En [-3,-22], cliquez sur la hache ensanglantée plantée dans une souche, puis suivez les traces vers le nord-est jusqu'en [-2,-24] et fouillez la charrette blanche.",
   "Vangey apparaît, explique avoir été enrôlé de force dans le jeu et être complice d'un meurtre. Proposez de le conduire à Astrub : des ruffians surgissent.",
   "Parlez à un Ruffian (« Choisir de leur couper les bourses et de rester en vie ») pour lancer le combat contre 4 Ruffians, seul avec Vangey. Leurs sorts mêlent boosts (dommages, critique, puissance, tacle), frappes de 50 à 70 neutre ou terre, poussée, retrait de 100 intelligence et état insoignable.",
   "Après le combat, escortez Vangey jusqu'à Astrub en [4,-19] : il accepte d'être puni pour sa participation au meurtre.",
   "Parlez à Paule Amploa (« Discuter des problèmes rencontrés par Vangey ») : elle plaidera auprès de Badufron pour de simples travaux d'intérêt général.",
   "Reparlez à Vangey : il vous en apprend un peu plus sur la forgemagie et vous conseille d'aller voir Hell Munster. La quête se termine et débloque le succès Pas le temps de chômer.",
   "Cette quête compte pour le succès : [Pas le temps de chômer](/dofus/succes/pas-le-temps-de-chomer)."
  ]
 },
 "linvasion-des-profanateurs-de-sepulture": {
  "level": "Niveau 40 — Cimetière d'Astrub",
  "prerequisites": [
   "Niveau recommandé : 40"
  ],
  "launch": "Astrub, Cimetière d'Astrub [-1,-13], auprès de Becky Gorr.",
  "reward": "127 134 XP, 2 380 kamas, 2 Étoffes de Ouassingue et 2 Cuirs de Gargrouille.",
  "plan": "Quatre combats réalisables en groupe : trois créatures en colère, puis le pilleur Selim Llenneb dans un caveau.",
  "important": "Le morceau d'étoffe déchirée trouvé sur la dernière tombe est l'indice qui permet de pister le profanateur avec le chien Finney.",
  "steps": [
   "Parlez à Becky Gorr en [-1,-13], qui assure l'ordre dans le cimetière : des créatures attaquent les touristes, ce qui n'est pas leur habitude. Acceptez de l'aider.",
   "En [-3,-12], parlez à la Gargrouille en colère pour la combattre (réalisable en groupe) : Rancune Totale (retire 100 % de résistance dans 3 éléments aléatoires), Souffle Gargouillesque (frappe de 5 feu en ligne de 4 cases et poison) et Gargouilli (frappe de 25 air et retrait de puissance). Cliquez ensuite sur la tombe pillée plus haut sur la map.",
   "En [-1,-14], parlez à la Garglyphe en colère et combattez-la : Dureté Ramollissante (boost de 20 % dans 3 éléments), Déterrage (frappe de 50 terre) et Gare aux Glyphes (glyphe de rayon 3 frappant air, eau, feu ou terre selon le rayon). Cliquez sur la tombe pillée.",
   "En [0,-13], parlez à la Ouassingue en colère et combattez-la (Serpillière : frappe de 40 eau). Sur la tombe pillée, vous trouvez cette fois une étoffe déchirée.",
   "Retournez voir Becky Gorr en [-1,-13] : elle vous demande de pister le profanateur avec son chien. Parlez à Finney pour qu'il vous suive.",
   "Parcourez les maps [0,-13], [0,-12] et [0,-11], puis en [1,-11] cliquez sur la grille fermée à gauche de la map.",
   "Retournez auprès de Becky Gorr en [-1,-13] pour lui parler du caveau suspect : elle vous demande de la retrouver en [1,-11], car elle possède les clefs de tous les caveaux.",
   "En [1,-11], parlez à Becky Gorr : elle entre dans le caveau mais la grille se referme derrière elle. Elle vous demande ses outils de crochetage.",
   "En [-2,-14], entrez dans la maison en bois et cliquez sur la caisse pour récupérer les outils, puis retournez en [1,-11] et parlez à Finney pour ouvrir le caveau.",
   "Entrez par la grille et parlez à Becky Gorr, assommée et ligotée. Les pilleurs reviennent : parlez à Selim Llenneb pour lancer le combat, en groupe, avec l'aide des trois créatures en colère vaincues plus tôt.",
   "Après le combat, reparlez à Selim Llenneb pour le neutraliser, puis à Becky Gorr qui vous remercie : la quête est terminée.",
   "Cette quête compte pour le succès : [Escapades et embuscades](/dofus/succes/escapades-et-embuscades)."
  ]
 },
 "le-guide-du-roublard": {
  "level": "Niveau 30 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 30"
  ],
  "launch": "Château d'Amakna [4,-6], auprès du Conseiller Yse Vewybad.",
  "reward": "43 077 XP et 888 kamas.",
  "plan": "Enquête de quelques étapes pour localiser le repaire des Roublards ; la quête suivante démarre automatiquement.",
  "important": "Le Temple Roublard est accessible directement par les portails en [5,-15] ou en [3,3].",
  "steps": [
   "Parlez au Conseiller Yse Vewybad en [4,-6] : acceptez la mission (« Je suis prêt à servir mon roi »), répondez « Oui » à sa question sur l'aide des roublards au démon Uk'Not'Allag, puis acceptez de surveiller les Roublards et leur chef.",
   "Rendez-vous en [-4,0] au Temple Sram et parlez à Rigal Main Crochue, Sram membre du clan des Roublards : il vous donne des indices sur leur repaire.",
   "Retournez voir Yse Vewybad en [4,-6] : ces indices lui permettent de situer le repaire.",
   "Allez en [10,16], devant le Temple Roublard, et visitez la map pour vérifier que c'est bien le repaire.",
   "Revenez voir Yse Vewybad en [4,-6] : il envoie un de ses hommes et vous demande de l'épauler.",
   "Retournez en [10,16] et parlez à Seth Zérauséro (« Oui, que dois-je faire ? ») pour terminer la quête ; la suivante se lance automatiquement.",
   "Cette quête débloque : [Crypte Honnie](/dofus/quetes/crypte-honnie).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "a-la-barbe-du-roi": {
  "level": "Niveau 80 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 80",
   "Quête précédente : [Trouble-fête](/dofus/quetes/trouble-fete)",
   "Intrusion chez les wabbits (bloque une étape)"
  ],
  "launch": "Château d'Amakna [7,-5], auprès de Vil Smisse, à la suite de la quête précédente.",
  "reward": "713 966 XP, 9 576 kamas et la transformation en Prince d'Wa (à volonté).",
  "plan": "Gagner l'île des Wabbits, vaincre l'émissaire du roi dans un combat en groupe, se faire passer pour lui pour obtenir la relique, puis la rapporter.",
  "important": "La traversée coûte 200 kamas. Pour avancer à l'étape sur l'île, la quête « Intrusion chez les wabbits » doit être terminée.",
  "steps": [
   "Parlez à Vil Smisse en [7,-5] : le mariage est annulé grâce à vous, mais la famille du prince comptait offrir une relique à Amakna. Acceptez cette dernière mission : il faut intercepter l'émissaire envoyé sur l'île des Wabbits et se faire passer pour lui.",
   "Allez au Port de Madrestam en [13,0] et parlez à la Capitaine Hébreuze (« Lui demander si ça boume ») : elle vous conduit sur l'île des Wabbits contre 200 kamas.",
   "Arrivé sur l'île, reparlez à la Capitaine Hébreuze : elle vous charge d'éliminer l'émissaire d'Amakna.",
   "En [25,-6], parlez à l'Envoyé du roi Allister, qui semble perdu, et attaquez-le. Le combat peut se faire en groupe : Attirement (attire en ligne), Virevolte (frappe d'environ 320 air au corps à corps et repousse de 4 cases), Laminage (frappe d'environ 300 terre au corps à corps) et Voltige (dommages subis ×115 % pour 1 tour).",
   "Retournez en [24,-4] et montrez à la Capitaine Hébreuze le Document signé par Allister : elle vous envoie contacter la famille du prince Wa.",
   "Sur la même map, présentez le document au Beau Papa d'Wa pour vous faire passer pour l'émissaire : il vous confie la Relique du Prince d'Wa.",
   "Reparlez à la Capitaine Hébreuze, qui vous demande de rapporter la relique à Vil Smisse.",
   "Retournez voir Vil Smisse en [7,-5] et remettez-lui la relique : il est déçu mais la rangera dans la salle des coffres des roublards. La quête et cette série se terminent.",
   "Pour vous transformer en Prince d'Wa quand vous voulez, rendez-vous au Temple Roublard en [10,16] et donnez 1000 kamas à Tommy Dhas dans la salle des coffres.",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "la-potion-de-leche-bottes": {
  "level": "Niveau 25 — Port de Madrestam",
  "prerequisites": [
   "Niveau recommandé : 25",
   "Quête précédente : [Les Dents de la Mère Verumacha](/dofus/quetes/les-dents-de-la-mere-verumacha)"
  ],
  "launch": "Port de Madrestam [9,-4], auprès de Squale Lerouge.",
  "reward": "100 053 XP, 2 210 kamas et 5 Yeux de Crabe.",
  "plan": "Rassembler les ingrédients d'une potion, puis la livrer de PNJ en PNJ jusqu'à trouver un acheteur.",
  "important": "Ramenez à Squale Lerouge 1 Laine du Chef de Guerre Bouftou, 6 Pétales de Rose Démoniaque, 30 Kralamoure et 10 Graines de Pavot. La quête débloque un prérequis pour [La belle ermite](/dofus/quetes/la-belle-ermite).",
  "steps": [
   "Parlez à Squale Lerouge en [9,-4], un contrebandier qui cherche de l'aide pour une potion (« J'adore porter des bottes bien brillantes »).",
   "Apportez-lui 1 Laine du Chef de Guerre Bouftou, 6 Pétales de Rose Démoniaque, 30 Kralamoure et 10 Graines de Pavot pour qu'il fabrique la potion de lèche-bottes.",
   "Livrez la potion à Monabella en [11,2] : elle refuse, estimant ne pas en avoir besoin pour plaire.",
   "Retournez voir Squale Lerouge en [9,-4] pour lui annoncer le refus de Monabella.",
   "Allez en [5,-4] proposer la potion à Haraquiri, qui accepte de l'acheter.",
   "Cette quête débloque : [La belle ermite](/dofus/quetes/la-belle-ermite).",
   "Cette quête compte pour le succès : [Léchage de bottes](/dofus/succes/lechage-de-bottes)."
  ]
 },
 "qui-nous-protege-du-protecteur-partie-1": {
  "level": "Niveau 180+ — Temple Sadida",
  "prerequisites": [
   "Niveau supérieur à 179",
   "Quêtes précédentes : [Cultures et turpitudes](/dofus/quetes/cultures-et-turpitudes), [Mort et renouveau](/dofus/quetes/mort-et-renouveau), [Un héritage tourmenté](/dofus/quetes/un-heritage-tourmente), [Le givre des révélations](/dofus/quetes/le-givre-des-revelations)",
   "[Dites-le avec des fleurs](/dofus/quetes/dites-le-avec-des-fleurs) (bloque une étape)",
   "[Pas de fumée sans feu](/dofus/quetes/pas-de-fumee-sans-feu) (bloque une étape)",
   "[Le travail c'est la santé](/dofus/quetes/le-travail-cest-la-sante) (non obligatoire)"
  ],
  "launch": "Temple Sadida [-1,9], auprès d'Epuop Tik, à la suite de la quête précédente.",
  "reward": "5 250 000 XP et 87 960 kamas.",
  "plan": "Récupérer les 11 Sigils des Protecteurs (chacun avec sa propre épreuve, dont trois donjons et plusieurs combats) ; le combat contre Silvosse est dans la partie 2.",
  "important": "Le livre de quêtes ne se met à jour qu'une fois chaque sigil obtenu. Les sigils peuvent se faire dans n'importe quel ordre, sauf Hécate qui doit être faite après Ulgrude. Gardez le Galet Lunaire dans l'inventaire au moment d'invoquer Maïmane.",
  "steps": [
   "Au Temple Sadida [-1,9], Epuop Tik confirme que le cavalier Corruption influence Silvosse et vous oriente vers Amine, maître du temple Xélor, pour contacter les Protecteurs. Procurez-vous un Galet Lunaire (achetable 15 Almaton à Xanamla au sanctuaire de l'Almanax en [-4,-24]).",
   "Au temple Xélor en [3,1], parlez à Amine : pour appeler un Protecteur, montez les escaliers de la première salle, prenez l'ascenseur de la seconde, puis lisez l'incantation du livre marqué d'une étoile, au centre de la pièce.",
   "Expliquez à Maïmane, qui apparaît, le problème de Silvosse et de Corruption. Les Dieux Sadida et Eniripsa seront des alliés, mais il faudra reforger le Ménologium avec les sigils des Protecteurs. Elle vous confie son sigil ; pour celui de Silvosse, passez par la doyenne de ses Gnauls.",
   "Sigil de Jiva : dans la tour des ordres de Bonta en [-34,-58], montez à l'étage puis à gauche jusqu'à la statue de Jiva et cliquez sur la boule de verre. Rapportez des Douleurs de Brûlâme (drop à 100 % dans la zone Caserne du Jour sans fin) : 100 si Brâkmarien, 50 si neutre, 25 si Bontarien, puis redonnez-les à Jiva.",
   "Sigil de Silvosse : en [-3,18], parlez à Gnaughra et demandez-lui son sigil. Elle vous confie des boutures à planter avec des écailles : battez seul (avec compagnon) le Gros champa marron en [1,21], rouge en [1,18], bleu en [1,13] et vert en [-3,13], pour obtenir 4 écailles.",
   "Plantez les 4 boutures en [-4,14] (près de l'arbre), [0,18] (près des gros champignons bleus), [-7,18] (sous les racines à droite) et [-4,22] (près des ronces sur la maison en ruine). Un combat contre 4 Malters peut se déclencher, il peut être abandonné. Parlez ensuite à la dernière Bouture pour obtenir le sigil.",
   "Sigil d'Ulgrude : sur l'île de Sakaï en [-55,-41], donnez 1000 kamas à l'Agent de la compagnie Asfog et Fils pour qu'il appelle Ulgrude avec son cor. Ulgrude cherche un orage échappé ; allez au village des Brigandins en [-19,-23] (échelle, cage-ascenseur puis tyrolienne) et parlez à Fedar Tifis en [-13,-20].",
   "Fabriquez une Fée de chasseur d'orage à l'établi pyrotechnique voisin (12 Poudres de Perlinpainpain, 2 Queues de Mantaze, 12 Capsules Explosives, 2 Fragments d'anomalie, 12 Poudres d'Artifice). Utilisez-la devant le transporteur frigostien de Sakaï, reparlez à Ulgrude pour qu'il absorbe l'orage, puis exposez-lui la situation : en montrant le sigil de Maïmane, il vous confie le sien.",
   "Sigil de Silouate : en [-27,-34], son Familier indique la zone où se trouve Silouate, qui change de place : rocheuses [-17,-49], landes [-11,-47], champs [-25,-41], pics [-14,-40], lac [-6,-37], massif [-9,-28]. Yova Etna en [-9,-40] donne des précisions. Silouate donne son sigil et 3 Liquides de réchauffement.",
   "Sigil de Rosal (après la quête « Dites-le avec des fleurs ») : sur Pandala en [23,-29], dans le jardin de l'atelier des alchimistes, dites à Wanakotoba que vous cherchez le Protecteur de maisial, puis parlez à la Rose de maisial (« Accepter temporairement un examen de conscience ») pour obtenir le sigil.",
   "Sigil de Sumens : à Enutrosor en [-5,-5], vainquez le Roi Nidas dans le donjon Palais du roi Nidas (clef du donjon nécessaire), puis parlez à Sumens avant de sortir (« l'argent n'a pas d'odeur »).",
   "Sigil d'Hécate : avant tout, fabriquez une Tapette à moskitos chez un forgeron niveau 180 minimum (1 Substrat de Forêt vierge, 6 Citrons, 31 Ailes de Moskito, 4 Tourmalines, 12 Goulobules rouges, 6 Fils de Néfileuse, 6 Résines, 2 Ardonites), et consommez une Enchanterelle (droppée dans la zone Orée enchantée après « Pas de fumée sans feu »). En [-3,19], parlez à Hécate, offrez-lui la tapette, équipez-la et combattez seul un Moskito maléfique : frappez-le avec la tapette pour annuler ses 99 % de résistance. Revenez ensuite lui montrer le sigil d'Ulgrude pour la convaincre.",
   "Sigil de Pouchecot : munissez-vous de la Clef de la Clairière du Chêne Mou (le trousseau ne marche pas). En [-14,-13], dites à Josette Taplane que vous cherchez Pouchecot et remettez-lui la clef. Dans la clairière, montrez le sigil de Maïmane puis racontez-lui la blague du pek sur le pont de Pandala (« Se lancer », « C'est l'histoire d'un pek… », « …qui est sur le pont de Pandala et qui regarde dans l'eau… »).",
   "Sigil de Raval : avec 500 Pépites en poche, entrez dans le donjon Bataille de l'Aurore Pourpre en [1,0] (zone du Cauchemar, clef nécessaire), allez à la salle 4 « Le Chant du Nécromant » et parlez à Raval le Terrible. Battez le boss L'Éternel Conflit, puis reparlez à Raval sans sortir : répondez que vous voulez limiter les effets de l'Eliocalypse à travers le temps, puis remettez-lui les 500 Pépites.",
   "Sigil de Brumaire (après « Le givre des révélations ») : en [-66,-47], Brumaire demande de récupérer la Griffe de Givre donnée à une Norde. Prenez 1 Dague de Will Killson (20 Kamas de glace à Mamie Rexpress en [-77,-45] après « Le travail c'est la santé », ou en HDV apparats). En [-76,-80], le Gardien du Destin vous ouvre la Caverne du Destin : dites à Clothurde que vous préfériez jouer avec la Griffe de Givre et proposez-lui « une lame aiguisée » en échange. Sortez et donnez la griffe à Brumaire.",
   "Sigil de Djaul : dans la tour des ordres de Brâkmar en [-22,33], montez tout en haut (escaliers, escaliers, gauche, droite, escaliers) et parlez à Djaul, qui vous confie une Pierre d'âme démoniaque. Équipez-la dans les consommables de combat et battez les Possédés de l'Atoll des Possédés : 100 Âmes de Possédé si Bontarien, 50 si neutre, 25 si Brâkmarien (25 aussi pour un Bontarien ayant fait « La fin... ou le commencement » avec l'avatar de Djaul).",
   "Rapportez les âmes à Djaul, qui veut un témoin : vainquez Solar dans son donjon Tour de Solar en [-31,15], puis parlez à Djaul avant de sortir et écoutez Solar. Reparlez à Djaul pour obtenir son sigil.",
   "Une fois les 11 sigils réunis, la quête continue dans la partie 2 (reforge du Ménologium, combat contre Silvosse).",
   "Cette quête débloque : [Qui nous protège du Protecteur ? (partie 2)](/dofus/quetes/qui-nous-protege-du-protecteur-partie-2).",
   "Cette quête compte pour le succès : [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "prise-de-notes": {
  "level": "Niveau 200 — Salles des Embruns",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête précédente : [Relevez les niveaux](/dofus/quetes/relevez-les-niveaux)"
  ],
  "launch": "Salles des Embruns [21,18!], auprès de Théo Dolith.",
  "reward": "5 250 000 XP, 87 960 kamas, 5 Sangs de Harpo et 5 Barbes de Merkator.",
  "plan": "Parcourir les 5 premières salles du donjon Aquadôme du Merkator pour ramasser des notes, puis les rapporter à Théo et Pam Chollion.",
  "important": "Inutile de tuer Merkator : il suffit d'atteindre et de visiter les 5 premières salles en cliquant sur l'objet de chacune.",
  "steps": [
   "Parlez à Théo Dolith en [21,18!], qui vous remercie pour vos relevés et vous demande si vous comptez visiter l'Aquadôme.",
   "Théo veut les prises de notes de Merkator cachées dans chacune des 5 salles du donjon Aquadôme du Merkator. Visitez les salles et cliquez sur l'objet concerné dans chacune.",
   "Rapportez toutes les notes à Théo Dolith en [21,18!] : il vous confie un rapport à remettre à Pam Chollion.",
   "Allez voir Pam Chollion en [22,19] pour lui donner le rapport et terminer la quête.",
   "Cette quête compte pour le succès : [Test d'étanchéité](/dofus/succes/test-detancheite)."
  ]
 },
 "une-porte-vers-le-passe": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête précédente : [La clef de l'énigme](/dofus/quetes/la-clef-de-lenigme)"
  ],
  "launch": "Sufokia [25,28], auprès de Prosper Meraimée.",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Tentacules de N'Yalg.",
  "plan": "Deux combats réalisables en groupe dans le sanctuaire de Leanor : le Gardien de Leanor, puis l'Annihilateur de volonté.",
  "important": "Pour le second combat, les autres joueurs du groupe doivent aussi parler à l'Annihilateur de volonté (contempler la machine) sans lancer le combat, afin que leur quête se mette à jour. Utilisez le Casque isolant donné par Deks.",
  "steps": [
   "Parlez à Prosper Meraimée en [25,28] pour chercher où utiliser la clef.",
   "Traversez les dalles et cliquez sur le trou dans le mur. Dans la nouvelle salle, cliquez sur les documents au centre de la map.",
   "Combattez le Gardien de Leanor (réalisable en groupe) : Appel du Gardien (portée d'environ 8 PO, poison eau de 51 à 70 dommages dans 3 tours), Appel du Gardien (attire en ligne au corps à corps) et Vol du Gardien (vol de 500 PV neutre au corps à corps).",
   "À la fin, Meno apparaît et veut vous enfermer avec ses cristaux. Utilisez le Casque isolant de Deks et parlez à l'Annihilateur de volonté pour le combattre (en groupe).",
   "L'Annihilateur utilise Choc crystallin (frappe de 350 neutre et retrait de 3 PO), Esprit ralenti (retire 2 PA et 3 PM, esquivable) et Pichenette de Stasis (frappe de 230 neutre au corps à corps et repousse de 2 cases).",
   "Après le combat, cliquez sur le gros globe métallique, puis parlez à Prosper Meraimée, qui découvre la première machine à vapeur.",
   "Retournez voir Jelus Vern en [26,22] pour lui raconter ce qui s'est passé dans le sanctuaire de Leanor : Meno doit en savoir long sur l'ancienne civilisation précédant l'arrivée des gens de la mer à Sufokia. La quête se termine et débloque le succès La mer en héritage.",
   "Cette quête compte pour le succès : [La mer en héritage](/dofus/succes/la-mer-en-heritage)."
  ]
 },
 "laffaire-pollie-perkine": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête précédente : [Celle qui glougloutait dans les ténèbres](/dofus/quetes/celle-qui-glougloutait-dans-les-tenebres)"
  ],
  "launch": "Palais de Sufokia [23,24].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Tentacules de N'Yalg.",
  "plan": "Interroger plusieurs PNJ de Sufokia sur la disparition de Pollie, puis affronter un adepte avec Skaille avant d'être arrêté par la garde.",
  "important": "Un seul combat, en compagnie de Skaille ; d'autres joueurs peuvent vous aider. La statuette en votre possession sert de piste vers les serviteurs de l'indicible.",
  "steps": [
   "Skaille va fouiller la maison de Pollie pendant que vous interrogez les dernières personnes qu'elle a vues. Rendez-vous sur le chantier de fouilles en [22,19] et demandez à Pam Chollion si elle a vu Pollie : elle lui a montré une statuette identique à la vôtre.",
   "Une map plus bas, parlez à Vasca Degamo et insistez : Pollie lui a demandé s'il comptait fouiller R'lyugluglu.",
   "À la taverne du Ripate en [12,24], achetez une Bière du Ripate (5 kamas), interrogez le Tavernier sur Pollie, puis buvez la bière avec lui : il vous apprend que Pollie entendait des voix.",
   "Parlez à Aloin Bambard, dans la taverne : il regrette que la parution de son article soit retardée par la disparition de Pollie.",
   "Retrouvez Skaille en [11,25] et résumez ce que vous avez appris : il n'a rien trouvé chez Pollie, mais votre statuette pourrait être liée aux serviteurs de l'indicible.",
   "Allez voir Jelus Vern en [26,22] pour l'interroger sur ce culte : il sait très peu de choses sur le culte de Koutoulou. Retournez ensuite raconter cela à Skaille en [11,25].",
   "Vous subissez une attaque : combat avec Skaille contre un adepte. Ses sorts incluent Pied de l'adepte (frappe de 280 eau avec vol de vie, retrait de 1 PM et fuite), Vapor de l'adepte (frappe de 300 feu), Bulle des abysses (frappe de 280 eau et retrait de 2 PO) et Flétrissement abominable (frappe de 300 air et retrait de 1 PA). Vous obtenez des Bandelettes humides.",
   "Parlez à votre agresseur : il annonce que le rituel aura bien lieu. Reparlez de ce rituel à Skaille, qui pense que Pollie a été enlevée par ces fanatiques et vous envoie vous renseigner sur les astres auprès du Mage Hellan.",
   "Allez voir le Mage Hellan en [13,25] : des gardes arrivent. Parlez au Sergent de la garde sufokienne, qui vous arrête car Pollie vous a désigné comme responsable de son enlèvement.",
   "Suivez le sergent en prison et parlez à Skaille, étonné de vous voir en cellule. La quête se termine et débloque la suivante.",
   "Cette quête débloque : [Trop Pollie pour être honnête](/dofus/quetes/trop-pollie-pour-etre-honnete).",
   "Cette quête compte pour le succès : [L'appel de Koutoulou](/dofus/succes/lappel-de-koutoulou)."
  ]
 },
 "fhtagn": {
  "level": "Niveau 180+ — Abîme de R'lyugluglu",
  "prerequisites": [
   "Niveau supérieur à 179",
   "Posséder au moins 1 Statuette de Snedon (nécessaire pour accéder à la zone)"
  ],
  "launch": "Abîme de R'lyugluglu [27,34], auprès du Klûtiste pacifique.",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Flûtes de Klûtiste.",
  "plan": "Neuf tâches se ramenant à trois objectifs répétés trois fois (visiter des maps, cliquer sur des ossements, dropper des P'Koutoulou), dans l'ordre de votre choix.",
  "important": "Les P'Koutoulou ne se dropent que sur le monstre Klûtiste, à 30 % de base : prévois de la prospection. Chacun ne tombe que sur une map précise.",
  "steps": [
   "Parlez au Klûtiste pacifique en [27,34] (« Saluer le klûtiste »), puis acceptez de l'aider (« Accepter sans vraiment comprendre »). Vous recevez une liste de 9 tâches qui se regroupent en 3 objectifs.",
   "Bloubloup R'lyugluglu : visitez les maps [26,33], [25,34] et [27,34] ; il suffit d'y passer.",
   "Plogplob : interagissez avec l'ossement de poisson à droite du gros fossile en [27,32], l'os à côté du poisson squelettique en [25,32] et l'ossement de poisson au centre en [27,33].",
   "Cloolooth P'Koutoulou : droppez trois P'Koutoulou différents sur le Klûtiste — Ch'ton uniquement en [26,32], Zothoth uniquement en [25,33] et Glaakiph uniquement en [26,34]. Les quêtes « L'odeur devant le seuil » ou « Aux grands mots les grands remèdes » peuvent être lancées avant pour combiner les drops.",
   "Retournez voir le Klûtiste pacifique en [27,34] (« Donner au klûtiste ce que vous avez trouvé ») pour terminer la quête.",
   "Cette quête compte pour le succès : [Vous ne descendrez pas plus bas](/dofus/succes/vous-ne-descendrez-pas-plus-bas)."
  ]
 },
 "lodeur-devant-le-seuil": {
  "level": "Niveau 200 — Plateau de R'lyugluglu",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Avoir au moins un métier niveau 200"
  ],
  "launch": "Plateau de R'lyugluglu [26,26!], auprès d'Umra Tawil.",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Yeux de Shokkoth.",
  "plan": "Récupérer la Clef d'Argent et l'Anneau de Pierres (combat en solo contre Misqua), fabriquer les objets de l'incantation et rapporter 8 Tentacules Agités à Umra.",
  "important": "Les Tentacules Agités se dropent automatiquement sur les monstres du Plateau de R'lyugluglu ; lancer avant la quête « De mal en impie » permet de dropper pendant le donjon.",
  "steps": [
   "Parlez à Umra Tawil en [26,26!] : cette Xélor prépare une incantation sur l'espace-temps et connaît la recette mais pas la formule. Elle propose que vous réunissiez les ingrédients pendant qu'elle cherche la formule.",
   "Allez voir le Mage Hellan en [13,25] et parlez de la Clef d'Argent : il vous la confie.",
   "Allez chercher l'Anneau de Pierres en [26,28!] : parlez à Misqua, qui le porte, puis tentez de le lui voler pour déclencher un combat en solo (Ronce Aquatique d'environ 250, Sacrifice Shushuesque d'environ 450, Enfouissement qui le rend indéplaçable, Expulsion Miasmatique qui invoque un Miasme Polarisateur et pose un glyphe).",
   "À la fin du combat, vous obtenez l'Anneau de Pierres ; reparlez à Misqua pour lui donner le coup de grâce.",
   "Retournez auprès d'Umra Tawil en [26,26] et montrez-lui la clef et l'anneau.",
   "À l'atelier, fabriquez un globe et de la chair avec : 1 Tentacule de Grofond, 1 Encre de Poulpée, 1 Pince de Crabe Yoloniste, 1 Bave de Mol Usk, 1 Trident de Tryde, 1 Lanterne de Tourthon, 1 Écaille de Gambaf, 1 Œil de Shokkoth, 3 Patelles, 3 Bois d'Aquajou, 3 Viandes Goûtues, 3 Quisnoa, 3 Écumes de mer et 3 Salikrones.",
   "Récupérez aussi 8 Tentacules Agités sur les monstres du Plateau de R'lyugluglu.",
   "Donnez les globes, les tentacules et la chair à Umra : elle n'a toujours pas trouvé la page de formules. La quête se termine et débloque la suivante.",
   "Cette quête débloque : [Aux grands mots les grands remèdes](/dofus/quetes/aux-grands-mots-les-grands-remedes).",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "voleurs-en-serie": {
  "level": "Niveau 50 — Baie de Sufokia",
  "prerequisites": [
   "Niveau recommandé : 50"
  ],
  "launch": "Baie de Sufokia [15,22], auprès d'Edgar Davou.",
  "reward": "203 765 XP, 3 480 kamas et 3 Sceaux Royaux Contrefaits.",
  "plan": "Combattre des Bandits du clan des roublards dans le Territoire des Bandits pour récupérer les objets volés, puis les rendre à Edgar.",
  "important": "Plusieurs combats seront nécessaires : chaque objet se drope à environ 10 à 14 % de base.",
  "steps": [
   "Parlez à Edgar Davou en [15,22] pour lui demander votre chemin : il vous explique que de nombreux vols ont eu lieu et que les coupables seraient les bandits du clan des roublards.",
   "Combattez des Bandits du clan des roublards dans la zone Territoire des Bandits pour récupérer tous les objets volés (10 à 14 % de drop de base).",
   "Retournez voir Edgar Davou en [15,22] pour lui rendre les objets. La quête se termine et débloque la suivante.",
   "Cette quête débloque : [Distribution de pains zizanesques](/dofus/quetes/distribution-de-pains-zizanesques).",
   "Cette quête compte pour le succès : [Sufokons ensemble](/dofus/succes/sufokons-ensemble)."
  ]
 },
 "fait-comme-un-rat": {
  "level": "Niveau 110 — Brâkmar",
  "prerequisites": [
   "Niveau recommandé : 110"
  ],
  "launch": "Brâkmar, La Marmite [-23,37], auprès de Dexter Minateur.",
  "reward": "2 597 190 XP, 28 560 kamas et 3 Pistules de Rat Sio.",
  "plan": "Vérifier les pièges des égouts (combats en groupe), retrouver l'assistant Stanis Ast dans le donjon Sousouricière du Rat Noir, puis l'échanger contre une Milicienne battue en solo.",
  "important": "N'oubliez pas de parler à Stanis Ast dans la salle 3 du donjon, puis de terminer le donjon en battant le Rat Noir avant de lui parler.",
  "steps": [
   "Parlez à Dexter Minateur en [-23,37] (« En savoir plus ») : ce dératiseur engagé par Oto Mustam vous demande de vérifier les pièges qu'il a posés dans les égouts.",
   "Entrez dans les égouts par l'entrée est en [-21,36] et vérifiez les pièges : en [-21,36], cliquez sur les deux tapettes (celle du haut, avec le squelette, lance un combat en groupe contre 4 Sousouris démineuses) ; en [-22,36], le piège où un Brâkmarien est tombé ; en [-22,37], le piège en haut à droite (combat contre 4 Sousouris démineuses) ; en [-23,38], la tapette de droite avec un autre Brâkmarien ; en [-28,37!], les 2 pièges devant le donjon (celle du centre avec son appât lance un combat contre 4 Sousouris démineuses).",
   "Combat contre 4 Sousouris démineuses (en groupe) : Sousouboost (boost de 1 PM et 50 agilité/force), Sousousaut (frappe de 200 air avec vol de vie), Sousoufrappe (frappe de 150 terre en mêlée et 5 % d'érosion) et Sousoupiège (piège de 1 case frappant 100 air puis 100 terre, jusqu'à 5 PO).",
   "Retournez voir Dexter Minateur en [-23,37] : il soupçonne son assistant Stanis Ast, disparu, d'avoir trafiqué les pièges pour le discréditer.",
   "Retournez dans les égouts et allez en [-24,38!] pour interroger Norat Go : elle a vu un Brâkmarien emmené par le Rat Noir dans la Sousouricière.",
   "Entrez dans le donjon Sousouricière du Rat Noir en [-28,37!] et allez jusqu'à la salle 3 : parlez à Stanis Ast, enfermé, qui jure que les rats sont responsables du sabotage.",
   "Terminez le donjon et battez le Rat Noir, puis parlez-lui (« Lui parler de Stanis et demander sa libération ») : il a capturé Stanis pour défendre les rats, et accepte de le libérer en échange d'un Brâkmarien de remplacement pour jouer avec lui.",
   "En [-28,33], proposez à la Milicienne déprimée de divertir le Rat Noir : elle accepte mais exige un duel d'échauffement, en solo. Ses sorts : Férocité brâkmarienne (dommages finaux +15 %, dès le tour 3 puis tous les 3 tours), Assaut brâkmarien (frappe de 250 terre et vol de 100 force, en mêlée) et Lancé d'élite (frappe de 150 air et 10 % critique, de 2 à 6 PO).",
   "Après le combat, la milicienne vous suit. Retournez devant le donjon en [-29,35], parlez à Rat Pido (« Se rendre auprès du Rat Noir en compagnie de la brâkmarienne »), puis reparlez au Rat Noir (« Lui présenter la brâkmarienne ») pour l'échanger contre Stanis.",
   "Retournez voir Dexter Minateur en [-23,37] pour lui résumer la situation et innocenter son assistant : il promet de protéger les Brâkmariens de ses propres pièges. La quête se termine.",
   "Cette quête compte pour le succès : [Frères ennemis](/dofus/succes/freres-ennemis)."
  ]
 },
 "course-polaire": {
  "level": "Niveau 65 — Montagne des Koalaks",
  "prerequisites": [
   "Niveau recommandé : 65",
   "Quête journalière"
  ],
  "launch": "Montagne des Koalaks, Village des Eleveurs [-15,-1], auprès de Koka Dekolak.",
  "reward": "579 646 XP, 11 010 kamas, 10 Potions de Soin, 5 Potions de Rappel, 10 Potions Ghetto Raide, 5 Parmentiers à l'Oignon et 2 Pommes.",
  "plan": "Rapporter à Koka Dekolak une liste de ressources de dragodindes, dont des ailes parfaites obtenues en combattant les dragodindes sauvages.",
  "important": "Les Ailes parfaites sont des objets de quête : elles ne tombent qu'avec la quête active, à 15 % de base sur les Dragodindes Rousses Sauvages et Amandes Sauvages. Pensez à équiper de la prospection.",
  "steps": [
   "Parlez à Koka Dekolak dans le Village des Eleveurs en [-15,-1] pour lancer la quête.",
   "Rassemblez : 5 Queues de Dragodinde Sauvage, 5 Pics de Dragodinde et 10 Dents de Dragodinde. Ces trois ressources se dropent même sans la quête active sur les dragodindes rousses et amandes.",
   "Rassemblez aussi 3 Ailes parfaites de dragodinde rousse sauvage et 3 Ailes parfaites de dragodinde (objets de quête) en combattant les Dragodindes Rousses Sauvages et Amandes Sauvages avec la quête activée.",
   "Rapportez toutes les ressources à Koka Dekolak pour terminer la quête ; elle peut être refaite chaque jour.",
   "Cette quête compte pour le succès : [Convoyeur de fond en comble](/dofus/succes/convoyeur-de-fond-en-comble)."
  ]
 },
 "bucher-cest-votre-metier": {
  "level": "Niveau 20 minimum, bûcheron niveau 40 — Sufokia",
  "prerequisites": [
   "Niveau supérieur à 19",
   "Être bûcheron niveau 40 minimum",
   "Quête journalière"
  ],
  "launch": "Vasca Degamo — Fouilles sufokiennes [21,14] (accès par l'entrée en [22,22])",
  "reward": "20 009 XP ; 552 kamas ; 1 x Parchemin de Bûcheron",
  "plan": "Quête journalière en 3 étapes : lancer la quête, couper 15 Bois Sec de Noyer puis les rapporter à Vasca Degamo.",
  "important": "Le Bois Sec de Noyer est une ressource de quête introuvable en hôtel de vente : il ne tombe qu'en coupant des noyers en Forêt d'Amakna ou dans la Péninsule des gelées, et pas ailleurs.",
  "steps": [
   "Parle à Vasca Degamo en [21,14] (accès par l'entrée en [22,22]), sur le chemin de la base Abyssale de Sufokia, et réponds que tu es bûcheron.",
   "Accepte d'aller couper du Bois Sec de Noyer pour lui.",
   "Récolte 15 Bois Sec de Noyer : il s'obtient automatiquement à chaque noyer coupé, uniquement en Forêt d'Amakna ou dans la Péninsule des gelées.",
   "Rapporte les 15 Bois Sec de Noyer à Vasca Degamo en [21,14] pour terminer la quête.",
   "La quête peut être refaite une fois par jour ; elle existe aussi pour les autres métiers de récolte (Cueillir, Chasser, Piocher, Faucher et Pêcher, c'est votre métier)."
  ]
 },
 "pietine-titine": {
  "level": "Niveau 60 minimum — Brâkmar",
  "prerequisites": [
   "Niveau supérieur à 59",
   "Être Brâkmarien"
  ],
  "launch": "Piétinor le bourrin — Brâkmar [-25,33]",
  "reward": "244 036 XP ; 4 780 kamas ; 5 x Parchemin d'Éleveur",
  "plan": "Quête journalière très courte : fournir une Dragodinde Rousse à Piétinor le bourrin.",
  "important": "Tu peux acheter la Dragodinde Rousse en hôtel de vente ou la capturer toi-même avec un filet de capture universel, utilisable dès le niveau 1 d'éleveur.",
  "steps": [
   "Parle à Piétinor le bourrin en [-25,33] à Brâkmar : il cherche des dragodindes pour charger l'armée bontarienne. Promets-lui de lui fournir l'animal voulu.",
   "Procure-toi 1 Dragodinde Rousse, soit en l'achetant en hôtel de vente ou à un autre joueur, soit en la capturant.",
   "Pour capturer, fabrique un Filet de capture universel dans un atelier d'éleveur (10 Bois de Frêne et 10 Fer) et équipe-le dans tes consommables de combat pour obtenir le sort Apprivoisement de monture. Le Filet à Dragodinde renforcé demande d'être éleveur niveau 150 ou plus.",
   "Va au Territoire des dragodindes sauvages, combats une dragodinde rousse et lance Apprivoisement de monture sur elle pour lui donner l'état de capture. Termine le combat : la Dragodinde Rousse arrive directement dans ton inventaire.",
   "Retourne voir Piétinor le bourrin en [-25,33] et donne-lui la dragodinde pour terminer la quête, à refaire chaque jour."
  ]
 },
 "le-cimetiere-primitif": {
  "level": "Niveau 85 — Montagne des Koalaks",
  "prerequisites": [
   "Niveau recommandé 85"
  ],
  "launch": "Warko Linch — Forêt de Kaliptus [-11,12]",
  "reward": "649 976 XP ; 1 x Potion primitive (rend 9 000 points d'énergie)",
  "plan": "Quête courte : rapporter 5 Fleur de Kaliptus à Warko Linch, mourir volontairement pour atteindre le cimetière primitif, puis ressusciter au Phénix.",
  "important": "Pour entrer dans le cimetière primitif, il faut mourir : c'est Warko Linch qui s'en charge, une fois les fleurs remises.",
  "steps": [
   "Parle à Warko Linch en [-11,12] dans la Forêt de Kaliptus : il t'explique que l'on n'accède au cimetière primitif qu'en mourant, et qu'il peut t'aider contre 5 Fleur de Kaliptus.",
   "Récupère 5 Fleur de Kaliptus, qui tombent sur tous les Koalaks des environs, et remets-les à Warko Linch.",
   "Warko Linch t'utilise comme cobaye : tu succombes et te retrouves dans le cimetière primitif.",
   "Rejoins le Phénix le plus proche pour ressusciter : la quête se termine et tu reçois une Potion primitive."
  ]
 },
 "six-pieds-sous-terre": {
  "level": "Niveau 20 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 20",
   "Quête précédente : [Ça tombe à l'eau](/dofus/quetes/ca-tombe-a-leau)"
  ],
  "launch": "Kaulysse Himo — Cité d'Astrub [7,-19], à la suite de la quête précédente",
  "reward": "17 199 XP ; 390 kamas ; 1 x Oeil d'Arakmuté ; 1 x Poils d'Arakne Malade ; 1 x Intestin d'Araknosé ; 1 x Bec du Tofu",
  "plan": "Enquête en plusieurs étapes à Astrub, avec un combat en solo aux côtés de trois Enutrofs dans les souterrains.",
  "important": "Pendant le combat, si l'une des trois Enutrofs meurt, le combat est perdu : protège-les.",
  "steps": [
   "Parle à Kaulysse Himo en [7,-19] : il a récupéré le colis de livres au zaap et remis l'argent à l'antiquaire à cet endroit.",
   "Va au zaap en [5,-18] et interroge l'Aventurière expérimentée, qui a revu l'antiquaire avec des Enutrofs.",
   "Rends-toi en [1,-17] chez Gasdaure, responsable des disciples d'Enutrof, et demande si un groupe de touristes est passé avec une guide : ils sont entrés dans les souterrains et seul le guide en est ressorti.",
   "Entre à ton tour dans les souterrains et parle à Marie-Denise, qui joue à cache-cache avec leur guide : un groupe de rats vous attaque.",
   "Combat en solo avec les trois Enutrofs contre les rats (Roblochon ancestral, Trou d'Emmental, Lancer de Lance, Coup de dents, Mordillage) ; si l'une des Enutrofs meurt, c'est perdu.",
   "Après le combat, parle à Joséphine, qui veut remonter à la surface. Sors des souterrains en [1,-17] et reparle-lui : elle a rencontré le guide chez Kerubim Crépin.",
   "Va voir Kerubim Crépin en [3,-17] et décris-lui l'homme qui a guidé les trois touristes : il le connaît sous un autre nom et pense avoir été arnaqué lui aussi.",
   "La quête se termine ; en continuant la discussion avec Kerubim Crépin, tu obtiens la quête suivante.",
   "Cette quête débloque : [Tel est pris qui croyait prendre](/dofus/quetes/tel-est-pris-qui-croyait-prendre).",
   "Cette quête compte pour le succès : [L'occasion fait le larron](/dofus/succes/loccasion-fait-le-larron)."
  ]
 },
 "comme-un-pichon-hors-de-leau": {
  "level": "Niveau 20 — Calanques d'Astrub",
  "prerequisites": [
   "Niveau recommandé : 20",
   "Quête : [Combat de rue](/dofus/quetes/combat-de-rue) lancée"
  ],
  "launch": "Bart Cousti — Calanques d'Astrub [11,-24]",
  "reward": "34 398 XP ; 780 kamas ; 1 x Clef du Château Ensablé",
  "plan": "Quête en 2 étapes : vaincre 3 pichons de chaque couleur dans les Calanques d'Astrub, puis en faire le rapport à Bart Cousti.",
  "important": "Tous les pichons se trouvent sur l'ensemble de la zone des Calanques d'Astrub.",
  "steps": [
   "Parle à Bart Cousti en [11,-24] : il veut que tu régules la prolifération des pichons sur la plage. Accepte de les massacrer.",
   "Bats 3 Pichon Blanc, 3 Pichon Bleu, 3 Pichon Orange et 3 Pichon Vert dans les Calanques d'Astrub.",
   "Retourne voir Bart Cousti en [11,-24] : il déplace les cadavres pour dissuader les autres pichons et te remet la Clef du Château Ensablé.",
   "La quête se termine et débloque une étape de la quête Combat de rue.",
   "Cette quête débloque : [Combat de rue](/dofus/quetes/combat-de-rue).",
   "Cette quête compte pour le succès : [Mercenaire d'acier](/dofus/succes/mercenaire-dacier)."
  ]
 },
 "chacha-blues": {
  "level": "Niveau 15 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 15"
  ],
  "launch": "Soki — Cité d'Astrub [7,-20]",
  "reward": "10 378 XP ; 252 kamas ; 4 x Plume de Piou Rose",
  "plan": "Quête en plusieurs étapes à Astrub : nourrir le chacha, lui faire visiter quatre lieux, puis battre une Sousouris dans une cave (1 combat, possible en groupe).",
  "important": "Il te faut un Lailait (en taverne en [6,-18], 4 kamas) et un Goujon (en hôtel de vente ou en pêche) avant de retourner voir Soki.",
  "steps": [
   "Parle à Soki en [7,-20] et caresse le chacha : il a l'air triste. Pense qu'il a faim ou soif et décide d'y remédier avec un goujon et du lailait.",
   "Achète le Lailait à la taverne en [6,-18] pour 4 kamas et procure-toi un Goujon en hôtel de vente ou en le pêchant.",
   "Retourne voir Soki en [7,-20] et donne le lailait et le goujon au chacha : cela ne le rend pas plus heureux.",
   "Emmène le chacha en promenade : place du temple des Douze en [6,-19], hôtel de vente des consommables en [3,-19], devant la boutique de Kerubim en [3,-17], puis hôtel de vente des équipements en [6,-17].",
   "Ramène Soki en [7,-20] : le chacha est toujours déprimé, car il veut séduire la chachatte rose mais doit se montrer vaillant.",
   "Descends en [7,-19], entre dans la maison à gauche puis descends à la cave. Parle à l'une des Sousouris pour l'attaquer et gagne le combat, qui peut se faire à plusieurs.",
   "Ramène la Sousouris à Soki en [7,-20] et donne-la au chacha pour qu'il puisse séduire la chachatte rose. La quête est terminée.",
   "Cette quête compte pour le succès : [L'habitat urbain](/dofus/succes/lhabitat-urbain)."
  ]
 },
 "le-repos-est-dans-le-champ": {
  "level": "Niveau 40 — Cimetière d'Astrub",
  "prerequisites": [
   "Niveau recommandé : 40"
  ],
  "launch": "Nistracolamus — Cimetière d'Astrub [2,-14]",
  "reward": "63 567 XP ; 1 190 kamas ; 2 x Cuir de Ouassingue ; 2 x Dent de Garglyphe",
  "plan": "Rassembler des ingrédients pour fabriquer de l'eau bénite, exorciser trois esprits du cimetière d'Astrub dont un lors d'un combat (possible en groupe), puis prévenir Nistracolamus.",
  "important": "Le troisième esprit, Klaüs Kobah, est un combat contre lui et 5 Chafers, à faire une fois l'eau bénite reçue ; le combat peut se faire à plusieurs.",
  "steps": [
   "Parle à Nistracolamus en [2,-14] et propose-lui ton aide : l'arrivée des Trépamorts a réveillé des esprits. Demande s'il est possible de les dissiper ; il faut les faire apparaître avec de l'eau bénite puis les apaiser.",
   "Rapporte-lui 3 Poudre de Perlinpainpain, 3 Ortie, 3 Sauge, 3 Trèfle à 5 feuilles et 3 Eau Potable.",
   "Donne-lui les ingrédients en [2,-14] : il fabrique l'eau bénite et l'encens.",
   "Va en [0,-14], double-clique sur l'Eau bénite de Nistracolamus dans ton inventaire de quête, puis parle à Judas Narschi pour l'asperger d'encens et le faire disparaître.",
   "Va en [-1,-11], utilise l'eau bénite et parle à Guy Denoudeu : il ne peut disparaître tant que son comparse Guy ne lui a pas rendu visite sur sa tombe.",
   "Rends-toi en [1,-20], parle à Guy Al'Eudroi et demande-lui de venir un jour rendre visite à l'autre Guy sur sa tombe.",
   "Retourne voir Guy Denoudeu en [-1,-11] pour le faire disparaître en lui annonçant cette visite à venir.",
   "Va en [-3,-9] et double-clique sur l'eau bénite : Klaüs Kobah apparaît, hostile. Défends ta peau dans un combat contre lui et 5 Chafers.",
   "Combat contre Klaüs Kobah (Souffle Fantômatique, Konbah 56, 6 Temah) et ses Chafers ; le combat peut se faire à plusieurs.",
   "Après le combat, reparle à Klaüs Konbah, qui s'excuse de s'être emporté, puis fais-le disparaître.",
   "Retourne voir Nistracolamus en [2,-14] pour lui annoncer la fin de l'exorcisme et terminer la quête.",
   "Cette quête compte pour le succès : [Escapades et embuscades](/dofus/succes/escapades-et-embuscades)."
  ]
 },
 "crypte-honnie": {
  "level": "Niveau 30 — Cimetière d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 30",
   "Quête précédente : [Le Guide du Roublard](/dofus/quetes/le-guide-du-roublard)"
  ],
  "launch": "Seth Zérauséro — Cimetière [10,16], à la suite de la quête précédente",
  "reward": "86 155 XP ; 1 776 kamas",
  "plan": "Enquête en plusieurs étapes : visiter les cryptes du cimetière d'Amakna, obtenir l'Insigne Roublard, rencontrer Vil Smisse et découvrir les plans de Yse.",
  "important": "La crypte à l'accès bloqué se trouve sur la map du dessous, en [10,17].",
  "steps": [
   "Parle à Seth Zérauséro en [10,16] : il veut de l'aide pour trouver le chef des Roublards. Accepte de chercher des indices pour entrer dans leur repaire.",
   "Visite les cryptes du cimetière d'Amakna en [11,16], [10,15], [9,15] (entre dans les deux cryptes) et [8,16].",
   "Retourne voir Seth Zérauséro en [10,16] : rien dans ces cryptes, mais il t'indique une autre crypte dont l'accès est bloqué.",
   "Va sur la map du dessous en [10,17] et clique sur la porte de la crypte. Parle à Al Blourrad, qui te remet 1 Insigne Roublard.",
   "Retourne en [10,16] montrer l'insigne à Seth Zérauséro, qui te demande de te renseigner sur les intentions de Yse.",
   "Va au château d'Amakna en [4,-6] voir le Conseiller Yse Vewybad : il te charge de rencontrer Vil, le chef des Roublards.",
   "Retourne en [10,16], parle à Boude Spenssour et accepte d'entrer dans le repaire.",
   "Parle à Vil Smisse : annonce-lui que ton employeur a de quoi payer, puis flatte-le en disant que seuls son talent et sa puissance peuvent servir à cette tâche.",
   "Rends-toi en [7,-5] (accès uniquement par la map de gauche) et parle à Yse Vewybad : il veut prendre la place d'Allister, le roi actuel, sur le trône d'Amakna.",
   "La quête se termine ; en continuant à parler à Yse, tu débloques la suivante.",
   "Cette quête débloque : [Traître ou pas traître, telle est la question..](/dofus/quetes/traitre-ou-pas-traitre-telle-est-la-question).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "emissaire-du-roi": {
  "level": "Niveau 40 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 40",
   "Quête précédente : [Traître ou pas traître, telle est la question..](/dofus/quetes/traitre-ou-pas-traitre-telle-est-la-question)"
  ],
  "launch": "Intendant San Lavalss — Château d'Amakna [4,-6]",
  "reward": "152 560 XP ; 2 856 kamas",
  "plan": "Trouver un prétendant pour la nièce du roi : enquête à la Taverne de la Bagrutte puis convaincre le Prince d'Wa.",
  "important": "Ne t'arrête pas à la fin de la quête : en continuant à parler au prince, tu obtiens la quête suivante.",
  "steps": [
   "Parle à l'Intendant San Lavalss en [4,-6] : il cherche un prétendant pour marier la nièce du roi.",
   "Rends-toi à la Taverne de la Bagrutte en [-29,-59] et parle à Tabach pour glaner des informations sur un prétendant : il a croisé un prince Wabbit, en [-23,-1].",
   "Va en [-23,-1] et parle au Prince d'Wa.",
   "Retourne voir l'intendant en [4,-6].",
   "Retourne voir le prince en [-23,-1] pour le convaincre d'épouser la princesse : la quête se termine, et en lui parlant encore tu obtiens la suivante.",
   "Cette quête débloque : [Le Pwince Monseigneuw](/dofus/quetes/le-pwince-monseigneuw).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "la-belle-ermite": {
  "level": "Niveau 120 — Rivière Kawaii",
  "prerequisites": [
   "Niveau recommandé : 120",
   "Quête : [Kartier Tremai se met à table](/dofus/quetes/kartier-tremai-se-met-a-table)",
   "Quête : [La potion de lèche-bottes](/dofus/quetes/la-potion-de-leche-bottes)"
  ],
  "launch": "Monabella — Rivière Kawaii [11,2]",
  "reward": "610 092 XP ; 9 560 kamas ; 2 x Parchemin Doré",
  "plan": "Aider Monabella à trouver une demeure tranquille : visite à la prison et au Palais des Lacs, puis remise de 2 Huile de Tournesol Sauvage, d'une Dragodinde Rousse et d'un Chacha.",
  "important": "Le Chacha s'obtient en hôtel de vente des animaux ou contre 5 Laine de Bouftou en [2,-34] à la fin du donjon Cour du Bouftou Royal ; la Dragodinde Rousse s'achète ou se capture avec un filet de capture universel dans le Territoire des dragodindes sauvages.",
  "steps": [
   "Parle à Monabella en [11,2] : elle veut fuir son quotidien et trouver une demeure tranquille. Réponds que tu as déjà aidé tous les autres habitants du château et du port.",
   "Rends-toi à la Prison en [13,-7] et parle à Gemfé Labelle pour t'informer sur son ancienne planque, qu'il laisse à qui la voudra car il préfère sa prison.",
   "Retourne voir Monabella en [11,2] : Gemfé lui propose d'habiter avec lui en prison, ce qui ne l'enchante guère ; elle te demande plutôt de découvrir son ancienne planque.",
   "Trouve la planque de Gemfé Labelle : c'est le Palais des Lacs en [-21,-5].",
   "Retourne voir Monabella en [11,2] pour lui décrire le lieu, qui semble lui plaire.",
   "Pour s'y rendre, elle te demande 2 Huile de Tournesol Sauvage et 1 Dragodinde Rousse.",
   "Obtiens la Dragodinde Rousse en hôtel de vente des animaux, ou capture-la toi-même avec un filet de capture universel (ou un autre filet pour dragodindes) équipé en consommable de combat, au Territoire des dragodindes sauvages : lance le sort d'apprivoisement sur la monture rousse et termine le combat.",
   "Donne les huiles et la dragodinde à Monabella.",
   "Pour lui tenir compagnie, elle demande ensuite 1 Chacha, à acheter en hôtel de vente des animaux ou à obtenir contre 5 Laine de Bouftou en [2,-34] à la fin du donjon Cour du Bouftou Royal.",
   "Donne le Chacha à Monabella : la quête se termine.",
   "Cette quête compte pour le succès : [Léchage de bottes](/dofus/succes/lechage-de-bottes)."
  ]
 },
 "qui-nous-protege-du-protecteur-partie-2": {
  "level": "Suite de la quête — temple Xélor, Almanax et forêt sombre",
  "prerequisites": [
   "Avoir réalisé la partie 1 de la quête et récupéré les sigils des 12 Protecteurs des mois de l'année",
   "Posséder le Dom de Pin (sinon, aucune autre solution connue pour poursuivre)"
  ],
  "launch": "Temple Xélor [3,1] : clique sur l'horloge pour être téléporté dans l'Horloge de Xélor, puis parle à Maïmane",
  "reward": "Succès L'arbre qui cache la forêt : Souvenir du Ménologium (bouclier d'apparat) et titre Protecteur des Protecteurs",
  "plan": "Reforger le Ménologium, le faire bénir à l'Almanax, améliorer le Dofus en Dofus Verdoyant, puis affronter seul (ou avec le compagnon Masse) Silvosse dans un combat pour le soigner.",
  "important": "Le but du combat n'est pas de tuer Silvosse mais de le remonter de 2 000 à 200 000 PV avec le sort Dofus Verdoyant, en faisant passer un maximum de Gnauls dans ton camp (chacun ajoute 6 000 PV de soin).",
  "steps": [
   "Une fois les 12 sigils réunis, réunis aussi les ressources demandées par Maïmane pour reforger le Ménologium, puis retourne au temple Xélor en [3,1] et clique sur l'horloge pour être téléporté dans l'Horloge de Xélor.",
   "Parle à Maïmane pour annoncer que tu as rassemblé les douze sigils, puis reparle-lui dans la forge de l'Horloge et dis que tu te prépares à œuvrer.",
   "Clique sur le coffre au centre de la pièce pour récupérer les douze morceaux du Ménologium, puis utilise la Forge de l'Horloge pour reforger le bouclier avec toutes les ressources et les morceaux.",
   "Reparle à Maïmane : il te reste la bénédiction des saisons.",
   "Va au sanctuaire de l'Almanax en [-4,-24], entre dans chacune des 4 salles des saisons et prie à chaque autel. À la dernière, la déesse Mahiya transforme ton bouclier en Ménologium béni, qui donne 4 sorts spéciaux contre Silvosse.",
   "Rends-toi au temple Eniripsa en [7,1] et explique à Elya Wood que tu veux soigner Silvosse de la corruption : il faut un puissant réceptacle, ton Dom de Pin. Elle t'oriente vers la statue du temple pour rejoindre la sylve céleste.",
   "Améliore ton Dom de Pin en avançant dans la quête Flovoraison jusqu'à obtenir le Dofus Sylvestre, puis plonge-le dans le chaudron devant la statue d'Eniripsa : tu obtiens un Dofus Verdoyant (1 PO et un sort de soin).",
   "Facultatif : récupère le Signe de Masse pour être accompagné du compagnon Masse pendant le combat, sans effet sur la puissance de Silvosse.",
   "Va dans la clairière de la forêt sombre en [-11,-13], retrouve Maïmane et annonce-lui que tu peux soigner Silvosse ; écoute ensuite sa voix pour qu'il appelle le gardien de flovor.",
   "Équipe le Dofus Verdoyant et le Ménologium béni, puis parle à Silvosse pour lancer le combat (seul ou avec Masse).",
   "Combat : Silvosse commence à 2 000 PV sur 200 000, invulnérable et insoignable. Soigne-le avec Dofus Verdoyant (3 % des PV max, une fois par tour) pour le ramener à 200 000 PV ; il change de saison tous les 3 tours et pose un glyphe différent à chaque saison.",
   "Utilise les sorts du Ménologium quand la saison correspondante est active : Souffle printanier (alliés invulnérables 1 tour), Apogée Estivale (+4 PA et +400 Puissance), Sagesse Automnale (−70 % PM aux ennemis et bouclier) et Chaos Hivernal (soins reçus +200 %, invulnérable en mêlée).",
   "Tous les 2 tours, Silvosse invoque un Gnaul Corrompu ; en l'éliminant, il repasse dans ton camp et ajoute 6 000 PV à ton soin. Garde-en 2 ou 3, sacrifie un Gnaul mourant avec Amour de la nature (+10 000 PV à Silvosse) et élimine vite les Jeunes pousses corrompues, avec Plant Bourbier par exemple, pour éviter les Germinions.",
   "À 162 000 PV, Silvosse fait repasser tous tes Gnauls dans son camp : réduis d'avance les PV d'un ou deux Gnauls adverses pour en récupérer aussitôt. À 200 000 PV, ses invocations disparaissent : attends la fin de son tour pour gagner.",
   "Après le combat, reparle à Silvosse et soutiens-le en brandissant le Dofus Verdoyant, puis parle au fantôme de Simple qui lui pardonne et te demande de lui donner le Dofus Verdoyant : la quête Flovoraison se termine.",
   "Parle à Silvosse, libéré de la corruption : il te propose de devenir gardien du Dofus Sylvestre. La quête se termine et te donne le succès L'arbre qui cache la forêt.",
   "Suis Silvosse et parle-lui pour obtenir le Dofus Sylvestre et planter, avec tes 6 Dofus Primordiaux, une nouvelle graine là où Magni a abattu le Grand Arbre d'Albuera, ce qui termine le succès En attendant le printemps.",
   "Échange si tu le souhaites le Souvenir du Ménologium contre un Souvenir béni du Ménologium auprès de la Lumière de Mahiya au Bibliotemple en [-4,-24].",
   "Cette quête compte pour le succès : [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "la-peche-aux-infos": {
  "level": "Niveau 200 (190 minimum normalement) — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Niveau minimum de 190 (normalement)"
  ],
  "launch": "Pollie Perkine — Sufokia [23,24]",
  "reward": "2 625 000 XP ; 43 980 kamas ; 10 x Perle des profondeurs ; 1 x Parasite Aquatique ; 1 x Peau de Trithon ; 1 x Pierre Angulaire",
  "plan": "Escorter la journaliste Pollie pour des interviews sous-marines, avec un combat en solo contre un groupe de trois monstres des fonds marins.",
  "important": "Si tu perds un combat, tu perds Pollie en personnage suiveur : il faut retourner à la dernière étape (la dernière personne interviewée) pour la récupérer. Lors du combat, prends l'initiative pour empêcher Shokkoth de te doubler dès le premier tour.",
  "steps": [
   "Parle à Pollie Perkine en [23,24] à Sufokia : journaliste, elle prépare un reportage sous-marin et veut un garde du corps. Elle devient ton personnage suiveur.",
   "Entre dans le Palais, dirige-toi vers la gauche et parle à Kiara Byssal pour que Pollie l'interviewe, puis reparle à Pollie.",
   "Descends dans les fonds marins en cliquant sur le bassin, puis va voir Prosper Meraimée en [22,28] et entre dans la maison sous l'eau : annonce-lui que Pollie veut l'interviewer, puis reparle à Pollie.",
   "Va à l'entrée du Domaine des Trithons en [21,27] : parle à Dame Askina pour l'interview, puis reparle à Pollie Perkine.",
   "Va à l'entrée du Plateau de R'lyugluglu en [25,26] et parle au Marchand mystérieux, apeuré : un groupe de trois monstres vous attaque, Pollie et toi.",
   "Combat en solo contre Shokkoth et ses Grofonds : si Pollie meurt, le combat est fini. Fuis Shokkoth au premier tour, tue-le vite à distance, puis élimine les Grofonds un par un à distance ; élimine les doubles en les poussant contre un monstre. Tu obtiens un Œil de Shokkoth fourbasse.",
   "Vérifie que Pollie n'a pas été blessée : elle a trouvé un livre détrempé et une étrange statuette.",
   "Ramène Pollie à la surface devant le bassin en [23,24] : elle te donne le Livre détrempé, qui permet de lancer la quête suivante en double-cliquant dessus.",
   "Cette quête débloque : [Celle qui glougloutait dans les ténèbres](/dofus/quetes/celle-qui-glougloutait-dans-les-tenebres).",
   "Cette quête compte pour le succès : [Plouf !](/dofus/succes/plouf)."
  ]
 },
 "reine-de-beaute": {
  "level": "Niveau 200 — Domaine des Trithons",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête : [La pêche aux infos](/dofus/quetes/la-peche-aux-infos)"
  ],
  "launch": "Garde Rocafé — Domaine des Trithons [21,27]",
  "reward": "2 625 000 XP ; 43 980 kamas ; 10 x Perle des profondeurs ; 5 x Trident de Tryde ; 2 x Peau de Trithon",
  "plan": "Questionner le garde, vaincre Dantinéa dans son donjon, puis transmettre ses exigences à la reine Viktorie.",
  "important": "Avant le donjon, lance la quête Mémoires d'un amnésique, qui demande des drops sur les monstres de la zone : avance un peu dedans.",
  "steps": [
   "Interroge le Garde Rocafé en [21,27] sur l'absence de Dame Askina : elle a été capturée par la reine Dantinéa et il a dû fuir ; il monte un groupe pour la libérer.",
   "Rends-toi à l'entrée du Palais de Dantinéa en [19,26], devant l'entrée du donjon.",
   "Réalise le donjon de Dantinéa et vaincs-la.",
   "Demande à Dantinéa ce qu'il est advenu de Dame Askina : elle te dicte ses exigences en échange de la libération de ses otages.",
   "Va voir la Reine Viktorie en [23,24] et transmets-lui les exigences de Dantinéa, qu'elle refuse de céder.",
   "La quête se termine et débloque la suivante.",
   "Cette quête débloque : [Rançon nage](/dofus/quetes/rancon-nage).",
   "Cette quête compte pour le succès : [La guerre des profondeurs](/dofus/succes/la-guerre-des-profondeurs)."
  ]
 },
 "trop-pollie-pour-etre-honnete": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête : [L'affaire Pollie Perkine](/dofus/quetes/laffaire-pollie-perkine)"
  ],
  "launch": "Palais de Sufokia [23,24]",
  "reward": "2 625 000 XP ; 43 980 kamas ; 10 x Perle des profondeurs ; 5 x Œil de Shokkoth",
  "plan": "Quête avec deux combats (possibles en groupe) : contre un Li-Fo affamé en prison, puis contre Pollie transformée en créature.",
  "important": "Le combat contre Pollie transformée peut se faire à plusieurs, mais ses glyphes dédoublent ton personnage : tu subis les dégâts que tes doubles encaissent.",
  "steps": [
   "Au Palais de Sufokia, Skaille veut tirer l'affaire au clair pour vérifier si tu es coupable. Pendant ce temps, parle à l'adepte des profondeurs, qui te conseille d'examiner ta statuette.",
   "Tu es téléporté dans une salle avec Pollie et un Prêtre en jaune : parle à la créature jaune. Elle récite des formules et tu deviens fou.",
   "Tu es renvoyé à la prison, hors de ta cellule : combats le Li-Fo affamé pour ne pas perdre la raison (combat possible en groupe). Tu obtiens un Objet indicible dans ton inventaire de quête.",
   "Retourne voir Skaille en [11,25], qui pense que Pollie n'est pas elle-même : elle se transforme en créature et t'attaque (combat possible en groupe, avec Triangle Dément, Sensation Chaotique et Oeil Horrifiant).",
   "Après le combat, raconte à Skaille ce qu'il t'est arrivé en prison : il te demande d'aller tout raconter à la reine.",
   "Rends-toi au Palais de Sufokia en [23,24] et annonce tout à la Reine Viktorie.",
   "La quête se termine et débloque la suivante.",
   "Cette quête débloque : [Quand les astres seront propices](/dofus/quetes/quand-les-astres-seront-propices).",
   "Cette quête compte pour le succès : [L'appel de Koutoulou](/dofus/succes/lappel-de-koutoulou)."
  ]
 },
 "les-sept-mercemers": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200"
  ],
  "launch": "Estave Guiffel — Sufokia [22,19]",
  "reward": "1 312 500 XP ; 21 990 kamas ; 10 x Perle des profondeurs ; 5 x Bave de Mol Usk",
  "plan": "Enquête sur des sabotages de machines sous-marines auprès de plusieurs PNJ, puis un combat contre les Mercemers (possible en groupe).",
  "important": "Le combat contre les Mercemers est très dur : ils frappent fort (jusqu'à 1 500 en zone), avec des effets de glyphes mortelles, d'attraction et de renvoi de dommages. Prépare-toi en conséquence.",
  "steps": [
   "Parle à Estave Guiffel en [22,19] pour savoir pourquoi il est soucieux : il évoque des sabotages et t'envoie voir Pam Chollion.",
   "Va voir Pam Chollion et renseigne-toi sur les sabotages : ils visent les machines d'exploration des fonds marins, et le sous-marin de Rita Byrla en a été victime.",
   "Va voir Maxime Laubouftou en [17,29] et parle de l'explosion : ce n'était pas un accident, des technomages ont vu des ombres et du matériel a été saboté.",
   "Retourne voir Pam Chollion en [22,19] (zaap 10,22) et rapporte-lui les propos de Maxime : de nouvelles installations sous-marines ont été découvertes et l'expédition de Prosper est peut-être visée.",
   "Va voir Prosper Meraimée dans la Ville submergée en [22,28] et entre dans la maison pour l'avertir des risques : il refuse d'annuler la mission et affirme que la sécurité est en place.",
   "Va voir Marine Ancrenage, en charge de la sécurité, à l'extérieur de la maison et annonce-lui les risques : elle a engagé des gardes et t'invite à assister au lancement de l'expédition à la salle de plongée.",
   "Remonte à la surface en [23,24] : des Mercemers prêts à t'attaquer t'attendent.",
   "Combat contre les Mercemers, possible en groupe : leurs sorts combinent de gros dégâts eau, terre, feu et air, des poussées, des attractions, un retrait de PM, une glyphe en croix de 6 PO qui tue et un renvoi de dommages. Tu obtiens un Contrat des Mercemers.",
   "Parle au Garde de Marine Ancrenage qui vient d'apparaître sur la map, puis retourne voir Marine en [22,28] et montre-lui le contrat des Mercemers : elle le prend et la quête se termine.",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "aux-grands-mots-les-grands-remedes": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête : [L'odeur devant le seuil](/dofus/quetes/lodeur-devant-le-seuil)"
  ],
  "launch": "Dan Wich — Sufokia [25,28!]",
  "reward": "2 625 000 XP ; 43 980 kamas ; 10 x Perle des profondeurs ; 5 x Tentacule de N'Yalg",
  "plan": "Vaincre 40 monstres des zones de R'lyugluglu pour obtenir 40 Page indéchiffrable, puis les remettre à Dan Wich.",
  "important": "Les pages ne tombent pas dans le donjon. Avant de farmer, lance la quête Fhtagn !, dont les combats se font sur les monstres de la zone.",
  "steps": [
   "Parle à Dan Wich en [25,28!] : il te reproche d'avoir aidé Umra et te demande de débusquer le plus de pages possible pour qu'Umra ne mette pas la main sur celle qui lui manque.",
   "Vaincs 40 monstres des zones de R'lyugluglu pour obtenir 40 Page indéchiffrable (drop automatique, hors donjon).",
   "Retourne voir Dan Wich en [25,28!] et remets-lui les pages pour terminer la quête.",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "moins-on-en-a-plus-on-letale": {
  "level": "Niveau 50-70 — Péninsule des gelées",
  "prerequisites": [
   "Niveau recommandé 50-70"
  ],
  "launch": "Petit Chacha Péron Rose — Péninsule des gelées [6,30]",
  "reward": "610 092 XP ; 9 560 kamas ; 2 x Gelée Bleutée ; 2 x Gelée à la Fraise ; 2 x Gelée à la Menthe",
  "plan": "Farmer 10 Confiture Bleue, 10 Confiture Fraise et 10 Confiture Menthe sur les gelées de la Péninsule des gelées, puis les donner au chacha.",
  "important": "Les confitures tombent à 100 % sur les gelées de la Péninsule des gelées ; il y aura des combats.",
  "steps": [
   "Parle au Petit Chacha Péron Rose en [6,30] pour lancer la quête.",
   "Récupère 10 Confiture Bleue, 10 Confiture Fraise et 10 Confiture Menthe sur les gelées de la Péninsule des gelées (drop à 100 %).",
   "Donne toutes les confitures au Petit Chacha Péron Rose en [6,30] pour terminer la quête.",
   "Cette quête compte pour le succès : [Sufokons ensemble](/dofus/succes/sufokons-ensemble)."
  ]
 },
 "le-pacte-des-profondeurs": {
  "level": "Niveau 110 — Bonta",
  "prerequisites": [
   "Niveau recommandé : 110"
  ],
  "launch": "Pyer Matriste — hôtel de vente des cosmétiques de Bonta, Promontoire des cieux [-35,-60]",
  "reward": "1 298 594 XP ; 14 280 kamas ; 3 x Lance-Pierre de Scélée Rate",
  "plan": "Enquête dans les égouts de Bonta avec 3 combats (possibles en groupe) : deux contre des rats puis un contre le Capitaine Larnak.",
  "important": "Les Calligriphes sont collées aux murs des égouts comme des graffitis (la première est juste à côté de l'échelle).",
  "steps": [
   "Parle à Pyer Matriste en [-35,-60] : collectionneur de Calligriphes, il a perdu contact avec les hommes envoyés dans les égouts et te demande de prendre la relève.",
   "Entre dans les égouts en [-32,-58] et, sur la map [-31,-57!], inspecte la Calligriffes sur le mur : tu remarques des traces de lutte.",
   "Descends jusqu'en [-31,-55!] et inspecte la Calligriffes sur le pilier : des rats t'attaquent. Combat possible en groupe (Soignerat, Drainerat, Pousserat, Collapserat, Affaiblirat, Freinerat, Embrocherat, Lancerat, Aurat).",
   "Descends d'une map puis va à gauche jusqu'en [-33,-54] pour inspecter une troisième Calligriphes sur le pilier à droite de la pièce : nouveau combat de rats, possible en groupe.",
   "Parle à l'Envoyée du Rat Blanc : elle te dit que les sans-poils ont rompu le pacte des profondeurs, signé entre le Rat Blanc et l'intendant Danathor.",
   "Va au palais de Bonta en [-36,-60] (à droite depuis la salle du trône) et parle à Danathor : il a signé le pacte pour éviter la guerre, que Pyer a rompu par avarice, et il faudra apporter des présents au Rat Blanc avant de s'excuser.",
   "Rends-toi à la milice en [-32,-57], va à droite puis vers le haut jusqu'aux dortoirs, et parle au Capitaine Larnak : il t'autorise à récupérer des armes à offrir aux rats.",
   "Sors de la pièce, entre dans celle en face à gauche (l'entrepôt) et clique sur la grosse caisse près des grilles pour obtenir 1 Caisse d'armes bontariennes.",
   "Retourne dans les égouts en [-32,-58], puis va en [-33,-57] pour remettre l'armement au Rat Blanc : il concède de laisser partir certaines Calligriffes si l'arrangement se renouvelle.",
   "Après le départ du Rat Blanc, parle au Capitaine Larnak, qui t'a suivi pour t'éliminer : combat possible en groupe (seuil à 1 350 PV où il se booste et renforce ses alliés, Instabilité sismique, Transposition, Coup d'épée, Ravage, etc.).",
   "Retourne au palais de Bonta en [-36,-60] et interroge Danathor : il prétend que Larnak a agi seul et sera condamné. Tu doutes de lui, mais l'ordre est rétabli dans les égouts.",
   "Va en [-35,-60] annoncer à Pyer Matriste l'accord avec le Rat Blanc : la quête se termine.",
   "Cette quête compte pour le succès : [Frères ennemis](/dofus/succes/freres-ennemis)."
  ]
 },
 "epicerie-fine": {
  "level": "Niveau 65 — Montagne des Koalaks",
  "prerequisites": [
   "Niveau recommandé : 65",
   "Quête journalière"
  ],
  "launch": "Koka Dekolak — Village des Eleveurs, Montagne des Koalaks [-15,-1]",
  "reward": "579 646 XP ; 11 010 kamas ; 10 x Shigekax Citron ; 2 x Pomme",
  "plan": "Quête journalière : aider Koka Dekolak à collecter des plantes de la région et des peaux de Koalak Immature, qui demandent des combats pour du drop.",
  "important": "Les peaux parfaites de Koalak Immature ne tombent que quand la quête est active, sur les Koalaks Immatures, à 5 % de base : monte ta prospection.",
  "steps": [
   "Parle à Koka Dekolak en [-15,-1] pour lancer la quête et l'aider à collecter des plantes de la région.",
   "Rassemble ce qu'il demande, dont 2 Fleur de Kaliptus, ainsi que les peaux parfaites de Koalak Immature, qui ne tombent que pendant la quête à 5 % de base.",
   "Rapporte les ressources à Koka Dekolak en [-15,-1] pour terminer la quête.",
   "Cette quête compte pour le succès : [Convoyeur de fond en comble](/dofus/succes/convoyeur-de-fond-en-comble)."
  ]
 },
 "chasser-cest-votre-metier": {
  "level": "Niveau 20 minimum — Sufokia (Fouilles sufokiennes)",
  "prerequisites": [
   "Niveau supérieur à 19",
   "Être Chasseur niveau 40 minimum",
   "Quête journalière"
  ],
  "launch": "Parle à Vasca Degamo aux Fouilles sufokiennes [21,14] (accès par l'entrée en [22,22]), sur le chemin de la base Abyssale de Sufokia.",
  "reward": "20 009 XP ; 552 Kamas ; 1 x Parchemin de Chasseur.",
  "plan": "Quête journalière en 3 étapes : récupérer 10 Viande Salée sur des Prespics et des Sangliers, puis les rapporter à Vasca Degamo.",
  "important": "Une arme de chasse n'est pas nécessaire pour obtenir les ressources, et la Viande Salée (objet de quête) ne s'achète pas en hôtel de vente ; elle ne tombe que dans la zone de la Forêt d'Amakna.",
  "steps": [
   "Va voir Vasca Degamo en [21,14] (entrée de la zone en [22,22]) et réponds-lui que tu es chasseur : il a besoin de viande spéciale pour ses ouvriers.",
   "Accepte de partir chasser des Sangliers et des Prespics.",
   "Dans la Forêt d'Amakna, combats des Prespics et des Sangliers pour récolter 10 Viande Salée (drop de base 30 %, uniquement dans cette zone).",
   "Reviens voir Vasca Degamo en [21,14] et donne-lui les ressources demandées pour terminer la quête.",
   "La quête peut être relancée une fois par jour ; des versions existent aussi pour les autres métiers de récolte : Cueillir, c'est votre métier (Alchimiste), Bûcher, c'est votre métier (Bûcheron), Piocher, c'est votre métier (Mineur), Faucher, c'est votre métier (Paysan) et Pêcher, c'est votre métier (Pêcheur)."
  ]
 },
 "lappel-de-la-cite-sombre": {
  "level": "Niveau 30 — Brâkmar (La Cuirasse)",
  "prerequisites": [
   "Niveau recommandé : 30"
  ],
  "launch": "Parle à la Capitaine Embrauche devant le zaap de Brâkmar, à La Cuirasse [-26,37].",
  "reward": "Aucune récompense indiquée dans la source.",
  "plan": "Un seul combat en solo contre la Capitaine Embrauche, puis un dernier dialogue pour conclure (avec un détour supplémentaire si tu es neutre).",
  "important": "Le dialogue dépend de ton alignement et, si tu es neutre, la quête ne se termine pas avec la capitaine : il faut encore voir Oto Mustam en [-25,33]. Attention à ses sorts : Poussée brâkmarienne et Embrochement brâkmarien frappent fort (400 feu).",
  "steps": [
   "Va voir la Capitaine Embrauche, chargée du recrutement des recrues de Brâkmar, devant le zaap en [-26,37].",
   "Si tu es Bontarien, montre-lui ton badge et choisis de te tenir prêt à l'affronter ; si tu es Brâkmarien, montre ton badge et accepte avec un plaisir féroce ; si tu es neutre, demande comment rejoindre l'armée de Brâkmar.",
   "Le même combat se déclenche dans tous les cas, en solo. La capitaine utilise Puissance brâkmarienne (+50 dommages poussée pendant 2 tours, relance de 3 tours), Poussée brâkmarienne (400 feu, repousse de 6 cases, uniquement au corps à corps) et Embrochement brâkmarien (400 feu, attire de 2 cases, en ligne de 2 à 3 PO).",
   "Après ta victoire, reparle à la Capitaine Embrauche pour terminer la quête.",
   "Si tu es neutre, va ensuite voir Oto Mustam en [-25,33] pour conclure."
  ]
 },
 "visite-non-guidee": {
  "level": "Niveau 40 — Montagne des Koalaks",
  "prerequisites": [
   "Niveau recommandé : 40"
  ],
  "launch": "Parle à Piélant au village d'Amakna [0,-3].",
  "reward": "254 268 XP ; 4 760 Kamas ; 1 x Voyager sans jamais perdre le nord - Tome I ; 1 x Voyager sans jamais perdre le nord - Tome II ; 1 x Peau de Koalak Immature.",
  "plan": "Quête de cartographie : visiter 5 maps de la Montagne des Koalaks puis revenir voir Piélant.",
  "important": "Il suffit de passer sur chacune des 5 maps ; aucune autre action n'est demandée.",
  "steps": [
   "Parle à Piélant en [0,-3] (village d'Amakna) et accepte de l'aider à cartographier la Montagne des Koalaks.",
   "Visite les maps suivantes : [-16,1] (le zaap), [-17,-3] (les lacs enchantés), [-17,8] (le canyon sauvage), [-11,5] (la forêt de kaliptus) et [-8,-1!] (les marécages nauséabonds).",
   "Retourne voir Piélant en [0,-3] pour lui rendre compte de la cartographie et terminer la quête."
  ]
 },
 "tel-est-pris-qui-croyait-prendre": {
  "level": "Niveau 25 — Astrub (Cité d'Astrub)",
  "prerequisites": [
   "Niveau recommandé : 25",
   "Quête précédente : [Six pieds sous terre](/dofus/quetes/six-pieds-sous-terre)"
  ],
  "launch": "Se lance à la suite de la quête précédente, auprès de Kerubim Crépin à Astrub [3,-17].",
  "reward": "25 013 XP ; 552 Kamas ; 2 x Crocs de Rats ; 2 x Cuir de Scélérat Strubien.",
  "plan": "Tendre un piège à un escroc en 9 étapes environ : affiches, rumeurs, recrutement d'un Investigateur Amaknéen, puis arrestation de l'escroc à la milice.",
  "important": "Le succès L'occasion fait le larron se débloque à la fin de la quête.",
  "steps": [
   "Parle à Kerubim Crépin en [3,-17] : il propose de faire passer le joueur pour un acheteur de statue du temple afin d'attirer l'escroc. Accepte son plan.",
   "Va voir Prim en [7,-19] et explique-lui le besoin d'affiches et de prospectus ; il accepte de les créer et de les placarder.",
   "Lance la rumeur d'un achat de statue en parlant à trois personnes : Sel Dawa en [6,-18], Shani Sings en [6,-15] et Alberta Borida en [1,-21].",
   "Trouve l'Investigateur Amaknéen, qui cherche lui aussi l'escroc : il se tient normalement sur les quatre positions [3,-21], [1,-17], [7,-15] et [7,-19]. Il doute du plan mais accepte de suivre.",
   "Va devant le temple en [6,-19] et parle à Hippolyte Hique, qui se dit responsable du patrimoine religieux d'Astrub. Quand il évoque le prix de vente, fais venir tes complices.",
   "Parle à l'Investigateur Amaknéen pour le convaincre de confier l'escroc à la milice, puis reparle à Hippolyte Hique pour l'y conduire.",
   "Va en [5,-19] livrer l'escroc à Badufron : il s'agit en réalité de Victor, ancien comte de Lustig déchu pour fausse monnaie, qui a même réussi à vendre le château du roi Allister à la corporation Parafiole.",
   "Descends au sous-sol et parle à Hippolyte Hique, désormais en prison, pour terminer la quête.",
   "Cette quête compte pour le succès : [L'occasion fait le larron](/dofus/succes/loccasion-fait-le-larron)."
  ]
 },
 "dejeuner-a-la-fourchette": {
  "level": "Niveau 20 — Astrub (Champs d'Astrub)",
  "prerequisites": [
   "Niveau recommandé : 20",
   "Quête [Combat de rue](/dofus/quetes/combat-de-rue) lancée"
  ],
  "launch": "Parle à Vaiguy aux Champs d'Astrub [5,-22].",
  "reward": "34 398 XP ; 780 Kamas ; 1 x Clef des Champs.",
  "plan": "Vaincre 2 plantes de chaque sorte pour récolter des « poires », les rendre à Vaiguy, puis affronter la créature de la grange dans un combat réalisable en groupe.",
  "important": "Les poires tombent automatiquement et sont des objets de quête (non achetables). Un combat se lance contre chaque plante accompagnant la créature, et il peut se faire à plusieurs.",
  "steps": [
   "Parle à Vaiguy en [5,-22] : il doit récolter des plantes pour le plat végétarien destiné à une délégation de sadidas, mais n'arrive pas à se battre. Accepte de partir combattre les plantes.",
   "Dans les Champs d'Astrub, bats 2 Épouvanteur, 2 Pissenlit Diabolique, 2 Rose Démoniaque et 2 Tournesol Sauvage pour obtenir les poires.",
   "Retourne voir Vaiguy en [5,-22] et donne-lui les ingrédients. Le massacre attire une créature de la grange de Mawy Ingalsse.",
   "Parle à la Poupée Champêtre pour défendre Vaiguy contre la créature et les plantes qui l'accompagnent ; un combat se lance contre chaque plante.",
   "Reparle à Vaiguy après les combats : elle te remet la clef de la Grange du Tournesol Affamé et la quête se termine, débloquant une étape de [Combat de rue](/dofus/quetes/combat-de-rue).",
   "Cette quête débloque : [Combat de rue](/dofus/quetes/combat-de-rue).",
   "Cette quête compte pour le succès : [Mercenaire d'acier](/dofus/succes/mercenaire-dacier)."
  ]
 },
 "les-deux-font-limpair": {
  "level": "Niveau 30 — Astrub (Cité d'Astrub)",
  "prerequisites": [
   "Niveau recommandé : 30"
  ],
  "launch": "Parle à Snori Nairb à Astrub [4,-18].",
  "reward": "17 948 XP ; 370 Kamas ; 2 x Gland ; 2 x Laine de Ramane Strubien.",
  "plan": "Quête courte : écouter Snori Nairb puis rencontrer les deux miliciennes de Bonta et de Brâkmar.",
  "important": "Il faut parler aux deux miliciennes pour terminer la quête.",
  "steps": [
   "Parle à Snori Nairb en [4,-18], qui rappelle à l'ordre deux individus. Inquiète-toi de leur dispute : il t'explique que des membres des cités rivales de Bonta et Brâkmar en viennent parfois aux mains à Astrub.",
   "Pars à la rencontre des agents recruteurs : va en [7,-17] pour parler à la Milicienne de Brâkmar, qui te présente sa ville et tente de t'enrôler.",
   "Va en [1,-18] pour parler à la Milicienne de Bonta, qui te présente sa ville et tente de t'enrôler aussi. La quête se termine une fois les deux miliciennes rencontrées.",
   "Cette quête compte pour le succès : [L'habitat urbain](/dofus/succes/lhabitat-urbain)."
  ]
 },
 "pauvre-pomme-de-terre": {
  "level": "Niveau 20 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 20"
  ],
  "launch": "Parle à Rocco Fidelio au Château d'Amakna [6,-5].",
  "reward": "34 398 XP ; 780 Kamas ; 12 x Pommes de Terre épluchées.",
  "plan": "Livrer un repas à un prisonnier, lui rapporter une Pelle de Boisaille, puis revenir voir Rocco Fidelio.",
  "important": "Le prisonnier réclame une Pelle de Boisaille : il faut l'avoir en main avant de retourner le voir.",
  "steps": [
   "Parle à Rocco Fidelio en [6,-5] : il te demande de nourrir un prisonnier. Réponds que tu vas livrer ses patates.",
   "Va voir le prisonnier Gemfé Labelle en [13,-7] pour lui donner son repas.",
   "Ennuyé, le prisonnier veut cultiver ses propres patates : rapporte-lui une Pelle de Boisaille.",
   "Retourne voir Rocco Fidelio en [6,-5] pour le remercier de la part de Gemfé : tu apprends que le prisonnier n'est plus vraiment captif depuis longtemps, mais qu'il aime rester en prison, comme il aime les patates. La quête se termine.",
   "Cette quête compte pour le succès : [Le vallon du château](/dofus/succes/le-vallon-du-chateau)."
  ]
 },
 "traitre-ou-pas-traitre-telle-est-la-question": {
  "level": "Niveau 30 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 30",
   "Quête précédente : [Crypte Honnie](/dofus/quetes/crypte-honnie)"
  ],
  "launch": "Se lance à la suite de la précédente auprès du Conseiller Yse Vewybad, au Château d'Amakna [7,-5].",
  "reward": "21 538 XP ; 444 Kamas.",
  "plan": "Un choix décisif entre trahir ou non le roi Allister : le camp du roi déclenche un combat contre 3 Roublards et quelques actions, tandis que l'autre camp termine directement la quête.",
  "important": "Ton choix détermine la quête suivante ; si tu trahis le roi, tu gagnes 7 000 kamas supplémentaires au début de la prochaine quête. Le combat éventuel peut se faire en groupe.",
  "steps": [
   "Parle au Conseiller Yse Vewybad en [7,-5] : tu connais désormais son projet de destituer le roi Allister pour prendre sa place. Tu dois faire un choix qui influencera tes prochaines quêtes.",
   "Option 1 — « Choisir le camp d'Allister » : tu refuses de trahir le roi et tu es attaqué par 3 Roublards (combat réalisable en groupe). La suite décrite ci-dessous s'applique.",
   "Option 2 — « Se ranger du côté de Vewybad et de Vil Smisse » : tu trahis le roi Allister pour aider Vil et Yse dans leurs plans. La quête se termine directement, avec 7 000 kamas en plus au début de la prochaine quête.",
   "Si tu as choisi le camp du roi, après le combat va avertir l'Intendant San Lavalss en [4,-6] dans le Château (rends-toi dès que possible dans la pièce de gauche).",
   "Dis-lui de te croire : un grand danger pèse sur le roi. Pour prouver tes dires, montre le contrat entre Vil Smisse et Yse Vewybad.",
   "Grâce à toi, l'Intendant double la sécurité du roi et demande ton aide pour les événements à venir ; la quête se termine.",
   "Cette quête débloque : [Émissaire du roi](/dofus/quetes/emissaire-du-roi) · [Info pour un vrai traître](/dofus/quetes/info-pour-un-vrai-traitre).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "le-pwince-monseigneuw": {
  "level": "Niveau 50 — Hauts des Hurlements",
  "prerequisites": [
   "Niveau recommandé : 50",
   "Quête précédente : [Émissaire du roi](/dofus/quetes/emissaire-du-roi)"
  ],
  "launch": "Parle au Prince d'Wa aux Hauts des Hurlements [-23,-1].",
  "reward": "489 037 XP ; 8 352 Kamas.",
  "plan": "Quête en 2 combats en solo : aider le Prince à vaincre un tofu, le convaincre d'épouser la princesse, puis affronter la mère du tofu.",
  "important": "Les deux combats se font en solo ; prépare-toi à être agressé par la mère du tofu à la fin de la conversation.",
  "steps": [
   "Parle au Prince d'Wa aux Hauts des Hurlements en [-23,-1].",
   "Aide le Prince à vaincre le tofu (premier combat en solo).",
   "Convaincs-le d'épouser la princesse.",
   "Il accepte, mais à la fin de la conversation la mère du tofu tué précédemment t'agresse (second combat en solo).",
   "Reparle au Prince pour terminer la quête.",
   "Cette quête débloque : [Suite Woyale](/dofus/quetes/suite-woyale).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "cest-tout-simple": {
  "level": "Niveau 80 — Bois des Arak-haï",
  "prerequisites": [
   "Niveau supérieur à 79"
  ],
  "launch": "Parle à Saule le Sadida mort dans le Bois des Arak-haï [-6,-15].",
  "reward": "790 326 XP ; 9 880 Kamas ; 1 x Laine de Dardalaine ; 1 x Œil de Saltik.",
  "plan": "Retrouver le fils de Saule, Simple, affronter les Arak-haï en un combat de groupe, l'escorter au temple Sadida puis prévenir la milice du Château d'Amakna.",
  "important": "Le combat se fait jusqu'à 7 joueurs car Simple occupe la 8e place. La quête se termine chez le Colonel Rumo, mais en continuant à discuter avec lui tu obtiens la suivante.",
  "steps": [
   "Parle à Saule, le Sadida mort, pour savoir ce qui lui est arrivé : une Arakne et ses acolytes les Arak-haï se sont installés chez lui et l'ont tué. Il s'inquiète surtout pour son fils Simple, caché dans les bois.",
   "Cherche Simple aux trois premières positions : entre dans la maison du magicien Hel Munster en [-5,-13], visite la map de l'arbre du barbare en [-6,-12] (ancien portail des arènes du Goultarminator), puis entre dans la mine Est du Bois en [-8,-13].",
   "Simple n'y est pas : entre dans la mine Nord du Bois des Arak-haï en [-11,-16].",
   "En [-15,-16], parle au petit Arbabra devant la maison abandonnée : il veut te montrer quelque chose. Suis-le jusqu'en [-15,-14], reparle-lui, puis continue jusqu'en [-16,-13] où Simple est en difficulté.",
   "Aide-le à vaincre les indésirables dans un combat réalisable à 7 joueurs. Attention aux sorts adverses : Kissifrotsipik (environ 120), Sécrétion acide (environ 50, retire 200 de puissance et empoisonne), Dards paralysants (environ 50, malus de fuite et poison), Pressage (environ 100 neutre, pousse de 3 cases), Bond étourdissant (environ 100 neutre, retire 2 PA) et Ronce Simple (environ 100 neutre, retire 3 PM).",
   "Après le combat, parle à Simple et dis-lui que tu viens de la part de son père. Explique que Saule veut que tu le conduises au temple Sadida ; il accepte et te soigne d'abord de l'infection attrapée au combat. Tu l'obtiens comme personnage suiveur.",
   "Conduis Simple au temple Sadida en [-1,9] et explique la situation à Epuop Tik : il accepte de le loger et, inquiet de l'invasion des Arak-haï dans la forêt des Abraknydes, te demande de prévenir la milice du Château d'Amakna.",
   "Rends-toi au Château d'Amakna en [5,-6], entre dans le bâtiment de la Milice et annonce l'invasion au Colonel Rumo, en lui racontant l'histoire de Saule et de son fils orphelin Simple.",
   "La quête se termine ; en poursuivant la discussion avec le Colonel, tu obtiens la quête suivante.",
   "Cette quête débloque : [Arak-haï en pagaille](/dofus/quetes/arak-hai-en-pagaille).",
   "Cette quête compte pour le succès : [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "livresse-des-profondeurs": {
  "level": "Niveau 180 — Sufokia",
  "prerequisites": [
   "Niveau supérieur à 179",
   "Quête journalière"
  ],
  "launch": "Parle au Capitaine Grog à Sufokia [22,22] (zaap en [13,26]).",
  "reward": "1 050 000 XP ; 21 990 Kamas.",
  "plan": "Récupérer 10 bouteilles de Rhum centenaire dans la base abyssale, puis les rapporter au Capitaine Grog.",
  "important": "Les salles des Embruns donnent 4 bouteilles qui réapparaissent environ toutes les 5 minutes, sans pile steamer pour ouvrir les portes : c'est l'option la plus simple. Dans les salles des Courants, sans l'ascenseur, il faut des piles steamer (drop sur les monstres de la zone).",
  "steps": [
   "Parle au Capitaine Grog en [22,22] pour savoir comment vont ses affaires : il t'engage pour lui ramener 10 bouteilles de Rhum centenaire dispersées dans la base abyssale.",
   "Dans les Salles des Embruns, récupère les bouteilles : une salle en contient une dans le coin tout à gauche, à côté du tonneau, et ces deux salles offrent 4 bouteilles au total, qui réapparaissent toutes les 5 minutes environ.",
   "Si tu as accès à l'ascenseur des salles des Courants en [22,25], monte par la porte du haut : en [21,24] se trouvent 3 bouteilles (il faut avancer de deux salles pour y accéder) et en [20,25] 2 bouteilles.",
   "Continue en [21,26] et descends vers le bas : en [22,27] se trouvent 2 bouteilles dont une seule accessible directement (pour l'autre, ouvre la porte avec une pile steamer et franchis deux maps), et en [23,27] 2 bouteilles qui demandent d'avoir ouvert la porte avec une pile steamer.",
   "Une fois toutes les bouteilles demandées récupérées, retourne voir Grog en [22,22] pour terminer la quête.",
   "Cette quête compte pour le succès : [Test d'étanchéité](/dofus/succes/test-detancheite)."
  ]
 },
 "le-heros-de-sufokia": {
  "level": "Niveau 200 — Palais de Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Succès La mer en héritage",
   "Succès La guerre des profondeurs",
   "Succès L'appel de Koutoulou"
  ],
  "launch": "Parle à la Reine Viktorie dans la salle du trône du Palais de Sufokia [23,24].",
  "reward": "255 937 XP ; 2 995 Kamas ; 10 x Perle des profondeurs ; 5 x Dent de Tilamproie ; 5 x Épine de Diondin.",
  "plan": "Quête en 3 dialogues : Reine Viktorie, Roi Talas puis Jelus Verne au temple Steamer.",
  "important": "Après la quête, pense à consulter les autres quêtes nécessaires pour obtenir le Dofus Abyssal.",
  "steps": [
   "Parle à la Reine Viktorie en [23,24] (salle du trône) et demande-lui si elle a encore besoin de tes services.",
   "Toujours dans la même salle, parle au Roi Talas et incline-toi devant lui.",
   "Va au temple Steamer en [26,22] et parle à Jelus Verne en lui disant que tu viens de la part du roi Talas. La quête se termine.",
   "Cette quête compte pour le succès : [Plouf !](/dofus/succes/plouf)."
  ]
 },
 "rancon-nage": {
  "level": "Niveau 200 — Palais de Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête précédente : [Reine de beauté](/dofus/quetes/reine-de-beaute)"
  ],
  "launch": "Reparle à la Reine Viktorie au Palais de Sufokia [23,24] au sujet de la rançon demandée par Dantinéa.",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 10 x Perle des profondeurs ; 5 x Trident de Tryde.",
  "plan": "Trois combats : récupérer les bijoux de la rançon chez trois bijoutières, livrer la rançon à Kruchula, puis libérer et ramener Dame Askina.",
  "important": "Le combat contre les détrousseurs Sram peut apparemment être évité en prenant le zaap de ton Havre-Sac en sortant. Le combat contre les deux Trydes se fait seul.",
  "steps": [
   "Reparle à la Reine Viktorie de la rançon demandée par Dantinéa. Nicole t'explique qu'elle a commandé des perles à Pinke Tada et des bijoux à plusieurs bijoutières du monde des douze, et tu reçois trois reconnaissances de dettes.",
   "Va en [2,29] et donne la reconnaissance de dette à la bijoutière Laure Faivre, qui a été cambriolée et n'a plus les bijoux.",
   "Retrouve les voleurs en [0,32] et interroge le Trafiquant Porcos sur le coffre derrière lui : un combat en groupe se lance (Flèche Douloureuse : affaiblit 2 tours et inflige 6 à 10 dommages de chaque élément pendant 2 tours ; Flèche Renifleuse : environ 260 air). Après la victoire, parle au coffre Porcos pour récupérer les bijoux de la rançon.",
   "Va en [0,2] et donne la reconnaissance de dette à Azra Lazarus pour obtenir ses bijoux.",
   "En sortant, deux détrousseurs Sram t'agressent (Attaque Mortelle : environ 550 terre ; Arnaque : environ 300 air), combat apparemment évitable avec le zaap du Havre-Sac.",
   "Rends-toi à l'atelier des bijoutiers en [6,-15] et donne la reconnaissance de dette à Shani Sings pour récupérer ses bijoux.",
   "Retourne voir Nicole Portson en [23,24] et montre-lui les caisses de bijoux : elle te donne les perles qu'elle a récupérées et te charge de livrer la rançon.",
   "Va voir Kruchula en [19,26] et demande une audience avec la reine pour lui remettre la rançon.",
   "Après ta victoire, reparle à Kruchula en la menaçant, puis montre la rançon à Dantinéa, qui te livre les prisonniers : Dame Askina devient ton personnage suiveur.",
   "Ramène Dame Askina en [21,27] puis parle-lui : elle te remercie de l'avoir libérée et la quête se termine.",
   "Cette quête débloque : [Stratégie en Trithon Réel](/dofus/quetes/strategie-en-trithon-reel).",
   "Cette quête compte pour le succès : [La guerre des profondeurs](/dofus/succes/la-guerre-des-profondeurs)."
  ]
 },
 "quand-les-astres-seront-propices": {
  "level": "Niveau 200 — Ancienne Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête précédente : [Trop Pollie pour être honnête](/dofus/quetes/trop-pollie-pour-etre-honnete)"
  ],
  "launch": "Démarre à l'Ancienne Sufokia [22,30] ; la Reine Viktorie te charge de te renseigner sur les astres auprès de Mage Hellan.",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 10 x Perle des profondeurs ; 5 x Patte de Li-Fo.",
  "plan": "Enquête sur l'alignement des étoiles de 492 et Bethel Akama, jusqu'à un combat contre le Collectionneur Li-Fo en groupe, puis retour au palais avec le Bocal du professeur Nomis.",
  "important": "Il faut une Statuette de Snedon pour descendre dans les profondeurs : tu peux l'acheter en hôtel de vente ou la fabriquer (façonneur niveau 200). Pour voir Deks, tu ne dois pas avoir la quête Piège de crystal en cours.",
  "steps": [
   "Va voir Mage Hellan en [13,25] et interroge-le sur les astres propices : un alignement d'étoiles est proche, et le dernier date de 492, il y a 150 ans.",
   "Rends-toi à la Bibliothèque en [20,25] et clique sur les archives déposées au sol.",
   "Va voir la sorcière Ayuto en [-19,-23], monte à l'arbre et parle avec Mama Ayuto de la tempête de 492 (elle n'est là que si tu as avancé dans la quête Autel du Nord et combattu le Robot Expérimental). Elle soupçonne l'osamodas Bethel Akama de s'être allié aux serviteurs de l'indicible pour créer un Dofus.",
   "Interroge le maître du temple des Osamodas Zeurg en [8,2] au sujet de Bethel : il a renié Osamodas et a vécu jadis à Sufokia, près de la bibliothèque.",
   "Retourne à la bibliothèque en [20,25] et clique sur la pile de livres, puis entre dans la maison en [21,22] et clique sur le bassin puis sur la dalle (il faut 1 x Attrape-peur pour descendre dans le bassin). Descelle la dalle en double-cliquant sur l'objet indicible de ton inventaire.",
   "À cause de ton mal des abîmes, tu ne peux descendre : va au Palais de Sufokia en [23,24] et parle à Pinke Tada. Dis-lui que tu es en mission pour la reine pour obtenir un Socle en coquillage, utile au craft de la Statuette de Snedon.",
   "Statuette de Snedon (craft) : 1 Socle en coquillage, 50 Patte de Li-Fo, 10 Pierre Angulaire, 10 Quisnoa, 20 Écume de mer, 20 Salikrone et 2 Ambre des profondeurs (l'ambre s'achète auprès de Pinke Tada).",
   "Une fois la statuette en main, retourne en [21,22] et descends. Parle au Collectionneur Li-Fo pour l'attaquer : combat réalisable en groupe (Cri Indicible : environ 700 ; Ponction Morbide : vole 1000 de vitalité pendant 4 tours, cumulable, rend insoignable 1 tour et donne l'état Folie 1). Un Grofond est aussi présent, qui attire et vole de la vitalité : évite de rester en ligne avec lui.",
   "Après le combat, parle au cerveau éclairé : les serviteurs de l'indicible veulent libérer Koutoulou. Emmène le cerveau en lieu sûr, ce qui te donne le Bocal du professeur Nomis.",
   "Retourne voir la Reine Viktorie en [23,24] et annonce ta découverte : elle compte sur toi pour empêcher la libération de Koutoulou.",
   "Montre le bocal de Nomis à Deks, qui fabrique un support pour le cerveau, puis reparle à Nomis pour savoir comment empêcher le rituel. La quête se termine.",
   "Cette quête débloque : [Il suffira d'un signe](/dofus/quetes/il-suffira-dun-signe).",
   "Cette quête compte pour le succès : [L'appel de Koutoulou](/dofus/succes/lappel-de-koutoulou)."
  ]
 },
 "nos-chairs-voisines": {
  "level": "Niveau 200 — Baie de Sufokia (Ville submergée)",
  "prerequisites": [
   "Niveau recommandé : 200"
  ],
  "launch": "Parle à Marine Ancrenage dans la Baie de Sufokia - Ville submergée [22,28].",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 10 x Perle des profondeurs ; 5 x Pince de Crabe Yoloniste.",
  "plan": "Combattre des espèces de la zone pour récupérer 40 Chair aquatique, puis les rapporter à Marine Ancrenage.",
  "important": "Le drop ne fonctionne pas dans le donjon. Avant de partir chasser, lance aussi les quêtes Le vieux gob et la mer et La clef de l'énigme, qui demandent elles aussi des drops sur les monstres de la zone.",
  "steps": [
   "Parle à Marine Ancrenage en [22,28] : le Conseil de Mer lui a demandé de réguler la prolifération de certaines espèces, mais elle te laisse ce travail.",
   "Combats les monstres de la Ville submergée, de l'Ancienne Sufokia ou des Vestiges engloutis jusqu'à récupérer 40 Chair aquatique.",
   "Rapporte les 40 Chair aquatique à Marine en [22,28] pour terminer la quête.",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "investigation-embarquee": {
  "level": "Niveau 30 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 30"
  ],
  "launch": "Parle à Paul Auchon à Sufokia [9,27].",
  "reward": "127 134 XP ; 2 380 Kamas ; 3 x Moumoules frites.",
  "plan": "Fouiller 6 barques pour retrouver le sac de pêche de Paul Auchon, puis le lui rendre.",
  "important": "Tu dois cliquer sur les 6 barques, même si le sac est trouvé avant la dernière.",
  "steps": [
   "Parle à Paul Auchon en [9,27] et demande-lui pourquoi il n'en profite pas pour pêcher : il a oublié son sac dans une barque.",
   "Clique sur les 6 barques situées en [12,22], [8,22], [7,23], [6,23], [4,24] et [7,28] pour retrouver le sac.",
   "Retourne voir Paul Auchon en [9,27] (zaap en [13,26]) et rends-lui son sac de pêche avec tous les autres objets inutiles trouvés. La quête se termine.",
   "Cette quête compte pour le succès : [Le bon air de la mer d'Asse](/dofus/succes/le-bon-air-de-la-mer-dasse)."
  ]
 },
 "distribution-de-pains-zizanesques": {
  "level": "Niveau 50 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 50",
   "Quête précédente : [Voleurs en série](/dofus/quetes/voleurs-en-serie)"
  ],
  "launch": "Se lance à la suite de la quête précédente auprès d'Edgar Davou à Sufokia [15,22].",
  "reward": "203 765 XP ; 3 480 Kamas ; 3 x Graine de la Discorde.",
  "plan": "Récupérer 20 Pain Sombre, les faire empoisonner puis les distribuer aux collecteurs de pains des bandits, avec des combats à prévoir.",
  "important": "Respecte l'ordre de distribution des pains entre les collecteurs, sous peine de rater l'étape.",
  "steps": [
   "Parle à Edgar Davou en [15,22] pour savoir si le problème des bandits est réglé : non, mais il a un plan. Il empoisonnera du pain pour rendre les bandits fous et les pousser à s'entretuer.",
   "Récupère 20 Pain Sombre sur les Boulangers Sombres des zones Territoire des Bandits ou Passage vers Brâkmar (taux de drop de base de 40 à 80 %).",
   "Apporte les pains à Edgar (Adgar) Davou en [15,22], qui les empoisonne et te demande de distribuer 5 pains à chaque collecteur de pains.",
   "Livre 5 pains à chacune des positions des collecteurs de pains, en suivant l'ordre prévu, en parlant au Collecteur de pains et en lui donnant les pains avant de t'éloigner.",
   "Une fois les livraisons faites, retourne voir Edgar en [15,22] pour annoncer leur succès et terminer la quête.",
   "Cette quête compte pour le succès : [Sufokons ensemble](/dofus/succes/sufokons-ensemble)."
  ]
 },
 "la-lumiere-au-bout-des-egouts": {
  "level": "Niveau 110 — Brâkmar (Entrailles de Brâkmar)",
  "prerequisites": [
   "Niveau recommandé : 110"
  ],
  "launch": "Parle à Dras Fours dans les égouts de Brâkmar, Entrailles de Brâkmar [-23,38!].",
  "reward": "1 298 594 XP ; 14 280 Kamas ; 3 x Vieux Bouquin de Rat Li.",
  "plan": "Chasser les rats pour 20 touffes, gagner la confiance d'une chachatonne, fabriquer une pioche à usage unique pour extraire un éclat de minerai, puis attirer la chachatonne hors des égouts.",
  "important": "La pioche se brise dès la première utilisation et les chances d'obtenir l'éclat sont faibles (environ 1 sur 5 au niveau 200 de mineur) : mieux vaut en fabriquer plusieurs à l'avance.",
  "steps": [
   "Parle à Dras Fours en [-23,38!] : il n'ose plus admirer la mine de Brâkmar car il croit qu'elle est hantée par les fantômes de rats tombés dans la lave. Va vérifier en [-22,37] et clique sur la caisse de bombes roublardes au pied des roches en haut à gauche.",
   "Parle à la Chachatonne égarée qui apparaît, en tentant de la caresser : pour gagner sa confiance, tu dois lui montrer que les rats ne te font pas peur.",
   "Récupère 20 Touffe de rat de Brâkmar (drop de base 100 % sur tous les rats des Entrailles de Brâkmar, aussi dans le donjon sauf sur le monstre unique du donjon), puis retourne les montrer à la Chachatonne en [-22,37] : elle accepte de te suivre.",
   "Va sur la map de droite en [-21,37], où la chachatonne contemple le gisement de minerai vert. Quel que soit ton dialogue, elle t'ignore ; choisis alors d'abandonner et de retourner voir Dras Fours.",
   "Retourne en [-23,38] voir Dras Fours et explique-lui que ses fantômes étaient une chachatonne perdue. Allergique, il te supplie de la faire partir et te conseille d'extraire un morceau de minerai pour l'attirer dehors grâce à la lumière qu'il dégage.",
   "Fais fabriquer par un forgeron de niveau 10 ou plus une Pioche à usage unique avec 1 Fragment de Pierre Pointue, 1 Bois de Châtaignier et 1 Ferrite.",
   "Remonte la pioche à Dras Fours en [-23,38] : il confirme qu'elle ne peut servir qu'une fois et que l'obtention de l'éclat n'est pas garantie.",
   "En [-21,37], équipe la pioche à la place de ton arme et clique sur le plus petit gisement vert, celui devant la chachatonne. Si tu échoues, refabrique une pioche et recommence jusqu'à obtenir 1 Éclat de minerai précieux.",
   "Double-clique sur l'Éclat de minerai précieux pour attirer la chachatonne, puis continue en montant en [-21,36] et utilise-le de nouveau.",
   "Sors des égouts en [-21,36] et utilise l'éclat une dernière fois, puis parle à la Chachatonne égarée : elle bondit sur toi, t'arrache l'éclat et s'enfuit avec.",
   "Retourne voir Dras Fours en [-23,38] pour lui annoncer qu'il n'a plus à craindre ni fantômes ni chachas : la quête se termine.",
   "Cette quête compte pour le succès : [Frères ennemis](/dofus/succes/freres-ennemis)."
  ]
 },
 "charger-la-mule": {
  "level": "Niveau 85 — Montagne des Koalaks (Village des Eleveurs)",
  "prerequisites": [
   "Niveau recommandé : 85",
   "Quête journalière"
  ],
  "launch": "Parle à Koka Dekolak au Village des Eleveurs, Montagne des Koalaks [-15,-1].",
  "reward": "1 091 961 XP ; 17 810 Kamas ; 10 x Pain de Seigle ; 10 x Shigekax Menthe ; 5 x Potion de Rappel ; 5 x Potion de cité : Brâkmar ; 5 x Potion de cité : Bonta ; 2 x Pomme.",
  "plan": "Quête journalière : récupérer sur des monstres de la zone des ressources de quête, puis les rapporter à Koka Dekolak.",
  "important": "Les ressources ne tombent que si la quête est activée, ne sont pas automatiques (5 % de chance de base) : équipe de la prospection pour augmenter tes chances.",
  "steps": [
   "Parle à Koka Dekolak au Village des Eleveurs en [-15,-1] pour lancer la quête.",
   "Combats les monstres indiqués par la quête pour récupérer les ressources demandées (drop de base 5 %, uniquement quête active).",
   "Rapporte les ressources à Koka Dekolak pour terminer la quête.",
   "Cette quête compte pour le succès : [Convoyeur de fond en comble](/dofus/succes/convoyeur-de-fond-en-comble)."
  ]
 },
 "cueillir-cest-votre-metier": {
  "level": "Niveau 20 minimum — Sufokia",
  "prerequisites": [
   "Niveau supérieur à 19",
   "Être Alchimiste de niveau 40 minimum",
   "Quête journalière"
  ],
  "launch": "Vasca Degamo, aux Fouilles sufokiennes [21,14] (accès par l'entrée en [22,22]), sur le chemin de la base abyssale de Sufokia.",
  "reward": "20 009 XP, 552 Kamas et 1 Parchemin d'Alchimiste.",
  "plan": "Quête journalière très courte : récupérer 15 Trèfles Marins puis les rapporter à Vasca Degamo.",
  "important": "Le Trèfle Marin est une ressource de quête introuvable en HDV : il s'obtient uniquement en coupant des Trèfles à 5 feuilles dans la Forêt d'Amakna ou au Coin des Bouftous.",
  "steps": [
   "Rends-toi en [21,14] (entrée de la zone en [22,22]) et parle à Vasca Degamo ; tu dois être Alchimiste niveau 40 minimum.",
   "Réponds que tu es alchimiste pour l'aider à s'approvisionner, puis choisis d'aller cueillir du Trèfle Marin.",
   "Récupère 15 Trèfles Marins : chaque Trèfle à 5 feuilles coupé en Forêt d'Amakna ou au Coin des Bouftous en donne un (ça ne marche pas dans les autres zones).",
   "Retourne voir Vasca Degamo en [21,14] et donne-lui les ressources demandées pour terminer la quête. Elle peut être relancée une fois par jour."
  ]
 },
 "de-la-viande-pour-la-tablee-dallister": {
  "level": "Niveau 50 minimum — Château d'Amakna",
  "prerequisites": [
   "Niveau supérieur à 49",
   "Quête répétable chaque jour"
  ],
  "launch": "Haraquiri, au château d'Amakna [5,-4].",
  "reward": "173 731 XP et 2 Parchemins de Chasseur.",
  "plan": "Quête journalière : rapporter 10 Viandes Avariées à Haraquiri, sans combat imposé.",
  "important": "Si tu drop la viande toi-même en tant que chasseur, équipe un couteau ou une arme de chasse, sinon aucune viande ne tombera.",
  "steps": [
   "Parle à Haraquiri en [5,-4] et demande-lui quelle qualité de viande est exigée pour la table du roi Allister.",
   "Accepte la mission : comme il est pressé, il se contente d'une viande de qualité très discutable.",
   "Rassemble 10 Viandes Avariées : achète-les en HDV, ou drop-les toi-même (chasseur niveau 70 minimum) sur les dragodindes, muldos, volkornes, craqueleurs, kanigrous, certains dragoeufs, monstres des landes, etc.",
   "Rapporte les 10 viandes à Haraquiri en [5,-4] pour finir la quête ; tu pourras la refaire dès le lendemain."
  ]
 },
 "les-principes-darchie-maident": {
  "level": "Niveau 15 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 15"
  ],
  "launch": "Envoyée des Douze, au Temple des Douze d'Astrub [6,-19].",
  "reward": "6 226 XP, 151 kamas et 4 Plumes de Piou Violet.",
  "plan": "Courte quête de découverte d'Astrub : deux dialogues, de l'Envoyée des Douze à la Conseillère Archie, sans combat.",
  "important": "Le portail de la pièce du Temple des Douze permet de retourner en Incarnam à tout moment. En poursuivant la discussion avec Archie à la fin, tu enchaînes directement sur la quête suivante.",
  "steps": [
   "Parle à l'Envoyée des Douze en [6,-19] pour en apprendre davantage sur Astrub, puis décide de suivre son conseil d'aller voir Archie.",
   "Va à la Tour du conseil en [4,-19] et parle à la Conseillère Archie.",
   "Dis-lui que tu es d'accord avec son goût de la discipline ; elle remarque que tu cherches les Dofus.",
   "Accepte sans hésiter d'enquêter pour elle sur l'affaire des prétendus œufs de dragon : la quête est terminée.",
   "Cette quête débloque : [On marche sur des oeufs](/dofus/quetes/on-marche-sur-des-oeufs) · [Ça tombe à l'eau](/dofus/quetes/ca-tombe-a-leau).",
   "Cette quête compte pour le succès : [Un citoyen modèle](/dofus/succes/un-citoyen-modele)."
  ]
 },
 "lhistoire-en-mouvement": {
  "level": "Niveau 25 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 25",
   "Avoir avancé dans [Ça sent le gaz](/dofus/quetes/ca-sent-le-gaz) jusqu'à parler à Aisling"
  ],
  "launch": "Aisling, au premier étage de la bibliothèque d'Astrub [7,-19].",
  "reward": "25 013 XP, 552 Kamas et 1 exemplaire de L'invasion d'Uk'Not'Allag'.",
  "plan": "Enquête à travers Astrub pour retrouver un livre sur le dragon, avec un seul combat réalisable en groupe.",
  "important": "Le combat contre le Feu de la force peut se faire à plusieurs ; son sort Incinération frappe fort en zone (500 feu) mais le tue lui-même.",
  "steps": [
   "Parle à Aisling en [7,-19] et demande comment l'aider dans ses recherches sur le dragon ; elle t'envoie voir Oz.",
   "Monte au deuxième étage de la bibliothèque et parle à Oz Dralett : le livre a été livré par erreur à un vendeur de parchemins.",
   "Va voir Nacf Virgil en [3,-17] : il a revendu la pile de livres à l'apprenti forgeron pour servir de combustible.",
   "Rends-toi en [7,-16] et parle à Latem Sa : il vient de jeter le livre au feu.",
   "Clique sur le Moule à gauche de la map pour lancer le combat contre le Feu de la force (Fascination du feu : 20 feu ; Incinération : 500 feu en zone, il se tue lui-même).",
   "Récupère le livre calciné, retourne voir Aisling en [7,-19] et montre-le lui ; elle consulte la chouette.",
   "Parle à Neria, que tu ne comprends pas, puis reparle à Aisling : selon Neria, le Mage Ax pourrait résoudre le problème. La quête est terminée.",
   "Cette quête débloque : [Restauration rapide](/dofus/quetes/restauration-rapide).",
   "Cette quête compte pour le succès : [La grande biblioquête](/dofus/succes/la-grande-biblioquete)."
  ]
 },
 "la-coupe-des-vices": {
  "level": "Niveau 30 — Astrub, Tainéla",
  "prerequisites": [
   "Niveau recommandé : 30",
   "Avoir lancé [Combat de rue](/dofus/quetes/combat-de-rue)"
  ],
  "launch": "Jeffrey Baratourte, à Tainéla [2,-31].",
  "reward": "71 795 XP, 1 480 kamas et 1 Clef de la Cour du Bouftou.",
  "plan": "Quête de chasse : vaincre 12 bouftous de types variés dans la zone de Tainéla, puis retourner voir Jeffrey.",
  "important": "Tous les bouftous se trouvent sur la zone de Tainéla ; pense à bien respecter les quantités de chaque type.",
  "steps": [
   "Parle à Jeffrey Baratourte en [2,-31], qui déteste voir les bouftous heureux, et pars massacrer des bouftous.",
   "Bats 4 Boufton Blanc, 4 Boufton Noir, 3 Bouftou et 1 Chef de Guerre Bouftou dans la zone de Tainéla.",
   "Retourne voir Jeffrey Baratourte en [2,-31] pour lui annoncer le massacre : il te remet la clef de la Cour du Bouftou Royal.",
   "Cette quête débloque : [Combat de rue](/dofus/quetes/combat-de-rue).",
   "Cette quête compte pour le succès : [Mercenaire d'acier](/dofus/succes/mercenaire-dacier)."
  ]
 },
 "attention-a-la-bete": {
  "level": "Niveau 20 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 20"
  ],
  "launch": "Apprenti d'Otomaï, dans la Cité d'Astrub [2,-21].",
  "reward": "34 398 XP et 1 Cape Rentie (titre Apprenti d'Otomaï quand tu la portes).",
  "plan": "Enquête auprès des habitants, pose de 6 appâts dans la mine, puis un combat contre la Créature d'Otomaï (réalisable en groupe), et enfin la découverte de Jykel.",
  "important": "Achète une bière à Tek Abir (40 kamas) avant de parler à Acidrik Fenlapanse. Le combat s'adapte à ton niveau et la créature est indéplaçable ; l'ordre des appâts n'a pas d'importance.",
  "steps": [
   "Parle à l'Apprenti d'Otomaï en [2,-21] et accepte de l'aider à piéger la bête qui terrorise Astrub.",
   "En [1,-17], parle à Dan Gevo qui a aperçu le monstre dans sa galerie.",
   "En [6,-18], achète une bière à Tek Abir (40 kamas), dis à Acidrik Fenlapanse que tu enquêtes sur la Bête d'Astrub et donne-lui la bière.",
   "En [5,-19], va voir Badufron : la bête a ravagé récoltes, entrepôts, caves et greniers.",
   "Retourne voir l'Apprenti d'Otomaï en [2,-21], puis récupère le camouflage du piège auprès d'Unterix Unter en [1,-23].",
   "Apporte le piège à l'Apprenti d'Otomaï dans la mine, en [10,-19] (salle d'entrée).",
   "Pose un appât sur l'os au pied de l'échelle en [10,-19], sur le piquet en [9,-19], sur les trèfles en [8,-19], sur les fleurs blanches en [9,-20] et sur les fougères en [10,-20], dans l'ordre que tu veux.",
   "Retourne en [10,-19] et pose le dernier appât sur l'amas d'herbe au pied du tonneau de TNT, puis place-toi sur la dalle pour ouvrir la grille.",
   "Entre et parle à Otomaï, qui te propose une partie de Jan-Ken-Pon, puis passe dans la salle suivante voir l'Apprenti : le piège a échoué.",
   "Parle à la Créature d'Otomaï pour l'attaquer (Haleine de Chachal : 200 feu et -6 PM ; Écrasement Handicapant : 270 terre au corps à corps et -2 PA).",
   "Après le combat, parle à l'Apprenti puis à Jykel, un gobelin transformé par une potion d'Otomaï qu'il avait modifiée.",
   "Reparle à l'Apprenti, puis à Jykel qui accepte de te conduire à la plasmogrine : tu es téléporté sur une nouvelle map.",
   "Parle à Jykel, stupéfait de voir la plasmogrine disparue, puis retourne l'annoncer à l'Apprenti d'Otomaï : la quête est terminée et tu reçois la Cape Rentie.",
   "Cette quête compte pour le succès : [L'habitat urbain](/dofus/succes/lhabitat-urbain)."
  ]
 },
 "gros-oeuvres-au-chateau-dallister": {
  "level": "Niveau 20 — Port de Madrestam",
  "prerequisites": [
   "Niveau recommandé : 20"
  ],
  "launch": "Kartier Tremai, au Port de Madrestam [10,-1].",
  "reward": "34 398 XP, 780 kamas, 1 Crinière de Rat d'Égoutant et 2 Fil de Soie.",
  "plan": "Quête de ravitaillement : livrer à Kartier Tremai quatre lots de ressources successifs pour finir le château d'Amakna.",
  "important": "Les demandes arrivent les unes après les autres ; prépare 12 Planches Agglomérées, 3 Pierres de Granit, 12 Blés et 10 Boulettes de Viande.",
  "steps": [
   "Parle à Kartier Tremai en [10,-1] et propose-lui de trouver ce dont il a besoin pour terminer le château d'Amakna.",
   "Donne-lui 12 Planches Agglomérées.",
   "Apporte-lui ensuite 3 Pierres de Granit.",
   "Nourris ses maçons avec 12 Blés.",
   "Rassasie-les encore avec 10 Boulettes de Viande : la quête est terminée.",
   "Cette quête débloque : [Kartier Tremai se met à table](/dofus/quetes/kartier-tremai-se-met-a-table).",
   "Cette quête compte pour le succès : [Le vallon du château](/dofus/succes/le-vallon-du-chateau)."
  ]
 },
 "info-pour-un-vrai-traitre": {
  "level": "Niveau 40 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 40",
   "Avoir choisi de trahir le roi dans [Traître ou pas traître, telle est la question..](/dofus/quetes/traitre-ou-pas-traitre-telle-est-la-question)"
  ],
  "launch": "Vil Smisse, au château d'Amakna [7,-5], à la suite de la quête précédente.",
  "reward": "152 560 XP, 2 856 Kamas et 1 Casque Cassé du Chafer.",
  "plan": "Enquête en plusieurs étapes entre Bonta, le château et le port pour découvrir le prétendant d'Allisteria, avec 3 Fils de Soie à fournir.",
  "important": "Prévois 3 Fils de Soie avant d'aller voir Paro Cabanne à Bonta : elle ne parlera qu'en échange.",
  "steps": [
   "Parle à Vil Smisse en [7,-5] : ni lui ni Yse ne peuvent enquêter, c'est à toi de trouver comment nuire au roi.",
   "Rends-toi à Bonta, à l'Atelier des tailleurs en [-33,-54], et interroge Paro Cabanne ; flatte-la sur ses prédictions.",
   "Accepte de lui donner 3 Fils de Soie en échange de ce que le roi lui a commandé, puis remets-les lui.",
   "Elle t'apprend qu'elle confectionne la robe de mariée d'Allisteria, la nièce du roi Allister.",
   "Retourne voir Vil Smisse en [7,-5] : il voudrait mettre un Prince à la solde des Roublards et te demande de chercher un prétendant.",
   "En [9,-2], parle à la Capitaine Lily : un Prince Wabbit doit venir en Amakna.",
   "Rapporte l'information à Vil Smisse en [7,-5] : la quête est terminée.",
   "Cette quête débloque : [Usuwpation d'identité](/dofus/quetes/usuwpation-didentite).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "suite-woyale": {
  "level": "Niveau 60 — Hauts des Hurlements",
  "prerequisites": [
   "Niveau recommandé : 60",
   "Avoir terminé [Le Pwince Monseigneuw](/dofus/quetes/le-pwince-monseigneuw)"
  ],
  "launch": "Prince d'Wa, dans les Hauts des Hurlements [-23,-1].",
  "reward": "366 055 XP, 5 736 kamas et 1 Casque Cassé du Chafer.",
  "plan": "Convaincre 4 personnes de rejoindre la suite du prince (kamas, combat, uniforme), puis faire son rapport au prince et à l'Intendant.",
  "important": "Prévois 20 000 kamas (plus 5 000 pour le troisième), 1 Tissu Pourpre et 3 Fils de Soie, et garde-toi un combat en solo.",
  "steps": [
   "Parle au Prince d'Wa en [-23,-1] : il cherche 4 personnes pour sa suite.",
   "À la milice de Brakmar en [-25,33], descends aux cuisines, parle à Sbab et propose-lui 20 000 kamas.",
   "Au dojo en [20,-31], parle au Maître du Pandawushu et propose-lui un combat : bats son disciple puis reparle au Maître.",
   "À la Taverne Alakarte en [-36,-58], parle au Valet Lelisdanla et offre-lui 5 000 kamas.",
   "À la Taverne de la Bagrutte en [-29,-59], parle au Valet Deauj : il veut un uniforme, donc rassemble 1 Tissu Pourpre et 3 Fils de Soie.",
   "Va à l'atelier des tailleurs en [-33,-54] et demande à Paro Cabanne de confectionner la livrée.",
   "Retourne voir le Valet Deauj en [-29,-59].",
   "Une fois les 4 personnes convaincues, retourne voir le Prince d'Wa en [-23,-1].",
   "Fais part des nouvelles à l'Intendant en [4,-6] : la quête est terminée.",
   "Cette quête débloque : [Un Mawiage Pwincier](/dofus/quetes/un-mawiage-pwincier).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "arak-hai-en-pagaille": {
  "level": "Niveau 80 — Forêt des Abraknydes",
  "prerequisites": [
   "Niveau supérieur à 79",
   "Avoir terminé [C'est tout simple](/dofus/quetes/cest-tout-simple)"
  ],
  "launch": "Colonel Rumo, au château d'Amakna [5,-6], à la suite de la quête précédente.",
  "reward": "1 580 654 XP, 19 760 Kamas, 1 Fil de Néfileuse, 1 Chélicères d'Arapex et 1 Dent de Gargantûl.",
  "plan": "Observer les Arak-haï en les combattant, affronter un groupe aux côtés de Cornelia, puis faire l'Antre de la Reine Nyée (donjon).",
  "important": "Lors du combat avec Cornelia, la quête ne se met à jour que pour le personnage qui lance le combat, sauf si tu réponds « fuir lâchement » et reviens sur la map. Évite l'état Cocon de la Tisseuse Royale, car Exécution tue les cibles concernées à faible portée.",
  "steps": [
   "Le Colonel Rumo veut envoyer un éclaireur dans la forêt des Abraknydes et te demande d'aider les Forestiers d'Amakna en observant les Arak-haï au combat.",
   "Bats trois fois chacun des 4 monstres demandés dans le Bois des Arak-haï, en Forêt des Abraknydes.",
   "Va voir Cornelia Granpa en [-6,-10] et fais-lui ton rapport ; un groupe d'Arak-haï vous attaque alors.",
   "Combats ce groupe avec Cornelia comme alliée (combat réalisable en groupe) ; la Tisseuse Royale peut te placer en Cocon (-100 PA/PM) et te frapper avec Exécution, Estocade (250) et Tourbillon mortel (200).",
   "Tu obtiens une Glande de Tisseuse : reparle à Cornelia pour vérifier qu'elle n'est pas blessée.",
   "Apprends-lui que ces créatures viennent de la maison de Saule ; elle te conseille d'aller voir leur mère.",
   "Rends-toi en [-6,-15] pour faire le donjon de l'Antre de la Reine Nyée.",
   "Une fois le donjon fini, avant de sortir, parle à la Reine Nyée : elle est la plus vieille des Arak-haï et veut un jour occuper toute la forêt des Abraknydes.",
   "Retourne voir Cornelia Granpa en [-6,-10] et résume-lui ta discussion avec la Reine Nyée : la quête est terminée.",
   "Cette quête débloque : [Munster lève le mystère](/dofus/quetes/munster-leve-le-mystere).",
   "Cette quête compte pour le succès : [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "les-mercemers-sont-bien-outilles": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête journalière"
  ],
  "launch": "Apprentie de Roukerol, à Sufokia [22,19].",
  "reward": "2 100 000 XP et 43 980 kamas.",
  "plan": "Quête journalière : drop 5 Boîtes à Outils des Mercemers sur des monstres de la zone et les rapporter à l'apprentie.",
  "important": "Les Boîtes à Outils des Mercemers tombent à 12 % de base sur les Cyclophandres et les Eskoglyphes : booste ta prospection.",
  "steps": [
   "Parle à l'apprentie de Roukerol en [22,19], une bricoleuse, et demande-lui ce qu'elle fait ici.",
   "Elle veut récupérer des outils appartenant aux Mercemers, eux aussi de très bons bricoleurs.",
   "Drop 5 Boîtes à Outils des Mercemers sur les Cyclophandres et les Eskoglyphes (taux de base de 12 %).",
   "Cette quête compte pour le succès : [Test d'étanchéité](/dofus/succes/test-detancheite)."
  ]
 },
 "il-y-a-de-lelectricite-dans-leau": {
  "level": "Niveau 200 — Ville submergée",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Avoir terminé [La pêche aux infos](/dofus/quetes/la-peche-aux-infos)"
  ],
  "launch": "Prosper, dans la Ville submergée [22,28].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Baves de Mol Usk.",
  "plan": "Patrouille de 4 maps avec deux combats contre des Mantazes, puis une série de visites pour faire examiner un cristal mauve.",
  "important": "Le cristal mauve est obtenu lors du combat en [22,26] ; le monstre du combat en [23,27] a une apparence buguée. Les combats peuvent se faire en groupe.",
  "steps": [
   "Parle à Prosper en [22,28] : des ennuis perturbent les fouilles.",
   "Sors parler à Marine et annonce-lui que tu viens de la part de Prosper ; elle te demande de patrouiller et d'affronter les Mantazes.",
   "En [23,28], clique sur l'installation.",
   "En [23,27], affronte la Mantaze (Éclair Obscur : état Conducteur 3 tours et 170 feu ; Électrochoc : 20 neutre).",
   "En [22,27], clique sur l'installation.",
   "En [22,26], affronte la Mantaze : tu drop un Cristal mauve.",
   "Retourne voir Marine en [22,28], annonce que l'inspection s'est bien passée et montre-lui le cristal ; elle te conseille de le montrer à Pinke Tada.",
   "Remonte à la surface en [23,24] et montre la pierre à Pinke : elle évoque un cristal de résonance et t'envoie voir Deks.",
   "Va voir Deks, montre-lui la pierre et accepte de la lui prêter pour qu'il l'examine : elle diffère des gemmes de Frigost.",
   "Retourne voir Marine en [22,28] et annonce que grâce au cristal, une solution pourra être trouvée : la quête est terminée.",
   "Cette quête débloque : [Topo le petit robot](/dofus/quetes/topo-le-petit-robot).",
   "Cette quête compte pour le succès : [La mer en héritage](/dofus/succes/la-mer-en-heritage)."
  ]
 },
 "strategie-en-trithon-reel": {
  "level": "Niveau 200 — Domaine des Trithons",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Avoir terminé [Rançon nage](/dofus/quetes/rancon-nage)"
  ],
  "launch": "Lieutenant Trenne, dans le Domaine des Trithons [21,27].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Lanternes de Tourthon.",
  "plan": "Trois combats d'entraînement en compagnie de Trenne contre les Trithons, de plus en plus difficiles.",
  "important": "Avant les combats, lance les quêtes [Droit de cuissage](/dofus/quetes/droit-de-cuissage) et [Mémoires d'un amnésique](/dofus/quetes/memoires-dun-amnesique), qui demandent du drop sur les monstres de la zone. Au dernier combat, place Trenne à droite et garde-la loin du Tourthon pour qu'elle n'obtienne pas l'état pacifiste.",
  "steps": [
   "Parle à la Lieutenant Trenne de la guerre contre les Trithons : elle veut tester leurs tactiques en combattant avec toi.",
   "Premier combat, seul avec Trenne : tu peux choisir le duo de monstres à affronter (les sorts sont détaillés dans la page du donjon Palais de Dantinéa).",
   "Reparle à Trenne pour continuer l'entraînement.",
   "Deuxième combat, toujours seul avec Trenne : tu affrontes un Tryde et un Rilur.",
   "Reparle à Trenne pour continuer l'entraînement.",
   "Troisième combat, seul avec Trenne : 4 monstres en même temps. Place Trenne tout à droite pour qu'elle attaque Rilur et Tryde pendant que tu t'occupes de la Poulpée et du Tourthon à gauche.",
   "Une fois le combat fini, reparle à la Lieutenant Trenne qui te remercie : la quête est terminée.",
   "Cette quête débloque : [Sur fond de crise](/dofus/quetes/sur-fond-de-crise).",
   "Cette quête compte pour le succès : [La guerre des profondeurs](/dofus/succes/la-guerre-des-profondeurs)."
  ]
 },
 "il-suffira-dun-signe": {
  "level": "Niveau 200 — Palais de Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Avoir terminé [Quand les astres seront propices](/dofus/quetes/quand-les-astres-seront-propices)"
  ],
  "launch": "Professeur Nomis, au Palais de Sufokia [23,24].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 2 Pierres Angulaires.",
  "plan": "Réunir les ingrédients du Signe des Très Vieux Anciens (drops, coquillages, poils de mage, étoile de mer vénérable capturée en combat) puis le fabriquer avec Nomis.",
  "important": "Tu dois drop 5 Tentacules de Grofond, 5 Tentacules de N'Yalg, 5 Yeux de Shokkoth, 5 Pattes de Li-Fo et 5 Flûtes de Klûtiste. Les coquillages repoppent environ toutes les 5 minutes, et le Mage Hellan demande 5 000 kamas.",
  "steps": [
   "Nomis t'explique que seul le Signe des Très Vieux Anciens peut maintenir Koutoulou dans sa prison ; il faut le fabriquer avec plusieurs ingrédients.",
   "Drop sur les monstres 5 Tentacules de Grofond, 5 Tentacules de N'Yalg, 5 Yeux de Shokkoth, 5 Pattes de Li-Fo et 5 Flûtes de Klûtiste.",
   "Récolte 5 Coquillages en [27,31], [27,29], [25,29], [25,30] et [26,30].",
   "Va en [13,25] et demande un poil au Mage Hellan : par égard pour Viktorie il accepte, contre 5 000 kamas.",
   "Rends-toi en [26,34] et parle à l'étoile de mer vénérable pour tenter de la capturer ; le combat peut se faire en groupe (Oeil vitreux : vol de 2 PO et -2 PA en zone ; Salâge : poison eau de 61 à 68 sur 3 tours).",
   "Tu obtiens une étoile de mer vénérable dans ton inventaire de quête : montre tous les ingrédients au professeur Nomis.",
   "Suis ses instructions : pose d'abord les tentacules de Grofond, puis jette le poil pour finir le signe.",
   "Reparle à la Reine Viktorie pour lui annoncer que tu es prêt à affronter Koutoulou : la quête est terminée.",
   "Cette quête débloque : [De mal en impie](/dofus/quetes/de-mal-en-impie).",
   "Cette quête compte pour le succès : [L'appel de Koutoulou](/dofus/succes/lappel-de-koutoulou)."
  ]
 },
 "concurrence-deloyale": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200"
  ],
  "launch": "Petra Fikante, à Sufokia [21,22] (zaap en [13,26]).",
  "reward": "1 312 500 XP, 21 990 kamas, 10 Perles des profondeurs et 5 Écailles de Gambaf.",
  "plan": "Enquête pour identifier les concurrents de Petra et leur employeur : trois trafiquants, trois cibles (dont un combat en solo), la taverne du Ripate et le Colonel Ilkor.",
  "important": "Prévois 10 000 kamas pour Kaje et une Bière du Ripate, qu'il faut avoir sur soi pour parler au Tavernier. Le combat contre Sharky se fait seul.",
  "steps": [
   "Parle à Petra Fikante en [21,22] : des concurrents malmènent son activité de chasseuse de trésors, elle veut connaître leur identité et leur employeur.",
   "En [10,25], Fessyou te parle d'un certain Sharky dans la ville submergée.",
   "En [9,26], Mousse Taffa évoque un certain Kaje qui dépouille les pilleurs.",
   "En [16,28], Benoît Zaim te dit avoir été dénoncé aux autorités par un certain Lazur.",
   "En [22,27], tente de faire cracher le nom de son employeur à Sharky : combat seul (Épée du Jugement : 400 agilité et 200 feu en vol de vie ; Colère de Iop : 1300 terre ; Bond : téléportation à 6 cases max). Il ne connaît pas son employeur.",
   "En [23,27], donne 10 000 kamas à Kaje : il travaille pour un officier de l'armée sufokienne.",
   "En [24,26], Lazur t'apprend qu'il travaille pour un certain Ilkor, qu'il croise à la taverne du Ripate.",
   "À la taverne du Ripate en [12,24], achète une Bière du Ripate puis demande au Tavernier s'il connaît Ilkor : le Colonel pourrait être dans la péninsule des gelées.",
   "Va en [10,29] et discute avec le Colonel Ilkor : il fait de la contrebande pour le Collectionneur, qui rachète très cher les perles rares des pilleurs.",
   "Retourne voir Petra Fikante en [21,22] et donne-lui l'identité de son concurrent : elle s'en prendra aux employés du Collectionneur, pas à lui. La quête est terminée.",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "pattes-aux-oeufs-frais": {
  "level": "Niveau 40 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 40"
  ],
  "launch": "Jemas Kooc, à Sufokia [16,25].",
  "reward": "101 707 XP et 4 760 kamas.",
  "plan": "Quête journalière : drop 5 œufs de Scarafeuilles puis les rapporter à Jemas Kooc.",
  "important": "Choisis bien « Traquer les Scarafeuilles » ; l'autre activité correspond à [Collier de perles en vinaigrette](/dofus/quetes/collier-de-perles-en-vinaigrette), que tu peux lancer en même temps.",
  "steps": [
   "Parle à Jemas Kooc en [16,25] et choisis de traquer les Scarafeuilles.",
   "Drop 5 œufs de Scarafeuille sur les Scarafeuilles de la Plaine des Scarafeuilles (taux de base de 50 %).",
   "Rapporte les œufs à Jemas Kooc en [16,25] pour terminer la quête.",
   "Cette quête compte pour le succès : [Le bon air de la mer d'Asse](/dofus/succes/le-bon-air-de-la-mer-dasse)."
  ]
 },
 "comment-se-mettre-au-jus": {
  "level": "Niveau 55 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 55"
  ],
  "launch": "Mage Hellan, à Sufokia [13,25].",
  "reward": "198 584 XP et 8 210 Kamas.",
  "plan": "Quête journalière : drop 10 Jus concentrés de gelée sur les gelées de la Péninsule des gelées et les rapporter au Mage Hellan.",
  "important": "Le Jus concentré de gelée se drop à 100 % sur les gelées de la Péninsule des gelées.",
  "steps": [
   "Parle au Mage Hellan en [13,25] : il veut du Jus concentré de gelée pour stimuler sa seconde vue.",
   "Va dans la Péninsule des gelées et bats des gelées pour obtenir 10 Jus concentrés (drop à 100 %).",
   "Rapporte les 10 jus au Mage Hellan en [13,25] pour terminer la quête.",
   "Cette quête compte pour le succès : [Sufokons ensemble](/dofus/succes/sufokons-ensemble)."
  ]
 },
 "les-mysteres-de-la-foret": {
  "level": "Forêt Maléfique — Dédale du Dark Vlad",
  "prerequisites": [
   "Avoir terminé [Un pendule pour guider ses pas](/dofus/quetes/un-pendule-pour-guider-ses-pas) (lancée auprès de Lanseuft de Troille en [-5,13]) pour accéder au Dédale du Dark Vlad"
  ],
  "launch": "Pas de PNJ de lancement : il faut drop des objets de quête sur les monstres du Dédale du Dark Vlad, accessible après la quête lancée auprès de Lanseuft de Troille en [-5,13].",
  "reward": "Le succès Cherche et trouve, pour 1 point de succès, après avoir percé les 7 secrets de la Forêt Maléfique.",
  "plan": "Percer 7 secrets : pour chacun, drop un objet de quête sur les monstres de la zone ou du donjon, puis l'utiliser à un endroit précis de la forêt.",
  "important": "L'ordre des secrets n'a pas d'importance. Le taux de drop semble global au groupe : si un personnage remplissant la condition drop l'objet, tous les personnages qui la remplissent l'obtiennent. On peut drop plusieurs secrets dans un même combat.",
  "steps": [
   "Secret 1, Eniripsa angoissée : drop-la en personnage suiveur avec 701 Force minimum (maps connues : [-5,16], [-5,20], [-4,20], salle 1 du donjon). Va ensuite dans l'orée enchantée en [0,16] et clique sur la bougie dans le renfoncement de terre : tu obtiens Lueur d'espoir.",
   "Secret 2, Ticket d'attente : drop-le avec 701 Intelligence minimum (maps connues : [-5,16], [-3,15], [-2,16], [-2,17], [-3,14], [-2,18], [-4,20], [-4,19], [-7,18], [-5,20], [-5,18], [-3,16], toutes les salles du donjon). Va en [-4,22] parler à l'Esprit édenté et fais-lui comprendre que le cabinet est fermé : tu obtiens Dent cariée.",
   "Secret 3, Organe nécrosé : il faut 4 500 PV bonus en plus de tes PV de base (55 au niveau 1, +5 par niveau, soit 1 050 au niveau 200 et 5 550 PV au total). Maps connues : [-6,19], [-4,20], [-4,19], [-7,18], [-1,19], [-3,20], salles 2, 4 et 5 du donjon.",
   "Suite du secret 3 : clique en [-1,18] sur le squelette qui a laissé un mot (il accuse un Malter rouge), puis va en [-4,15] parler au Malrobo et bats-le seul (Malibi : 200 terre et Pesanteur ; Malagile : 120 air et +5 % critique ; Maltitude : 300 terre et vol de 25 Force). Tu obtiens Fumée ardente.",
   "Secret 4, Journal d'expédition anonyme : pas de condition connue, drop sur les maps autour du puits en [-5,19] ([-6,19], [-4,19], [-5,20], [-6,18], [-4,20], [-4,18], [-5,18]). Descends au fond du puits en [-5,19] et clique sur les ossements au centre : tu obtiens Os d'explorateur maladroit.",
   "Secret 5, Champignon vénéneux : il faut consommer une Enchanterelle pour avoir l'effet « Au-delà des apparences » (actif 10 combats). Elle se drop à 5 % de base sur les Malters de l'Orée enchantée, uniquement si tu as commencé ou terminé [Pas de fumée sans feu](/dofus/quetes/pas-de-fumee-sans-feu).",
   "Pour l'Enchanterelle, lance des combats de 2 à 4 monstres en parlant aux Malters de l'Orée enchantée, en [0,16], [-1,15], [-4,13], [-6,15], [-7,17], [-6,20], [-5,21] et [-4,23] ; les PNJ repoppent en 15 minutes et les idoles sont inutilisables sur ces monstres de quête, donc mise sur la prospection.",
   "Drop ensuite le Champignon vénéneux (maps connues : [-4,18], [-5,18], salle 2 du donjon) en gardant l'effet « Au-delà des apparences ». Va en [-3,20], parle à Malobyd et offre-lui le champignon : tu obtiens Mycète du dédale.",
   "Secret 6, Coffre verrouillé : condition inconnue (peut-être des maps précises). Maps connues : [-5,19], [-5,18], salles 1, 2, 3 et 5 du donjon.",
   "Suite du secret 6 : va en [-6,20] et ramasse la clé à la base du trio de champignons en haut à gauche (difficile à cliquer, zoome). Un combat en solo se lance (Lancer de Kamas : 20 eau jusqu'à 12 PO ; Vol de Pièces : 200 air en mêlée). Tu obtiens Clé d'un coffre.",
   "Secret 7, Couteau abîmé : il se drop uniquement sur Hell Mina (salle 5 du donjon) à 2 % de base. Va en [-5,16] et examine le tronc d'arbre au sol gravé « M + V » : tu obtiens Bois gravé.",
   "Une fois les 7 secrets percés, tu débloques le succès Cherche et trouve.",
   "Cette quête compte pour le succès : [Cherche et trouve](/dofus/succes/cherche-et-trouve)."
  ]
 },
 "faucher-cest-votre-metier": {
  "level": "Niveau 20 minimum — Sufokia (Fouilles sufokiennes)",
  "prerequisites": [
   "Être au moins niveau 20",
   "Avoir le métier Paysan au niveau 40 minimum",
   "Quête journalière"
  ],
  "launch": "Parlez à Vasca Degamo aux Fouilles sufokiennes en [21,14] (accès par l'entrée en [22,22]), sur le chemin de la base abyssale.",
  "reward": "20 009 XP, 552 kamas et 1 Parchemin de Paysan.",
  "plan": "Une quête de récolte : rapporter 15 Avoine Sauvage à Vasca Degamo, en une seule étape.",
  "important": "L'Avoine Sauvage est une ressource de quête introuvable en hôtel de vente ; elle ne tombe que sur l'avoine récoltée dans la Plaine des Sacarafeuilles ou le Champ des Ingalsse. La quête peut être refaite une fois par jour.",
  "steps": [
   "Rejoignez Vasca Degamo en [21,14] (entrée de la zone en [22,22]) ; vous devez être Paysan niveau 40 au minimum pour lancer la quête.",
   "Répondez que vous êtes paysan, puis choisissez de partir récolter de l'avoine sauvage.",
   "Récoltez de l'avoine dans la Plaine des Sacarafeuilles ou le Champ des Ingalsse jusqu'à obtenir 15 Avoine Sauvage (chaque avoine récoltée en donne une automatiquement).",
   "Rapportez les 15 Avoine Sauvage à Vasca Degamo en [21,14] via « Donner les ressources demandées » pour terminer la quête."
  ]
 },
 "ca-est-frugal-une-fois": {
  "level": "Niveau 90 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 90"
  ],
  "launch": "Parlez à Monsieur El au-dessus du zaap du château d'Amakna en [3,-6].",
  "reward": "1 580 654 XP, 19 760 kamas et 1 Boomerang du Warko Marron.",
  "plan": "Enquête sur la disparition de deux enfants, puis préparation d'un plat de Filtounga à offrir à la sorcière Paindep ; aucun combat.",
  "important": "Interrogez les habitants dans l'ordre indiqué. Le plat demande de nombreuses ressources (dont la Terrine Bontarienne, l'Huile de Noix, les Carrés de Chocolat Noir et le Pandapiler) : rassemblez-les avant de retourner voir Bol Pokuz.",
  "steps": [
   "Parlez à Monsieur El en [3,-6] et proposez de chercher les enfants disparus, puis à sa femme Madame El sur la même map : les enfants jouaient près de la fontaine du village.",
   "Interrogez dans l'ordre Marie Zoto en [6,-7] (elle ne sait rien), Fred Austère en [4,-6] (il a vu les enfants avec Jorg Dy), puis Jorg Dy en [1,0] qui mentionne une cabane en forêt et le désir d'Hans de capturer une dragodinde.",
   "Allez dans le Territoire des Dragodindes sauvages en [-12,8] et entrez dans la maison en pain d'épice : Paindep avoue détenir les enfants et ne les libérera que contre de quoi manger. Promettez de faire ce qu'il faudra.",
   "Consultez Bol Pokuz en [-2,-1] : il conseille la Filtounga mais n'en connaît pas la recette.",
   "Rendez-vous à Bonta en [-31,-52] chez Mouss Bouff et obtenez la Recette de la filtounga en expliquant qu'il s'agit de sauver des enfants ; il demande qu'on la lui rapporte ensuite.",
   "Montrez la recette à Bol Pokuz en [-2,-1] pour connaître la liste des ressources : 20 Fraise, 10 Orge, 3 Viande Exsudative, 2 Terrine Bontarienne (recette de chasseur), 5 Graine de Sésame, 4 Fleur de Gloutovore, 1 Huile de Noix (recette de paysan), 2 Citron, 3 Aubergine, 5 Pomme de Terre (sous-sols des milices), 3 Feuille de Salace, 4 Oignon, 8 Greuvette, 15 Kralamoure, 10 Carré de Chocolat Noir (Stayfun Bonnawa en [23,-27], 200 000 kamas pièce) et 1 Pandapiler (Hintikou en [20,-29], 40 kamas).",
   "Donnez tous les ingrédients à Bol Pokuz en [-2,-1], puis rapportez la recette à Mouss Bouff en [-31,-52].",
   "Revenez chez Bol Pokuz en [-2,-1] pour récupérer le Plat de Filtounga Tiède (vous gardez aussi un Plat de Filtounga : 51 à 250 Vie, 2000 points d'énergie et +1 Vitalité).",
   "Apportez le plat à Paindep en [-12,8] : elle l'adore et libère les enfants, ce qui termine la quête."
  ]
 },
 "on-marche-sur-des-oeufs": {
  "level": "Niveau 15 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 15",
   "Avoir terminé [Les principes d'Archie m'aident](/dofus/quetes/les-principes-darchie-maident)"
  ],
  "launch": "Elle démarre dans la foulée du dialogue avec la Conseillère Archie en [4,-19], Cité d'Astrub, à la fin de la quête précédente.",
  "reward": "12 454 XP, 303 kamas et 1 Dofawa.",
  "plan": "Infiltration d'un trafic de faux Dofus à Astrub : quatre PNJ à convaincre puis un combat contre Nowa, réalisable en groupe.",
  "important": "Il faut 40 kamas pour payer la bière à la taverne. Le combat contre Nowa peut se faire à plusieurs.",
  "steps": [
   "Archie vous explique qu'un trafic de faux Dofus sévit à Astrub et vous demande de vous faire passer pour un client prêt à acheter un Dofus au rabais.",
   "Allez à la taverne en [6,-18] : commandez une bière à Tek Abir (40 kamas), puis dites à Acidrik Fenlapanse que vous cherchez les Dofus et donnez-lui la bière.",
   "À l'étage, parlez à Huze Belli, dites que vous cherchez les Dofus et prétendez avoir hérité d'un joli magot de votre tatie Nadielle ; il vous envoie à un rendez-vous.",
   "Rejoignez Nowa en [2,-15] et donnez le mot de passe. Il réclame 10 000 kamas ; menacez-le pour révéler que vous êtes un espion, puis refusez son pot-de-vin de 10 kamas en vous disant incorruptible.",
   "Nowa s'enfuit : affrontez-le (combat possible en groupe). Ses sorts : Bambinvocation (invoque Tibambouto, environ 15 en air) et Déluge de coups (environ 20 en eau).",
   "Reparlez à Nowa pour l'escorter jusqu'à la Milice en [5,-19] et livrez-le à Badufron, qui vous laisse le faux Dofus et débloque la quête [Bière qui roule n'amasse pas mousse](/dofus/quetes/biere-qui-roule-namasse-pas-mousse).",
   "Retournez voir Archie en [4,-19] pour annoncer l'arrestation du trafiquant pandawa : la quête se termine et la conversation donne la suite, [Conseil de classe](/dofus/quetes/conseil-de-classe).",
   "Cette quête débloque : [Bière qui roule n'amasse pas mousse](/dofus/quetes/biere-qui-roule-namasse-pas-mousse) · [Conseil de classe](/dofus/quetes/conseil-de-classe).",
   "Cette quête compte pour le succès : [Un citoyen modèle](/dofus/succes/un-citoyen-modele)."
  ]
 },
 "restauration-rapide": {
  "level": "Niveau 30 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 30",
   "Avoir terminé [L'histoire en mouvement](/dofus/quetes/lhistoire-en-mouvement)"
  ],
  "launch": "Elle se lance à la suite de la quête précédente, auprès d'Aisling en [7,-19], Cité d'Astrub.",
  "reward": "35 897 XP, 740 kamas et 1 L'Aurore Pourpre (part. 1) - Fragments retrouvés IX.",
  "plan": "Faire restaurer un livre calciné par le Mage Ax : récolte de deux ressources de quête (dont un combat en groupe) puis retour chez Prim et Aisling.",
  "important": "Le combat en [1,-28] est contre deux Milimulou en maraude ; il peut se faire à plusieurs.",
  "steps": [
   "Aisling en [7,-19] vous envoie faire examiner le livre par le Mage Ax.",
   "Voyez le Mage Ax en [3,-21], expliquez votre problème et montrez le livre calciné : un sortilège peut en retranscrire le contenu s'il reçoit deux ressources de quête.",
   "Entrez dans la ferme en [0,-32] et cliquez sur le biberon pour obtenir du Lailait de boufette.",
   "En [1,-28], cliquez sur le tronc d'arbre au sol : combat contre 2 Milimulou en maraude (environ 50 en terre au corps à corps, ils se donnent des PA/PM). Vous obtenez un morceau d'écorce centenaire.",
   "Rapportez le lailait et l'écorce au Mage Ax en [3,-21] ; il transfère le contenu du livre sur l'écorce.",
   "Donnez l'écorce à Prim en [7,-19] en expliquant qu'un texte ancien y est gravé ; le gobelin le recopie et annonce qu'Aisling a du nouveau sur le dragon.",
   "Montez à l'étage et dites à Aisling que la restauration est entre les mains de Prim : elle s'est fait voler par des rats de bibliothèque un parchemin trouvé sur le dragon d'Astrub. La quête se termine et la conversation débloque [De vrais rats de bibliothèque](/dofus/quetes/de-vrais-rats-de-bibliotheque).",
   "Cette quête débloque : [De vrais rats de bibliothèque](/dofus/quetes/de-vrais-rats-de-bibliotheque).",
   "Cette quête compte pour le succès : [La grande biblioquête](/dofus/succes/la-grande-biblioquete)."
  ]
 },
 "les-as-de-la-cambriole": {
  "level": "Niveau 40 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 40",
   "Avoir lancé [Combat de rue](/dofus/quetes/combat-de-rue)"
  ],
  "launch": "Parlez à Cindy Cah en [5,-17], Cité d'Astrub.",
  "reward": "127 134 XP, 2 380 kamas et 1 Clef de la Cache de Kankreblath.",
  "plan": "Se rapetisser avec une Baguette Rikiki pour vaincre des Vilinsekts dans leurs planques et récupérer 15 Caissettes de Babioles.",
  "important": "Équipez la Baguette Rikiki au corps à corps pour entrer dans une planque ; une fois à l'intérieur, vous pouvez remettre votre arme habituelle.",
  "steps": [
   "Cindy Cah en [5,-17] explique que des voleurs minuscules dépouillent les Astrubiens : acceptez de reprendre les objets volés en combattant les Vilinsekts.",
   "Procurez-vous (fabrication ou achat) une Baguette Rikiki et équipez-la à la place de votre arme de corps à corps.",
   "Entrez dans les planques des Vilinsekts, situées en [6,-15], [1,-16], [4,-19] et [6,-21].",
   "Battez des Vilinsekts jusqu'à obtenir 15 Caissettes de Babioles (le butin est automatique).",
   "Rapportez les objets volés à Cindy Cah en [5,-17] pour recevoir la Clef de la Cache de Kankreblath. La quête se termine et débloque une étape de [Combat de rue](/dofus/quetes/combat-de-rue).",
   "Cette quête débloque : [Combat de rue](/dofus/quetes/combat-de-rue).",
   "Cette quête compte pour le succès : [Mercenaire d'acier](/dofus/succes/mercenaire-dacier)."
  ]
 },
 "la-petite-mission-dans-la-prairie": {
  "level": "Niveau 20 — Prairies d'Astrub",
  "prerequisites": [
   "Niveau recommandé : 20"
  ],
  "launch": "Parlez à la Mercenaire d'Astrub dans les Prairies d'Astrub en [3,-14].",
  "reward": "17 199 XP, 390 kamas, 2 Peau de Larve Bleue et 2 Peau de Larve Orange.",
  "plan": "Éliminer 10 larves, garder trois gobelins prisonniers à la place de la mercenaire, puis les affronter en [3,-9] dans un combat possible en groupe.",
  "important": "Les 10 Morceaux de larve se récupèrent automatiquement sur la map de départ et les deux maps adjacentes. Refusez toutes les offres de Luki Loushiano.",
  "steps": [
   "La Mercenaire d'Astrub en [3,-14] surveille trois gobelins condamnés à des travaux d'intérêt général qui se plaignent des larves : proposez de réduire leur nombre.",
   "Tuez des larves sur la map actuelle et les deux maps adjacentes jusqu'à obtenir 10 Morceaux de larve (butin automatique).",
   "Retournez voir la Mercenaire en [3,-14] ; acceptez de la remplacer un instant pour qu'elle aille à l'atelier des façonneurs.",
   "Parlez à Luki Loushiano et refusez ses offres (kamas, puis ragoût de morve) ; il feint le retour de la mercenaire et les gobelins s'enfuient.",
   "Retrouvez les gobelins en [3,-9] et parlez à Alka Traz pour lancer le combat (possible en groupe, sort Javeline : environ 15 en neutre).",
   "Après le combat, excusez-vous auprès de la Mercenaire d'Astrub sur la même map pour terminer la quête.",
   "Cette quête compte pour le succès : [Escapades et embuscades](/dofus/succes/escapades-et-embuscades)."
  ]
 },
 "kartier-tremai-se-met-a-table": {
  "level": "Niveau 20 — Port de Madrestam",
  "prerequisites": [
   "Niveau recommandé : 20",
   "Avoir terminé [Gros œuvres au château d'Allister](/dofus/quetes/gros-oeuvres-au-chateau-dallister)"
  ],
  "launch": "Parlez à Kartier Tremai au Port de Madrestam en [10,-1].",
  "reward": "68 796 XP, 1 560 kamas, 10 Noisette et 1 Parchemin Doré.",
  "plan": "Aider Kartier à organiser un dîner romantique : rassembler les ingrédients et une alliance, essuyer deux refus, puis inviter Guedin Loursgro autour d'une bière.",
  "important": "Les Bougies Rouges se récupèrent en objets de quête sur les Mineurs Sombres. Pour l'alliance : hôtel de vente des bijoutiers, ou Azra Lazarus en [0,2] contre 25 Or et 1 000 kamas.",
  "steps": [
   "Kartier Tremai en [10,-1] veut un dîner aux chandelles pour celle qu'il aime : acceptez de l'aider.",
   "Rapportez-lui 6 Pétale de Rose Démoniaque, 8 Beignet de Greuvette, 4 Truite Flambée, 2 Michette, 2 Carasau et 5 Bougie Rouge.",
   "Procurez-lui aussi 1 Alliance (hôtel de vente des bijoutiers, ou chez Azra Lazarus en [0,2]) et donnez-la-lui.",
   "Invitez Monabella en [11,2] : elle refuse. Retournez l'annoncer à Kartier en [10,-1].",
   "Invitez Verumacha en [8,-4] : second refus. Retournez l'annoncer à Kartier en [10,-1].",
   "Kartier préfère inviter un ami pour boire une bière : allez voir Guedin Loursgro en [9,-1] (map de gauche), un Panda qui ne refuse pas une invitation à boire.",
   "Procurez-vous 12 Bière d'Amakna (Taverne d'Amakna, salle de gauche) et donnez-les à Kartier Tremai en [10,-1] pour terminer la quête.",
   "Cette quête débloque : [La belle ermite](/dofus/quetes/la-belle-ermite).",
   "Cette quête compte pour le succès : [Le vallon du château](/dofus/succes/le-vallon-du-chateau)."
  ]
 },
 "usuwpation-didentite": {
  "level": "Niveau 50 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 50",
   "Avoir terminé [Info pour un vrai traître](/dofus/quetes/info-pour-un-vrai-traitre)"
  ],
  "launch": "Parlez à Vil Smisse en [7,-5], Château d'Amakna, à la suite de la quête précédente.",
  "reward": "489 037 XP, 8 352 kamas, 1 Champignon Luidegît et 5 Métaria jaune.",
  "plan": "Se transformer en Wabbit grâce à une potion, tenter de se faire passer pour le Prince devant l'Intendant, puis livrer un combat contre un Chef de Guerre Bouftou.",
  "important": "Une fois transformé en Prince Wabbit, ne lancez aucun combat avant de voir l'Intendant : vous perdriez l'apparence.",
  "steps": [
   "Vil Smisse en [7,-5] veut que vous vous fassiez passer pour le Prince afin d'empêcher l'union d'Allisteria : acceptez.",
   "Allez à l'atelier des alchimistes en [1,16] voir Uba Tessé, qui a besoin de l'aide de collègues : acceptez d'aller les rencontrer.",
   "Récupérez le recueil de la formule de potion de transformation auprès de Boff Chalon en [-2,-2], un parchemin chez Kande Boffler en [4,12], puis le dernier parchemin chez Benn Zin en [1,31].",
   "Montrez la formule à Uba Tessé en [1,16] ; il demande de réunir la recette : 2 Bâton du Grand Pa Wabbit (objet), 5 Oreilles du Tiwabbit, 5 Cawotte, 1 Estomac de Wo Wabbit, 50 Sauge et 10 Patte de Wabbit.",
   "Donnez les ressources à Uba Tessé, puis reparlez-lui pour être transformé en Prince Wabbit.",
   "Au Château d'Amakna en [4,-6] (salle de gauche), annoncez à l'Intendant San Lavalss que vous êtes le Prince Wabbit ; vous êtes démasqué faute d'accent wabbit.",
   "Combat contre 1 Chef de Guerre Bouftou (sort Morsure de Guerre : environ 100 en eau).",
   "Retournez voir Vil Smisse en [7,-5] pour annoncer l'échec : il vous demande un œuf de nid de Tofu Obèse. La quête se termine et débloque [Tomber sur un bec](/dofus/quetes/tomber-sur-un-bec).",
   "Cette quête débloque : [Tomber sur un bec](/dofus/quetes/tomber-sur-un-bec).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "un-mawiage-pwincier": {
  "level": "Niveau 70 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 70",
   "Avoir terminé [Suite Woyale](/dofus/quetes/suite-woyale)"
  ],
  "launch": "Parlez à l'Intendant San Lavalss au château d'Amakna en [4,-6].",
  "reward": "521 195 XP et 7 536 kamas.",
  "plan": "Préparer le mariage du Prince : rapporter des Cawotte, récupérer la robe de la mariée à Bonta contre des étoffes, puis retrouver le Prince d'Wa.",
  "important": "Il faut 4 Cawotte, puis 4 Étoffe du Wabbit à échanger contre la robe.",
  "steps": [
   "Parlez à l'Intendant San Lavalss en [4,-6] : il demande 4 Cawotte pour les convives Wabbits.",
   "Rapportez-lui les 4 Cawotte.",
   "Allez en [-33,-54] voir Paro Cabanne pour récupérer la robe de la mariée en échange de 4 Étoffe du Wabbit.",
   "Ramenez la robe à l'Intendant en [4,-6].",
   "Allez parler au Prince d'Wa à l'entrée du Château : la quête se termine. En continuant la discussion, vous devrez le défendre et obtiendrez [Qui veut la peau du Wabbit ?](/dofus/quetes/qui-veut-la-peau-du-wabbit).",
   "Cette quête débloque : [Qui veut la peau du Wabbit ?](/dofus/quetes/qui-veut-la-peau-du-wabbit).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "munster-leve-le-mystere": {
  "level": "Niveau 80 — Forêt des Abraknydes",
  "prerequisites": [
   "Être au moins niveau 80",
   "Avoir terminé [Arak-haï en pagaille](/dofus/quetes/arak-hai-en-pagaille)"
  ],
  "launch": "Parlez à Cornelia, garde forestière, à l'Orée de la forêt des Abraknydes en [-6,-10].",
  "reward": "1 580 654 XP, 19 760 kamas et 1 Sceau Sylvestre (permet de fabriquer l'Alliance des Forestiers).",
  "plan": "Enquête auprès de l'inventeur Hel Munster sur les Arak-haï : capture d'un Gargantûl, infiltration déguisé en Arak-haï, donjon Domaine Ancestral, puis rencontre avec Silvosse.",
  "important": "Ne lancez aucun combat une fois transformé en Arak-haï, sinon l'enchantement disparaît. Dans l'atelier de Hel, ne cliquez pas au hasard sous peine de malédiction. Il faut terminer le donjon Domaine Ancestral.",
  "steps": [
   "Cornelia en [-6,-10] pense que le Chêne Mou ne laissera pas la reine Nyée envahir la forêt et vous conseille de consulter Hel Munster.",
   "Rendez-vous dans l'atelier de forgemagie de Hel Munster en [-5,-13] et interrogez-le sur les Arak-haï : il veut qu'on lui capture un Gargantûl et vous confie une Cage Magique.",
   "À l'orée de la forêt en [-10,-6], parlez au Gargantûl Solitaire pour le capturer (il peut vous agresser) ; vous obtenez un Gargantûl en Cage.",
   "Rapportez-le à Hel Munster en [-5,-13], puis prenez la Potion Magique dans son atelier et donnez-la-lui pour endormir la créature.",
   "Hel veut un œuf de la reine et vous propose de vous transformer en Arak-haï : apportez-lui 6 Glande d'Arak-haï (environ 6,4 % de drop sur les monstres de type Arak-haï).",
   "Avalez la boue noirâtre pour vous transformer, puis allez devant le donjon en [-6,-15] sans entrer dans la maison (pour ne pas traumatiser Saule).",
   "Cliquez sur les barreaux de la cave du Sadida mort pour prendre un Oeuf d'Arak-haï, puis rapportez-le à Hel Munster en [-5,-13].",
   "Hel décèle une magie ancestrale : rendez-vous en [-9,-14] pour faire le donjon Domaine Ancestral.",
   "Après le donjon, parlez à l'Abraknyde Ancestral des Arak-haï ; menacez-le de plumer ses corbacs pour qu'il avoue avoir ensorcelé Nyée par accident.",
   "Racontez tout à Hel Munster en [-5,-13] : il vous apprend que quelqu'un vous attend dans la clairière de la Forêt Sombre.",
   "En [-11,-13], cliquez sur la statue au milieu de la clairière pour faire apparaître Silvosse, qui accepte de retenir les Arak-haï à condition que vous empêchiez les soldats d'entrer dans la forêt.",
   "Retournez voir Cornelia en [-6,-10] et dites-lui que les soldats d'Amakna ne doivent pas intervenir : elle part prévenir le Colonel Rumo et vous donne le Sceau Sylvestre. La quête débloque [L'art de la langue de bois](/dofus/quetes/lart-de-la-langue-de-bois).",
   "Cette quête débloque : [L'art de la langue de bois](/dofus/quetes/lart-de-la-langue-de-bois).",
   "Cette quête compte pour le succès : [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "peche-aux-krabouilleurs": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Quête journalière"
  ],
  "launch": "Parlez à Estave Guiffel à Sufokia en [22,19].",
  "reward": "2 100 000 XP, 43 980 kamas et 5 Pile Steamer.",
  "plan": "Quête journalière de chasse : ramener 4 Spécimens de Krabouilleurs à Estave Guiffel.",
  "important": "Les Spécimens de Krabouilleurs tombent à 100 % sur les Krabouilleurs de la salle des Courants et de la salle des Abîmes.",
  "steps": [
   "Parlez à Estave Guiffel en [22,19] pour obtenir des informations sur la base abyssale : les piles steamers ouvrent certaines portes et les ascenseurs sont gardés. Passionné de bricolage, il veut étudier des automates.",
   "Combattez les Krabouilleurs dans la salle des Courants et la salle des Abîmes jusqu'à obtenir 4 Spécimens de Krabouilleurs.",
   "Rapportez les 4 spécimens à Estave Guiffel en [22,19] pour terminer la quête.",
   "Cette quête compte pour le succès : [Test d'étanchéité](/dofus/succes/test-detancheite)."
  ]
 },
 "topo-le-petit-robot": {
  "level": "Niveau 200 — Ancienne Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Avoir terminé [Il y a de l'électricité dans l'eau](/dofus/quetes/il-y-a-de-lelectricite-dans-leau)"
  ],
  "launch": "Parlez à Marine Ancrenage dans l'Ancienne Sufokia en [22,30].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Queue de Mantaze.",
  "plan": "Escorter le robot Topo à travers plusieurs maps de l'Ancienne Sufokia, avec quelques combats, après avoir obtenu un Sceau des fondateurs.",
  "important": "Le Sceau des fondateurs peut être acheté en hôtel de vente des ressources. Avant d'escorter Topo, lancez les quêtes [Nos chairs voisines](/dofus/quetes/nos-chairs-voisines) et [Le vieux gob et la mer](/dofus/quetes/le-vieux-gob-et-la-mer), qui demandent du butin sur les monstres de la zone, car des combats aléatoires peuvent survenir.",
  "steps": [
   "Marine Ancrenage vous envoie voir Prosper Meraimée ; entrez dans la maison sur la même map et annoncez que Marine vous envoie.",
   "Prosper veut envoyer une pikosonde faire des relevés dans l'Ancienne Sufokia ; il faudra l'accompagner et posséder un Sceau des fondateurs. Il vous remet une Marque des grands fonds.",
   "Fabriquez le Sceau des fondateurs (bijoutier niveau 200) avec 50 Bave de Mol Usk, 50 Pince de Crabe Yoloniste, 50 Écaille de Gambaf, 10 Écume de mer, 20 Patelle, 20 Quisnoa, la Marque des grands fonds et 1 Ambre des profondeurs (vendu par Pinke Tada devant le bassin), ou achetez-le directement.",
   "Rapportez le sceau à Prosper Meraimée : vous obtenez l'Ardoise technomagique et Topo.",
   "Rejoignez l'ascenseur de l'Ancienne Sufokia en [23,28] et descendez, puis allez sur la map de gauche et surveillez les alentours pendant que Topo fait ses relevés (un combat aléatoire peut se déclencher sur chaque map).",
   "Allez en [24,29] : un combat se lance contre deux monstres de la zone avec Topo (possible en groupe).",
   "Troisième site en [23,30] : surveillez les alentours, puis escortez Topo jusqu'en [23,31] et surveillez encore. Un nouveau combat se lance, sans Topo.",
   "Retrouvez Topo, réfugié sur la map cachée derrière la grosse cuve, puis traversez la map pour cliquer sur les hiéroglyphes en marchant uniquement sur les bonnes dalles (tracées en rouge).",
   "Reparlez à Topo et ramenez-le vers la ville submergée : retrouvez Prosper Meraimée en [22,28] et annoncez le succès de la mission. La quête débloque [Piège de crystal](/dofus/quetes/piege-de-crystal).",
   "Cette quête débloque : [Piège de crystal](/dofus/quetes/piege-de-crystal).",
   "Cette quête compte pour le succès : [La mer en héritage](/dofus/succes/la-mer-en-heritage)."
  ]
 },
 "sur-fond-de-crise": {
  "level": "Niveau 200 — Domaine des Trithons",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Avoir terminé [Stratégie en Trithon Réel](/dofus/quetes/strategie-en-trithon-reel)"
  ],
  "launch": "Parlez de nouveau à la Lieutenant Trenne dans le Domaine des Trithons en [21,27].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Moustache de Rilur.",
  "plan": "Obtenir un accélérateur de propulsion pour descendre dans la faille des Trithons, puis un combat en solo aux côtés de Poulpallas contre un Grofond Géant.",
  "important": "Dans le combat, gardez Poulpallas en vie : s'il meurt, le combat se termine. Jouez à distance tant que le Grofond ne peut pas vous attirer et frappez sans vous éloigner trop de Poulpallas, pour que le monstre alterne ses cibles.",
  "steps": [
   "Lieutenant Trenne propose de descendre dans la faille des Trithons, mais votre propulseur doit être amélioré.",
   "Voyez Pinke Tada en [23,24] devant le bassin et parlez-lui de l'accès à la faille : il vous oriente vers Stim Power.",
   "Allez à la Base Abyssale (entrée en [22,22]), descendez par l'ascenseur jusqu'à la salle des Courants, puis rejoignez Stim Power (haut, gauche, droite, haut, droite depuis l'ascenseur) et parlez-lui de l'exploration de la faille.",
   "Stim vous donne sa recette et une Hélice en laiton. Faites fabriquer un accélérateur de propulsion par un tailleur niveau 200 : 50 Lanterne de Tourthon, 50 Encre de Poulpée, 50 Trident de Tryde, 10 Écume de mer, 20 Patelle, 20 Bois d'Aquajou, l'Hélice en laiton et 1 Ambre des profondeurs (chez Pinke Tada) ; il existe aussi à l'achat en hôtel de vente.",
   "Retournez voir Stim Power dans la base abyssale (depuis l'ascenseur des Courants : gauche, bas, droite, droite, droite), puis descendez dans la faille des Trithons en [21,28] en cliquant sur le tourbillon.",
   "Dans la faille, allez en [19,31] parler à Poulpallas : combat en solo contre un Grofond Géant. Ses sorts : Tentacules Fétides (environ 600 en vol de vie), Sphère Corrosive (environ 550 en vol de vie, zone de rayon 3, état pesanteur 1 tour) et Attraction Répugnante (environ 300 en vol de vie, attire en ligne, retire 1 PM).",
   "Après le combat, reparlez à Poulpallas, puis montrez l'accélérateur de propulsion à Lieutenant Trenne en [21,27].",
   "Trenne vous demande de raconter votre aventure à Dame Askina, sur la même map : la quête se termine et débloque [Risquer un œil](/dofus/quetes/risquer-un-oeil).",
   "Cette quête débloque : [Risquer un œil](/dofus/quetes/risquer-un-oeil).",
   "Cette quête compte pour le succès : [La guerre des profondeurs](/dofus/succes/la-guerre-des-profondeurs)."
  ]
 },
 "de-mal-en-impie": {
  "level": "Niveau 200 — Palais de Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200",
   "Avoir terminé [Il suffira d'un signe](/dofus/quetes/il-suffira-dun-signe)"
  ],
  "launch": "Parlez à la Reine Viktorie au Palais de Sufokia en [23,24].",
  "reward": "5 250 000 XP, 87 960 kamas, 10 Perle des profondeurs et 5 Flûte de Klûtiste.",
  "plan": "Faire le donjon de Koutoulou, puis combattre le Prêtre en jaune et ses alliés avec le Capitaine Skaille avant de faire votre rapport à la Reine.",
  "important": "Avant le donjon, pensez à lancer la quête [L'odeur devant le seuil](/dofus/quetes/lodeur-devant-le-seuil), qui demande du butin sur les monstres de la zone (il faut avancer un peu dedans). Le donjon de Koutoulou est obligatoire.",
  "steps": [
   "La Reine Viktorie vous demande de vous rendre au temple de Koutoulou.",
   "Entrez dans le temple de Koutoulou en [27,26].",
   "Donnez la clef à Sanazero pour accéder au donjon, puis faites le donjon de Koutoulou.",
   "Après avoir vaincu Koutoulou, parlez au Capitaine Skaille, puis au Prêtre en jaune (« Avancer ») : combat contre le Prêtre en jaune, deux Klûtistes et un N'yalg, possible en groupe, le Capitaine Skaille vous accompagnant.",
   "Parlez à Pollie Perkine qui vous remercie de l'avoir sauvée, puis au Capitaine Skaille.",
   "Retournez voir la Reine Viktorie en [23,24], annoncez fièrement votre victoire sur le prêtre en jaune puis inclinez-vous et partez. La quête débloque l'un des prérequis de [Le héros de Sufokia](/dofus/quetes/le-heros-de-sufokia).",
   "Cette quête débloque : [Le héros de Sufokia](/dofus/quetes/le-heros-de-sufokia).",
   "Cette quête compte pour le succès : [L'appel de Koutoulou](/dofus/succes/lappel-de-koutoulou)."
  ]
 },
 "qui-a-la-plus-grosse": {
  "level": "Niveau 200 — Baie de Sufokia, Domaine des Trithons",
  "prerequisites": [
   "Niveau recommandé : 200"
  ],
  "launch": "Parlez à Frédyglb Rardé dans la Baie de Sufokia (Domaine des Trithons) en [20,27].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Lanterne de Tourthon.",
  "plan": "Faire réparer la machine d'un Trithon par l'assistant de Deks : collecte de pièces, puis un combat en solo pour protéger l'assistant.",
  "important": "Le combat se fait seul et vous devez protéger l'assistant.",
  "steps": [
   "Frédyglb Rardé en [20,27] craint la pêche intensive : il doit cuisiner pour un concours mais sa machine est cassée et il lui faut un steamer pour la réparer.",
   "Remontez au Palais parler à l'assistant de Deks en [23,24] : il accepte d'aider, mais il faudra le protéger.",
   "Retournez en [20,27] et demandez à l'assistant s'il peut réparer la machine : il dresse la liste du matériel nécessaire.",
   "Remontez en [23,24] devant le bassin et demandez des pièces de rechange à Pinke Tada en insistant sur l'urgence.",
   "Au retour, cliquez sur la tôle accrochée au mur en [24,27] pour récupérer des morceaux de tôle.",
   "Donnez le tout à l'assistant qui vous attend en [20,27] : un combat en solo se lance pour le protéger pendant la réparation.",
   "Après le combat, remerciez l'assistant de Deks, puis annoncez à Frédyglb que sa machine est réparée pour terminer la quête.",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "collier-de-perles-en-vinaigrette": {
  "level": "Niveau 30 — Sufokia (Rivage sufokien)",
  "prerequisites": [
   "Niveau recommandé : 30",
   "Quête journalière"
  ],
  "launch": "Parlez à Jemas Kooc à Sufokia en [16,25].",
  "reward": "28 718 XP et 2 220 kamas.",
  "plan": "Quête journalière de récolte : ouvrir des coquillages pour rapporter 10 Perle de Sable à Jemas Kooc.",
  "important": "Les coquillages ne donnent pas toujours une perle (ils peuvent contenir un agrégat de sel marin) : ouvrez-en plus de 10 si besoin. Vous pouvez lancer en parallèle [Pattes aux œufs frais](/dofus/quetes/pattes-aux-oeufs-frais), l'autre activité proposée par Jemas Kooc.",
  "steps": [
   "Parlez à Jemas Kooc en [16,25] et répondez « Opter pour la recherche de perles » parmi les deux activités proposées.",
   "Ouvrez les coquillages du Rivage sufokien en cliquant dessus jusqu'à obtenir 10 Perle de Sable.",
   "Rapportez les 10 perles à Jemas Kooc en [16,25] via « Donner les objets demandés » pour terminer la quête.",
   "Cette quête compte pour le succès : [Le bon air de la mer d'Asse](/dofus/succes/le-bon-air-de-la-mer-dasse)."
  ]
 },
 "cest-du-costaud": {
  "level": "Niveau 45 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 45",
   "Quête journalière"
  ],
  "launch": "Parlez au Commandant Costaud à Sufokia en [17,28].",
  "reward": "128 326 XP et 5 810 kamas.",
  "plan": "Quête journalière de combat : vaincre 11 monstres au nord de Sufokia, puis terminer.",
  "important": "Il s'agit d'une quête journalière qui comporte uniquement des combats.",
  "steps": [
   "Demandez du travail au Commandant Costaud en [17,28] : il vous charge de corriger les bandits au nord de Sufokia.",
   "Vainquez 5 Bandit du clan des Roublards, 2 Mineur Sombre, 2 Forgeron Sombre et 2 Boulanger Sombre pour terminer la quête.",
   "Cette quête compte pour le succès : [Sufokons ensemble](/dofus/succes/sufokons-ensemble)."
  ]
 },
 "un-pendule-pour-guider-ses-pas": {
  "level": "Niveau 40 à 200 — Orée enchantée, Forêt Maléfique",
  "prerequisites": [
   "Niveau recommandé : entre 40 et 200"
  ],
  "launch": "Parlez à Lanseuft de Troille à l'Orée enchantée en [-5,13].",
  "reward": "63 567 XP, 1 190 kamas et l'accès à la zone Dédale du Dark Vlad de la Forêt Maléfique.",
  "plan": "Fournir trois ressources à Lanseuft de Troille, attendre 3 minutes la fabrication d'un pendule, puis le tester.",
  "important": "Il faut attendre au moins 3 minutes avant de reparler à Lanseuft ; trop tôt, il vous demande de repasser.",
  "steps": [
   "Demandez à Lanseuft de Troille, gardien des profondeurs de la Forêt Maléfique, à entrer dans la forêt en [-5,13] ; malgré ses avertissements sur le labyrinthe, il propose de fabriquer un pendule d'orientation mais lui manque des ressources.",
   "Procurez-vous 1 Chaînes Brisées, 1 Ebonite et 1 Scalp de Bwork Archer.",
   "Retournez en [-5,13] et remettez-lui les objets demandés : il les juge corrects et vous demande de patienter.",
   "Attendez au moins 3 minutes, puis demandez-lui si le pendule est prêt pour recevoir 1 Pendule de Lanseuft.",
   "Utilisez le Pendule de Lanseuft depuis votre inventaire de quête pour le tester : la quête se termine et vous accédez au Dédale du Dark Vlad.",
   "Le Dédale du Dark Vlad s'ouvre par cinq accès : [-5,13] vers le bas, [-7,16] vers la droite, [-6,20] vers la droite, [-5,23] vers le haut et [0,16] vers le bas. La quête débloque aussi [Le mal qui fait bien](/dofus/quetes/le-mal-qui-fait-bien).",
   "Cette quête débloque : [Le mal qui fait bien](/dofus/quetes/le-mal-qui-fait-bien).",
   "Cette quête compte pour le succès : [Mortelle randonnée](/dofus/succes/mortelle-randonnee)."
  ]
 },
 "pecher-cest-votre-metier": {
  "level": "Niveau 20 minimum — Sufokia (Fouilles sufokiennes)",
  "prerequisites": [
   "Avoir dépassé le niveau 19.",
   "Être Pêcheur niveau 40 minimum.",
   "Quête journalière, relançable une fois par jour."
  ],
  "launch": "Parlez à Vasca Degamo aux Fouilles sufokiennes en [21,14] (accès par l'entrée en [22,22]), sur le chemin de la base Abyssale de Sufokia.",
  "reward": "20 009 XP, 552 kamas et 1 Parchemin de Pêcheur.",
  "plan": "Quête journalière courte : vous pêchez 10 Kralamoures Devin puis les rapportez à Vasca Degamo.",
  "important": "Les Kralamoures Devin sont des ressources de quête qui ne s'achètent pas en hôtel de vente : elles s'obtiennent uniquement en pêchant des Crabes au Rivage Sufokien ou à la Péninsule des gelées. La quête existe aussi pour les autres métiers de récolte : [Cueillir, c'est votre métier](/dofus/quetes/cueillir-cest-votre-metier), [Bûcher, c'est votre métier](/dofus/quetes/bucher-cest-votre-metier), [Chasser, c'est votre métier](/dofus/quetes/chasser-cest-votre-metier), [Piocher, c'est votre métier](/dofus/quetes/piocher-cest-votre-metier) et [Faucher, c'est votre métier](/dofus/quetes/faucher-cest-votre-metier).",
  "steps": [
   "Rendez-vous en [21,14] (entrée de la zone en [22,22]) et parlez à Vasca Degamo ; il faut être pêcheur niveau 40 minimum pour lancer la quête.",
   "Répondez que vous êtes pêcheur, puis choisissez de partir pêcher des Kralamoures Devin.",
   "Pêchez des Crabes dans la zone du Rivage Sufokien ou de la Péninsule des gelées : chaque Crabe pêché vous donne automatiquement un Kralamoure Devin (cela ne fonctionne pas ailleurs). Il en faut 10.",
   "Rapportez les 10 Kralamoures Devin à Vasca Degamo en [21,14] et choisissez de donner les ressources demandées pour terminer la quête."
  ]
 },
 "la-faux-maudite": {
  "level": "Niveau 200 — Province d'Amakna (Champ des Ingalsse)",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Posséder 1 Épée Maudite du Saigneur Guerrier dans l'inventaire."
  ],
  "launch": "Parlez à Farle Ingalsse au Champ des Ingalsse en [5,6], épée maudite en main.",
  "reward": "1 Faux Maudite du Saigneur Guerrier.",
  "plan": "Vous échangez votre Épée Maudite du Saigneur Guerrier, ainsi qu'une Racine Huzohide servant de manche, contre une faux auprès de Farle Ingalsse.",
  "important": "L'épée est perdue pendant la quête, et la faux obtenue coûte globalement moins cher que l'épée : ne la faites que pour augmenter votre nombre de quêtes accomplies ou si la faux vous intéresse vraiment. Comparée à l'épée, elle coûte 1 PA de moins et offre 10 caractéristiques de plus par élément, mais donne 125 vitalité et 5 dommages sur coups critiques en moins.",
  "steps": [
   "Procurez-vous une Épée Maudite du Saigneur Guerrier (achat ou fabrication par un forgeron niveau 200 minimum) avec : 1 Griffe Rose, 1 Griffe de Grizmine, 1 Goultard, 1 Razielle, 1 L'Epée Rilleuse, 1 Epée du Chevalier de Glace, 1 Fausse Griffe de Ceangal et 1 Karnak.",
   "Rendez-vous en [5,6] et parlez à Farle Ingalsse : en voyant l'épée maudite, il propose de la transformer en faux.",
   "Il demande une autre arme comme manche : une Racine Huzohide, à acheter ou à fabriquer avec un sculpteur niveau 88 minimum.",
   "Recette de la Racine Huzohide : 2 Carapace du Mantiscore, 2 Bakélélite, 3 Plume du Rasboul Majeur, 8 Boule de Boulépique, 3 Queue de Scordion Bleu et 1 Écorce de Liroye Merline.",
   "Retournez en [5,6] auprès de Farle Ingalsse et remettez-lui l'épée et la racine ; il les combine pour forger la faux.",
   "Farle vous conseille d'éviter de faucher du blé avec cette arme, sous peine de mettre le feu aux champs. Vous recevez la Faux Maudite du Saigneur Guerrier."
  ]
 },
 "conseil-de-classe": {
  "level": "Niveau 10 — Astrub (Cité d'Astrub)",
  "prerequisites": [
   "Avoir dépassé le niveau 9.",
   "Avoir terminé [On marche sur des oeufs](/dofus/quetes/on-marche-sur-des-oeufs)."
  ],
  "launch": "La quête démarre directement à la suite de la précédente, auprès de la Conseillère Archie à la Cité d'Astrub en [4,-19].",
  "reward": "10 319 XP.",
  "plan": "Archie vous envoie rencontrer le responsable de votre classe ; une seule conversation suffit à terminer la quête et à débloquer votre quête de classe.",
  "important": "La quête suivante dépend de votre classe (voir la liste des étapes) : notez bien le point de rencontre correspondant à votre classe, certaines coordonnées étant suivies d'un point d'exclamation.",
  "steps": [
   "Parlez à la Conseillère Archie en [4,-19] : elle a mentionné votre exploit précédent au responsable de votre classe.",
   "Rendez-vous auprès du responsable de votre classe : Bellaphone [5,-19!], Crâ [2,-16], Ecaflip [6,-18!], Eliotrope [7,-19], Eniripsa [3,-21!], Enutrof [1,-17!], Feca [4,-15!], Forgelance [4,-19!] (à l'étage de la tour du conseil), Huppermage [6,-17!], Iop [5,-19!].",
   "Suite des lieux : Ouginak [4,-15!], Osamodas [2,-15], Pandawa [6,-18!], Roublard [5,-15!], Sacrieur [5,-20!], Sadida [1,-16!], Sram [3,-16], Steamer [1,-21], Xélor [4,-19!], Zobal [7,-15!].",
   "Parlez à ce responsable et choisissez de vous présenter : la quête se termine et votre quête de classe est débloquée.",
   "Quêtes de classe débloquées : Bellaphone [Patt patrouille](/dofus/quetes/patt-patrouille), Crâ C'est pour ta pomme, Ecaflip Au petit malheur la chance, Eliotrope Un rayon de soleil, Eniripsa Piques de solution, Enutrof La fête de la chocopépite, Feca Tournée d'inspection, Forgelance [La routine anodine du chevalier citadin](/dofus/quetes/la-routine-anodine-du-chevalier-citadin), Huppermage Les paroles s'envolent, les aigris restent, Iop Iop et hop.",
   "Suite des quêtes de classe : Ouginak Une vie de milichien, Osamodas Série animalière, Pandawa Trempette dans un verre d'eau, Roublard Braquage à la Roublard, Sacrieur Souffre-douleur, Sadida C'est pourtant naturel, Sram Crime et châtiment, Steamer L'étrange créature de l'étang bleu, Xélor Tarot, t'es très fort, Zobal Zobal Hibaba et les 40 Roublards.",
   "Cette quête débloque : [Patt patrouille](/dofus/quetes/patt-patrouille) · [La routine anodine du chevalier citadin](/dofus/quetes/la-routine-anodine-du-chevalier-citadin).",
   "Cette quête compte pour le succès : [Un citoyen modèle](/dofus/succes/un-citoyen-modele)."
  ]
 },
 "de-vrais-rats-de-bibliotheque": {
  "level": "Niveau 35 — Astrub (Cité d'Astrub et égouts)",
  "prerequisites": [
   "Niveau recommandé : 35.",
   "Avoir terminé [Restauration rapide](/dofus/quetes/restauration-rapide)."
  ],
  "launch": "La quête démarre à la suite de la précédente, auprès d'Aisling à la Cité d'Astrub en [7,-19].",
  "reward": "47 728 XP, 952 kamas et 1 L'Aurore Pourpre (part. 2) - Fragments retrouvés X.",
  "plan": "Vous affrontez seul trois Rats de bibliothèque dans les égouts, récupérez le parchemin auprès du chef des rats, puis rendez-vous chez Aisling et Prim.",
  "important": "Les trois combats se font en solo. Les rats utilisent notamment Rapace (retrait de 2 PA esquivable en zone) et Ravin (dégâts eau en ligne avec repoussée de 2 cases).",
  "steps": [
   "Parlez à Aisling en [7,-19] : des rats ont volé le parchemin parlant du dragon d'Astrub ; proposez de faire la chasse aux rongeurs.",
   "Allez en [5,-17] et descendez par la bouche d'égout.",
   "Parlez au premier Rat de bibliothèque en [4,-12] pour l'attaquer (combat en solo).",
   "Descendez d'une map et attaquez un autre Rat de bibliothèque en [5,-11] (combat en solo).",
   "Revenez sur la map précédente, allez deux fois vers la gauche et attaquez un Rat de bibliothèque en [2,-13] (combat en solo).",
   "Une fois les trois combats gagnés, revenez à la première intersection des égouts et allez deux fois vers la droite.",
   "Parlez au chef Ramane Hitoo en [6,-13] : il vous rend le parchemin car vous avez prouvé que les rats étaient innocents dans l'affaire des gaz des souterrains.",
   "Retournez voir Aisling en [7,-19] pour lui montrer le parchemin : il est écrit en Astrubien Ancien, elle s'occupe de le déchiffrer et vous conseille d'aller voir où en est Prim.",
   "Descendez au rez-de-chaussée de la bibliothèque et parlez à Prim pour vous renseigner sur le texte gravé sur l'écorce : la quête se termine et la suivante, [Légende d'automne](/dofus/quetes/legende-dautomne), se débloque en poursuivant la discussion.",
   "Cette quête débloque : [Légende d'automne](/dofus/quetes/legende-dautomne).",
   "Cette quête compte pour le succès : [La grande biblioquête](/dofus/succes/la-grande-biblioquete)."
  ]
 },
 "crise-sanitaire": {
  "level": "Niveau 20 — Astrub (Tour du Conseil)",
  "prerequisites": [
   "Niveau recommandé : 20.",
   "Avoir avancé dans [Ça sent le gaz](/dofus/quetes/ca-sent-le-gaz) jusqu'à la rencontre avec Paule Amploa."
  ],
  "launch": "Parlez à Paule Amploa à la Tour du Conseil d'Astrub en [4,-19].",
  "reward": "17 199 XP, 390 kamas, 2 Fleur de Pissenlit Diabolique et 2 Pétale de Rose Démoniaque.",
  "plan": "Vous récoltez cinq échantillons contaminés, enquêtez auprès de plusieurs PNJ d'Astrub et de la mine jusqu'à découvrir l'origine de la contamination.",
  "important": "Équipez un Couteau de Chasse (ou une arme de chasse) pour l'échantillon de viande. Le Frêne se coupe dans la forêt d'Astrub, le Blé se fauche dans les Champs d'Astrub, et le Goujon se pêche dans le Lac.",
  "steps": [
   "Entrez dans l'atelier des paysans en [7,-24] et parlez à Emia Elliesol : toutes les espèces végétales semblent contaminées, et les animaux aussi.",
   "Allez voir Unterix Unter en [1,-23] pour parler des problèmes avec le bétail ; il explique que les alchimistes enquêtent et ont besoin d'échantillons de ressources contaminées.",
   "Récoltez 5 échantillons : viande en combattant un piou avec un Couteau de Chasse équipé, bois en coupant un Frêne dans la forêt d'Astrub, céréale en fauchant du Blé dans les Champs d'Astrub, plante en cueillant une Ortie dans la Forêt ou les Champs d'Astrub, poisson en pêchant un Goujon dans le Lac.",
   "Rendez-vous dans l'atelier des alchimistes en [3,-21] et donnez les échantillons à Nibé Lulle : selon lui la contamination est d'origine minérale et serait apparue après le refus du conseil de financer la carrière proposée par Chipo Atufe.",
   "Allez en [1,-17] et suivez le chemin des souterrains jusqu'à Chipo Atufe : il nie toute implication, mais a vu quelqu'un préparer des stocks de nourriture.",
   "Direction la mine en [10,-19] : parlez à Feldz Paffe au sujet des réserves de nourriture ; il les a préparées en prévision d'un éboulement, les éboulements étant nombreux ces derniers temps.",
   "Sur la première map de la mine, cliquez sur le tonneau de TNT pour récupérer des explosifs, puis avancez d'une map et cliquez sur la grosse roche à droite pour dégager le passage.",
   "Parlez à Fidel Gastro, installé dans cette galerie abandonnée : il a nettoyé les parois moisies avec des chiffons qu'il a ensuite essorés dans la rivière.",
   "Retournez voir Nibé Lulle en [3,-21] : la rivière contaminée a infecté les céréales, les animaux qui s'en nourrissent et la flore voisine.",
   "Retournez auprès de Paule Amploa en [4,-19] pour lui faire un résumé de la situation : la quête se termine et [Livraison par intérim](/dofus/quetes/livraison-par-interim) se débloque.",
   "Cette quête débloque : [Livraison par intérim](/dofus/quetes/livraison-par-interim).",
   "Cette quête compte pour le succès : [Pas le temps de chômer](/dofus/succes/pas-le-temps-de-chomer)."
  ]
 },
 "qui-seme-le-vent-recolte-lartempeth": {
  "level": "Niveau 20 — Astrub (Forêt d'Astrub)",
  "prerequisites": [
   "Niveau recommandé : 20."
  ],
  "launch": "Parlez à Erty Trapchet dans la Forêt d'Astrub en [0,-19].",
  "reward": "34 398 XP, 780 kamas, 2 Pétale de Tournesol Sauvage et 2 Langue d'Épouvanteur.",
  "plan": "Vous arrosez les plantes d'Erty, fabriquez un vermifuge avec Nibé Lulle, le testez dans deux greniers, puis affrontez la Rose Artempeth, le tout en deux combats en solo.",
  "important": "Apportez 5 Eau potable (HDV ou puits), ainsi que 1 Fleur de Pissenlit Diabolique, 1 Pétale de Rose Démoniaque, 1 Pétale de Tournesol Sauvage et 1 Langue d'Épouvanteur (HDV ou drop).",
  "steps": [
   "Parlez à Erty Trapchet en [0,-19] : acceptez de nourrir sa plante Audrey et demandez où trouver de l'eau.",
   "Rendez-vous chez Erty en [1,-21] avec 5 Eau potable. Dans la maison, cliquez sur les plantes au bas de la pièce (1 eau), puis au sous-sol sur la plante à droite des escaliers (4 eaux).",
   "Retournez voir Erty en [0,-19] : il vous envoie voir Mawy Ingalsse pour une enquête sur la prolifération de parasites dans les greniers et les récoltes.",
   "Parlez à Mawy Ingalsse en [7,-24] de la recrudescence de parasites, puis à Emia Elliesol qui cherche un moyen de débarrasser les greniers des parasites.",
   "Allez voir Nibé Lulle en [3,-21] à propos de l'infestation : il veut créer un vermifuge et demande 1 Fleur de Pissenlit Diabolique, 1 Pétale de Rose Démoniaque, 1 Pétale de Tournesol Sauvage et 1 Langue d'Épouvanteur.",
   "Montrez-lui les ingrédients, puis fabriquez le vermifuge à l'Alambic avec les ressources et le mélange de Nibé.",
   "Retournez voir Emia Elliesol en [7,-24] : elle vous demande de tester le vermifuge dans deux greniers.",
   "En [6,-23], entrez dans le grenier et cliquez sur le silo de blé.",
   "En [5,-26], entrez dans le grenier et cliquez sur le sac d'oranges : un combat en solo se lance contre une larve et un moskito.",
   "Rapportez le déroulement des tests à Nibé Lulle en [3,-21] : le vermifuge est insuffisant, il cherche à l'améliorer.",
   "Retournez voir Erty en [0,-19] : ses expériences montrent que le mélange de semences et d'engrais étrangers donne des résultats étranges. Il vous demande d'aller chercher son carnet de notes chez lui.",
   "Allez en [1,-21], descendez au sous-sol et parlez à la Rose Artempeth : combat en solo. Elle utilise Pétale Empoisonné (poison de 15 dommages terre pendant 3 tours) et Rose Épineuse (dégâts eau et terre, retrait de 1 PA/PM esquivable).",
   "Revenez voir Erty en [0,-19] : écrivain, il se demande pourquoi les plantes, autrefois amicales, sont devenues agressives. Vous avez oublié son carnet.",
   "Allez voir Raymond Santho en [5,-21], qui affirme avoir proposé des solutions contre les parasites aux paysans d'Astrub.",
   "Retournez auprès d'Erty en [0,-19] : il accuse Raymond d'avoir livré des produits de mauvaise qualité mais préfère éviter le conflit et s'associe à l'alchimiste Nibé Lulle. La quête se termine.",
   "Cette quête compte pour le succès : [Escapades et embuscades](/dofus/succes/escapades-et-embuscades)."
  ]
 },
 "fantomes-contre-fantomes": {
  "level": "Niveau 40 — Village d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 40."
  ],
  "launch": "Parlez à Hanniboul Smisse au Village d'Amakna en [-1,2].",
  "reward": "254 268 XP et l'attitude Pleurer.",
  "plan": "Trois étapes : rencontrer Hanniboul, entrer dans la Maison Fantôme via le Gentil Organisateur Chafer, puis vaincre Boostache dans le donjon.",
  "important": "Il faut le trousseau ou la clef pour entrer dans le donjon Maison Fantôme ; parlez de nouveau au Gentil Organisateur Chafer avant de sortir pour obtenir l'attitude.",
  "steps": [
   "Parlez à Hanniboul Smisse en [-1,2] : il fait partie de l'Agence Touriste et propose de visiter une maison hantée.",
   "Rendez-vous en [-13,-41] (accès à la foire du Trool par le bas en [-11,-36]) et parlez au Gentil Organisateur Chafer pour entrer dans la Maison Fantôme avec le trousseau ou la clef.",
   "Vainquez Boostache dans le donjon Maison Fantôme.",
   "Une fois le donjon terminé, reparlez au Gentil Organisateur Chafer pour sortir du donjon et obtenir l'attitude Pleurer : la quête se termine.",
   "Cette quête compte pour le succès : [Destinations Aventure](/dofus/succes/destinations-aventure)."
  ]
 },
 "tomber-sur-un-bec": {
  "level": "Niveau 60 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 60.",
   "Avoir terminé [Usuwpation d'identité](/dofus/quetes/usuwpation-didentite)."
  ],
  "launch": "La quête démarre à la suite de la précédente auprès de Vil Smisse au Château d'Amakna en [7,-5].",
  "reward": "366 055 XP et 5 736 kamas.",
  "plan": "Vous rapportez un œuf de Tofu Obèse après un combat, récupérez une Potion de Gavage auprès de Klako, puis confiez le tout à Vil Smisse.",
  "important": "Un seul combat contre Papa Tofu Obèse, qui se booste de 2 PA (Picota) et pose un poison qui fait perdre 2 PV neutre par PA utilisé (Graine Empoisonnée).",
  "steps": [
   "Parlez à Vil Smisse en [7,-5] : il veut un œuf provenant d'un nid de Tofu Obèse ; acceptez.",
   "Rendez-vous en [5,6], parlez à Shika Ingalsse puis cliquez sur la charrette blanche.",
   "Un combat se lance contre 1 Papa Tofu Obèse : Picota le booste de 2 PA pendant 3 tours et Graine Empoisonnée fait perdre 2 PV neutre par PA utilisé pendant 5 tours.",
   "Après le combat, vous obtenez 1 Œuf de Tofu Obèse. Retournez voir Vil Smisse en [7,-5] : il voulait en réalité un Tofu adulte et vous demande de trouver un moyen de l'engraisser.",
   "Allez voir Klako en [-16,1] qui vous confie une Potion de Gavage.",
   "Retournez auprès de Vil Smisse en [7,-5] et remettez-lui l'œuf et la potion : il met son plan en place. La quête se termine et [À roublard, roublard et demi](/dofus/quetes/a-roublard-roublard-et-demi) se débloque.",
   "Cette quête débloque : [À roublard, roublard et demi](/dofus/quetes/a-roublard-roublard-et-demi).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "qui-veut-la-peau-du-wabbit": {
  "level": "Niveau 80 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 80.",
   "Avoir terminé [Un Mawiage Pwincier](/dofus/quetes/un-mawiage-pwincier)."
  ],
  "launch": "Parlez au Prince d'Wa au Château d'Amakna en [4,-6].",
  "reward": "713 966 XP, 9 576 kamas, 1 Champignon Luidegît et 5 Metaria jaune.",
  "plan": "Vous vous transformez en Wabbit grâce à une potion, remplacez le Prince au château, affrontez 3 Srams puis Bob Lenald pour défendre le Prince.",
  "important": "Si vous perdez le combat contre les 3 Srams, la quête se met tout de même à jour et vous pouvez continuer sans le refaire. Préparez les ingrédients de la potion avant de retourner voir Uba : 10 Patte de Wabbit, 10 Dent de Wabbit, 2 Bâton du Grand Pa Wabbit, 5 Oreilles du Tiwabbit, 3 Cawotte, 1 Estomac de Wo Wabbit et 50 Sauge.",
  "steps": [
   "Parlez au Prince d'Wa au château en [4,-6] : il faut le défendre contre ceux qui veulent sa mort.",
   "Rendez-vous en [1,16] pour vous transformer en Wabbit et démasquer le complot, et parlez à Uba Tessé, qui a oublié la recette de la potion de transformation.",
   "Allez en [11,16] demander la suite de la recette à son confrère, qui vous donne l'ingrédient manquant.",
   "Retournez voir Uba en [1,16] avec les ressources : 10 Patte de Wabbit, 10 Dent de Wabbit, 2 Bâton du Grand Pa Wabbit, 5 Oreilles du Tiwabbit, 3 Cawotte, 1 Estomac de Wo Wabbit et 50 Sauge, puis donnez-lui les ingrédients pour vous transformer.",
   "Rendez-vous au château en [4,-6] pour prendre la place du Prince : à l'entrée, vous êtes attaqué par 3 Srams (combat en solo).",
   "Une fois les adversaires vaincus, assistez à la cérémonie, puis parlez à Bob Lenald venu attaquer le Prince et défendez celui-ci dans le combat qui suit.",
   "Retournez voir l'Intendant : la quête se termine et [À un poil près](/dofus/quetes/a-un-poil-pres) peut s'obtenir en continuant de lui parler.",
   "Cette quête débloque : [À un poil près](/dofus/quetes/a-un-poil-pres).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "lart-de-la-langue-de-bois": {
  "level": "Niveau 120 — Forêt Sombre",
  "prerequisites": [
   "Avoir dépassé le niveau 119.",
   "Avoir terminé [Munster lève le mystère](/dofus/quetes/munster-leve-le-mystere)."
  ],
  "launch": "Parlez à Silvosse, protecteur de Flovor, dans la Forêt Sombre en [-11,-13].",
  "reward": "4 311 804 XP, 44 760 kamas et 1 Fragment de Rubis Fertile.",
  "plan": "Vous interrogez cinq plantes de la forêt, faites le donjon Clairière du Chêne Mou, puis piégez la Comploteuse près du puits dans un combat réalisable en groupe.",
  "important": "Si vous entrez en combat avant la fin de l'interrogatoire, vous perdez l'envoûtement de la Langue de Bois et devez retourner voir Silvosse pour le récupérer. Pour le combat contre la Comploteuse, les autres joueurs doivent avoir répondu « S'enfuir » avant que vous ne le lanciez pour que la quête se mette à jour chez eux.",
  "steps": [
   "Parlez à Silvosse en [-11,-13] : les plantes ne lui parlent plus comme avant et il pense qu'elles se confieront à un inconnu. Il vous confère l'envoûtement de la Langue de Bois pour les comprendre.",
   "En [-9,-12], parlez à la Ronce de la Forêt Sombre, qui préfère vous piquer.",
   "En [-10,-15], demandez au Champignon de la Forêt Sombre ce qu'il fait : il apprend que Rasamoune le Vert traficote avec Nyée.",
   "En [-12,-15], présentez-vous au Bulbe de la Forêt Sombre : il n'aime plus Silvosse, et le Chêne Mou a lui aussi une nouvelle amie, peut-être Nyée.",
   "En [-13,-13], présentez d'abord des excuses au Buisson de la Forêt Sombre : il explique que Silvosse prépare un mauvais coup pouvant mettre la forêt en péril.",
   "En [-14,-12], parlez à la Souche de la Forêt Sombre : le Chêne Mou, autrefois ami de Silvosse, a retourné sa veste et prévenu toutes les plantes de s'en méfier.",
   "Retournez voir Silvosse en [-11,-13] et résumez-lui tout : il s'interroge sur la rancune du Chêne Mou et vous demande de l'interroger.",
   "Rendez-vous en [-14,-13] pour faire le donjon Clairière du Chêne Mou. Après sa défaite, parlez au Chêne Mou avant de quitter le donjon et faites-lui croire que vous doutez de Silvosse : il vous apprend que Silvosse aurait conclu un pacte avec les Bontariens pour exploiter la forêt, selon une poupée envoyée par le Dieu Feuillu.",
   "Retournez voir Silvosse en [-11,-13] et racontez-lui : le Chêne Mou a été dupé. Il vous donne une Pierre Enchantée à déposer dans un puits très ancien pour attirer la poupée.",
   "Descendez en [-11,-11] jusqu'au puits de la forêt et cliquez dessus pour déposer la pierre dans le seau, puis changez de map et revenez pour que la poupée apparaisse.",
   "La Comploteuse vous agresse avec ses invocations (combat possible en groupe). Elle utilise Puissance Malfaisante (+150 puissance), Épines Rancunières (renvoi de dommages), Harcèlement Agaçant (retrait de 2 PA et environ 200 neutre), Soin Bulbique (1 000 PV), Pikouze Bulbique (vol d'environ 100), Bond Bulbique et Attaque Bulbique Mortelle (550 à 600).",
   "À la fin du combat, vous récupérez votre Pierre Enchantée. Retournez voir Silvosse en [-11,-13] et annoncez-lui que vous avez combattu la poupée : il identifie son adversaire, bien plus puissant que prévu, et vous remet un Fragment de Rubis Fertile (utile au craft du Bâton du Chêne Mou). La quête se termine et [Les derniers d'entre nous](/dofus/quetes/les-derniers-dentre-nous) se débloque.",
   "Cette quête débloque : [Les derniers d'entre nous](/dofus/quetes/les-derniers-dentre-nous).",
   "Cette quête compte pour le succès : [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "a-bas-kralab-rah": {
  "level": "Niveau 200 — Base Abyssale (Salles des Embruns)",
  "prerequisites": [
   "Niveau recommandé : 200."
  ],
  "launch": "Parlez à Kralab Rah dans la Base Abyssale - Salles des Embruns en [23,19!].",
  "reward": "1 312 500 XP, 21 990 kamas et 3 Pile Steamer.",
  "plan": "Un seul combat en solo contre Kralab Rah, invulnérable : il faut lui infliger des dommages de poussée puis survivre 12 tours.",
  "important": "Tant que vous n'infligez aucun dommage de poussée, Kralab Rah ne vous frappe jamais. Dès que vous en faites, il invoque un Poulpor invulnérable qui vous met en état pesanteur : ne commencez jamais votre tour à son corps à corps, sous peine d'être tué d'un coup. Un équipement avec des résistances en agilité et chance, un Dokoko, un dofus Émeraude ou des trophées vitalité aident ; restez à distance, ses sorts frappant à moyenne portée seulement.",
  "steps": [
   "Parlez à Kralab Rah en [23,19!] : la salle suivante contient un ascenseur, utilisable si vous le vainquez, ce qui économise vos Piles Steamer.",
   "Le combat s'effectue en solo. Kralab Rah a 1 PV et 0 % de résistances mais il est invulnérable et vous subissez 40 % d'érosion (sort Survie, lancé dès le début).",
   "Ses sorts : Ne pas déranger (vous renvoie le double des dégâts que vous tentez de lui infliger) et Triche (se lance quand vous le poussez, environ 500 air).",
   "Avant toute poussée, Lakazam retire 3 PM esquivables et Connier retire 5 PA esquivables ; après une poussée, Lakazam inflige environ 1 000 air et Connier environ 1 000 eau, avec -1 à la durée des effets.",
   "Pour gagner, il faut tenir 12 tours sans mourir après avoir infligé des dommages de poussée à Kralab Rah.",
   "Après une tentative de poussée, le sort Poulpe invoque un Poulpor invulnérable qui vous soigne d'environ 500 PV (Double Tranchant) et vous attire à son corps à corps dès qu'il vous prend en ligne.",
   "Une fois la quête terminée, vous pouvez enchaîner avec [KO pour Bosko Tho](/dofus/quetes/ko-pour-bosko-tho) pour débloquer l'accès à l'ascenseur suivant.",
   "Cette quête débloque : [KO pour Bosko Tho](/dofus/quetes/ko-pour-bosko-tho).",
   "Cette quête compte pour le succès : [Test d'étanchéité](/dofus/succes/test-detancheite)."
  ]
 },
 "piege-de-crystal": {
  "level": "Niveau 200 — Ville submergée",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Avoir terminé [Topo le petit robot](/dofus/quetes/topo-le-petit-robot)."
  ],
  "launch": "Reprenez auprès de Prosper à la Ville submergée en [22,28].",
  "reward": "5 250 000 XP, 87 960 kamas, 10 Perle des profondeurs et 2 Parasite Aquatique.",
  "plan": "Vous faites traduire le message à Prosper, réveillez Deks, puis vainquez le Capitaine Meno dans son donjon.",
  "important": "Il faut réaliser le donjon du Capitaine Meno ; parlez au capitaine avant de quitter le donjon pour faire avancer la quête.",
  "steps": [
   "Annoncez à Prosper en [22,28] que vous avez découvert un couloir étrange et des symboles.",
   "Donnez-lui le message que vous avez recopié : il s'agit d'une ancienne langue et il s'empresse de le traduire.",
   "Allez voir Deks en [23,27] et parlez-lui. Il ne réagit pas : fouillez-le, prenez l'appareil trouvé sur lui et appuyez sur le bouton rouge.",
   "Reparlez à Deks pour savoir ce qui s'est passé : il a trouvé la source des vibrations du crystal, située devant lui dans le vaisseau du Capitaine Meno, et vous demande de découvrir le rôle de Meno.",
   "Rendez-vous devant le vaisseau du Capitaine Meno en [24,27] et entrez dans le donjon.",
   "Vainquez le Capitaine Meno dans son donjon, puis parlez-lui avant de sortir : il vous laisse un message pour les Steamers, disant qu'il ne les laissera pas tranquilles tant qu'ils feront des fouilles sous-marines.",
   "La quête se termine et [Son nom est Personne](/dofus/quetes/son-nom-est-personne) se débloque.",
   "Cette quête débloque : [Son nom est Personne](/dofus/quetes/son-nom-est-personne).",
   "Cette quête compte pour le succès : [La mer en héritage](/dofus/succes/la-mer-en-heritage)."
  ]
 },
 "risquer-un-oeil": {
  "level": "Niveau 200 — Domaine des Trithons",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Avoir terminé [Sur fond de crise](/dofus/quetes/sur-fond-de-crise)."
  ],
  "launch": "Parlez à Dame Askina au Domaine des Trithons en [21,27!].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Encre de Poulpée.",
  "plan": "Vous préparez un cadeau pour Carpeausanias, fabriquez une Idole Hulhu, puis battez le Chapelain d'Ansôh pour lui prendre l'œil d'Ansôh.",
  "important": "Gardez l'Idole Hulhu (objet de quête) dans votre inventaire de quête : sans elle, le Chapelain d'Ansôh refusera de vous parler après le combat. En cas de défaite, vous réapparaissez devant la Chapelle. Ressources pour l'idole : 1 Défense du Phossile, 200 Pépite, 5 Kobalite, 10 Peau de Rouquette, 3 Écorce de Brouture et 3 Dent de Fantômat.",
  "steps": [
   "Parlez à Dame Askina en [21,27!] : les relations entre Sufokiens et Trithons sont tendues, et elle vous renvoie voir Poulpallas.",
   "Rendez-vous à la faille des Trithons en [20,29] et interrogez Poulpallas sur le conflit avec les serviteurs de l'indicible ; il vous conseille d'interroger Carpeausanias avec un cadeau.",
   "Ramassez des algues et un Mercure aquatique : algue en [21,29], Mercure Aquatique en [21,30], algues en [20,30], [20,31], [19,30] et [19,29].",
   "Rapportez les ressources à Poulpallas en [20,29] : il prépare un plat et vous obtenez un Foie toxique.",
   "Donnez le Foie toxique en cadeau à Carpeausanias en [20,31] : il explique que la souveraine de l'époque a monté une armée puis utilisé des Léviathons, mais que le prêtre en jaune, grâce à l'œil d'Ansôh, leur a fait perdre la tête et les a retournés contre leurs alliés.",
   "Retournez voir Dame Askina en [21,27] : les Trithons projettent d'attaquer le camp avec un petit Léviathon, et elle vous demande de trouver la relique permettant de maîtriser les Léviathons.",
   "Parlez à Johan Gusstafen pour savoir où trouver l'œil d'Ansôh : il a vu dans une chapelle de R'lyugluglu un Chapelain contrôlant des créatures avec un objet ressemblant à un œil, et portant une idole d'Hulhu.",
   "Rendez-vous en [6,3] chez la Huppermage spécialisée dans les idoles et utilisez son atelier pour fabriquer l'Idole Hulhu (1 Défense du Phossile, 200 Pépite, 5 Kobalite, 10 Peau de Rouquette, 3 Écorce de Brouture, 3 Dent de Fantômat).",
   "Partez vers la chapelle d'Ansôh en [27,28!] et cliquez sur la case devant la coquille d'escargot géant.",
   "Parlez au Chapelain d'Ansôh pour lui dire que vous cherchez l'œil d'Ansôh : un combat se lance, réalisable en groupe. Il invoque des monstres de la zone R'lyugluglu, pose Glyphe Ventouse (retrait de 2 PM esquivable), se soigne d'environ 300 (Chorale Glougloutesque) et frappe d'environ 300 (Succion Pédestre).",
   "Après le combat, vous obtenez un Pendentif du Chapelain ; reparlez au Chapelain (Idole Hulhu en poche) pour lui prendre l'œil d'Ansôh.",
   "Retournez voir Dame Askina en [21,27] et montrez-lui l'œil : la quête se termine et [La gueule de l'enfer](/dofus/quetes/la-gueule-de-lenfer) se débloque.",
   "Cette quête débloque : [La gueule de l'enfer](/dofus/quetes/la-gueule-de-lenfer).",
   "Cette quête compte pour le succès : [La guerre des profondeurs](/dofus/succes/la-guerre-des-profondeurs)."
  ]
 },
 "le-vieux-gob-et-la-mer": {
  "level": "Niveau 200 — Ancienne Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Posséder 1 Sceau des fondateurs."
  ],
  "launch": "Parlez à Santiagob à l'Ancienne Sufokia en [22,30].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Queue de Mantaze.",
  "plan": "Vous collectez 7 Greuvettes centenaires comme appâts, puis combattez en duo avec le gobelin le Vieux Muldo.",
  "important": "Les Greuvettes centenaires se dropent uniquement dans la zone Ancienne Sufokia, à un taux de base de 20 %. Avant de partir en drop, lancez aussi la quête [Nos chairs voisines](/dofus/quetes/nos-chairs-voisines), qui demande également du drop sur les monstres de cette zone.",
  "steps": [
   "Parlez à Santiagob en [22,30] : il veut capturer un vieux Muldo mais n'a plus d'appâts.",
   "Droppez 7 Greuvettes centenaires sur les monstres de l'Ancienne Sufokia (taux de base de 20 %).",
   "Donnez-les à Santiagob : il vous demande de poser les appâts et de vous cacher avec lui.",
   "Cliquez sur la sorte de fleur présente sur la map et placez-vous exactement à côté du gobelin avant de lui reparler, puis annoncez-lui que vous êtes prêt.",
   "Le Vieux Muldo apparaît : combat en solo en compagnie du gobelin. Il utilise Souille (dommages finaux réduits de 50 % pendant 1 tour) et Coup de Bouldo (environ 640 eau, retrait de 4 PA esquivables et -1 à la durée des effets).",
   "Après sa défaite, reparlez à Santiagob pour le féliciter : la quête se termine.",
   "Cette quête compte pour le succès : [Vous ne descendrez pas plus bas](/dofus/succes/vous-ne-descendrez-pas-plus-bas)."
  ]
 },
 "droit-de-cuissage": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200."
  ],
  "launch": "Parlez à Jett Saite à Sufokia en [21,24].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Encre de Poulpée.",
  "plan": "Vous tuez 40 créatures des zones Trithons pour récupérer 40 Cuisses de Trithon, puis les remettez à Jett Saite.",
  "important": "Le drop ne fonctionne pas en donjon. Avant de partir en drop, lancez aussi [Mémoires d'un amnésique](/dofus/quetes/memoires-dun-amnesique) (drop en milieu de quête sur les monstres de la zone), ainsi que [Stratégie en Trithon Réel](/dofus/quetes/strategie-en-trithon-reel) et/ou [La gueule de l'enfer](/dofus/quetes/la-gueule-de-lenfer) qui demandent de combattre les monstres de la zone.",
  "steps": [
   "Parlez à Jett Saite en [21,24] : venu vérifier la qualité de la marchandise qu'on lui vend, il vous demande de lui ramener des cuisses de Trithons.",
   "Tuez 40 créatures des zones Trithons pour obtenir 40 Cuisse de Trithon.",
   "Retournez voir Jett Saite en [21,24] et donnez-lui les 40 cuisses : la quête se termine.",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "promenade-sur-les-quais": {
  "level": "Niveau 25 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 25."
  ],
  "launch": "Parlez à la Steamer Viktorie Penk à Sufokia en [13,26].",
  "reward": "25 013 XP, 552 kamas, 5 Pince du Crabe et 5 Pince de Crustorail.",
  "plan": "Une simple visite : Viktorie vous envoie explorer une série de maps des quais de Sufokia.",
  "important": "La quête se termine automatiquement dès que vous visitez la dernière map de la liste ; l'ordre de visite est libre, choisissez celui qui vous semble le plus simple.",
  "steps": [
   "Parlez à la Steamer Viktorie Penk en [13,26] et acceptez de visiter les quais de Sufokia.",
   "Visitez toutes les maps demandées sur les quais de Sufokia ; la quête se termine automatiquement à la visite de la dernière.",
   "Cette quête compte pour le succès : [Le bon air de la mer d'Asse](/dofus/succes/le-bon-air-de-la-mer-dasse)."
  ]
 },
 "cuisine-raffinee": {
  "level": "Niveau 110 — Bonta (Promontoire des cieux)",
  "prerequisites": [
   "Niveau recommandé : 110."
  ],
  "launch": "Parlez au Commis à l'ouïe fine dans les cuisines du Palais de Bonta, Promontoire des cieux, en [-36,-60].",
  "reward": "1 298 594 XP, 14 280 kamas et 3 Ouvrage magique d'Aloevée Rate.",
  "plan": "Vous aidez le rat Ramy à cuisiner un plat pour convaincre le Chef Tonego de l'embaucher, avec un combat réalisable en groupe contre des souris.",
  "important": "Les Morceaux d'emmental se dropent sur les rats des égouts de Bonta à 6 % de base. Le Bol s'achète 6 kamas à l'épicerie de Huta Wouite en [-33,-57]. Dans le combat, placez une invocation sur un glyphe blanc pour retirer l'invulnérabilité d'une Sousouris Affamée.",
  "steps": [
   "Parlez au Commis à l'ouïe fine en [-36,-60] : il entend des bruits venant du vide à ordures et n'ose pas rester seul.",
   "Cliquez sur la grille du vide à ordures pour descendre dans les égouts de Bonta et parlez à Ramy : ce rat veut seulement récupérer de la nourriture et rêve de cuisiner. Proposez-lui de convaincre le chef de l'embaucher.",
   "Retournez dans les cuisines en [-36,-60!] et parlez au Chef Tonego : il refuse catégoriquement d'embaucher un rat.",
   "Parlez au Commis à l'ouïe fine, qui approuve l'idée, puis au Commis de cuisine (le chef, originaire d'Amakna, adore les légumes d'été et les plats épicés) et à la Commise de cuisine (elle pense à du sucré-salé).",
   "Rassemblez les ingrédients : 5 Morceau d'emmental (objet de quête), 5 Kole, 1 Sachet d'Épices, 10 Oignon, 10 Aubergine et 1 Bol.",
   "Retournez dans les égouts de Bonta en [-34,-59], donnez les ingrédients à Ramy et demandez-lui de confectionner un plat ; il vous demande de l'assister en cuisine.",
   "Dans le garde-manger du Rat Blanc, parlez à Ramy, puis cliquez sur la gazinière pour vérifier la cuisson et dites-lui qu'elle est parfaite.",
   "Cliquez sur la table de cuisine de mauvaise qualité pour râper le fromage : un groupe de souris vous attaque (combat réalisable en groupe).",
   "Combat : les deux Sousouris Affamées sont invulnérables et posent chaque tour des glyphes blancs sur les cases adjacentes. Placer une invocation sur un glyphe tue l'invocation mais retire l'invulnérabilité de la souris, qui perd 50 % de résistances, gagne 3 PM et augmente ses dommages finaux de 30 %.",
   "Leurs sorts : Morsure Achromique (environ 200 terre, vol de 50 Force, en mêlée), Sousourelais (échange de position, vol de 2 PM), Sousousaut (environ 200 air avec vol de vie) et Sousourire (malus de 5 PO et 5 % de résistance, vol de 100 Agilité).",
   "Reparlez à Ramy et remettez-lui le fromage râpé : il termine son plat, baptisé Rat Tatouille, que vous obtenez pour le faire goûter au chef.",
   "Retournez dans les cuisines en [-36,-60] et parlez au Chef Tonego : il refuse de goûter un plat préparé par un rat, jusqu'à ce que Ramy sorte de sa cachette et lui avoue son admiration.",
   "Tendez le Rat Tatouille au chef : ému par les saveurs de son enfance, il embauche le rat. La quête se termine.",
   "Cette quête compte pour le succès : [Frères ennemis](/dofus/succes/freres-ennemis)."
  ]
 },
 "arrete-la-si-tu-peux": {
  "level": "Niveau 150 — Dédale du Dark Vlad",
  "prerequisites": [
   "Niveau recommandé : 150.",
   "Avoir avancé dans [Pas de fumée sans feu](/dofus/quetes/pas-de-fumee-sans-feu) jusqu'à l'étape « Déjouer la surveillance de la gardienne du tumulus »."
  ],
  "launch": "Parlez à Hell Mina au Dédale du Dark Vlad en [-4,15].",
  "reward": "4 431 000 XP, 50 960 kamas et 3 Corne de Malbois.",
  "plan": "Vous retrouvez la karne Karnhell, collectez 20 Baies maléfiques pour la capturer lors d'un combat en solo, puis faites le donjon Tertre du long sommeil.",
  "important": "Équipez le Filet de capture universel pour le combat contre Karnhell. Ne lancez pas Apprivoisement de monture avant votre tour 5, sinon vous êtes tué. Avant le donjon, il est conseillé d'avoir au moins 1 Enchanterelle (utile pour la suite de [Pas de fumée sans feu](/dofus/quetes/pas-de-fumee-sans-feu)), et il faut entrer dans la salle 1 du donjon pour que la quête se mette à jour.",
  "steps": [
   "Parlez à Hell Mina en [-4,15] : sa karne Karnhell a fugué, mais elle ne peut pas quitter la surveillance d'un bloc au fond du tumulus. Promettez de retrouver la karne en échange d'informations sur ce qu'elle protège.",
   "Suivez la piste des buissons de baies : inspectez d'abord celui de droite en [-4,15], puis en [-4,14] les baies au pied de l'arbre à gauche, en [-3,14] les baies au centre et en [-3,15] le buisson en bas à gauche, tous dévorés par la karne.",
   "Allez en [-2,16] vérifier le buisson de baies à droite : il reste quelques baies, la karne est proche.",
   "Allez en [-1,16] et examinez l'arbuste en haut à droite : des baies écrasées trahissent un affrontement, et Karnhell apparaît derrière vous.",
   "Parlez doucement à Karnhell : elle est en colère contre les malters qui lui ont volé ses baies. Récupérez 20 Baie maléfique, qui se dropent à 100 % sur tous les monstres du Dédale du Dark Vlad (drop possible en donjon, mais il faudra alors entrer dans la salle 1).",
   "Équipez le Filet de capture universel, retournez voir Karnhell en [-1,16] et donnez-lui les baies ; une idée de la capturer vous vient et un combat en solo se lance.",
   "Combat : Karnhell a 17 000 PV, 15 % de résistances par élément et reste invulnérable. Elle pose un glyphe rouge en damier sur toute la map ; chaque début de tour dans un glyphe rouge vous ajoute un état Chasseur chassé (de I à V), et au niveau V vous êtes tué.",
   "Pour gagner, faites monter Karnhell à l'état V en la faisant commencer son tour sur un glyphe, puis lancez Apprivoisement de monture (pas avant votre tour 5) pour terminer le combat.",
   "Pour éviter les états sur vous : ses sorts Échappée sauvage (repousse de 5 cases en mêlée) et Attraction sauvage (attire de 4 cases jusqu'à 6 PO) vous replacent sur un glyphe si vous n'y êtes pas. Éloignez-vous d'elle puis terminez votre tour dans un glyphe rouge pour qu'elle vous place en dehors. Elle a aussi Envolée sauvage (+4 PM et soin de 100 % de ses PV, à partir du tour 2 puis tous les 3 tours).",
   "Après le combat, conduisez Karnhell en [-3,19] auprès de Hell Mina et rappelez-lui le marché : elle refuse d'abord de parler, mais laisse échapper que le tumulus renferme une chose précieuse enfermée dans un bloc d'ambre par un dragon, que le Dark Vlad veut libérer pour libérer le mal.",
   "Entrez dans le donjon Tertre du long sommeil et vainquez Hell Mina (entrez absolument dans la salle 1 pour la mise à jour de la quête).",
   "Une fois le donjon terminé, parlez à Hell Mina qui vous interdit d'approcher l'ambre, puis intéressez-vous à sa karne Kharnel : Hell Mina craint que vous la lui voliez. La quête se termine.",
   "Parlez à Karnhell à la fin du donjon pour débloquer la suite de [Pas de fumée sans feu](/dofus/quetes/pas-de-fumee-sans-feu).",
   "Cette quête débloque : [Pas de fumée sans feu](/dofus/quetes/pas-de-fumee-sans-feu).",
   "Cette quête compte pour le succès : [Mortelle randonnée](/dofus/succes/mortelle-randonnee)."
  ]
 },
 "piocher-cest-votre-metier": {
  "level": "Niveau 20 — Sufokia (Fouilles sufokiennes)",
  "prerequisites": [
   "Être au moins niveau 20.",
   "Être Mineur niveau 40 minimum.",
   "Quête journalière."
  ],
  "launch": "Parlez à Vasca Degamo aux Fouilles sufokiennes [21,14] (accès par l'entrée en [22,22]), sur le chemin de la base Abyssale.",
  "reward": "20 009 XP, 552 kamas et 1 Parchemin de Mineur.",
  "plan": "Quête journalière en deux étapes : récupérer 10 Bronze Plombé en minant du bronze, puis les rapporter à Vasca.",
  "important": "Le Bronze Plombé ne tombe que sur les filons de bronze minés en Amakna (pas dans les autres zones) et ne s'achète pas en hôtel de vente. La quête existe aussi pour les autres métiers de récolte.",
  "steps": [
   "Parlez à Vasca Degamo en [21,14] (entrée de la zone en [22,22]) et répondez que vous êtes mineur.",
   "Acceptez de partir piocher du Bronze Plombé, un minerai spécial.",
   "Minez des filons de bronze dans les mines d'Amakna : chaque filon vous donne automatiquement du Bronze Plombé, jusqu'à en avoir 10.",
   "Rapportez les 10 Bronze Plombé à Vasca Degamo en [21,14] pour terminer la quête ; elle peut être relancée une fois par jour."
  ]
 },
 "allez-hue": {
  "level": "Niveau 60 — Province d'Amakna (Château d'Amakna)",
  "prerequisites": [
   "Être au moins niveau 60.",
   "Être d'alignement Neutre.",
   "Quête journalière."
  ],
  "launch": "Parlez à Valcor au Château d'Amakna [5,-5].",
  "reward": "244 036 XP, 4 780 kamas et 5 Parchemins d'Éleveur.",
  "plan": "Quête journalière très courte : fournir une Dragodinde Amande à Valcor.",
  "important": "Vous pouvez acheter la dragodinde en HDV ou la capturer vous-même avec un filet de capture universel (fabricable avec 10 Bois de Frêne et 10 Fer, utilisable dès le niveau 1 d'éleveur).",
  "steps": [
   "Parlez à Valcor en [5,-5], au Château d'Amakna, et acceptez sa tâche : il veut des dragodindes pour son haras.",
   "Procurez-vous 1 Dragodinde Amande, en HDV ou auprès d'un autre joueur.",
   "Sinon, fabriquez un filet de capture universel dans un atelier d'éleveur (10 Bois de Frêne + 10 Fer) et équipez-le dans vos consommables de combat pour obtenir le sort Apprivoisement de monture.",
   "Allez au Territoire des dragodindes sauvages, combattez une dragodinde amande et ciblez-la avec le sort pour lui donner l'état de capture.",
   "Terminez le combat : la Dragodinde Amande arrive dans votre inventaire.",
   "Rendez-la à Valcor en [5,-5] pour finir la quête, qui se relance une fois par jour."
  ]
 },
 "ca-sent-le-gaz": {
  "level": "Niveau 25 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 25.",
   "Quête de classe."
  ],
  "launch": "Parlez à votre chef de classe (ex. Rok Elreuss en [5,-19] pour les iops) et demandez-lui s'il a encore besoin de vous.",
  "reward": "60 031 XP, 1 326 kamas, 2 Oeil de Pikdoa et 2 Casque de Sherpoa.",
  "plan": "Enquête sur les fumées toxiques d'Astrub : un combat contre 3 Rat Famé, une infiltration dans la mine, puis un combat avec Rathrosk contre les Gardoa vétéran.",
  "important": "Le combat contre les Rat Famé peut se faire en groupe, alors que celui de la mine se joue seul avec Rathrosk, dont le sort Souffle de Rathrosk élimine tous les monstres. Cette quête débloque Crise sanitaire en cours de route.",
  "steps": [
   "Parlez à votre chef de classe : la Conseillère Archie vous a fait demander.",
   "Allez en [4,-19] voir la Conseillère Archie, puis montez l'escalier derrière elle pour rencontrer Fallanster, qui vous charge de parlementer avec les Rats Strubiens.",
   "Récupérez un cadeau auprès de Paule Amploa au rez-de-chaussée de la Tour du Conseil ; la quête Crise sanitaire se débloque à ce moment.",
   "Descendez dans les égouts par la bouche d'égout en [5,-17] et parlez au Rat Famé, qui veut vous voler le cadeau.",
   "Battez les trois Rat Famé (combat possible en groupe), puis parlez au chef Ramane Hitoo : il nie être responsable des fumées et montre des poils gris de Sidoa.",
   "Rendez-vous à la carrière en [10,-19], entrez dans la mine, avancez d'une map tout droit puis à droite vers une map cachée, et parlez à un Gardoa vétéran pour être chassé.",
   "Remontez d'une map pour fouiller la sacoche et obtenir la Fée de signalisation, redescendez d'une map et utilisez-la depuis votre inventaire de quête.",
   "Cachez-vous derrière les tonneaux dans la galerie du coffre, parlez aux deux Gardoa vétéran pour qu'ils partent voir le bruit, puis cliquez sur le gros coffre.",
   "De l'autre côté, parlez à Rathrosk, un jeune dragon exploité par les Sidoas, et décidez de briser le verrou de sa cage.",
   "Récupérez la pioche bleue devant la mine, équipez-la en arme de corps à corps, puis retournez fracasser le verrou auprès de Rathrosk.",
   "Forcez le passage face aux Gardoa vétéran : combat seul avec Rathrosk.",
   "Retournez à l'étage du Conseil en [4,-19] et parlez à Fallanster ; Rathrosk a pris la forme d'un écureuil, reparlez-lui pour montrer sa vraie forme et résumer les événements.",
   "Allez à la bibliothèque, premier étage, en [7,-19] (zaap [5,-18]) et parlez à Aisling du dragon Rathrosk ; la quête L'histoire en mouvement se débloque.",
   "Une Recrue Mercenaire apporte un message de Badufron ; la quête se termine et discuter avec la Recrue débloque Balade en forêt.",
   "Cette quête débloque : [Crise sanitaire](/dofus/quetes/crise-sanitaire) · [L'histoire en mouvement](/dofus/quetes/lhistoire-en-mouvement) · [Balade en forêt](/dofus/quetes/balade-en-foret).",
   "Cette quête compte pour le succès : [Un citoyen modèle](/dofus/succes/un-citoyen-modele)."
  ]
 },
 "legende-dautomne": {
  "level": "Niveau 40 — Astrub (bibliothèque et cimetière)",
  "prerequisites": [
   "Niveau recommandé : 40.",
   "Avoir terminé [De vrais rats de bibliothèque](/dofus/quetes/de-vrais-rats-de-bibliotheque)."
  ],
  "launch": "Parlez à Prim à la bibliothèque d'Astrub en [7,-19], à la suite de la quête précédente.",
  "reward": "63 567 XP, 1 190 kamas et 1 Chienchiens de guerre.",
  "plan": "Enquête sur le chevalier de l'automne : récolte de terre, relique et ceintures de Gargrouille pour remplir une urne sacrée, avec un combat contre des spectres.",
  "important": "Les Ceinture de Gargrouille (3 nécessaires, drop à 100 %) ne s'achètent pas en HDV : il faut combattre des Gargrouille dans la zone du cimetière d'Astrub.",
  "steps": [
   "Parlez à Prim en [7,-19] pour parcourir le premier exemplaire du livre imprimé.",
   "Montez voir Aisling : Rathrosk a protégé Astrub pendant plus de 200 ans et un parchemin évoque son amitié avec le chevalier de l'automne ; consultez le Parchemin traduit dans votre inventaire de quête.",
   "Parlez à Rathrosk en [4,-19], qui veut être conduit au chevalier dont il était l'ami.",
   "Allez au cimetière d'Astrub en [-1,-14] : le dragon s'enfuit vers le sud-est.",
   "Retrouvez Rathrosk en [2,-10], devant la tombe du chevalier, puis parlez à Nistracolamus en [2,-14] pour l'aider à communiquer avec le défunt.",
   "Ramassez de la terre en cliquant sur le banc devant la crypte de Brutas en [0,-10].",
   "En [0,-12], parlez au Spectre de l'Aurore Pourpre et battez-le (combat en groupe possible) pour obtenir la relique de spectre revanchard.",
   "Combattez des Gargrouille dans le cimetière jusqu'à obtenir 3 Ceinture de Gargrouille.",
   "Double-cliquez sur l'Urne sacrée dans votre inventaire de quête pour mélanger terre, relique et ceintures.",
   "Rendez-vous en [2,-11], descendez par la cellule du bas au milieu de la map (map cachée) et cliquez sur la tombe.",
   "Parlez à Rathrosk : la conversation avec le chevalier se termine, la quête est finie et le succès La grande biblioquête se débloque.",
   "Cette quête compte pour le succès : [La grande biblioquête](/dofus/succes/la-grande-biblioquete)."
  ]
 },
 "livraison-par-interim": {
  "level": "Niveau 20 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 20.",
   "Avoir terminé [Crise sanitaire](/dofus/quetes/crise-sanitaire)."
  ],
  "launch": "Parlez à Paule Amploa dans la Cité d'Astrub en [4,-19] et demandez du travail.",
  "reward": "17 199 XP, 390 kamas, 2 Peau de Larve Verte et 2 Peau de Larve Jaune.",
  "plan": "Livraison pour Julie Lescroc : un combat contre deux Brutes Roublardes, puis acheminer les caisses jusqu'à l'hôtel de vente.",
  "important": "Le combat contre les deux Brutes peut se faire en groupe ; la Brute Roublarde vole de la Force/Agilité et applique de l'érosion aux personnages à son corps à corps.",
  "steps": [
   "Parlez à Paule Amploa en [4,-19] et acceptez de remplacer le livreur malade de Julie Lescroc.",
   "Allez voir Julie Lescroc en [9,-11] : deux personnes veulent lui soutirer de l'argent.",
   "Parlez à la Brute Roublarde, qui accuse Julie de vendre de l'élevage en le faisant passer pour du sauvage, et employez la force pour la faire partir.",
   "Battez les deux Brutes (combat possible en groupe).",
   "Reparlez à Julie Lescroc, qui avoue et vous propose une paye supplémentaire pour votre silence.",
   "Prenez la marchandise en cliquant sur la caisse en bois à côté d'elle.",
   "Livrez-la à René Gossian à l'hôtel de vente des consommables en [3,-19].",
   "Retournez voir Paule Amploa en [4,-19] pour annoncer la livraison ; la quête se termine et débloque Golémancien.",
   "Cette quête débloque : [Golémancien](/dofus/quetes/golemancien).",
   "Cette quête compte pour le succès : [Pas le temps de chômer](/dofus/succes/pas-le-temps-de-chomer)."
  ]
 },
 "bucherons-en-detresse": {
  "level": "Niveau 30 — Astrub (Forêt d'Astrub)",
  "prerequisites": [
   "Niveau recommandé : 30."
  ],
  "launch": "Parlez au Disciple de Sêpt dans la Forêt d'Astrub en [0,-25].",
  "reward": "71 795 XP, 1 480 kamas, 2 Poils du Milimulou et 2 Pic du Prespic.",
  "plan": "Enquête sur les attaques contre les bûcherons : chasse aux Milimulou, indices, puis un combat seul contre l'Homme-Ours avec Artand.",
  "important": "Garde 100 kamas pour acheter le miel. Dans le combat final, faites en sorte que l'Ours Meurtrier attaque l'écaflip Artand (16 000 PV) pendant que vous frappez l'Homme-Ours.",
  "steps": [
   "Parlez au Disciple de Sêpt en [0,-25] et acceptez d'aider : une bête attaque ses ouvriers.",
   "Battez 5 Milimulou dans la Forêt d'Astrub.",
   "Retournez voir le Disciple de Sêpt : le chef de meute ne s'est pas montré et un autre bûcheron a été attaqué.",
   "Allez en [3,-21] interroger le Bûcheron traumatisé, qui vous confie une griffe de la bête.",
   "Montrez la griffe à Unterix Unter en [1,-23] : il s'agit d'un ours dressé et contrôlé par quelqu'un.",
   "Rendez-vous à l'épicerie d'Astrub en [1,-16] et achetez du miel à Seth Sourcet pour 100 kamas.",
   "Sur la même map, parlez à Artand : un certain Zeurg lui a demandé de récupérer un grimoire osamodas volé par l'homme qui contrôle l'ours.",
   "Allez en [-2,-16] et fouillez le trio de tonneaux, puis parlez à l'Homme-Ours pour le combattre.",
   "Combat seul avec l'écaflip Artand : Artand absorbe les coups de l'invocation et rend l'Homme-Ours vulnérable 4 tours ; méfiez-vous de Fourrursidé (invulnérabilité), de l'Ours Meurtrier (1400 neutre au corps à corps, deux fois par tour) et de Rage de l'Ours.",
   "Récupérez le grimoire et donnez-le à Artand.",
   "Retournez auprès du Disciple de Sêpt en [0,-25] pour annoncer que les bûcherons sont en sécurité : la quête se termine.",
   "Cette quête compte pour le succès : [Escapades et embuscades](/dofus/succes/escapades-et-embuscades)."
  ]
 },
 "lascension": {
  "level": "Niveau 50 — Village d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 50."
  ],
  "launch": "Parlez à Hanniboul Smisse au Village d'Amakna [-1,2].",
  "reward": "407 531 XP et l'attitude Refuser.",
  "plan": "Quête courte : rejoindre le donjon Nid du Kwakwa et vaincre le Kwakwa.",
  "important": "Vous devez terminer le donjon Nid du Kwakwa ; le Gentil Organisateur Kwakerbak vous fait ensuite sortir du donjon et donne l'attitude.",
  "steps": [
   "Parlez à Hanniboul Smisse en [-1,2] : il fait partie de l'Agence Touriste et propose une randonnée dans la montagne des Craqueleurs.",
   "Rendez-vous en [-4,-7], parlez au Gentil Organisateur Kwakerbak et entrez dans le Nid du Kwakwa.",
   "Vainquez le Kwakwa dans le donjon.",
   "Reparlez à Kwakerbak pour sortir du donjon et obtenir l'attitude Refuser : la quête est terminée.",
   "Cette quête compte pour le succès : [Destinations Aventure](/dofus/succes/destinations-aventure)."
  ]
 },
 "a-roublard-roublard-et-demi": {
  "level": "Niveau 70 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 70.",
   "Avoir terminé [Tomber sur un bec](/dofus/quetes/tomber-sur-un-bec)."
  ],
  "launch": "Parlez à Vil Smisse au Château d'Amakna en [7,-5], à la suite de la quête précédente.",
  "reward": "521 195 XP et 7 536 kamas.",
  "plan": "Vil Smisse veut empoisonner le prince Wa : rapportez-lui un blopisier empoisonné, puis 25 000 kamas pour engager des assassins.",
  "important": "Garde 25 000 kamas sous la main. Le Blopisier empoisonné s'achète en HDV ou se fabrique avec un Paysan niveau 30 minimum : 10 Graine de Scorbute, 5 Bout de Blop Reinette, 3 Cerise et 1 Bol.",
  "steps": [
   "Parlez à Vil Smisse en [7,-5] : l'assassinat du prince Wa avec le Tofu a échoué, il demande un blopisier empoisonné ; acceptez.",
   "Procurez-vous le Blopisier empoisonné en HDV ou fabriquez-le avec un Paysan niveau 30 (10 Graine de Scorbute, 5 Bout de Blop Reinette, 3 Cerise et 1 Bol, ce dernier s'achetant 6 kamas à Rika Charmé en [-22,34]).",
   "Donnez le blopisier à Vil Smisse en [7,-5] : nouvel échec, le prince a un goûteur, et Vil réclame 25 000 kamas pour embaucher des assassins.",
   "Reparlez à Vil Smisse pour lui remettre les 25 000 kamas : la quête se termine et débloque Trouble-fête.",
   "Cette quête débloque : [Trouble-fête](/dofus/quetes/trouble-fete).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "a-un-poil-pres": {
  "level": "Niveau 80 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 80.",
   "Avoir terminé [Qui veut la peau du Wabbit ?](/dofus/quetes/qui-veut-la-peau-du-wabbit).",
   "Avoir terminé la quête Intrusion chez les wabbits."
  ],
  "launch": "Parlez à l'Intendant San Lavalss au Château d'Amakna [4,-6].",
  "reward": "713 966 XP et 9 576 kamas.",
  "plan": "Retrouver la relique du Beau-Papa d'Wa : un combat seul contre la dame en noiw, puis la rapporter à l'Intendant.",
  "important": "Une fois la quête terminée, vous pouvez vous transformer en Prince d'Wa quand vous le souhaitez.",
  "steps": [
   "Parlez à l'Intendant San Lavalss en [4,-6] (la quête Intrusion chez les wabbits doit être terminée).",
   "Allez voir le Beau-Papa d'Wa en [24,-6] et parlez-lui : il a déjà donné la relique à une dame en noiw.",
   "Trouvez la dame en noiw en [13,0] et battez-la (combat seul) pour récupérer la relique.",
   "Ramenez la relique à l'Intendant en [4,-6] pour terminer la quête.",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "les-derniers-dentre-nous": {
  "level": "Niveau 160 — Forêt Sombre, Frigost et Forêt pétrifiée",
  "prerequisites": [
   "Être au moins niveau 160.",
   "Avoir terminé [L'art de la langue de bois](/dofus/quetes/lart-de-la-langue-de-bois).",
   "Avoir terminé [Rester planté là](/dofus/quetes/rester-plante-la).",
   "Avoir terminé [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave) (sinon une étape est bloquée)."
  ],
  "launch": "Parlez à Kroa, le corbac de Cornelia, devant la statue de Silvosse dans la Forêt Sombre [-11,-13].",
  "reward": "4 874 772 XP et 71 960 kamas.",
  "plan": "Traquer avec Cornelia Granpa la Sadida corrompue qui détient l'oeuf noir : 2 combats en groupe, un combat à vagues avec Cornelia, puis le donjon Antre du Korriandre.",
  "important": "Fabriquez 1 Essence de Sylvesprit avant le donjon (alchimiste niveau 180 : 20 Eau calme, 4 Volve de Fistulor, 4 Lamelle de Dramanite, 4 Lamelle de Mérulette, 4 Volve de Fongeur, 4 Écorce d'Abrazif ; il faut d'abord avoir parlé à Sylvie Barbe). Ne sortez pas du donjon juste après avoir vaincu le Korriandre : parlez d'abord à Kroa.",
  "steps": [
   "Parlez à Kroa en [-11,-13] et décidez de le suivre jusqu'en [-4,-12], puis reparlez-lui : il vous indique l'entrée de la mine.",
   "Entrez dans la mine, montez l'échelle et traversez 4 maps à trous en prenant à chaque fois le bon : le trou le plus à droite, encore le plus à droite, celui en haut à droite, puis celui du haut devant Kroa (une erreur vous ramène à l'entrée).",
   "Parlez à Cornelia Granpa, prisonnière d'une prison de ronces, et combattez pour la libérer (en groupe, map instanciée : seuls les joueurs à la même étape peuvent vous rejoindre).",
   "Retrouvez Cornelia à l'entrée de la mine : elle vous parle de l'oeuf noir, dangereux, dont le nouveau propriétaire semble venir de Frigost.",
   "Rejoignez-la à Frigost en [-81,-37], puis rendez-vous en [-57,-62] dans la Forêt des pins perdus ; parlez à l'Humus gelé, puis reparlez-lui pour lui donner un coup de pied.",
   "Combat contre les monstres du piège, en groupe avec Cornelia que vous contrôlez ; après le combat, elle vous confirme que c'était un piège tendu par le propriétaire de l'oeuf.",
   "Allez en [-58,-69] interroger l'Agent de la compagnie Asfog et Fils, puis en [-56,-74] parlez à l'autre agent pour embarquer vers la Forêt pétrifiée (il faut avoir terminé Antiroyaliste, Les joyeux de la couronne et C'est frais, mais c'est pas grave).",
   "Dans la Forêt pétrifiée, inspectez le petit rocher au pied du tronc à gauche du transporteur pour trouver une vieille carte gelée, puis montrez-la à Cornelia.",
   "Allez en [-82,-73], entrez dans les ruines, traversez la première salle vers la droite et espionnez le Sombre thaumaturge qui transforme des givrefoux en élus ; la Disciple de la Fonge Noire est une Sadida du Royaume Corrompu.",
   "Défendez-vous lors du combat à vagues contre des Élus infectés (vague 2 avec un Colosse infecté), seul avec Cornelia : frappez les élus avant l'état Offrande au trépas, utilisez Volée de Plumes pour les repousser, et frappez en feu le Colosse pour l'empêcher de se donner des points de bouclier.",
   "Sortez des ruines et reparlez à Cornelia : la Sadida est partie vers l'antre du Korriandre.",
   "Rendez-vous en [-73,-69] et parlez à Sylvie Barbe, puis entrez dans le donjon Antre du Korriandre et vainquez le Korriandre.",
   "Avant de partir, parlez à Kroa pour le suivre dans les profondeurs du temple mystifié : la Sadida se sacrifie et se transforme en champignon.",
   "Cliquez sur les petits champignons blancs autour du piédestal pour verser l'Essence de Sylvesprit : quatre petits Dieux apparaissent, dont Korria, qui confie l'oeuf noir à Cornelia.",
   "Parlez à Cornelia, qui part remettre l'oeuf au maître Corbac : la quête se termine et débloque l'accès à Cultures et turpitudes.",
   "Cette quête débloque : [Cultures et turpitudes](/dofus/quetes/cultures-et-turpitudes).",
   "Cette quête compte pour le succès : [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "ko-pour-bosko-tho": {
  "level": "Niveau 200 — Base Abyssale (Salles des Embruns)",
  "prerequisites": [
   "Niveau recommandé : 200."
  ],
  "launch": "Parlez à Bosko Tho dans les Salles des Embruns de la Base Abyssale [22,18].",
  "reward": "1 312 500 XP, 21 990 kamas et 3 Pile Steamer.",
  "plan": "Un seul combat seul contre Bosko Tho (11 000 PV, 10 PM) pour pouvoir utiliser l'ascenseur et économiser vos piles steamer.",
  "important": "Bosko Tho tue en un coup au corps à corps : empêchez-le de vous rejoindre en le frappant le plus possible avec des sorts (il perd 1 PM par coup, 5 PM maximum par tour), sans rester à plus de 10 PM de lui, sinon il devient invulnérable et se donne 4 PM.",
  "steps": [
   "Parlez à Bosko Tho en [22,18] : en le vainquant, vous pourrez utiliser l'ascenseur de la salle suivante.",
   "Combat seul avec 50 % d'érosion tout du long ; il a 300 d'esquive PM, donc les retraits de PM ne fonctionnent presque pas.",
   "Frappez-le avec des sorts (pas des armes) pour lui retirer 1 PM par coup reçu, autant que de lignes de frappe, jusqu'à 5 PM par tour.",
   "Restez à distance sans trop vous éloigner : s'il commence son tour à plus de 10 PM de vous, il gagne 4 PM et devient invulnérable 1 tour.",
   "Évitez de le frapper depuis sa case de corps à corps : il retourne à sa place de départ et vous inflige environ 1500 de dommages terre.",
   "Anticipez le sort Contre Courant (-2 PM pour 1 tour, tous les trois tours) pour garder un sort de boost de PM ; des résistances eau sont utiles contre Vague Récif (800 eau environ, avec soin d'environ 400).",
   "Cette quête compte pour le succès : [Test d'étanchéité](/dofus/succes/test-detancheite)."
  ]
 },
 "son-nom-est-personne": {
  "level": "Niveau 200 — Sufokia (vaisseau du Capitaine Meno)",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Avoir terminé [Piège de crystal](/dofus/quetes/piege-de-crystal)."
  ],
  "launch": "Parlez au Capitaine Meno dans son vaisseau [24,27], à la suite de la quête précédente.",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Pince de Crabe Yoloniste.",
  "plan": "Transmettre l'avertissement de Meno à plusieurs Sufokiens, recueillir une partition, puis un combat contre l'Inconnu aux aguets.",
  "important": "Un seul combat est à effectuer, contre l'Inconnu aux aguets, qui se soigne (800 en zone) et frappe en terre et en chance ; la quête débloque La clef de l'énigme.",
  "steps": [
   "Parlez au Capitaine Meno en [24,27], puis allez voir Deks dans la salle royale en [23,24] et transmettez-lui l'avertissement de Meno.",
   "Deks vous donne un Casque isolant qui protège des effets des cristaux.",
   "Allez à la bibliothèque en [20,25] et interrogez le Docteur Hou sur le livre « Vingt mille vieux sous les mers » : l'auteur est Jelus Vern.",
   "Rendez-vous au temple Steamer en [26,22], félicitez Jelus Vern pour ses oeuvres et dites-lui que Meno veut que les steamers stoppent les fouilles.",
   "Jelus vous donne une partition pour orgue à offrir à Meno.",
   "Retournez au vaisseau en [24,27], parlez au Pichon kloune de Meno pour revoir Meno, annoncez que votre message est passé et donnez-lui la partition.",
   "Meno vous apprend que l'endroit découvert dans l'ancienne Sufokia est le sanctuaire de Leanor, mais que vous n'en avez pas la clef.",
   "Sortez du vaisseau et parlez à l'Inconnu aux aguets pour le combattre.",
   "Après le combat, vous recevez un sceau eliotrope ; retournez voir Prosper Meraimée en [22,28] et racontez-lui ce que Meno a dit.",
   "Prosper trouve un document sur la clef de Leanor : la quête se termine et débloque La clef de l'énigme.",
   "Cette quête débloque : [La clef de l'énigme](/dofus/quetes/la-clef-de-lenigme).",
   "Cette quête compte pour le succès : [La mer en héritage](/dofus/succes/la-mer-en-heritage)."
  ]
 },
 "la-gueule-de-lenfer": {
  "level": "Niveau 200 — Sufokia (Domaine des Trithons)",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Avoir terminé [Risquer un œil](/dofus/quetes/risquer-un-oeil)."
  ],
  "launch": "Parlez au Lieutenant Trenne au Domaine des Trithons [21,27].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Épine de Diondin.",
  "plan": "Neutraliser un jeune Léviathon (1 combat seul), puis défendre le camp contre trois vagues de Trithons (3 combats en groupe) et faire le rapport à la Reine.",
  "important": "Il faut 5 Saucisse Fumée et un Lest anti-tourbillon (achetable en HDV des ressources). Avant les combats, lancez les quêtes Droit de cuissage et Mémoires d'un amnésique, qui demandent des drops sur les monstres de la zone.",
  "steps": [
   "Parlez au Lieutenant Trenne en [21,27] : il faut neutraliser un jeune Léviathon dans les Tréfonds des Trithons, ce qui exige un lest anti-tourbillon.",
   "Apportez 5 Saucisse Fumée à Rita Byrla en [22,19] (zaap [10,22]) en échange de plombs de plongée.",
   "Fabriquez le Lest anti-tourbillon avec un cordonnier niveau 200 : 1 Plombs de plongée, 50 Moustache de Rilur, 10 Peau de Trithon, 10 Quisnoa, 20 Bois d'Aquajou, 20 Salikrone et 2 Ambre des profondeurs (vendu par Pinke Tada devant le bassin), ou achetez-le en HDV.",
   "Rendez-vous dans les Tréfonds des Trithons en [19,32] et brandissez l'oeil d'Ansôh devant le Petit Léviathon.",
   "Parlez à Loton, furieux, et battez-le (combat seul).",
   "Retournez voir Trenne en [21,27] et annoncez la neutralisation ; le camp doit maintenant être défendu contre les Trithons.",
   "Premier combat (en groupe) : 3 Poulpées, 3 Tourthons et 2 Trydes ; reparlez à Trenne pour la vague suivante.",
   "Deuxième combat : 2 Poulpées, 2 Tourthons, 2 Trydes et 2 Rilurs ; reparlez à Trenne pour lancer la troisième vague.",
   "Troisième combat : 2 Tourthons, 2 Rilurs, 2 Diondins, 1 Poulpée et 1 Chef Tryde, qui se rend invisible et pose des glyphes Prison Aqueuse (environ 500 de dégâts puis attirance au centre).",
   "Annoncez la victoire à Trenne, puis parlez à Dame Askina, qui vous envoie faire un rapport à la Reine.",
   "Au Palais de Sufokia en [23,24], racontez tout à la Reine Viktorie et donnez-lui l'oeil d'Ansôh : la quête se termine et débloque le succès La guerre des profondeurs.",
   "Cette quête compte pour le succès : [La guerre des profondeurs](/dofus/succes/la-guerre-des-profondeurs)."
  ]
 },
 "demain-jarete": {
  "level": "Niveau 200 — Tréfonds des Trithons",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Avoir terminé [Mémoires d'un amnésique](/dofus/quetes/memoires-dun-amnesique).",
   "Avoir terminé [Les sept Mercemers](/dofus/quetes/les-sept-mercemers).",
   "Posséder 1 Lest anti-tourbillon.",
   "Posséder 1 Accélérateur de propulsion."
  ],
  "launch": "Parlez à Markaris dans les Tréfonds des Trithons [19,32].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Moustache de Rilur.",
  "plan": "Infiltration auprès de l'Astre Noir avec Markaris comme faux hybride, avec deux combats : contre 2 Plongeuses Agressives puis 2 Rilurs Intrigants.",
  "important": "Gardez le Lest anti-tourbillon et l'Accélérateur de propulsion dans l'inventaire. Le second combat face aux Rilurs Intrigants est le plus dangereux : Vague d'énergie, Glyphe Fulgurant et Champ de Force.",
  "steps": [
   "Aidez Markaris en combattant 2 Plongeuses Agressives.",
   "Reparlez à Markaris, qui cherche une personne capable de respirer sous l'eau comme lui.",
   "Parlez au Tourthon Curieux et suivez-le : vous êtes téléporté devant l'Émissaire Néa.",
   "Néa vous apprend que l'attaque vient de l'Astre Noir, qui veut capturer un hybride ; vous devrez vous faire passer pour l'un d'eux et présenter Markaris comme hybride. Vous recevez une combinaison de l'Astre Noir.",
   "Allez au regroupement des plongeurs en [21,33] et dites à un plongeur de l'Astre Noir que vous avez un hybride : vous êtes téléporté dans la péninsule des gelées devant Victor Schubert.",
   "Victor vous parle des plans de Paula Rice et vous remet des documents pour des complices Trithons.",
   "Rapportez-les au Rilur Intrigant dans la Faille des Trithons en [21,31] pour obtenir un Coffre de tablettes.",
   "Apportez le coffre à Victor, désormais en [9,28] : Markaris sera livré à Paula Rice une fois Neptoon mort.",
   "Retournez voir Néa en [20,34] et annoncez la menace contre Neptoon.",
   "Rendez-vous dans la caverne de Neptoon (map de gauche) en [19,34] et parlez au Rilur Intrigant : combat contre 2 Rilurs Intrigants.",
   "Retournez auprès de Néa en [20,34] (map de droite) pour annoncer que les ennemis sont là : les Trithons avaient des sorts spéciaux grâce au Tridon, Neptoon va bien mais Markaris est toujours prisonnier.",
   "La quête se termine et débloque L'effet Paula Rice.",
   "Cette quête débloque : [L'effet Paula Rice](/dofus/quetes/leffet-paula-rice).",
   "Cette quête compte pour le succès : [Vous ne descendrez pas plus bas](/dofus/succes/vous-ne-descendrez-pas-plus-bas)."
  ]
 },
 "la-musique-de-rykke-zane": {
  "level": "Niveau 200 — Sufokia (Rivage Sufokien)",
  "prerequisites": [
   "Niveau recommandé : 200."
  ],
  "launch": "Parlez à Sered au Rivage Sufokien [14,22].",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perle des profondeurs et 5 Tentacule de Grofond.",
  "plan": "Retrouver Rykke Zane, ami de Sered : trois combats contre Sassine la Sourdine, Kalfath et un monstre joueur de flûte, ce dernier seul avec Sered.",
  "important": "Le dernier combat contre le Joueur de flûte (seul avec Sered) est délicat : tuez le Joueur de flûte avant le tour 5, sinon son invocation de Grofond mélomane est relancée ; restez contre un mur proche de lui pour ne pas être repoussé. Si Sered ou vous mourez, le combat est perdu.",
  "steps": [
   "Parlez à Sered, qui cherche son ami Rykke Zane resté introuvable.",
   "Allez en [15,21], entrez dans l'épave, traversez la salle et cliquez sur le rocher au milieu de la map pour obtenir le Vieux luth de Rykke.",
   "Montrez le luth à Sered en [14,22] : il soupçonne les brigands du coin.",
   "Trouvez la Sram en [11,20], entrez dans la bâtisse abandonnée et insistez auprès de Sassine la Sourdine : combat (elle s'invisibilise, frappe jusqu'à 450 terre et utilise Coud'marto).",
   "Après sa défaite, elle affirme être innocente et dit l'avoir vu du côté de chez Kalfath.",
   "Allez en [15,18], parlez à Kalfath et combattez-le (Lancer de Hachette 200 terre, Persécution 450 neutre).",
   "Kalfath fond en larmes : Rykke a été enlevé par une créature à tentacules jouant de la flûte, sortie de l'océan.",
   "Retournez voir Sered en [14,22], puis rejoignez-le au Palais de Sufokia en [23,24] devant le bassin et ensuite en [25,26] : il vous donne une Fée d'artifice sufokienne.",
   "Allez en [27,27], montrez le luth à l'esprit mélancolique (le fantôme de Rykke) et utilisez la fée d'artifice pour prévenir Sered.",
   "Annoncez le contact à Sered, qui demande à Rykke d'attirer le monstre responsable : combat seul avec Sered contre le Joueur de flûte.",
   "Après le combat, vous obtenez les Restes de Rykke Zane : donnez-les à Sered, qui fait ses adieux à son ami. Si vous retournez à sa position initiale, il vous chantera une chanson.",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "des-etoiles-dans-lestomac": {
  "level": "Niveau 30 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 30."
  ],
  "launch": "Parlez à Joëlle Raiebuchon à Sufokia en [16,25] pour lui demander si elle a quelque chose d'original pour vous.",
  "reward": "71 795 XP, 1 480 kamas et 3 Paupière d'Étoile.",
  "plan": "Quête de collecte : rapporter 5 Pince du Crabe et 10 poudres d'étoile de mer d'Asse à Joëlle pour sa nouvelle recette.",
  "important": "La poudre d'étoile de mer d'Asse est un objet de quête (drop de base 30 à 42 %) qui tombe sur les étoiles de la Mer d'Asse du Rivage sufokien ; les Pince du Crabe viennent des monstres du même nom ou de l'HDV.",
  "steps": [
   "Parlez à Joëlle Raiebuchon en [16,25] : elle veut tester une nouvelle recette et vous demande des ingrédients en échange d'un repas gratuit.",
   "Récupérez 5 Pince du Crabe, en les obtenant sur les monstres du même nom ou en les achetant en hôtel de vente.",
   "Récupérez 10 poudres d'étoile de mer d'Asse en combattant des étoiles de la Mer d'Asse dans la zone du Rivage sufokien.",
   "Retournez voir Joëlle en [16,25] et donnez-lui les ingrédients : elle prépare son plat et vous le fait goûter, ce qui termine la quête.",
   "Cette quête compte pour le succès : [Le bon air de la mer d'Asse](/dofus/succes/le-bon-air-de-la-mer-dasse)."
  ]
 },
 "la-geste-de-ratagnan": {
  "level": "Niveau 110 — Bonta (Canaux méphitiques)",
  "prerequisites": [
   "Niveau recommandé : 110."
  ],
  "launch": "Dans les égouts de Bonta en [-32,-58] (descente par l'accès en [-35,-55]), parlez au Bontarien en détresse pris à partie par deux brigands.",
  "reward": "2 597 190 XP, 28 560 kamas et 3 Collier de Chak Rat.",
  "plan": "Aider Ratagnan à devenir une fine lame : un combat en groupe, le donjon Garde-manger du Rat Blanc et un duel seul contre Faramis.",
  "important": "Ratagnan vous suit à partir de la fin du donjon. Le duel contre Faramis se joue seul : il échange de place avec vous puis devient invulnérable 1 tour à ses seuils de PV, et son Scrimamîr se boost selon un cycle de 3 tours.",
  "steps": [
   "Parlez au Bontarien en détresse en [-32,-58] ; Ratagnan intervient et lui dit de fuir pendant qu'il affronte les brigands.",
   "Reparlez à Ratagnan, maltraité par les brigands, puis acceptez de l'épauler : combat contre les brigands, en groupe ; Ratagnan ne fait que fuir et ne lance aucun sort.",
   "Après le combat, Ratagnan veut être un gentilrat comme le Rat Blanc et vous conseille d'aller le rencontrer.",
   "Rendez-vous en [-34,-59], entrez dans le donjon Garde-manger du Rat Blanc et vainquez le Rat Blanc.",
   "Parlez au Rat Blanc de son art du combat, puis de Ratagnan ; reparlez-lui pour qu'il explique à Ratagnan qu'il ne peut pas l'enseigner et qu'il doit poursuivre sa voie à la surface. Ratagnan vous suit ensuite.",
   "À la bibliothèque de Bonta en [-35,-57], parlez à Marcelle Rouste : il évoque les fines lames, garde rapprochée du premier roi, remplacées par les Huppermages, et conseille de chercher leurs héritiers près du promontoire des cieux.",
   "Allez en [-36,-59] parler à Faramis, cousin de l'intendant Danathor : il faut avoir du sang noble pour devenir fine lame, mais il vous révélera une autre voie si vous le défiez en duel.",
   "Vous êtes téléporté dans un dojo : reparlez à Faramis et affrontez-le seul. Il a un seuil de PV à 42 PV puis, via Botte secrète, un autre à 33 PV, et son cycle Scrimamîr enchaîne En garde !, Prêts ? et Allez !.",
   "Après le duel, Faramis explique que Ratagnan doit se mettre au service d'une personne de sang noble pour devenir sa fine lame personnelle.",
   "Sur la map de droite en [-35,-59], parlez à Emmy Lady, qui a perdu son chacha Neige ; Ratagnan lui promet de le retrouver.",
   "Reparlez à Ratagnan pour qu'il vous suive, puis allez en [-33,-55] trouver Neige et laissez faire Ratagnan : le chacha le poursuit vers le nord.",
   "Retournez en [-35,-59] au pied de la fontaine et parlez à Emmy Lady, qui accepte de faire de Ratagnan sa fine lame personnelle : la quête se termine.",
   "Cette quête compte pour le succès : [Frères ennemis](/dofus/succes/freres-ennemis)."
  ]
 },
 "le-mal-qui-fait-bien": {
  "level": "Niveau 150 — Orée enchantée / Forêt maléfique",
  "prerequisites": [
   "Niveau recommandé : 150.",
   "Avoir terminé [Un pendule pour guider ses pas](/dofus/quetes/un-pendule-pour-guider-ses-pas)."
  ],
  "launch": "Parlez à Malzerbego à l'Orée enchantée, à l'entrée de la forêt maléfique [0,15].",
  "reward": "2 215 500 XP, 25 480 kamas et 5 Pousse de Malzerb.",
  "plan": "Escorter le douzien Edgar Hé hors de la forêt maléfique : 4 combats en groupe contre des groupes de Malters puis un combat à 3 vagues.",
  "important": "Chaque monstre devient invisible en début de tour et invoque une copie : tuer la copie rend le monstre visible mais lui fait perdre 40 % de résistances. Dans le dernier combat, si Malzerbego meurt le combat continue.",
  "steps": [
   "Parlez à Malzerbego en [0,15] : il met en garde contre la forêt maléfique et ses malters, veut faire le bien et vous demande de trouver des douziens à sauver ; acceptez de lui faire confiance.",
   "Entrez dans la forêt par [0,16] (vers le bas) et allez en [-1,19] dans le Dédale du Dark Vlad pour rencontrer Edgar Hé, un douzien perdu, attiré par une voix promettant un trésor.",
   "Sur la même map, parlez à Malzerbego : il faut ramener le douzien à un endroit familier, l'endroit où il pêchait.",
   "Sortez du dédale (sortie en [-5,20] vers la gauche) et allez en [-7,21] : cliquez sur les cannes à pêche pour vérifier qu'il s'agit du campement d'Edgar.",
   "Retournez en [-1,19] annoncer à Malzerbego que le campement est au sud-est ; il faudra se battre pour dégager le chemin.",
   "En [-2,19], parlez au Malzerb oppressant et battez-le avec ses acolytes (combat en groupe).",
   "En [-2,20], parlez au Maltrio persécuteur et combattez-le avec ses compagnons.",
   "En [-3,20], parlez au Malépik tyrannique et combattez-le avec sa clique.",
   "En [-4,20], parlez au Malalfa harceleur et combattez-le avec ses copains.",
   "En [-5,20], parlez au Maltrio persécuteur pour lancer le combat à 3 vagues (Malzerbego vous aide) : vague 1 de 8 monstres, vague 2 dans 3 tours, vague 3 dans 5 tours.",
   "Après le combat, parlez à Malzerbego : Edgar s'est enfui pendant le combat, et il vous demande de vérifier qu'il est bien là où il doit être, tandis qu'il retourne à son poste.",
   "Allez en [-7,21] parler à Edgar Hé, qui vous remercie et jure de ne plus retourner au centre de la forêt maléfique : la quête se termine.",
   "Cette quête compte pour le succès : [Mortelle randonnée](/dofus/succes/mortelle-randonnee)."
  ]
 },
 "chargez": {
  "level": "Niveau 60 et plus — Bonta",
  "prerequisites": [
   "Être de niveau supérieur à 59.",
   "Appartenir à l'alignement Bontarien."
  ],
  "launch": "À Bonta en [-32,-57], en parlant au Capitaine Starky.",
  "reward": "244 036 XP, 4 780 kamas et 5 Parchemins d'Éleveur.",
  "plan": "Quête journalière très courte : fournir une Dragodinde Rousse au Capitaine Starky, sans combat obligatoire si vous l'achetez.",
  "important": "La quête peut être refaite une fois par jour. La dragodinde s'achète en HDV ou se capture avec un filet de capture universel (ou un Filet à Dragodinde renforcé, réservé aux éleveurs niveau 150+).",
  "steps": [
   "Parlez au Capitaine Starky à Bonta en [-32,-57] et promettez-lui de fournir une monture pour charger l'armée brâkmarienne.",
   "Procurez-vous une Dragodinde Rousse : achat en HDV ou auprès d'un autre joueur, ou capture personnelle.",
   "Pour la capturer, fabriquez un Filet de capture universel à l'atelier d'éleveur (10 Bois de Frêne et 10 Fer) et équipez-le en consommable de combat pour obtenir le sort Apprivoisement de monture.",
   "Rendez-vous au Territoire des dragodindes sauvages, combattez une dragodinde rousse, ciblez-la avec le sort pour lui donner l'état de capture, puis terminez le combat pour obtenir la monture.",
   "Retournez voir le Capitaine Starky en [-32,-57] pour lui remettre la Dragodinde Rousse et terminer la quête."
  ]
 },
 "comment-mettre-un-requin-en-biere": {
  "level": "Niveau 30 — Port de Madrestam",
  "prerequisites": [
   "Niveau recommandé : 30."
  ],
  "launch": "Au Port de Madrestam en [9,-1], auprès de Guedin Loursgro.",
  "reward": "143 592 XP et 2 960 kamas.",
  "plan": "Quête de collecte en trois temps : bières d'Amakna, bières du monde entier, puis eau potable, à rapporter à Guedin Loursgro.",
  "important": "Les bières s'achètent à des PNJ précis (20 kamas l'unité, 40 kamas pour celle d'Astrub) : gardez donc assez de kamas. L'eau potable s'obtient en HDV ou dans les puits.",
  "steps": [
   "Parlez à Guedin Loursgro en [9,-1] : un requin le fixe sans cesse et il réclame un remontant, autrement dit de la bière.",
   "Achetez 3 Bières d'Amakna à Linda Malibou dans la Taverne d'Amakna en [2,-1] (porte de gauche après l'entrée centrale), 20 kamas pièce, puis rapportez-les à Guedin en [9,-1].",
   "Il veut ensuite goûter une bière de chaque région : Bière du Feubuk auprès de Nek Feubuk en [-35,-56].",
   "Bière du Chabrûlé auprès de Bruli Ounim en [-28,38].",
   "Bière du Alakarte auprès d'Agatha Lakarte en [-36,-58].",
   "Bière du Bworkball auprès de Kro Burk en [-23,34].",
   "Bière d'Astrub auprès de Tek Abir en [6,-18] (40 kamas).",
   "Apportez les cinq bières à Guedin Loursgro en [9,-1] ; trop arrosé, il demande alors de l'eau.",
   "Rapportez 10 Eau Potable à Guedin Loursgro en [9,-1] pour terminer la quête."
  ]
 },
 "balade-en-foret": {
  "level": "Niveau 30 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 30.",
   "Avoir terminé [Ça sent le gaz](/dofus/quetes/ca-sent-le-gaz)."
  ],
  "launch": "À Astrub en [7,-19], auprès de la Recrue Mercenaire, directement à la suite de la quête précédente.",
  "reward": "43 077 XP, 888 kamas, 2 Défenses du Sanglier et 2 Noisettes.",
  "plan": "Un combat contre trois Recrues Mercenaires, puis une série de discussions à Astrub pour apprendre le piège des Pandikazes.",
  "important": "Le piège de la charrette déclenche un combat jouable en groupe : les Recrues utilisent des sorts de zone en ligne et de poussée.",
  "steps": [
   "Parlez à la Recrue Mercenaire en [7,-19] : Badufron vous ordonne de rejoindre un mercenaire qui a fait une découverte sur les faux-dofus.",
   "Allez en [-1,-23], parlez à la Recrue Mercenaire et regardez dans la charrette : c'est un piège.",
   "Combattez les trois Recrues Mercenaires (combat possible à plusieurs). Elles utilisent Vague à Lame d'Aerdala (55 eau en ligne de 3 cases), Stabilité et Effroi (poussée de 1 case).",
   "Une fois vainqueur, parlez à Badufron en [5,-19] : vous avez été victime d'un coup monté des Pandikazes, proches de Nowa que vous aviez capturé.",
   "Pour éviter un incident diplomatique, allez voir Fallanster en [4,-19] et signalez-lui l'embuscade ; il vous confie une lettre pour le Grandapan, chef des Pandawas.",
   "Continuez de discuter avec Fallanster pour débloquer la quête suivante.",
   "Cette quête débloque : [Le réceptacle des Dofus](/dofus/quetes/le-receptacle-des-dofus).",
   "Cette quête compte pour le succès : [Un citoyen modèle](/dofus/succes/un-citoyen-modele)."
  ]
 },
 "biere-qui-roule-namasse-pas-mousse": {
  "level": "Niveau 15 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 15.",
   "Avoir terminé On marche sur des œufs jusqu’à rencontrer Badufron."
  ],
  "launch": "À la Milice d'Astrub en [5,-19], auprès de Badufron.",
  "reward": "5 189 XP, 126 kamas et 4 Plumes de Piou Bleu.",
  "plan": "Quête très courte : aller chercher une bière à la taverne pour Badufron.",
  "important": "La bière coûte 40 kamas et doit s'acheter via le dialogue avec Tek Abir, pas par un échange.",
  "steps": [
   "Demandez une mission de mercenariat à Badufron en [5,-19] ; pour juger de vos capacités, il vous envoie chercher une bière.",
   "Rendez-vous à la taverne d'Astrub en [6,-18] et commandez une bière à Tek Abir en payant les 40 kamas dans le dialogue.",
   "Rapportez la bière à Badufron en [5,-19] pour terminer la quête ; en continuant la discussion, vous obtenez la suivante.",
   "Cette quête débloque : [Combat de rue](/dofus/quetes/combat-de-rue).",
   "Cette quête compte pour le succès : [Mercenaire d'acier](/dofus/succes/mercenaire-dacier)."
  ]
 },
 "golemancien": {
  "level": "Niveau 25 — Astrub",
  "prerequisites": [
   "Niveau recommandé : 25.",
   "Avoir terminé [Livraison par intérim](/dofus/quetes/livraison-par-interim)."
  ],
  "launch": "À Astrub en [4,-19], auprès de Paule Amploa.",
  "reward": "50 026 XP, 1 105 kamas, 2 Oreilles de Douzdoa et 2 Gants de Martoa.",
  "plan": "Fabrication de quatre pièces dans quatre ateliers d'Astrub, assemblage d'une quintaine animée, puis livraison à Badufron.",
  "important": "Les pièces demandent 1 Ferrite, 1 Serviette de Plage, 1 Cuir de Scélérat Strubien et 1 Planche Contreplaquée. Le produit final ne s'affiche pas : c'est normal, la recette est secrète.",
  "steps": [
   "Demandez du travail à Paule Amploa en [4,-19] : Badufron veut une quintaine animée et vous charge de la fabriquer.",
   "En [7,-16], Deudoiné vous remet du minerai enchanté : forgez un Fléau d'armes à l'enclume avec 1 Ferrite.",
   "En [7,-15], Alit Elfminate vous donne du fil enchanté : cousez un Tabard Nak à la machine à coudre avec 1 Serviette de Plage.",
   "En [4,-15], Daniel Pavois vous donne un support métallique : forgez un Écu Rikulome au plan de travail avec 1 Cuir de Scélérat Strubien.",
   "En [2,-16], Oli Venders vous donne de la crème à bois : sculptez un Corps de Quintaine à l'établi avec 1 Planche Contreplaquée.",
   "Allez voir Sylvie Lebrekin en [3,-15] ; elle vous laisse utiliser son atelier.",
   "À l'établi, bricolez la Quintaine avec le Fléau d'armes, l'Écu Rikulome, le Tabard Nak et le Corps de Quintaine.",
   "Faites enchanter la Quintaine par Mage Ax en [3,-21], qui vérifie que vous avez fabriqué toutes les pièces.",
   "Donnez la quintaine animée à Badufron en [5,-19], puis retournez voir Paule Amploa en [4,-19] pour annoncer la livraison et terminer la quête.",
   "Cette quête débloque : [Le rebelle de la forêt](/dofus/quetes/le-rebelle-de-la-foret).",
   "Cette quête compte pour le succès : [Pas le temps de chômer](/dofus/succes/pas-le-temps-de-chomer)."
  ]
 },
 "le-genie-se-meut": {
  "level": "Niveau 30 — Astrub (Tainéla)",
  "prerequisites": [
   "Niveau recommandé : 30."
  ],
  "launch": "À Astrub (Tainéla) en [1,-29], auprès d'Éléanor Mande.",
  "reward": "71 795 XP, 1 480 kamas, 1 Corne de Boufton, 1 Laine de Boufton Noir, 1 Laine de Bouftou et 1 Laine de Chef de Guerre Bouftou.",
  "plan": "Collecte de prélèvements, enquête sur des boufettes volées, puis un combat en solo contre deux Porkass.",
  "important": "Le combat final se fait seul contre deux Porkass, aux sorts de poussée, d'eau et de feu en zone.",
  "steps": [
   "Acceptez d'aider Éléanor Mande en [1,-29], qui veut rendre les bouftous plus résistants.",
   "Récoltez 5 Prélèvements de chef de guerre bouftou sur les monstres du même nom (25 % de base) et donnez-les à Nibé Lulle en [3,-21].",
   "Retournez voir Éléanor Mande en [1,-29] : des boufettes ont été volées.",
   "Cliquez sur les traces de pas en [0,-29], puis sur d'autres traces en [-2,-29].",
   "Rapportez à Éléanor que des Porkass sont responsables, puis allez expliquer la situation à Unterix Unter en [1,-23], qui envoie un expert en pièges.",
   "Prévenez Éléanor en [1,-29], puis parlez à Khalil Moris en [0,-29], qui peut pister les voleurs.",
   "Revenez auprès d'Éléanor en [1,-29] et annoncez que vous êtes prêt : vous êtes téléporté sur une map.",
   "Parlez à Khalil Moris et corrigez les voleurs : combat seul contre deux Porkass (Rudesse, Défonses, Tridembrochement, Appel de la Foudre).",
   "Parlez à Éléanor Mande après le combat, puis retournez la voir en [1,-29] pour terminer la quête.",
   "Cette quête compte pour le succès : [Escapades et embuscades](/dofus/succes/escapades-et-embuscades)."
  ]
 },
 "tas-les-boules": {
  "level": "Niveau 55 — Village d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 55."
  ],
  "launch": "Au Village d'Amakna en [-1,2], auprès de Hanniboul Smisse.",
  "reward": "496 461 XP et l'attitude Fleurs.",
  "plan": "Voyage organisé vers l'île de Moon pour accomplir le donjon du Village Kanniboul et vaincre Kanniboul Ebil.",
  "important": "Avant le départ, équipez des Ailes en bois et un Casque ; le ticket coûte 1 000 kamas. Le donjon Village Kanniboul est à terminer.",
  "steps": [
   "Parlez à Hanniboul Smisse en [-1,2] : il représente l'Agence Touriste et propose un séjour dans un village kanniboul.",
   "Rendez-vous en [11,10] auprès de la Représentante de l'agence Touriste (cela lance aussi la quête Partir un jour sans retour si besoin).",
   "Acceptez sa proposition d'île de rêve et achetez un ticket pour 1 000 kamas : vous obtenez un Ticket pour l'île de Moon.",
   "Équipez des Ailes en bois (1 Fil de soie et 2 Substrat de Buisson) et un Casque (1 Coton Ancestral et 1 Bois Vermoulu).",
   "Cliquez sur le canon pour être envoyé sur l'île.",
   "Allez en [29,9], parlez au Gentil Organisateur Kanniboul et entrez dans le donjon Village Kanniboul.",
   "Vainquez Kanniboul Ebil dans le donjon.",
   "Reparlez au Gentil Organisateur pour sortir du donjon et obtenir l'attitude Fleurs.",
   "Cette quête compte pour le succès : [Destinations Aventure](/dofus/succes/destinations-aventure)."
  ]
 },
 "trouble-fete": {
  "level": "Niveau 80 — Château d'Amakna",
  "prerequisites": [
   "Niveau recommandé : 80.",
   "Avoir terminé [À roublard, roublard et demi](/dofus/quetes/a-roublard-roublard-et-demi)."
  ],
  "launch": "Au Château d'Amakna en [7,-5], auprès de Vil Smisse, à la suite de la quête précédente.",
  "reward": "713 966 XP et 9 576 kamas.",
  "plan": "Recruter le mercenaire Bob Lenald à Pandala, puis affronter le Prince d'Wa au château lors d'un combat en solo accompagné de Lenald.",
  "important": "Le combat se fait seul, en compagnie de Bob Lenald. Le Prince d'Wa se métamorphose et gagne beaucoup de puissance et de vitalité pendant quelques tours.",
  "steps": [
   "Parlez à Vil Smisse en [7,-5] : les assassins prévus ne pourront pas entrer au château, il pense à un mercenaire nommé Lenald.",
   "Allez à Pandala en [18,-24], parlez à Bob Lenald et proposez-lui de tuer le prince Wabbit ; expliquez que le mariage soudera Amakna et les Wabbits, ennemis jurés.",
   "Dites-lui que vous allez entrer dans le château pour qu'il puisse se téléporter sur vous.",
   "Entrez dans le château en [4,-6] et allez tout droit jusqu'à la salle du trône, puis parlez au Prince d'Wa sur le point de se marier.",
   "Combat en solo avec Bob Lenald contre le Prince d'Wa : Wavelot, Massue Wotative, Métamourphose et Cornes d'Ofulgur.",
   "Retournez voir Vil Smisse en [7,-5] pour apprendre la mort du prince ; en continuant la discussion, vous obtenez la quête suivante.",
   "Cette quête débloque : [À la barbe du roi](/dofus/quetes/a-la-barbe-du-roi).",
   "Cette quête compte pour le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "les-dents-de-la-mere-verumacha": {
  "level": "Niveau 20 — Port de Madrestam",
  "prerequisites": [
   "Niveau recommandé : 20."
  ],
  "launch": "Au Port de Madrestam en [8,-4], auprès de Verumacha.",
  "reward": "68 796 XP, 1 560 kamas, 10 Shigekax Cerise, 8 Shigekax Citron, 4 Shigekax Menthe et 1 Clef du Donjon Ensablé.",
  "plan": "Enchaînement de corruption entre Verumacha et le bandit Squale Lerouge, puis livraison de 6 Laits de Cochon de Lait.",
  "important": "Les 6 Laits de Cochon de Lait sont demandés en fin de quête ; les kamas servent uniquement au pot de vin dans le dialogue.",
  "steps": [
   "Parlez à Verumacha en [8,-4] et proposez de suivre le requin aperçu dans les environs.",
   "Visitez la map juste au-dessus en [8,-5] pour trouver le territoire du requiem.",
   "Retournez voir Verumacha en [8,-4] : elle cherche en fait un truand de couleur carmin.",
   "Allez voir le bandit Squale Lerouge en [9,-4], qui vous suggère de verser un pot de vin à Verumacha.",
   "Repassez par Verumacha en [8,-4] qui semble incorruptible, puis par Squale Lerouge en [9,-4] qui conseille d'augmenter la somme.",
   "Retournez voir Verumacha en [8,-4] : en bonne Enutrof, elle accepte finalement les kamas et demande 6 Laits de Cochon de Lait.",
   "Donnez-lui les laits en échange de sucreries.",
   "Retournez voir Squale Lerouge en [9,-4] qui vous remercie d'avoir corrompu l'Enutrof ; la quête se termine et débloque la suivante.",
   "Cette quête débloque : [La potion de lèche-bottes](/dofus/quetes/la-potion-de-leche-bottes).",
   "Cette quête compte pour le succès : [Léchage de bottes](/dofus/succes/lechage-de-bottes)."
  ]
 },
 "cultures-et-turpitudes": {
  "level": "Niveau 180 et plus — Château d'Amakna, champs d'Amakna, Pandala et Grobe",
  "prerequisites": [
   "Être de niveau supérieur à 179.",
   "Avoir terminé [Les derniers d'entre nous](/dofus/quetes/les-derniers-dentre-nous).",
   "Avoir terminé [Gobstination d'un Grobelin](/dofus/quetes/gobstination-dun-grobelin) (bloque une étape).",
   "Avoir terminé [Par ce serment s'écrit le monde](/dofus/quetes/par-ce-serment-secrit-le-monde)."
  ],
  "launch": "Au Château d'Amakna en [4,-6], auprès d'Emmie Nansgriz (2e salle après l'entrée).",
  "reward": "5 250 000 XP et 87 960 kamas.",
  "plan": "Protéger les champs d'Amakna par des rituels Sadida (deux combats à vagues), récolter 20 ressources dans chacune des six zones de Pandala et Grobe pour un terreau magique, puis affronter un Gnome des jardins avant la trahison de Silvosse.",
  "important": "Il faut avoir terminé les quêtes prérequises avant la partie Grobe. Le Jus de cawotte fwelaté (1 000 kamas chez Neuky, Auberge des compagnons en [0,6], nécessite d'avoir recruté Karotz) peut être remplacé par 100 000 kamas. Un Élixir des Trépasseurs est indispensable pour voir les ressources de Grobe. Si Simple meurt pendant un combat, il est perdu.",
  "steps": [
   "Proposez vos services à Emmie Nansgriz en [4,-6] : un fléau ravage les champs d'Amakna et elle vous envoie aider le maître du temple Sadida.",
   "Rendez-vous au temple Sadida en [-1,9] pour voir Epuop Tik, qui explique ses grigris de protection, puis rejoignez Simple dans le champ des Ingalsse en [7,5].",
   "Premier combat à vagues, seul (+ compagnon), avec Simple dans le champ des Ingalsse : quatre vagues de Citwouilles déchaînées (3, 3, 4 puis 4). Simple doit survivre ; il élimine tous les monstres au tour 12.",
   "Rejoignez Simple au champ d'orge en [11,6] pour un deuxième combat à vagues contre deux vagues de 4 Épouvantails déchaînés. De la résistance neutre aide ; frappez-les en diagonale à 1 case.",
   "Retrouvez Simple au potager en [3,14] pour le dernier rituel, puis parlez à Gobergine en [3,13] : pour obtenir le secret de son terreau, donnez 100 000 kamas ou un Jus de cawotte fwelaté.",
   "Retournez voir Simple, puis allez à Grobe en [34,-40] parler au Grobelin Jardinier. Cliquez sur la niche en bois en haut à gauche et constatez que le terreau a moisi.",
   "Récoltez 20 Humus plantalien, 20 Pierre fertile, 20 Limon des cascades, 20 Cendres fécondes, 20 Akènes à tout vent et 20 Pandouille fantôme, à chaque fois en parlant au PNJ de la zone (récolte directe ou combat solo contre un Protecteur pandalien). Repop toutes les 20 minutes.",
   "Terrdala, Pierre fertile : [25,-27], [23,-26], [24,-24], [25,-23] et [25,-22] (dans la mine). Akwadala, Limon des cascades : [23,-23], [23,-22], [20,-21], [19,-22] et [21,-24].",
   "Feudala, Cendres fécondes : [18,-31], [17,-30], [14,-33], [16,-35] et [18,-36]. Aerdala, Akènes à tout vent : [20,-35], [20,-32], [21,-34], [22,-37] et [23,-36].",
   "Plantala, Humus plantalien : [24,-33], [25,-34], [26,-32], [25,-30] et [26,-28]. Les Pactes de Wapishikama [27,-29], Tanu [25,-25], Akwanokima [19,-24], Akaitei [16,-32] et Tensojobo [21,-38] indiquent seulement si une ressource a repoussé.",
   "Grobe, Pandouille fantôme : [35,-41], [36,-42], [37,-43], [37,-45] et [37,-46]. Il faut avoir consommé un Élixir des Trépasseurs (alchimiste niveau 140 ; voir la quête Jusqu'à leur dernier soupir) pour voir ces ressources, l'altération durant 44 combats.",
   "Rapportez les ingrédients au Grobelin Jardinier en [34,-40], attendez, puis répondez à ses questions : « pas pas pas patient », « un mort réincarné » et « rester immobile ». En cas d'erreur, attendez 5 minutes.",
   "Retournez dans le champ des Ingalsse en [7,5], parlez à l'Arbabra puis à Simple, répandez l'engrais, jetez du terreau à l'Esprit malfaisant invisible et prononcez la formule magique en toussant.",
   "Parlez au Gnome des jardins puis combattez-le, seul (+ compagnon) avec Simple que vous contrôlez : il gagne des dommages à chaque tour, invoque des Abraknydes et des Jeunes pousses corrompues, et enchaîne des coups en mêlée ou en ligne.",
   "Silvosse apparaît et défend le Cavalier Corruption ; il élimine Simple. Restez de marbre, puis regardez-le droit dans les yeux avant qu'il ne disparaisse.",
   "Retournez au temple Sadida en [-1,9] raconter la mort de Simple à Epuop Tik pour terminer la quête.",
   "Cette quête compte pour le succès : [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "relevez-les-niveaux": {
  "level": "Niveau 200 — Sufokia",
  "prerequisites": [
   "Niveau recommandé : 200."
  ],
  "launch": "À Sufokia en [22,19], auprès de Pam Chollion.",
  "reward": "5 250 000 XP, 87 960 kamas, 5 Cuirs d'Eskoglyphe, 5 Carapaces de Krabouilleur, 5 Pics de Pikoleur et 5 Barbes du Cyclophandre.",
  "plan": "Cartographier avec un appareil Topographique les salles du domaine de Merkator, puis remettre l'appareil à Théo Dolith.",
  "important": "Certaines portes exigent un deuxième personnage sur une autre map pour actionner un levier, ou deux piles steamers. Les ascenseurs des Courants et des Abîmes ne fonctionnent qu'après avoir vaincu Kralab Rah et Bosko Tho.",
  "steps": [
   "Parlez à Pam Chollion : elle a découvert une dalle cachant un ascenseur vers le domaine de Merkator et vous confie un appareil Topographique pour photographier les cartes.",
   "Découvrez la Salle du Bassin en [22,20]. Pour ouvrir la porte, un personnage doit se trouver dans la Salle des Courants en [22,20] et actionner le levier entouré en orange.",
   "Atteignez la Salle des Minerais en [22,19], faites demi-tour, puis trouvez l'Ascenseur du Cartographe en [21,18].",
   "Avancez de deux maps jusqu'aux Quartiers de Kralab Rah en [23,19] (quête « À bas Kralab Rah » possible ici), puis la Salle des Poissons en [23,20].",
   "Ouvrez la porte suivante avec deux piles steamers pour atteindre l'Ascenseur des Courants en [22,19] (utilisable seulement après Kralab Rah).",
   "Continuez sur trois maps jusqu'à la Salle de la Rocaille en [22,19], puis la Salle des Arbres en [23,18].",
   "Faites demi-tour et actionnez les leviers orange et vert pour ouvrir la porte correspondante : vous arrivez aux Quartiers de Bosko Tho en [22,18] (quête « K.O pour Bosko Tho » possible ; la map à droite donne l'attitude Roboculaire).",
   "Repérez l'Ascenseur des Abîmes en [22,19], puis poursuivez en actionnant les bons leviers jusqu'à l'Entrée de l'Aquadôme en [21,18].",
   "Donnez l'appareil Topographique à Théo Dolith pour terminer la quête ; il peut ensuite lancer la suivante.",
   "Cette quête débloque : [Prise de notes](/dofus/quetes/prise-de-notes).",
   "Cette quête compte pour le succès : [Test d'étanchéité](/dofus/succes/test-detancheite)."
  ]
 },
 "la-clef-de-lenigme": {
  "level": "Niveau 200 — Ville submergée",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Avoir terminé [Son nom est Personne](/dofus/quetes/son-nom-est-personne).",
   "Posséder 1 Sceau des fondateurs (accès à certaines zones)."
  ],
  "launch": "Dans la Ville submergée en [22,28], à la suite de la quête précédente, auprès de Prosper.",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Dents de Tilamproie.",
  "plan": "Fabriquer un Volant hydraulique, récolter du Sable de Wakfu et du Corail opalin dans les vestiges engloutis, puis faire forger la clef par Roukerol.",
  "important": "Le Volant hydraulique peut aussi s'acheter en HDV. Il s'obtient en forge niveau 200 avec la Steamopompe, 50 Queue de Mantaze, 10 Parasite Aquatique, 10 Bois d'Aquajou, 20 Quisnoa, 20 Salikrone et 2 Ambre des profondeurs (vendu par Pinke Tada).",
  "steps": [
   "Prosper souhaite faire fabriquer la clef : il faut du corail opalin, présent uniquement dans les vestiges engloutis, accessibles avec un volant hydraulique. Vous recevez une Steamopompe.",
   "Interrogez Aurelia au temple Eliotrope en [23,30] sur le sable de Wakfu : il se récupère dans les vestiges engloutis.",
   "Fabriquez le Volant hydraulique avec un forgeron niveau 200 (ou achetez-le en HDV) ; l'Ambre des profondeurs s'achète à Pinke Tada devant le bassin.",
   "Descendez dans la dernière zone en [22,31].",
   "Récoltez du Sable de Wakfu sur les monstres des Vestiges engloutis (25 % de base). Vous pouvez en profiter pour lancer la quête Nos chairs voisines.",
   "Ramassez le Corail opalin sur les maps [24,32], [24,34], [23,34], [22,34] et [23,33].",
   "Apportez les ressources à Roukerol en [7,25] (zaap [13,26]), parlez-lui de la clef de Leanor puis remettez-lui les ressources : vous obtenez la Clef du sanctuaire de Leanor.",
   "Retournez voir Prosper Meraimée en [23,31], passez par le passage secret et montrez-lui la clef pour terminer la quête.",
   "Cette quête débloque : [Une porte vers le passé](/dofus/quetes/une-porte-vers-le-passe).",
   "Cette quête compte pour le succès : [La mer en héritage](/dofus/succes/la-mer-en-heritage)."
  ]
 },
 "celle-qui-glougloutait-dans-les-tenebres": {
  "level": "Niveau 200 — Sufokia sous-marine",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Avoir terminé [La pêche aux infos](/dofus/quetes/la-peche-aux-infos)."
  ],
  "launch": "En double-cliquant sur le Livre détrempé.",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Tentacules de Grofond.",
  "plan": "Enquête autour du livre détrempé, fabrication d'un Attrape-peur, puis deux combats contre Justine Smousse et le Grofond.",
  "important": "Si vous avez déjà un Attrape-peur, choisissez « Prétendre que vous avez justement besoin de l'attrape-peur pour récupérer des perles » et n'ayez pas de Pierre Angulaire sur vous. Les deux combats peuvent se faire à plusieurs.",
  "steps": [
   "Rendez-vous à la bibliothèque en [20,25] et montrez le livre détrempé au Docteur Hou : il a été écrit par Cisfran Stonthur et mentionne P.H Lavecroft.",
   "Cliquez sur les œuvres de Lavecroft dans la bibliothèque, puis reparlez au Docteur Hou : une part de vérité existe, notamment sur Justine Smousse.",
   "Allez à la maison de Justine Smousse en [21,22] : la porte est verrouillée. Allez en [7,25] (zaap [13,26]) et cliquez sur la boîte à outils pour obtenir un Rossignol de Roukerol.",
   "Retournez en [21,22], ouvrez la porte et cliquez sur le bassin : vous ne pouvez pas descendre sans équipement.",
   "Allez en [23,24] voir Pinke Tada et demandez-lui des précisions sur l'attrape-peur : elle donne un Filtre à frousse contre 20 perles ou une pierre angulaire.",
   "Fabriquez l'Attrape-peur (sculpteur niveau 200) avec le Filtre à frousse, 50 Tentacules de Grofond, 50 Tentacules de N'Yalg, 50 Yeux de Shokkoth, 10 Bois d'Aquajou, 20 Patelles, 20 Écumes de mer et 1 Ambre des profondeurs. Il peut aussi s'acheter en HDV.",
   "Retournez en [21,22], cliquez sur le bassin et parlez à Justine Smousse : premier combat (Vent empoissonné, Regard de Koutoulou, Larme de l'adepte).",
   "Justine se transforme en Grofond : tirez-lui les tentacules pour l'affronter (Attraction Répugnante, Tentacules Fétides, Sphère Corrosive). Vous obtenez une Statuette abominable.",
   "Montrez la statuette au Docteur Hou à la bibliothèque en [20,25], puis allez voir le Capitaine Skaille en [23,24]. Il vous interroge sur la disparition de Pollie, ce qui termine la quête.",
   "Cette quête débloque : [L'affaire Pollie Perkine](/dofus/quetes/laffaire-pollie-perkine).",
   "Cette quête compte pour le succès : [L'appel de Koutoulou](/dofus/succes/lappel-de-koutoulou)."
  ]
 },
 "leffet-paula-rice": {
  "level": "Niveau 200 — Fosse de R'lyugluglu",
  "prerequisites": [
   "Niveau recommandé : 200.",
   "Avoir terminé [Demain, j'arête](/dofus/quetes/demain-jarete).",
   "Posséder 1 Attrape-peur."
  ],
  "launch": "À la Fosse de R'lyugluglu en [26,30!], auprès de Calamarcus Delfion.",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 5 Pattes de Li-Fo.",
  "plan": "Suivre la piste de Markaris jusqu'à Paula Rice, s'implanter une mite pour résister à son contrôle mental, puis affronter un combat sur l'île de Kartonpath.",
  "important": "La Mixture Indicible se fusionne à l'atelier des forgemages avec le concasseur : 1 Tentacule de Grofond, 1 Tentacule de N'Yalg, 1 Œil de Shokkoth, 1 Peau de Trithon et 1 Parasite Aquatique. Un combat est à effectuer.",
  "steps": [
   "Parlez à Calamarcus Delfion : il vous doit d'avoir sauvé Neptoon et vous conseille de vous faire passer pour un allié d'un agent de l'astre noir.",
   "Allez en [27,31], parlez à la Plongeuse de l'Astre Noir et proposez de la raccompagner à l'entrée du temple de Koutoulou en [27,26] : elle devient votre suiveuse.",
   "Une fois devant le donjon, reparlez-lui : son camp est dans le territoire des bandits. Allez voir Victor Schubert en [16,21], qui vous envoie vers la Plage de la Tortue en [33,12].",
   "Le Sbire de l'Astre Noir vous apprend que Markaris a été livré à Paula Rice sur l'île de Kartonpath. Retournez voir Calamarcus en [26,30!], qui veut des infos sur Paula Rice mais exige d'abord une protection contre le contrôle mental.",
   "Découvrez la zone de nage du Li-Fo en [25,29] et parlez au Mi-To : il faut implanter une mite de Koutoulou.",
   "Fabriquez la Mixture Indicible, puis allez à l'entrée du donjon Koutoulou en [27,26] pour obtenir la Mite de Koutoulou. Remettez-la au Mi-To en [25,29], qui vous l'implante.",
   "Parlez à Calamarcus en [26,30], qui vous détaille les renseignements à rassembler, puis rejoignez l'île de Kartonpath en [21,8] (zaap [10,22]).",
   "Parlez à Paula Rice : elle se méfie car son pouvoir de persuasion ne fonctionne pas sur vous. Un combat se lance contre des monstres de la zone (sorts comme dans le donjon de Dramak).",
   "Après le combat, menacez Gobvious Amoché et interrogez-le : Paula Rice n'est autre que le Manigancien.",
   "Rejoignez Markaris en [22,6], exigez sa libération auprès de Paula Rice, puis proposez à Markaris de rentrer.",
   "Annoncez la véritable identité de Paula à Calamarcus en [26,30!], puis faites retirer la mite par le Mi-To en [25,29] pour terminer la quête.",
   "Cette quête compte pour le succès : [Vous ne descendrez pas plus bas](/dofus/succes/vous-ne-descendrez-pas-plus-bas)."
  ]
 },
 "memoires-dun-amnesique": {
  "level": "Niveau 200 — Plateau de R'lyugluglu",
  "prerequisites": [
   "Niveau recommandé : 200."
  ],
  "launch": "Au Plateau de R'lyugluglu en [25,27!], auprès de Markaris.",
  "reward": "2 625 000 XP, 43 980 kamas, 10 Perles des profondeurs et 2 Pierres Angulaires.",
  "plan": "Aider Markaris à retrouver la mémoire grâce au Mi-To, à un touriste nommé Narouto et au traitement du Docteur Lise Merryl, avec deux combats en solo.",
  "important": "Dans le combat des tourelles, il faut réparer en priorité les deux gardiennes : elles seules peuvent frapper les Shokkoths invulnérables. Éliminez vos doubles avec des dommages de poussée.",
  "steps": [
   "Parlez à Markaris, amnésique, puis allez au camp steamer en [22,28] et entrez dans la maison sous l'eau : Prosper vous oriente vers le Mage Hellan en [13,25].",
   "Le Mage Hellan vous envoie chercher du minerai de toklium en [26,28!] : cliquez sur la pierre centrale et parlez au Shokkoth Violent pour combattre seul un Shokkoth Violent et un N'Yalg violent. Vous obtenez un Objet Énigmatique.",
   "Reparlez au Shokkoth Violent pour achever les créatures, puis cliquez de nouveau sur la pierre pour récolter le Minerai de Toklium.",
   "Vainquez 8 monstres de la zone des Trithons pour obtenir 8 Cerveaux Trithon (drop à 100 %). Vous pouvez lancer avant les quêtes Droit de cuissage et Reine de beauté.",
   "Allez en [25,28], cliquez sur une case devant la grotte (entrée secrète) puis sur les 3 jarres : un Mi-To apparaît et exige qu'on lui ramène un touriste venu d'une île gelée.",
   "Rendez-vous à la taverne de Lisa Kaya en [-81,-41], pariez avec Quentin Flush (1 chance sur 2 de gagner) puis parlez au touriste Narouto Hicsixikse.",
   "Convainquez Narouto de vous suivre à l'entrée de la zone sous-marine de Sufokia : le choix de dialogue dépend de vos caractéristiques naturelles (vitalité supérieure à environ 5 000, force, intelligence, chance ou agilité).",
   "Retrouvez Narouto en [23,24], faites-le suivre jusqu'en [25,28], entrez dans la grotte et présentez-le au Mi-To.",
   "Retournez voir Markaris en [25,27], puis ramenez-le au Mi-To en [25,28] : il voit une cité attaquée puis envahie par l'eau. Proposez-lui alors de venir au camp steamer.",
   "Amenez Markaris en [22,28], présentez-le à Marine Ancrenage, puis entrez dans la maison sous l'eau pour parler au Docteur Lise Merryl : elle a besoin de cnidocystes de Bulba.",
   "Sortez et parlez à Jack Mouldon, puis retrouvez-le en [27,27] : il cherchera les cnidocystes pendant que vous réparez les tourelles du siphon.",
   "Parlez à la Tourelle endommagée : combat contre 3 N'Yalg, 3 Grofonds et 2 Shokkoths. Il faut réparer les deux gardiennes (terminer son tour près du sac puis près d'une tourelle en panne) pour qu'elles retirent l'invulnérabilité des Shokkoths en les frappant.",
   "Après la victoire, parlez à Jack Mouldon pour obtenir les Cnidocystes de Buba et apportez-les à Lise en [22,28], qui soigne Markaris.",
   "Markaris se souvient qu'il a servi de sujet d'expériences pour respirer sous l'eau, dans un laboratoire détruit par un léviathon ; la quête se termine et débloque la suivante.",
   "Cette quête débloque : [Demain, j'arête](/dofus/quetes/demain-jarete).",
   "Cette quête compte pour le succès : [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "vol-au-dessus-dun-coucou": {
  "level": "Niveau 30 à 50 — Plaine des Scarafeuilles",
  "prerequisites": [
   "Niveau recommandé : entre 30 et 50."
  ],
  "launch": "Dans la Plaine des Scarafeuilles en [0,24], auprès d'Icar Mélite, à droite du zaap des scarafeuilles.",
  "reward": "127 134 XP, 2 380 kamas, ainsi que 2 Carapaces de Scarafeuille de chaque couleur (Blanc, Bleu, Rouge et Vert).",
  "plan": "Quête de drop : collecter des ailes de scarafeuilles de quatre couleurs et les rapporter à Icar Mélite.",
  "important": "Le taux de drop de base est de 20 % : il faut enchaîner plusieurs combats contre les scarafeuilles de la Plaine des Scarafeuilles.",
  "steps": [
   "Dans la Plaine des Scarafeuilles, combattez les scarafeuilles pour obtenir 5 Ailes intactes de Scarafeuille de chaque couleur : Bleu, Blanc, Vert et Rouge.",
   "Retournez voir Icar Mélite en [0,24] et donnez-lui les ailes pour terminer la quête.",
   "Cette quête compte pour le succès : [Sufokons ensemble](/dofus/succes/sufokons-ensemble)."
  ]
 },
 "deficience-immunitaire": {
  "level": "Niveau 110 — Brâkmar (égouts)",
  "prerequisites": [
   "Niveau recommandé : 110."
  ],
  "launch": "Dans les égouts de Brâkmar en [-25,39] (descendre d'une map), auprès de Chemdilth Chab.",
  "reward": "1 298 594 XP, 43 980 kamas et 3 Oreilles de Rat Plapla.",
  "plan": "Rendre malade un Rat Plapla en trop bonne santé : trois combats en solo, un détour par la ville et la fabrication d'une Fricassée d'Elfi.",
  "important": "La Fricassée d'Elfi se fabrique avec un chasseur niveau 55 ou plus : 5 Oignons, 5 Feuilles de Salace, 10 Gelées Bleuet, 3 Viandes Tendres et 10 Champignons Luidegît.",
  "steps": [
   "Parlez à Chemdilth Chab dans les égouts en [-25,39] : l'un de ses patients est en parfaite santé. Acceptez de l'assister et testez d'abord ses aptitudes au combat.",
   "Combattez seul le Rat Plapla vivace (Radar inconstant, Radioactivité instable, Raclage altérable), puis reparlez à Chemdilth.",
   "Rendez-vous en [-27,35!] auprès d'Ezrat Dote, qui refuse d'aider et vous conseille de jeter le rat dans la lave. Attaquez-le : combat seul contre Rat Sio (Rançon, Ratissage, Rayonnage, Rapace).",
   "Reparlez à Ezrat Dote : pour rendre le rat malade, il faut le sortir des égouts et lui faire respirer l'air putride de Brâkmar.",
   "Retournez en [-25,39!] demander au Rat Plapla vivace de vous suivre, puis allez à la milice de Brâkmar en [-25,33] et parlez-lui.",
   "Allez à la taverne du Chabrûlé en [-28,38] et reparlez au rat, qui ressent des picotements mais n'est pas malade.",
   "Retournez à Chemdilth Chab dans la Maladrerie (égouts en [-25,39], une map plus bas) : elle rédige une lettre pour Ezrat Dote.",
   "Portez la lettre à Ezrat Dote en [-27,35!] : il révèle qu'il apprécie en fait Chemdilth et conseille une Fricassée d'Elfi.",
   "Fabriquez une Fricassée d'Elfi, retournez dans la Maladrerie en [-25,39!] et donnez-la au Rat Plapla vivace : il se sent mal et doit être combattu seul une dernière fois (Radar, Radioactivité, Raclage).",
   "Annoncez à Chemdilth Chab que le rat est enfin malade, puis résumez-lui les compliments d'Ezrat Dote pour terminer la quête.",
   "Cette quête compte pour le succès : [Frères ennemis](/dofus/succes/freres-ennemis)."
  ]
 },
 "la-campagne-hallucinee": {
  "level": "Niveau 150 — Coin des Bouftous et Forêt Maléfique",
  "prerequisites": [
   "Niveau recommandé : 150.",
   "Avoir terminé [Un pendule pour guider ses pas](/dofus/quetes/un-pendule-pour-guider-ses-pas) (bloque une étape)."
  ],
  "launch": "Au Coin des Bouftous en [2,12], auprès de Yeleka Yrehn.",
  "reward": "2 215 500 XP, 25 480 kamas et 5 Bolas de Maltrio.",
  "plan": "Enquête sur des vols de bouftous menée jusqu'au cœur de la Forêt Maléfique, infiltration d'une secte, puis deux combats contre le Haut-Sectateur et l'Abomination de Shushub-Niggrath.",
  "important": "Pour entrer dans la zone Dédale du Dark Vlad de la Forêt Maléfique, il faut avoir terminé la quête [Un pendule pour guider ses pas](/dofus/quetes/un-pendule-pour-guider-ses-pas). Les deux combats peuvent se faire à plusieurs ; tuez d'abord les Sectateurs pour rendre le Haut-Sectateur vulnérable et surveillez l'état de Putréfaction (à 6, vous êtes éliminé) face à l'Abomination.",
  "steps": [
   "Parlez à Yeleka Yrehn en [2,12] : des bouftous disparaissent chaque nuit. Inspectez le morceau d'étoffe sur la clôture en [2,12!], les traces de sabots en [2,13] et le flacon vide malodorant en [1,14].",
   "Retournez voir Yeleka : le flacon a contenu des phéromones de Boufette, le voleur est donc un douzien. Elle vous parle de Trevor Kender, cousin d'Halouine.",
   "Parlez à Trevor Kender en [1,17] : il se dit innocent et évoque des individus encapuchonnés dans la forêt et la disparition du meunier Ouilbur.",
   "Suivez la piste : traces de sabots en [0,16], plante carnivore repue en [0,17] (en bas à droite), traces de sang de bouftou en [-1,17] (en bas à gauche).",
   "Allez en [-2,17] et parlez aux quatre Sectateurs de Boufona. Pour infiltrer la secte, il faut la bure d'un sectateur : attirez celui à la bure à ornements verts vers le sud-est, placez-vous derrière lui en [0,18] et assommez-le.",
   "Revenez en [-2,17], parlez au Sectateur devant l'arbre noir aux mille sabots et insistez que Boufona vous envoie transmettre un message au Haut-Sectateur pour passer.",
   "Dans l'arbre, ordonnez au Haut-Sectateur Ouilbur de cesser son rituel, assistez à l'invocation de Shushub-Niggrath (la démone fusionne avec un bouftou qui s'est interposé) puis attaquez l'Abomination.",
   "Premier combat (à plusieurs possible) contre le Haut-Sectateur et quatre Sectateurs de Boufona : les Sectateurs meurent à 1 PV en renforçant le Haut-Sectateur (dommages, vitalité, PB, PM), qui reste invulnérable tant qu'un allié vit.",
   "Reparlez à l'Abomination, refusez de fusionner avec elle et combattez-la (à plusieurs possible) : 9 600 PV de base, seuil à 4 800 PV, états de Putréfaction de 1 à 6 (éliminé à 6), glyphe marron, Fécondité malsaine, Chope d'un autre monde et Brume malsaine.",
   "Après le combat, parlez au Haut-Sectateur Ouilbur, qui s'échappe lorsque vous tentez de menacer l'arbre : des brindilles le libèrent tandis que vous êtes retenu.",
   "Parlez au Tas de brindilles, puis à un Bouftou paniqué pour inviter le troupeau à vous suivre.",
   "Ramenez les bouftous à Yeleka Yrehn en [2,12] et expliquez que Trevor était innocent pour terminer la quête.",
   "Cette quête compte pour le succès : [Mortelle randonnée](/dofus/succes/mortelle-randonnee)."
  ]
 },
 "un-citoyen-modele": {
  "level": "Astrub — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Les principes d'Archie m'aident.",
  "reward": "254 268 XP ; 2 380 kamas",
  "plan": "6 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Les principes d'Archie m'aident](/dofus/quetes/les-principes-darchie-maident).",
   "Quête 2 : [On marche sur des oeufs](/dofus/quetes/on-marche-sur-des-oeufs).",
   "Quête 3 : [Conseil de classe](/dofus/quetes/conseil-de-classe).",
   "Quête 4 : [Quête de classe](/dofus/quetes/quete-de-classe).",
   "Quête 5 : [Ça sent le gaz](/dofus/quetes/ca-sent-le-gaz).",
   "Terminez par la quête [Balade en forêt](/dofus/quetes/balade-en-foret).",
   "Poursuivez avec le succès : [L'occasion fait le larron](/dofus/succes/loccasion-fait-le-larron)."
  ]
 },
 "loccasion-fait-le-larron": {
  "level": "Astrub — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Ça tombe à l'eau.",
  "reward": "100 053 XP ; 1 105 kamas",
  "plan": "3 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Ça tombe à l'eau](/dofus/quetes/ca-tombe-a-leau).",
   "Quête 2 : [Six pieds sous terre](/dofus/quetes/six-pieds-sous-terre).",
   "Terminez par la quête [Tel est pris qui croyait prendre](/dofus/quetes/tel-est-pris-qui-croyait-prendre).",
   "Poursuivez avec le succès : [Un citoyen modèle](/dofus/succes/un-citoyen-modele) · [La grande biblioquête](/dofus/succes/la-grande-biblioquete)."
  ]
 },
 "la-grande-biblioquete": {
  "level": "Astrub — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : L'histoire en mouvement.",
  "reward": "254 268 XP ; 2 380 kamas ; Titre : Marque-Page",
  "plan": "4 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [L'histoire en mouvement](/dofus/quetes/lhistoire-en-mouvement).",
   "Quête 2 : [Restauration rapide](/dofus/quetes/restauration-rapide).",
   "Quête 3 : [De vrais rats de bibliothèque](/dofus/quetes/de-vrais-rats-de-bibliotheque).",
   "Terminez par la quête [Légende d'automne](/dofus/quetes/legende-dautomne).",
   "Poursuivez avec le succès : [L'occasion fait le larron](/dofus/succes/loccasion-fait-le-larron) · [Mercenaire d'acier](/dofus/succes/mercenaire-dacier)."
  ]
 },
 "mercenaire-dacier": {
  "level": "Astrub — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Bière qui roule n'amasse pas mousse.",
  "reward": "254 268 XP ; 2 380 kamas",
  "plan": "6 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Bière qui roule n'amasse pas mousse](/dofus/quetes/biere-qui-roule-namasse-pas-mousse).",
   "Quête 2 : [Combat de rue](/dofus/quetes/combat-de-rue).",
   "Quête 3 : [Comme un pichon hors de l'eau](/dofus/quetes/comme-un-pichon-hors-de-leau).",
   "Quête 4 : [Déjeuner à la fourchette](/dofus/quetes/dejeuner-a-la-fourchette).",
   "Quête 5 : [La coupe des vices](/dofus/quetes/la-coupe-des-vices).",
   "Terminez par la quête [Les as de la cambriole](/dofus/quetes/les-as-de-la-cambriole).",
   "Poursuivez avec le succès : [La grande biblioquête](/dofus/succes/la-grande-biblioquete) · [Pas le temps de chômer](/dofus/succes/pas-le-temps-de-chomer)."
  ]
 },
 "pas-le-temps-de-chomer": {
  "level": "Astrub — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Crise sanitaire.",
  "reward": "143 592 XP ; 1 480 kamas",
  "plan": "4 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Crise sanitaire](/dofus/quetes/crise-sanitaire).",
   "Quête 2 : [Livraison par intérim](/dofus/quetes/livraison-par-interim).",
   "Quête 3 : [Golémancien](/dofus/quetes/golemancien).",
   "Terminez par la quête [Le rebelle de la forêt](/dofus/quetes/le-rebelle-de-la-foret).",
   "Poursuivez avec le succès : [Mercenaire d'acier](/dofus/succes/mercenaire-dacier) · [L'habitat urbain](/dofus/succes/lhabitat-urbain)."
  ]
 },
 "lhabitat-urbain": {
  "level": "Astrub — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Chacha Blues.",
  "reward": "1 x Graine de Sésame ; 1 x Scalp de Milimulou ; 1 x Étoffe d'Écurouille ; 143 592 XP ; 1 480 kamas",
  "plan": "3 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Chacha Blues](/dofus/quetes/chacha-blues).",
   "Quête 2 : [Les deux font l'impair](/dofus/quetes/les-deux-font-limpair).",
   "Terminez par la quête [Attention à la Bête !](/dofus/quetes/attention-a-la-bete).",
   "Poursuivez avec le succès : [Pas le temps de chômer](/dofus/succes/pas-le-temps-de-chomer) · [Escapades et embuscades](/dofus/succes/escapades-et-embuscades)."
  ]
 },
 "escapades-et-embuscades": {
  "level": "Astrub — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : La petite mission dans la prairie.",
  "reward": "254 268 XP ; 2 380 kamas",
  "plan": "6 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [La petite mission dans la prairie](/dofus/quetes/la-petite-mission-dans-la-prairie).",
   "Quête 2 : [Qui sème le vent récolte l'Artempeth](/dofus/quetes/qui-seme-le-vent-recolte-lartempeth).",
   "Quête 3 : [Bûcherons en détresse](/dofus/quetes/bucherons-en-detresse).",
   "Quête 4 : [Le génie se meut](/dofus/quetes/le-genie-se-meut).",
   "Quête 5 : [L'invasion des profanateurs de sépulture](/dofus/quetes/linvasion-des-profanateurs-de-sepulture).",
   "Terminez par la quête [Le repos est dans le champ](/dofus/quetes/le-repos-est-dans-le-champ).",
   "Poursuivez avec le succès : [L'habitat urbain](/dofus/succes/lhabitat-urbain)."
  ]
 },
 "le-vallon-du-chateau": {
  "level": "Royaume d'Amakna — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Gros œuvres au château d'Allister.",
  "reward": "71 795 XP ; 1 480 kamas ; 1 x Sac à Patates Clair ; 1 x Sac à Patates Sombre",
  "plan": "2 quêtes à terminer et 1 condition associée.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Gros œuvres au château d'Allister](/dofus/quetes/gros-oeuvres-au-chateau-dallister).",
   "Terminez par la quête [Kartier Tremai se met à table](/dofus/quetes/kartier-tremai-se-met-a-table).",
   "Validez aussi : Pauvre pomme — de terre.",
   "Poursuivez avec le succès : [Destinations Aventure](/dofus/succes/destinations-aventure)."
  ]
 },
 "destinations-aventure": {
  "level": "Royaume d'Amakna — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Fantômes contre fantômes.",
  "reward": "248 230 XP ; 4 105 kamas ; 1 x Moustache de Boostache ; 1 x Bec du Kwakwa ; 1 x Cagoule du Kanniboul Ebil",
  "plan": "3 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Fantômes contre fantômes](/dofus/quetes/fantomes-contre-fantomes).",
   "Quête 2 : [L'Ascension](/dofus/quetes/lascension).",
   "Terminez par la quête [T'as les boules](/dofus/quetes/tas-les-boules).",
   "Poursuivez avec le succès : [Le vallon du château](/dofus/succes/le-vallon-du-chateau) · [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi)."
  ]
 },
 "etre-plus-royaliste-que-le-roi": {
  "level": "Royaume d'Amakna — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Le Guide du Roublard.",
  "reward": "868 659 XP ; 6 280 kamas ; Titre : Tête Couronnée",
  "plan": "3 quêtes à terminer et 5 conditions associées.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Le Guide du Roublard](/dofus/quetes/le-guide-du-roublard).",
   "Quête 2 : [Crypte Honnie](/dofus/quetes/crypte-honnie).",
   "Terminez par la quête [Traître ou pas traître, telle est la question..](/dofus/quetes/traitre-ou-pas-traitre-telle-est-la-question).",
   "Validez aussi : 2 x Bâton du Grand Pa Wabbit — item.",
   "Validez aussi : 1 x combat — seul.",
   "Validez aussi : 1 x combat — réalisable en groupe.",
   "Validez aussi : 1 x combat — réalisable en groupe.",
   "Validez aussi : 7 x combats — seul.",
   "Poursuivez avec le succès : [Destinations Aventure](/dofus/succes/destinations-aventure) · [Léchage de bottes](/dofus/succes/lechage-de-bottes)."
  ]
 },
 "lechage-de-bottes": {
  "level": "Royaume d'Amakna — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Les Dents de la Mère Verumacha.",
  "reward": "1 023 750 XP ; 11 980 kamas ; Titre : Lécheur de Bottes (♂) ou Lécheuse de Bottes (♀)",
  "plan": "3 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Les Dents de la Mère Verumacha](/dofus/quetes/les-dents-de-la-mere-verumacha).",
   "Quête 2 : [La potion de lèche-bottes](/dofus/quetes/la-potion-de-leche-bottes).",
   "Terminez par la quête [La belle ermite](/dofus/quetes/la-belle-ermite).",
   "Poursuivez avec le succès : [Être plus royaliste que le roi](/dofus/succes/etre-plus-royaliste-que-le-roi) · [L'arbre qui cache la forêt](/dofus/succes/larbre-qui-cache-la-foret-royaume-d-amakna)."
  ]
 },
 "larbre-qui-cache-la-foret-royaume-d-amakna": {
  "level": "Royaume d'Amakna — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : C'est tout simple.",
  "reward": "5 250 000 XP ; 43 980 kamas ; 1 x Souvenir du Ménologium (bouclier d'apparat) ; Titre : Protecteur des Protecteurs",
  "plan": "7 quêtes à terminer et 2 conditions associées.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [C'est tout simple](/dofus/quetes/cest-tout-simple).",
   "Quête 2 : [Arak-haï en pagaille](/dofus/quetes/arak-hai-en-pagaille).",
   "Quête 3 : [Munster lève le mystère](/dofus/quetes/munster-leve-le-mystere).",
   "Quête 4 : [L'art de la langue de bois](/dofus/quetes/lart-de-la-langue-de-bois).",
   "Quête 5 : [Les derniers d'entre nous](/dofus/quetes/les-derniers-dentre-nous).",
   "Quête 6 : [Cultures et turpitudes](/dofus/quetes/cultures-et-turpitudes).",
   "Terminez par la quête [Flovoraison](/dofus/quetes/flovoraison).",
   "Validez aussi : Qui nous protège du Protecteur ? — partie 1.",
   "Validez aussi : Qui nous protège du Protecteur ? — partie 2.",
   "Poursuivez avec le succès : [Léchage de bottes](/dofus/succes/lechage-de-bottes)."
  ]
 },
 "test-detancheite": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : L'ivresse des profondeurs.",
  "reward": "5 250 000 XP ; 43 980kamas ; Titre : Terreur des Mercemers",
  "plan": "7 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [L'ivresse des profondeurs](/dofus/quetes/livresse-des-profondeurs).",
   "Quête 2 : [Les Mercemers sont bien outillés](/dofus/quetes/les-mercemers-sont-bien-outilles).",
   "Quête 3 : [Pêche aux krabouilleurs](/dofus/quetes/peche-aux-krabouilleurs).",
   "Quête 4 : [À bas Kralab Rah](/dofus/quetes/a-bas-kralab-rah).",
   "Quête 5 : [KO pour Bosko Tho](/dofus/quetes/ko-pour-bosko-tho).",
   "Quête 6 : [Relevez les niveaux](/dofus/quetes/relevez-les-niveaux).",
   "Terminez par la quête [Prise de notes](/dofus/quetes/prise-de-notes).",
   "Poursuivez avec le succès : [Plouf !](/dofus/succes/plouf)."
  ]
 },
 "plouf": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : La pêche aux infos.",
  "reward": "2 625 000 XP ; 21 990 kamas ; Titre : Seigneur des Embruns ou Dame des Embruns",
  "plan": "2 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [La pêche aux infos](/dofus/quetes/la-peche-aux-infos).",
   "Terminez par la quête [Le héros de Sufokia](/dofus/quetes/le-heros-de-sufokia).",
   "Poursuivez avec le succès : [Test d'étanchéité](/dofus/succes/test-detancheite) · [La mer en héritage](/dofus/succes/la-mer-en-heritage)."
  ]
 },
 "la-mer-en-heritage": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Il y a de l'électricité dans l'eau.",
  "reward": "5 250 000 XP ; 43 980kamas ; 5 x Parasite Aquatique",
  "plan": "6 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Il y a de l'électricité dans l'eau](/dofus/quetes/il-y-a-de-lelectricite-dans-leau).",
   "Quête 2 : [Topo le petit robot](/dofus/quetes/topo-le-petit-robot).",
   "Quête 3 : [Piège de crystal](/dofus/quetes/piege-de-crystal).",
   "Quête 4 : [Son nom est Personne](/dofus/quetes/son-nom-est-personne).",
   "Quête 5 : [La clef de l'énigme](/dofus/quetes/la-clef-de-lenigme).",
   "Terminez par la quête [Une porte vers le passé](/dofus/quetes/une-porte-vers-le-passe).",
   "Poursuivez avec le succès : [Plouf !](/dofus/succes/plouf) · [La guerre des profondeurs](/dofus/succes/la-guerre-des-profondeurs)."
  ]
 },
 "la-guerre-des-profondeurs": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Reine de beauté.",
  "reward": "5 250 000 XP ; 43 980kamas ; 5 x Peau de Trithon",
  "plan": "6 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Reine de beauté](/dofus/quetes/reine-de-beaute).",
   "Quête 2 : [Rançon nage](/dofus/quetes/rancon-nage).",
   "Quête 3 : [Stratégie en Trithon Réel](/dofus/quetes/strategie-en-trithon-reel).",
   "Quête 4 : [Sur fond de crise](/dofus/quetes/sur-fond-de-crise).",
   "Quête 5 : [Risquer un œil](/dofus/quetes/risquer-un-oeil).",
   "Terminez par la quête [La gueule de l'enfer](/dofus/quetes/la-gueule-de-lenfer).",
   "Poursuivez avec le succès : [La mer en héritage](/dofus/succes/la-mer-en-heritage) · [L'appel de Koutoulou](/dofus/succes/lappel-de-koutoulou)."
  ]
 },
 "lappel-de-koutoulou": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Celle qui glougloutait dans les ténèbres.",
  "reward": "5 250 000 XP ; 43 980kamas ; 5 x Pierre Angulaire",
  "plan": "6 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Celle qui glougloutait dans les ténèbres](/dofus/quetes/celle-qui-glougloutait-dans-les-tenebres).",
   "Quête 2 : [L'affaire Pollie Perkine](/dofus/quetes/laffaire-pollie-perkine).",
   "Quête 3 : [Trop Pollie pour être honnête](/dofus/quetes/trop-pollie-pour-etre-honnete).",
   "Quête 4 : [Quand les astres seront propices](/dofus/quetes/quand-les-astres-seront-propices).",
   "Quête 5 : [Il suffira d'un signe](/dofus/quetes/il-suffira-dun-signe).",
   "Terminez par la quête [De mal en impie](/dofus/quetes/de-mal-en-impie).",
   "Poursuivez avec le succès : [La guerre des profondeurs](/dofus/succes/la-guerre-des-profondeurs) · [Vous ne descendrez pas plus bas](/dofus/succes/vous-ne-descendrez-pas-plus-bas)."
  ]
 },
 "vous-ne-descendrez-pas-plus-bas": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Le vieux gob et la mer.",
  "reward": "5 250 000 XP ; 43 980 kamas ; 2 x Parasite Aquatique ; 2 x Peau de Trithon ; 2 x Pierre Angulaire",
  "plan": "4 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Le vieux gob et la mer](/dofus/quetes/le-vieux-gob-et-la-mer).",
   "Quête 2 : [Demain, j'arête](/dofus/quetes/demain-jarete).",
   "Quête 3 : [L'effet Paula Rice](/dofus/quetes/leffet-paula-rice).",
   "Terminez par la quête [Fhtagn !](/dofus/quetes/fhtagn).",
   "Poursuivez avec le succès : [L'appel de Koutoulou](/dofus/succes/lappel-de-koutoulou) · [Silence on coule](/dofus/succes/silence-on-coule)."
  ]
 },
 "silence-on-coule": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Les sept Mercemers.",
  "reward": "5 250 000 XP ; 43 980kamas ; 3 x Parasite Aquatique ; 3 x Peau de Trithon ; 3 x Pierre Angulaire",
  "plan": "9 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Les sept Mercemers](/dofus/quetes/les-sept-mercemers).",
   "Quête 2 : [Nos chairs voisines](/dofus/quetes/nos-chairs-voisines).",
   "Quête 3 : [Concurrence déloyale](/dofus/quetes/concurrence-deloyale).",
   "Quête 4 : [Qui a la plus grosse ?](/dofus/quetes/qui-a-la-plus-grosse).",
   "Quête 5 : [Droit de cuissage](/dofus/quetes/droit-de-cuissage).",
   "Quête 6 : [La musique de Rykke Zane](/dofus/quetes/la-musique-de-rykke-zane).",
   "Quête 7 : [Mémoires d'un amnésique](/dofus/quetes/memoires-dun-amnesique).",
   "Quête 8 : [L'odeur devant le seuil](/dofus/quetes/lodeur-devant-le-seuil).",
   "Terminez par la quête [Aux grands mots les grands remèdes](/dofus/quetes/aux-grands-mots-les-grands-remedes).",
   "Poursuivez avec le succès : [Vous ne descendrez pas plus bas](/dofus/succes/vous-ne-descendrez-pas-plus-bas) · [Le bon air de la mer d'Asse](/dofus/succes/le-bon-air-de-la-mer-dasse)."
  ]
 },
 "le-bon-air-de-la-mer-dasse": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Investigation embarquée.",
  "reward": "254 268 XP ; 2 380 kamas ; 1 x Viscères de Scarafeuille",
  "plan": "5 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Investigation embarquée](/dofus/quetes/investigation-embarquee).",
   "Quête 2 : [Pattes aux œufs frais](/dofus/quetes/pattes-aux-oeufs-frais).",
   "Quête 3 : [Collier de perles en vinaigrette](/dofus/quetes/collier-de-perles-en-vinaigrette).",
   "Quête 4 : [Promenade sur les quais](/dofus/quetes/promenade-sur-les-quais).",
   "Terminez par la quête [Des étoiles dans l'estomac](/dofus/quetes/des-etoiles-dans-lestomac).",
   "Poursuivez avec le succès : [Silence on coule](/dofus/succes/silence-on-coule) · [Sufokons ensemble](/dofus/succes/sufokons-ensemble)."
  ]
 },
 "sufokons-ensemble": {
  "level": "Sufokia — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Vol au-dessus d'un coucou.",
  "reward": "610 092 XP ; 4 780kamas ; 2 x Antenne de Scarafeuille Vert ; 2 x Antenne de Scarafeuille Blanc ; 2 x Antenne de Scarafeuille Bleu ; 2 x Antenne de Scarafeuille Rouge",
  "plan": "6 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Vol au-dessus d'un coucou](/dofus/quetes/vol-au-dessus-dun-coucou).",
   "Quête 2 : [Voleurs en série](/dofus/quetes/voleurs-en-serie).",
   "Quête 3 : [Moins on en a plus on l'étale](/dofus/quetes/moins-on-en-a-plus-on-letale).",
   "Quête 4 : [Distribution de pains zizanesques](/dofus/quetes/distribution-de-pains-zizanesques).",
   "Quête 5 : [Comment se mettre au jus](/dofus/quetes/comment-se-mettre-au-jus).",
   "Terminez par la quête [C'est du costaud](/dofus/quetes/cest-du-costaud).",
   "Poursuivez avec le succès : [Le bon air de la mer d'Asse](/dofus/succes/le-bon-air-de-la-mer-dasse)."
  ]
 },
 "freres-ennemis": {
  "level": "Bonta et Brâkmar — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Cuisine raffinée.",
  "reward": "2 597 190 XP ; 14 280 kamas ; 3 x Poil de Rat Brâkmarien ; 3 x Poil de Rat Bontarien",
  "plan": "6 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Cuisine raffinée](/dofus/quetes/cuisine-raffinee).",
   "Quête 2 : [La Geste de Ratagnan](/dofus/quetes/la-geste-de-ratagnan).",
   "Quête 3 : [Déficience immunitaire](/dofus/quetes/deficience-immunitaire).",
   "Quête 4 : [Fait comme un rat](/dofus/quetes/fait-comme-un-rat).",
   "Quête 5 : [Le pacte des profondeurs](/dofus/quetes/le-pacte-des-profondeurs).",
   "Terminez par la quête [La lumière au bout des égouts](/dofus/quetes/la-lumiere-au-bout-des-egouts)."
  ]
 },
 "cherche-et-trouve": {
  "level": "Forêt Maléfique — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Les mystères de la forêt.",
  "reward": "Aucune",
  "plan": "1 quête à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Terminez la quête [Les mystères de la forêt](/dofus/quetes/les-mysteres-de-la-foret).",
   "Poursuivez avec le succès : [Mortelle randonnée](/dofus/succes/mortelle-randonnee)."
  ]
 },
 "mortelle-randonnee": {
  "level": "Forêt Maléfique — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Un pendule pour guider ses pas.",
  "reward": "4 431 000 XP ; 25 480 kamas ; 3 x Pétale de Malter",
  "plan": "4 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Un pendule pour guider ses pas](/dofus/quetes/un-pendule-pour-guider-ses-pas).",
   "Quête 2 : [Arrête-la si tu peux](/dofus/quetes/arrete-la-si-tu-peux).",
   "Quête 3 : [Le mal qui fait bien](/dofus/quetes/le-mal-qui-fait-bien).",
   "Terminez par la quête [La campagne hallucinée](/dofus/quetes/la-campagne-hallucinee).",
   "Poursuivez avec le succès : [Cherche et trouve](/dofus/succes/cherche-et-trouve)."
  ]
 },
 "convoyeur-de-fond-en-comble": {
  "level": "Montagne des Koalaks — succès",
  "prerequisites": [
   "Aucun prérequis propre au succès : il se valide en terminant ses conditions."
  ],
  "launch": "Première quête du succès : Course polaire.",
  "reward": "341 237 XP ; 4 452 kamas ; 1 x Poils de Koalak Griotte ; 1 x Poils de Koalak Reinette ; 1 x Poils de Koalak Coco ; 1 x Poils de Koalak Indigo",
  "plan": "3 quêtes à terminer.",
  "important": "Le succès est validé, et ses récompenses remises, une fois toutes ses conditions remplies.",
  "steps": [
   "Commencez par la quête [Course polaire](/dofus/quetes/course-polaire).",
   "Quête 2 : [Épicerie fine](/dofus/quetes/epicerie-fine).",
   "Terminez par la quête [Charger la mule](/dofus/quetes/charger-la-mule)."
  ]
 },
 "toutes-les-quetes-de-la-foret-malefique": {
  "level": "Forêt Maléfique",
  "prerequisites": [
   "Aucun prérequis pour explorer l’Orée enchantée ; le Dédale du Dark Vlad demande de terminer la quête d’accès."
  ],
  "launch": "Quête d’accès : [Un pendule pour guider ses pas](/dofus/quetes/un-pendule-pour-guider-ses-pas), auprès de Lanseuft de Troille en [-5,13].",
  "reward": "Voir chaque succès et chaque quête.",
  "plan": "2 succès et 5 quêtes enfants, plus les informations d’accès à la forêt.",
  "important": "Le pilotage automatique ne fonctionne pas dans le Dédale du Dark Vlad, et les potions de téléportation comme le Havre-sac y sont inutilisables (hors entrée de donjon).",
  "steps": [
   "La forêt se divise en deux zones : l’Orée enchantée, ouverte à tous, et le Dédale du Dark Vlad, réservé à ceux qui ont terminé la quête d’accès.",
   "Termine [Un pendule pour guider ses pas](/dofus/quetes/un-pendule-pour-guider-ses-pas) pour entrer et sortir librement du cœur de la forêt.",
   "Cinq accès mènent au Dédale : [-5,13] vers le bas, [-7,16] vers la droite, [-6,20] vers la droite, [-5,23] vers le haut et [0,16] vers le bas.",
   "Succès 1 : [Cherche et trouve](/dofus/succes/cherche-et-trouve).",
   "Succès 2 : [Mortelle randonnée](/dofus/succes/mortelle-randonnee).",
   "Quêtes de [Mortelle randonnée](/dofus/succes/mortelle-randonnee) : [Un pendule pour guider ses pas](/dofus/quetes/un-pendule-pour-guider-ses-pas) · [Arrête-la si tu peux](/dofus/quetes/arrete-la-si-tu-peux) · [Le mal qui fait bien](/dofus/quetes/le-mal-qui-fait-bien) · [La campagne hallucinée](/dofus/quetes/la-campagne-hallucinee).",
   "Mystères de la forêt : [Les mystères de la forêt](/dofus/quetes/les-mysteres-de-la-foret)."
  ]
 },
 "toutes-les-quetes-de-bonta-et-brakmar": {
  "level": "Bonta et Brâkmar",
  "prerequisites": [
   "Aucun prérequis : cette page rassemble les quêtes des deux cités."
  ],
  "launch": "Première quête du succès : Cuisine raffinée.",
  "reward": "Voir chaque quête.",
  "plan": "Dix quêtes : six dans le succès [Frères ennemis](/dofus/succes/freres-ennemis) et quatre hors succès, dont deux propres à un alignement.",
  "important": "Chargez ! est réservée à l’alignement Bonta et Piétine titine à l’alignement Brâkmar ; les deux appels des cités sont accessibles aux deux.",
  "steps": [
   "Succès : [Frères ennemis](/dofus/succes/freres-ennemis).",
   "Frères ennemis, quête 1 : [Cuisine raffinée](/dofus/quetes/cuisine-raffinee).",
   "Frères ennemis, quête 2 : [La Geste de Ratagnan](/dofus/quetes/la-geste-de-ratagnan).",
   "Frères ennemis, quête 3 : [Déficience immunitaire](/dofus/quetes/deficience-immunitaire).",
   "Frères ennemis, quête 4 : [Fait comme un rat](/dofus/quetes/fait-comme-un-rat).",
   "Frères ennemis, quête 5 : [Le pacte des profondeurs](/dofus/quetes/le-pacte-des-profondeurs).",
   "Frères ennemis, quête 6 : [La lumière au bout des égouts](/dofus/quetes/la-lumiere-au-bout-des-egouts).",
   "Quête hors succès 1 : [Chargez !](/dofus/quetes/chargez).",
   "Quête hors succès 2 : [Piétine titine](/dofus/quetes/pietine-titine).",
   "Quête hors succès 3 : [L'appel de la cité blanche](/dofus/quetes/lappel-de-la-cite-blanche).",
   "Quête hors succès 4 : [L'appel de la cité sombre](/dofus/quetes/lappel-de-la-cite-sombre)."
  ]
 }
};
