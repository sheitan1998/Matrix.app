// Fiches des quêtes de l'Île de Frigost (hors-succès et quêtes rattachées aux succès).
export const FRIGOST_QUEST_DETAILS = {
 "les-monologues-du-vaccin": {
  "level": "Niveau recommandé : 100-120",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Albert Paisse — Frigost, La Bourgade [-80,-45]",
  "reward": "2 047 500 XP ; 23 960 kamas ; Vaccin contre le rube (temporaire : 7 jours)",
  "plan": "1 combat réalisable en groupe contre La Bête, avec l'aide de 3 personnages pour passer la grille. Chasse aux Boufmouths des Champs de glace pour 6 échantillons de sang.",
  "important": "Lance le sort « Sortilège d'Albert Paisse » sur La Bête avant de la tuer, sinon toute ton équipe est tuée d'un coup. Choisis bien l'heure du rendez-vous avec Gneux : elle ne se change qu'après 24 heures.",
  "steps": [
   "Parle à Albert Paisse en [-80,-45] : il cherche un remède contre le rube.",
   "Va dans les Champs de glace de Frigost et vaincs des Boufmouths pour récupérer 6 échantillons de sang (30 % de drop de base, 100 % avec prospection et challenges).",
   "Rapporte les 6 échantillons à Albert en [-80,-45].",
   "Va voir le Capitaine Gneux au phare en [-85,-36] : il te donnera l'eau de mer isotonique contre de l'armoise.",
   "Va voir l'alchimiste Éric Azaraille en [-81,-44] et demande-lui de l'armoise : il refuse tant que Gneux ne lui a pas présenté ses excuses.",
   "Retourne voir Gneux en [-85,-36] et annonce-lui le refus d'Éric.",
   "Propose à Gneux un rendez-vous en tête à tête et choisis la tranche horaire (un papier dans l'inventaire de quête la rappelle ; changement possible seulement après 24 h).",
   "À l'heure choisie, rends-toi à la Taverne du Paradis Frigostien en [-77,-38]. Parle à Gneux et bois un verre avec lui en continuant le dialogue.",
   "Retourne voir Éric en [-81,-44] : il t'apprend que Gneux s'est excusé et te donne l'armoise.",
   "Rapporte l'armoise à Gneux en [-85,-36] pour obtenir l'eau de mer isotonique.",
   "Rapporte l'eau de mer isotonique à Albert Paisse en [-80,-45].",
   "Descends dans la cave. Fais-toi aider de 3 personnages placés selon le schéma pour franchir la grille ; tu obtiens seul le sort « Sortilège d'Albert Paisse ».",
   "Lance le combat contre La Bête (groupe possible). Attention à son Nombre de la Bête (poison, coups de 500 à 600 en neutre) et à Gévaudan (coups de 250 en eau).",
   "Lance « Sortilège d'Albert Paisse » sur La Bête avant de la tuer pour éviter son Sortilège, qui tue toute l'équipe.",
   "Récupère l'échantillon de sang de La Bête et remonte le donner à Albert.",
   "Cette quête débloque : [Épis d'Emi](/dofus/quetes/epis-demi).",
   "Cette quête compte pour le succès : [Jouer au docteur](/dofus/succes/jouer-au-docteur)."
  ]
 },
 "epis-demi": {
  "level": "Niveau recommandé : 100-120",
  "prerequisites": [
   "Quête : [Les monologues du vaccin](/dofus/quetes/les-monologues-du-vaccin)"
  ],
  "launch": "Albert Paisse — Frigost, La Bourgade [-80,-45]",
  "reward": "1 618 218 XP ; 16 780 kamas ; 1 x Kama de glace",
  "plan": "Aucun combat : vacciner 7 personnes réparties dans Frigost.",
  "important": "Albert t'explique qu'Emi, employée de Circé Réal, a pu contaminer des clients lors de ses livraisons de Frostiz : il faut vacciner toutes les personnes de la liste.",
  "steps": [
   "Parle à Albert Paisse en [-80,-45] pour savoir pourquoi le vaccin n'est pas assez efficace.",
   "Vaccine Ken Tucky en [-80,-46].",
   "Vaccine Barin enrubé en [-84,-42].",
   "Vaccine le Docker enrubé en [-77,-38].",
   "Vaccine Ernest Laye en [-77,-45].",
   "Vaccine Circé Réal en [-71,-43].",
   "Vaccine Bambelle en [-64,-51].",
   "Vaccine Jarvi Jukkas en [-60,-59].",
   "Retourne voir Albert Paisse en [-80,-45].",
   "Cette quête débloque : [Le mal a dit](/dofus/quetes/le-mal-a-dit).",
   "Cette quête compte pour le succès : [Jouer au docteur](/dofus/succes/jouer-au-docteur)."
  ]
 },
 "le-mal-a-dit": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Attendre la fin du vaccin temporaire de la quête précédente (1 semaine)",
   "Quête : [Épis d'Emi](/dofus/quetes/epis-demi)",
   "Quêtes à avoir faites : [Bienvenue à Frigost](/dofus/quetes/bienvenue-a-frigost), [Pauvre Kiki](/dofus/quetes/pauvre-kiki), [Gène et tique](/dofus/quetes/gene-et-tique), [En semant, se ment](/dofus/quetes/en-semant-se-ment) ou [Cent vingt-trois fleurs, point comme les autres](/dofus/quetes/cent-vingt-trois-fleurs-point-comme-les-autres)"
  ],
  "launch": "Albert Paisse — Frigost, La Bourgade [-80,-45]",
  "reward": "3 236 436 XP ; 33 560 kamas ; 4 x Kama de glace ; Vaccin contre le rube (permanent)",
  "plan": "Donjon Serre du Royalmouth ; 1 combat réalisable en groupe (Racines Hiques) ; 1 x Huile de Mamansot, 5 x Poil de Smilomouth, 5 x Cuir du Sanglacier, 1 x Gland de l'Ecumouth, 10 x Eau Calme, 5 x Frigrowka, 5 x Friswein ; un alchimiste niveau 60 minimum pour le craft.",
  "important": "Choisis entre la série paysanne (PNJ en [-82,-48]) et la série alchimiste (PNJ en [-72,-31]) : ne va pas voir les deux.",
  "steps": [
   "Parle à Albert Paisse : il veut un échantillon de sang du Royalmouth.",
   "Va en [-84,-49] et vaincs le Royalmouth dans son donjon, puis rapporte l'échantillon à Albert en [-80,-45].",
   "Albert demande diverses ressources auprès de PNJ ; prépare aussi 1 x Huile de Mamansot.",
   "En [-77,-42], demande des fonds à la Maire Cantile (quête [Bienvenue à Frigost](/dofus/quetes/bienvenue-a-frigost) terminée) pour obtenir une Promesse de don pour la recherche.",
   "En [-79,-42], demande du Friswein artisanal au Grand-père (quête [Pauvre Kiki](/dofus/quetes/pauvre-kiki) terminée) : descends à la cave et clique sur la tireuse.",
   "En [-81,-44], Éric te donne l'emplacement des racines Hiques ([-64,-48]).",
   "Série paysanne : avec [En semant, se ment](/dofus/quetes/en-semant-se-ment) terminée, parle à Cassiopée Hisane en [-82,-48] pour obtenir une céréale expérimentale. Série alchimiste : avec [Cent vingt-trois fleurs, point comme les autres](/dofus/quetes/cent-vingt-trois-fleurs-point-comme-les-autres) terminée, demande une plante expérimentale à Bisale Vinlenta en [-72,-31]. Un seul des deux choix.",
   "En [-69,-42], obtiens des Tiques Sovihé auprès de Jozébo Vez (quête [Gène et tique](/dofus/quetes/gene-et-tique) terminée).",
   "Prépare 5 x Poil de Smilomouth et 5 x Cuir du Sanglacier. En [-65,-50], Gormor l'Équarisseur te les prend et te donne un Ecumouth vivant ainsi que la recette du Jus d'Ecumouth.",
   "Va en [-64,-48] récupérer les Racines Hiques (repop d'environ 1 heure). Un groupe de monstres t'attaque : vaincs-le (groupe possible) pour obtenir les racines.",
   "Achète 5 x Friswein et 5 x Frigrowka aux tavernes en [-77,-44] et [-81,-41].",
   "Fais fabriquer le Jus d'Ecumouth pressé par un alchimiste niveau 60 minimum : 1 x Ecumouth vivant, 1 x Gland de l'Ecumouth, 10 x Eau Calme, 5 x Frigrowka, 5 x Friswein.",
   "Rapporte toutes les ressources, sans oublier l'huile de mamansot, à Albert Paisse en [-80,-45].",
   "Cette quête débloque : [Convoi humanitaire](/dofus/quetes/convoi-humanitaire) · [Pas de vaccin pour les vilains](/dofus/quetes/pas-de-vaccin-pour-les-vilains).",
   "Cette quête compte pour le succès : [Jouer au docteur](/dofus/succes/jouer-au-docteur)."
  ]
 },
 "convoi-humanitaire": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [Le mal a dit](/dofus/quetes/le-mal-a-dit)",
   "Quête : [La fonte des glaces](/dofus/quetes/la-fonte-des-glaces)",
   "Quête : [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave) (accès au village enseveli)"
  ],
  "launch": "Albert Paisse — Frigost, La Bourgade [-80,-45]",
  "reward": "4 711 728 XP ; 64 560 kamas ; 5 x Kama de glace ; 1 x Patte de Soryo Givrefoux ; 1 x Cuire de Maho Givrefoux ; 1 x Queue de Yomi Givrefoux ; 1 x Crâne de Yokaï Givrefoux",
  "plan": "Donjon Clairière du Chêne Mou ; 1 combat contre un monstre de Grobe ; ressources : 10 x Poêlée paysanne, 10 x Grillade Brâkmarienne, 10 x Marinade Sucrée-Salée, 10 x Boudin noir, 10 x Filet Mignon, 10 x Potion Torboyo, 10 x Poisskaille en Fricasée, 30 x Pain de frostiz, 10 x Laine de Yokaï Givrefoux, 10 x Laine de Maho Givrefoux, 50 x Aubergine, 10 x Pelle Teuze, 10 x Pelle de Boisaille, 10 x Marteau de Boisaille, 5 x Planche de Salut.",
  "important": "Le village enseveli doit être libéré des Givrefoux (aucun monstre dans le village) et tu dois avoir passé tous les donjons de Frigost jusqu'à la Tanière Givrefoux pour livrer le convoi.",
  "steps": [
   "Parle à Albert Paisse : il veut secourir les habitants du village enseveli avec des ressources.",
   "Rassemble la liste de ressources craftables ou achetables en HDV (voir « À prévoir »), plus 2 Chienchiens des glaces dressés obtenus plus tard auprès de Diane Jaune.",
   "Donne une première partie des ressources (celles non liées à la quête) à Albert en [-80,-45].",
   "En [-82,-42], Clarisse Tosha te confie un panier pour ses cousins du village enseveli.",
   "En [-75,-38], apporte 5 x Planche de Salut à Valy Domidat pour obtenir des caisses en bois de Tremble.",
   "En [-81,-46], Diana Jaune te donne 2 Chienchiens.",
   "En [-81,-44], demande à Éric Azaraille où trouver des jouets pour adulte : il t'envoie chez Zeurg, au temple Osamodas en [8,2].",
   "Zeurg n'en a pas et t'envoie vers Abrazelon en [2,-15], qui te renvoie à Oli Venders, à l'atelier des sculpteurs d'Astrub en [2,-16].",
   "Oli fabriquera les jouets contre 1 x Testicules de Tsume-bozu et 1 x Branche du Chêne Mou.",
   "Obtiens la Branche du Chêne Mou en faisant le donjon du Chêne Mou (drop automatique à cette étape).",
   "Va sur l'île de Grobe, au Mont des Tombeaux, et vaincs un Tsume-bozu pour obtenir les Testicules (drop automatique).",
   "Rapporte les 2 ressources à Oli en [2,-16] (zaap [5,-18]) pour recevoir les jouets.",
   "Donne les fournitures restantes à Albert en [-80,-45], puis reparle-lui pour obtenir la Caisse en Bois de Tremble remplie.",
   "Livre le convoi à Albert Lioz en [-80,-73].",
   "Retourne voir Albert Paisse en [-80,-45] pour annoncer la réussite.",
   "Cette quête débloque : [Sang dessus-dessous](/dofus/quetes/sang-dessus-dessous).",
   "Cette quête compte pour le succès : [Jouer au docteur](/dofus/succes/jouer-au-docteur)."
  ]
 },
 "sang-dessus-dessous": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Convoi humanitaire](/dofus/quetes/convoi-humanitaire)"
  ],
  "launch": "Albert Paisse — Frigost, La Bourgade [-80,-45]",
  "reward": "1 218 693 XP ; 17 990 kamas ; 1 x Kama de glace ; 1 x Pédoncule de Mérulette",
  "plan": "Aucun combat : 4 prélèvements gelés à récolter sur des blocs de glace.",
  "important": "Albert t'annonce que le vaccin actuel est inefficace et t'envoie prélever des personnes prisonnières de la glace.",
  "steps": [
   "Parle à Albert Paisse en [-80,-45].",
   "Va en [-58,-55] et clique sur le bloc de glace pour obtenir un premier prélèvement gelé.",
   "Va dans la forêt pétrifiée en [-77,-68] et clique sur le bloc de glace pour un deuxième prélèvement.",
   "Va en [-75,-68] et clique sur le bloc de glace pour un troisième prélèvement.",
   "Va en [-73,-68] et clique sur le bloc de glace pour le quatrième et dernier prélèvement.",
   "Rapporte les prélèvements à Albert Paisse en [-80,-45].",
   "Cette quête débloque : [Un remède à tous les maux](/dofus/quetes/un-remede-a-tous-les-maux).",
   "Cette quête compte pour le succès : [Jouer au docteur](/dofus/succes/jouer-au-docteur)."
  ]
 },
 "un-remede-a-tous-les-maux": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Sang dessus-dessous](/dofus/quetes/sang-dessus-dessous)"
  ],
  "launch": "Albert Paisse — Frigost, La Bourgade [-80,-45]",
  "reward": "13 898 346 XP ; 219 340 kamas ; 10 x Kama de glace ; 1 x Étoffe de Kolosso ; 1 x Cognons-nous dans les bois (livre)",
  "plan": "Donjon Cavernes du Kolosso ; 1 combat réalisable en groupe contre La Créature (jusqu'à 7 autres joueurs) ; ressources : 5 x Écorce d'Abrazif, 5 x Lamelle de Dramanite, 5 x Volve de Fistulor, 5 x Volve de Fongeur, 5 x Lamelle de Mérulette, 1 x Patte de Korriandre.",
  "important": "La Créature est immobile mais regagne 2 500 PV par tour et renvoie les sorts de niveau 6 maximum : surveille ses boosts avant de lancer un sort.",
  "steps": [
   "Parle à Albert Paisse en [-80,-45] pour demander où en sont les recherches.",
   "Étape 1 : rapporte-lui 5 x Écorce d'Abrazif, 5 x Lamelle de Dramanite, 5 x Volve de Fistulor, 5 x Volve de Fongeur, 5 x Lamelle de Mérulette et 1 x Patte de Korriandre (donjon Korriandre, banque ou HDV). Il te confie 2 enveloppes.",
   "Étape 2 : porte le premier courrier à Éric Azaraille, à l'atelier des alchimistes en [-81,-44].",
   "Porte le dernier courrier à Asselo, dans le village enseveli en [-76,-71].",
   "Étape 3 : fais le donjon Kolosso pour obtenir les seringues de prélèvement (31 à 35 % de drop sur les monstres de la zone, 100 % sur Kolosso).",
   "Rapporte les prélèvements à Albert en [-80,-45] : il te remet un chèque pour la taverne.",
   "Étape 4 : donne le chèque à Walter Aygo en [-77,-44].",
   "Retourne voir Albert en [-80,-45] : il t'envoie chercher des Poisskailles chez Clarisse Tosha en [-82,-42].",
   "Ramène la caisse à Albert en [-80,-45] : il avoue avoir créé une créature pour tuer le Comte Harebourg, mais elle s'est échappée. Retrouve-la.",
   "Étape 5 : interroge Casper Koalateur en [-76,-46].",
   "Parle à Circé Réal en [-71,-43], puis à Jozébo Vez en [-69,-42].",
   "Va sur la map du donjon Mansot en [-64,-55] et parle à Mel.",
   "Va en [-61,-58], puis parle à Mac Givré en [-60,-57].",
   "Va en [-58,-69], puis à l'entrée du berceau d'Alma en [-60,-84] (Fantômahawk a vu la créature).",
   "Va en [-65,-86], dans les larmes d'Ouronigride, et parle à Larry Tutthe.",
   "Va voir Lave Azza en [-71,-83].",
   "Va en [-77,-72] parler au chef du village, puis à Sam Barbe en [-72,-71].",
   "Trouve La Créature en [-64,-67] et vaincs-la (jusqu'à 7 autres joueurs, même sans la quête). Elle est enracinée et lourde, met pesanteur et poison, regagne 2 500 PV par tour, renvoie les sorts de niveau 6 maximum, et frappe en zone en terre (-4 PO, -2 à 3 PM pendant 2 tours, état affaibli empêchant le corps à corps).",
   "Annonce la victoire à Albert Paisse en [-80,-45].",
   "Cette quête compte pour le succès : [Jouer au docteur](/dofus/succes/jouer-au-docteur)."
  ]
 },
 "bricole-girl": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Francky — Frigost, La Bourgade [-75,-38]",
  "reward": "1 023 750 XP ; 11 980 kamas ; 1 x Kama de glace ; 1 x Cuir de Bouftonmouth",
  "plan": "Aucun combat : enquête sur la disparition de Valy Domidat.",
  "important": "Le bonhomme de neige en [-68,-40] est en réalité Valy Domidat : fais-le fondre grâce à Jean-Pierre Kofkof.",
  "steps": [
   "Parle à Francky en [-75,-38] : il se demande où est sa patronne, Valy Domidat.",
   "Cherche des indices en [-68,-40] et parle au Bonhomme de neige.",
   "Retourne faire ton rapport à Francky en [-75,-38].",
   "Va à la taverne en [-77,-38] et demande conseil à Jean-Pierre Kofkof.",
   "Retrouve Jean-Pierre en [-68,-40] et fais-lui fondre le bonhomme de neige.",
   "Parle à Valy : l'étrangère lui avait jeté un sort et tu lui as sauvé la vie.",
   "Cette quête débloque : [Promenons-nous dans les bois](/dofus/quetes/promenons-nous-dans-les-bois) · [La fonte des glaces](/dofus/quetes/la-fonte-des-glaces).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "promenons-nous-dans-les-bois": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête : [Bricole Girl](/dofus/quetes/bricole-girl)"
  ],
  "launch": "Chef Rhonté — Frigost, Le port de givre [-76,-33]",
  "reward": "1 618 218 XP ; 16 780 kamas ; 1 x Kama de glace ; 1 x Gland de l'Ecumouth",
  "plan": "1 combat en solo (évitable) contre 3 Smilomouths.",
  "important": "Choisis « S'enfuir comme un tofu » avec Grimebène pour éviter le combat ; il faut quand même retourner en [-59,-52] lui reparler pour qu'il te suive.",
  "steps": [
   "Parle au Chef Rhonté en [-76,-33] et propose-lui ton aide pour retrouver ses employés disparus.",
   "Va à la réserve de bois en [-59,-52] et parle à Richard Rouge (le Xelor en bleu) : ils tournent en rond et ne peuvent pas rentrer, tu dois les raccompagner un par un.",
   "Parle à Staurme Sioux (la Sram) et confie-la au Chef Rhonté en [-76,-33].",
   "Retourne en [-59,-52], reparle à Richard Rouge, puis raccompagne Staurme Jauni (l'Iop) au Chef Rhonté en [-76,-33].",
   "Retourne en [-59,-52], reparle à Richard Rouge et raccompagne-le au Chef Rhonté.",
   "Retourne en [-59,-52] et parle à Grimebène. Deux choix : « Combattre les smilomouths » (combat solo contre 3 Smilomouths) ou « S'enfuir comme un tofu » (téléportation sur la map de gauche, sans combat).",
   "Si tu fuis, retourne en [-59,-52] et reparle à Grimebène pour qu'il te suive. Une horde de Smilomouths attaque : il en combat 12 et te laisse les 3 autres, combat que tu peux éviter en fuyant.",
   "Escorte Grimebène jusqu'au Chef Rhonté en [-76,-33].",
   "Cette quête débloque : [Les chasseurs](/dofus/quetes/les-chasseurs).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "les-chasseurs": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [Promenons-nous dans les bois](/dofus/quetes/promenons-nous-dans-les-bois)"
  ],
  "launch": "Clyde Parker — Frigost, La bourgade [-76,-42]",
  "reward": "4 311 804 XP ; 44 760 kamas ; 2 x Kama de glace ; 1 x Arête géante du Shamansot",
  "plan": "Donjon Excavation du Mansot Royal.",
  "important": "Les Bijoux de famille de Gérard tombent automatiquement à la fin du donjon Excavation du Mansot Royal.",
  "steps": [
   "Parle à Clyde Parker en [-76,-42] et demande-lui une autre mission : il cherche son ami Gérard, disparu lors d'une chasse à la mamansot cendrée.",
   "Va parler à Dramar en [-67,-54] et demande-lui s'il a croisé Gérard : il t'envoie voir les illuminés voisins.",
   "Va en [-61,-58] et parle à Aurore Boréale : elle t'envoie vers Mel.",
   "Parle à Mel, à l'entrée du donjon des Mansots en [-64,-55] : Gérard est parti vers la caverne des mansots.",
   "Descends dans la caverne et clique sur le chariot de glace pour lire un message de Gérard.",
   "Fais le donjon Excavation du Mansot Royal : les Bijoux de famille de Gérard sont obtenus automatiquement à la fin.",
   "Rapporte les bijoux à Clyde Parker en [-76,-42] et annonce-lui la mort de Gérard.",
   "Cette quête débloque : [Il préfère la mort en mer](/dofus/quetes/il-prefere-la-mort-en-mer).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "il-prefere-la-mort-en-mer": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Quête : [Antiroyaliste](/dofus/quetes/antiroyaliste)",
   "Quête : [Les joyeux de la couronne](/dofus/quetes/les-joyeux-de-la-couronne)",
   "Quête : [Les chasseurs](/dofus/quetes/les-chasseurs)"
  ],
  "launch": "Germain Danlsak — Frigost, La bourgade [-77,-44] (cave de la Taverne)",
  "reward": "2 215 500 XP ; 25 480 kamas ; 2 x Kama de glace ; 1 x Oeil de Vigie Pirate",
  "plan": "Avoir le sort « Capture d'âmes » et 1 x Moyenne pierre d'âme ; 2 combats en solo et 2 combats réalisables en groupe, dont un mini-donjon (jusqu'à 4 joueurs conseillés).",
  "important": "Équipe la Moyenne pierre d'âme dans tes consommables de combat et lance « Capture d'âmes » avant de vaincre Lafairé Danlsak. Le mini-donjon ne se refait qu'une fois toutes les 24 h.",
  "steps": [
   "Entre dans la Taverne en [-77,-44] et descends à la cave. Parle à Germain Danlsak : il veut récupérer le butin de son père défunt.",
   "Prévois 1 x Moyenne pierre d'âme.",
   "Va en [-56,-77] pour trouver l'âme de Lafairé Danlsak et choisis « Combattre pour capturer l'âme ».",
   "Combat en solo : capture son âme avec le sort « Capture d'âmes » avant de le vaincre.",
   "Apporte l'âme capturée en [-58,-83] : un groupe de monstres du berceau d'Alma t'attaque, vaincs-le.",
   "Parle à Lafairé Danlsak pour entrer dans le mini-donjon de l'esprit rebelle. Tu y es transformé en Harpirate (49 PV, 6 PA, 3 PM) avec des sorts dédiés. Viens à plusieurs : un joueur au même stade de la quête, ou ayant déjà fini la quête (il ne peut te rejoindre que 24 h après son propre passage).",
   "Salle 1 : bats 6 Espirates qui frappent en ligne droite à courte portée. Privilégie le sort Poussoir pour profiter des dommages de poussée.",
   "Salle 2 (boss) : 4 esprits de boulet explosent en petite zone (alliés et ennemis compris) et l'esprit rebelle a 300 PV, est enraciné et a 100 % de résistance neutre.",
   "Laisse plusieurs esprits de boulet en vie et rapproche tes personnages de l'esprit rebelle pour que les explosions le touchent.",
   "Reparle à Lafairé Danlsak à la sortie du donjon et demande-lui où est le magot.",
   "Va en [-52,-71] et ouvre le coffre : tu n'y trouves qu'une lettre.",
   "Donne la lettre à Germain Danlsak en [-77,-44].",
   "Cette quête débloque : [Chauffage à moindre frais](/dofus/quetes/chauffage-a-moindre-frais).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "chauffage-a-moindre-frais": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Fais dodo, t'auras du gâteau](/dofus/quetes/fais-dodo-tauras-du-gateau)",
   "Quête : [Il préfère la mort en mer](/dofus/quetes/il-prefere-la-mort-en-mer)"
  ],
  "launch": "Hyppolite Tairmy — Frigost, La bourgade [-79,-42] (étage de la bibliothèque)",
  "reward": "2 282 028 XP ; 28 780 kamas ; 3 x Kama de glace ; 1 x Mémoires d'une tête brûlée ; 1 x Ulna de Solfataré",
  "plan": "1 x Pandaburg ou 1 x Pandapils (taverne du Pandazaap en [20,-29]) ; combats contre des Atomystiques ; 10 x Rose à Lysa et 5 x Rose Ejoséphine.",
  "important": "Achète ta boisson du continent à la taverne du Pandazaap avant d'aller voir le Capitaine Gneux : il ne parle que contre elle.",
  "steps": [
   "Entre dans la bibliothèque, monte au premier étage et parle à Hyppolite Tairmy : il te demande de retrouver Pleni l'Ancien.",
   "Va en [-68,-85] (larmes d'Ouronigride) et parle à Pleni l'Ancien : il a besoin de Judas Sticau, disparu.",
   "Va à la taverne du Pandazaap en [20,-29] et achète 1 x Pandaburg ou 1 x Pandapils.",
   "Va au phare du Capitaine Gneux en [-85,-36], demande-lui des infos sur Judas Sticau, puis donne-lui la potion.",
   "Retourne dans les larmes d'Ouronigride et combats des Atomystiques jusqu'à obtenir un Atomystique intrigant (12 % de base) qui te suit.",
   "Retourne parler à Pleni en [-68,-85] : l'Atomystique est sous un maléfice.",
   "Va voir Éric Azaraille en [-81,-44] : pour briser le maléfice, il te faut 10 x Rose à Lysa et 5 x Rose Ejoséphine (objets de quête).",
   "Rose à Lysa : 20 % de base sur tous les monstres des larmes d'Ouronigride, 100 % sur les Atomystiques.",
   "Rose Ejoséphine : cueille 5 roses parmi 9 positions (repop d'environ 10 min) : [-67,-84], [-69,-87], [-70,-87], [-71,-87], [-71,-85], [-72,-84], [-73,-85], [-73,-86], [-74,-84].",
   "Rapporte les fleurs à Éric en [-81,-44] : l'Atomystique redevient Judas Sticau. Parle-lui.",
   "Amène Judas Sticau en [-68,-85] auprès de Pleni l'Ancien.",
   "Pleni est otage du Crapeur : négocie sa libération (les deux choix sont acceptés par le Crapeur Beulin).",
   "Retourne en [-79,-42] dire à Hyppolite que les deux scientifiques vont bien.",
   "Cette quête débloque : [À la recherche de Dan Lavy](/dofus/quetes/a-la-recherche-de-dan-lavy).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "a-la-recherche-de-dan-lavy": {
  "level": "Niveau minimum : 130",
  "prerequisites": [
   "Niveau minimum : 130",
   "Quête : [Chauffage à moindre frais](/dofus/quetes/chauffage-a-moindre-frais)"
  ],
  "launch": "Annette Daimpeau — Frigost, La bourgade [-72,-40]",
  "reward": "4 564 056 XP ; 57 560 kamas ; 3 x Kama de glace ; 1 x Tuf de Mofette",
  "plan": "Quatre premières salles du donjon Hypogée de l'Obsidiantre ; 1 combat réalisable en groupe contre Gros Med.",
  "important": "Dans l'Hypogée, ne lance aucun combat contre les monstres et ne termine pas le donjon : tu auras besoin de la sauvegarde pour revenir.",
  "steps": [
   "Parle à Annette Daimpeau en [-72,-40] : elle veut que tu retrouves son fiancé pour lui remettre une lettre.",
   "Va en [-71,-87] et parle à Ogivol Victor : Dan Lavy est parti pour l'Hypogée de l'Obsidiantre.",
   "Va voir Lave Azza à l'entrée de l'Hypogée en [-71,-83] : Dan n'est jamais ressorti.",
   "Entre dans l'Hypogée et rejoins la salle 4 pour parler à Dan Lavy, sans lancer de combat.",
   "Dan aime Gros Med et te demande de faire croire à Annette qu'il est mort.",
   "Quitte l'Hypogée sans combattre ni finir le donjon et retourne voir Annette en [-72,-40] : annonce-lui la mort de Dan.",
   "Annette accuse Gros Med et te demande de la venger.",
   "Retourne en salle 4 de l'Hypogée ([-71,-83]), sans lancer le combat sur la map, et parle à Dan pour qu'il t'indique Gros Med.",
   "Combats Gros Med (équipe possible, même sans la quête ou après l'avoir finie ; tes personnages au même stade de la quête qui rejoignent le combat voient leur quête avancée).",
   "Gros Med lance « Vile Corruption » : état lourd (impossible à porter/jeter) et 25 % de dommages en érosion infligés à ses ennemis.",
   "Si tu le déplaces ou lui retires des PM, il regagne 1 000 PV et gagne 100 dommages pendant 2 tours ; la fois suivante 1 200 PV, puis 1 300, etc.",
   "Il t'empoisonne (environ 300 à chaque début de tour) ou frappe au corps à corps avec « Lavocat » (environ -500 en terre).",
   "Une fois Gros Med vaincu, annonce ta victoire à Annette Daimpeau en [-72,-40].",
   "Cette quête débloque : [À qui profite le boufmouth](/dofus/quetes/a-qui-profite-le-boufmouth).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "a-qui-profite-le-boufmouth": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [A la recherche de Dan Lavy](/dofus/quetes/a-la-recherche-de-dan-lavy)",
   "Quête : [Lavomatique](/dofus/quetes/lavomatique)",
   "Quête : [La marche de l'impératrice](/dofus/quetes/la-marche-de-limperatrice) (bloque une étape)"
  ],
  "launch": "Jozébo Vez — Frigost, Les champs de glace [-69,-42]",
  "reward": "4 711 728 XP ; 64 560 kamas ; 4 x Kama de glace ; 1 x Patte de Soryo Givrefoux",
  "plan": "1 combat réalisable en groupe contre 3 Boufmouths dressés.",
  "important": "Sans avoir terminé [La marche de l'impératrice](/dofus/quetes/la-marche-de-limperatrice), tu ne peux pas parler à Agnès à l'étape 4.",
  "steps": [
   "Parle à Jozébo Vez en [-69,-42] : son éleveur de boufmouths, Richard Cutier, a disparu.",
   "Va dans la crevasse perge en [-75,-83] et clique sur la grille.",
   "Retourne voir Jozébo en [-69,-42] : il t'envoie chercher un baril de poudre.",
   "Prends le baril de poudre auprès de Laurent Gebleuh dans la taverne en [-77,-44].",
   "Retourne en [-75,-83] et clique sur la grille pour la faire sauter, puis entre dans la grotte.",
   "Aide Richard Cutier en combattant 3 boufmouths dressés (groupe possible). Il te remet un anneau unique et dit avoir été agressé par des Frigostiens.",
   "Va voir Diana Jaune en [-81,-46] pour faire suivre l'odeur de l'anneau par le chienchien Rex, puis suis-le jusqu'en [-77,-45].",
   "Parle à Mamie Rexpress : elle a vendu l'anneau à Quentin Flush.",
   "Va voir Quentin Flush à la taverne en [-81,-41] : il refuse de dire à qui était destiné l'anneau.",
   "Rejoins la milice en [-76,-42], demande à Clyde si Quentin est arrivé, puis parle à Quentin Flush et à Bonnie Barrow à tour de rôle (pièce de droite derrière Clyde).",
   "Bonnie t'envoie voir Clarisse Tosha en [-82,-42] : l'anneau est destiné à Agnès Péha.",
   "Retourne voir Quentin à la milice en [-76,-42] et gagne la partie de cartes (quel que soit ton style de jeu, tu gagnes) : il avoue l'avoir offert à Agnès.",
   "Va voir Agnès en [-63,-58], puis retourne voir Jozébo en [-69,-42] pour lui demander l'état de la relation entre Agnès et Richard.",
   "Va voir Richard Cutier en [-70,-45] pour sa dispute avec Gormor, puis Gormor en [-65,-50] pour son alibi.",
   "Vérifie l'alibi auprès de Bambelle en [-64,-51], puis retourne interroger Gormor en [-65,-50] sur les visites d'Agnès et ses 3 jours d'absence.",
   "Va voir Ken Tucky en [-80,-46] : il parle avec Agnès (il faut avoir fini [La marche de l'impératrice](/dofus/quetes/la-marche-de-limperatrice)). Parle à Agnès, puis à Ken.",
   "Vérifie l'alibi de Ken auprès de Clarisse Tosha en [-82,-42], puis interroge le voisinage en [-82,-43] (une map plus haut) : parle à Groméo Montay (selon l'heure, cherche-le en [-74,-32]).",
   "Groméo dit que Clarisse avait fermé et que Mamie Rexpress remplaçait Ernest Laye : interroge Mamie en [-77,-45], puis Ernest Laye sur la même map (tous les choix de dialogue le font parler).",
   "Ernest avoue tout. Va voir les participants : Ken Tucky en [-80,-46], Clarisse Tosha en [-82,-42], Gormor en [-65,-50] et Agnès en [-63,-58].",
   "Retourne voir Richard Cutier en [-70,-45] et révèle-lui l'identité de ses agresseurs.",
   "Cette quête débloque : [Dépôt de ravitaillement](/dofus/quetes/depot-de-ravitaillement).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "depot-de-ravitaillement": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [A qui profite le boufmouth](/dofus/quetes/a-qui-profite-le-boufmouth)"
  ],
  "launch": "Moutou Louse — Frigost, Le village enseveli [-80,-73]",
  "reward": "4 874 772 XP ; 71 960 kamas ; 4 x Kama de glace ; 1 x Racine d'Abrazif ; 1 x Moi, Missiz Frizz",
  "plan": "Aucun combat. Le village enseveli doit être libéré pour parler à ses PNJ ; certains PNJ n'apparaissent qu'à certaines heures. Quête [Chaud du S.L.I.P](/dofus/quetes/chaud-du-s-l-i-p) à terminer pour obtenir la Potion du S.L.I.P.",
  "important": "Lulu Cotte n'est disponible que de 8h00 à 20h00 à la cave de la taverne ; le rendez-vous dans l'Hypogée a lieu de 20h00 à 8h00.",
  "steps": [
   "Parle à Moutou Louse en [-80,-73] : des monstres de la forêt pétrifiée l'ont fait lâcher ses caisses de ravitaillement.",
   "Récupère les caisses en [-74,-72] (tu entends une étrange complainte) et rapporte-les à Moutou en [-80,-73].",
   "Va en [-81,-69] et parle à Adélaïde : son grand-père est prisonnier de la glace.",
   "Reparle à Moutou Louse, puis va voir Père Doby en [-77,-73].",
   "Va à la taverne du village enseveli en [-78,-75] : parle à Salah Connol, puis descends à la cave voir Lulu Cotte (entre 8h00 et 20h00) et demande-lui ce qu'elle fait de ses nuits.",
   "Lulu te donne rendez-vous dans une salle annexe de l'Hypogée de l'Obsidiantre en [-71,-83], entre 20h00 et 8h00.",
   "Termine la quête [Chaud du S.L.I.P](/dofus/quetes/chaud-du-s-l-i-p) pour obtenir une Potion du S.L.I.P. auprès des prophètes du S.L.I.P.",
   "Montre la potion à Asselo en [-76,-71].",
   "Asselo te demande un Bouton d'Or : récupère-le en [-76,-64], puis rapporte-le à Asselo en [-76,-71].",
   "Délivre les bûcherons de leur bloc de glace en [-78,-65], puis en [-72,-67], puis les deux d'un coup en [-74,-70].",
   "Retourne voir Adélaïde en [-81,-69] et parle au Bûcheron pétrifié.",
   "Cette quête débloque : [Un ami qui ne vous veut pas que du bien](/dofus/quetes/un-ami-qui-ne-vous-veut-pas-que-du-bien).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "un-ami-qui-ne-vous-veut-pas-que-du-bien": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Dépôt de ravitaillement](/dofus/quetes/depot-de-ravitaillement)",
   "Quête : [Sans ma barbe,quelle barbe](/dofus/quetes/sans-ma-barbe-quelle-barbe)"
  ],
  "launch": "Baka Laïve — Frigost, Le village enseveli [-75,-74]",
  "reward": "5 053 944 XP ; 79 760 kamas ; 5 x Kama de glace ; 1 x Étoffe de Croleur",
  "plan": "Donjon Cavernes du Kolosso (sans le boss) à refaire selon besoin ; 35 x Bois de Tremble ; 10 x Cuir de Wolvero (objet de quête) et autres ressources de quête sur les monstres des crocs de verre ; le village enseveli doit être libéré.",
  "important": "Prévois 35 x Bois de Tremble dès le début. Les Bléroms ne se trouvent que dans le donjon Kolosso : refais ses salles autant de fois que nécessaire.",
  "steps": [
   "Parle à Baka Laïve en [-75,-74] : il veut des preuves du décès d'un villageois dans les crocs de verre.",
   "Va en [-61,-69] et fais le donjon Kolosso jusqu'à la salle 4 sans continuer : parle à Francis, blessé à la jambe.",
   "Va voir Ryckeno en [-75,-75] : il demande des ressources à lui donner plus tard. Prévois 35 x Bois de Tremble.",
   "Va voir Albert Lioz en [-80,-73], puis Asselo en [-76,-71].",
   "Asselo demande une liste de fournitures, toutes des ressources de quête droppées sur les monstres des crocs de verre. Refais le donjon Kolosso (salle par salle, autant de fois que nécessaire) pour les obtenir, dont 10 x Cuir de Wolvero.",
   "Donne une partie des ressources à Asselo en [-76,-71] : elle te remet 2 potions.",
   "Apporte le reste des ressources, ainsi que les 35 x Bois de Tremble, à Aimé en [-75,-75] : il te donne une civière.",
   "Retourne en salle 4 du donjon Kolosso en [-61,-70] pour secourir Francis : il est pris en charge dès que tu franchis la dernière salle (tu peux quitter le donjon ou battre le Kolosso).",
   "Va voir sa femme Moira en [-80,-71].",
   "Raconte les événements à Grobidet en [-77,-72].",
   "Cette quête débloque : [Maya la belle](/dofus/quetes/maya-la-belle).",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "maya-la-belle": {
  "level": "Niveau minimum : 150",
  "prerequisites": [
   "Niveau minimum : 150",
   "Quête : [Un ami qui ne vous veut pas que du bien](/dofus/quetes/un-ami-qui-ne-vous-veut-pas-que-du-bien)",
   "Quête : [Là-haut sur la montagne](/dofus/quetes/la-haut-sur-la-montagne)"
  ],
  "launch": "Albert Lioz — Frigost, Le village enseveli [-80,-73]",
  "reward": "5 053 944 XP ; 79 760 kamas ; 5 x Kama de glace ; 1 x Étoffe de Glourmand",
  "plan": "1 combat en solo (compagnon autorisé) contre 3 Gloursaya ; le village enseveli doit être libéré.",
  "important": "Si tu perds le combat contre les Gloursons, la quête se termine mais tu ne reçois pas la récompense de Maya.",
  "steps": [
   "Parle à Albert Lioz en [-80,-73] : retrouve Maya la belle dans la ruche des Gloursons.",
   "Va devant le PNJ de l'entrée du donjon Glourséleste en [-63,-75] et parle à Willy la Bille : Maya apparaît sur la map.",
   "Parle à Maya et explique-lui pourquoi tu es là : elle veut détourner le miel en trafiquant les canalisations.",
   "Depuis l'entrée du donjon Glourséleste, monte l'échelle et clique sur tous les tuyaux entourés en bleu en suivant le chemin.",
   "Retourne voir Maya au même endroit.",
   "Retourne à l'entrée de la ruche et suis le chemin pour trouver le contrôleur des canalisations, puis repère l'écoulement du miel dans le Mont Torrideau en [-65,-74].",
   "Retourne voir Albert Lioz en [-80,-73] : il te demande d'aider Maya à sortir de la ruche.",
   "Retourne en [-63,-75], demande à Willy où est passée Maya, puis suis le chemin depuis l'entrée de la ruche pour la retrouver.",
   "Combat en solo (compagnon possible) contre 3 Gloursaya pour la protéger des Gloursons ; tu reçois un foulard de Maya en début de combat.",
   "Cette quête compte pour le succès : [Les survivants de Frigost](/dofus/succes/les-survivants-de-frigost)."
  ]
 },
 "en-semant-se-ment": {
  "level": "Niveau recommandé : 110",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Cassiopée Hisane — Frigost, Champs de glace [-82,-48]",
  "reward": "2 597 190 XP ; 28 560 kamas ; 1 x Kama de glace ; 5 x Laine de Boufmouth",
  "plan": "Combats contre des Boufmouths (40 vaincus) ; 40 x Graine de Pois, 5 x Graine d'Engrain (objets de quête), 10 x Frostiz.",
  "important": "Les Frostiz se récoltent avec un paysan niveau 200 ou s'achètent en HDV.",
  "steps": [
   "Parle à Cassiopée Hisane en [-82,-48] : elle veut développer l'agriculture à Frigost.",
   "Récolte 40 x Graine de Pois (objet de quête), droppées automatiquement sur chaque monstre des Champs de glace : vaincs 40 créatures de type Boufmouth.",
   "Récolte 5 x Graine d'Engrain (objet de quête) sur 8 positions (9 graines au total, repop de 5 min) : [-72,-32] (2 graines), [-69,-37], [-70,-41], [-68,-41], [-74,-47], [-83,-47], [-87,-41], [-85,-37].",
   "Prépare 10 x Frostiz (récolte par un paysan niveau 200 ou achat en HDV).",
   "Rapporte le tout à Cassiopée Hisane en [-82,-48].",
   "Cette quête débloque : [Pomdeupin vaut mieux que trois tu l'auras](/dofus/quetes/pomdeupin-vaut-mieux-que-trois-tu-lauras).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "pomdeupin-vaut-mieux-que-trois-tu-lauras": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête : [En semant, se ment](/dofus/quetes/en-semant-se-ment)"
  ],
  "launch": "Cassiopée Hisane — Frigost, Champs de glace [-82,-48]",
  "reward": "3 236 436 XP ; 33 560 kamas ; 1 x Kama de glace ; 5 x Cuir du Sanglacier",
  "plan": "Combats contre 40 monstres de la forêt des pins perdus ; 40 x Graine Ola et 5 x Graine Deupin (objets de quête).",
  "important": "Les graines Ola tombent automatiquement sur les monstres de la forêt des pins perdus : il suffit d'en vaincre 40.",
  "steps": [
   "Parle à Cassiopée Hisane en [-82,-48] : elle prépare une expérience avec deux sortes de graines.",
   "Récupère 40 x Graine Ola en vainquant 40 monstres de la zone « La forêt des pins perdus ».",
   "Récolte 5 x Graine Deupin sur 9 positions possibles (repop toutes les 5 minutes) : [-73,-50], [-72,-55], [-67,-59], [-64,-60], [-66,-61], [-57,-60], [-56,-61], [-59,-53], [-63,-50].",
   "Rapporte toutes les graines à Cassiopée Hisane en [-82,-48].",
   "Cette quête débloque : [Massacre au hakapik](/dofus/quetes/massacre-au-hakapik).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "massacre-au-hakapik": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Quête : [Pomdeupin vaut mieux que trois tu l'auras](/dofus/quetes/pomdeupin-vaut-mieux-que-trois-tu-lauras)"
  ],
  "launch": "Cassiopée Hisane — Frigost, Champs de glace [-82,-48]",
  "reward": "3 971 945 XP ; 38 960 kamas ; 2 x Kama de glace ; 5 x Plume du Timansot",
  "plan": "Combats dans la zone du lac gelé ou le donjon Excavation du Mansot Royal pour 40 x Graine de Lentille.",
  "important": "Les Graines de Lentille tombent à 100 % sur tous les monstres du lac gelé et de l'Excavation du Mansot Royal ; le donjon Mansot se fait à 8 personnages minimum.",
  "steps": [
   "Parle à Cassiopée Hisane en [-82,-48] : pour rendre les céréales résistantes, elle veut des graines riches en fer mangées par les mansots.",
   "Récupère 40 x Graine de Lentille en vainquant des monstres de la zone du lac gelé ou de l'Excavation du Mansot Royal (100 % de drop). Fais le donjon à 8 personnages minimum ou des groupes en extérieur.",
   "Rapporte les 40 Graines de Lentille à Cassiopée Hisane en [-82,-48].",
   "Cette quête débloque : [Mettre son grain de sel](/dofus/quetes/mettre-son-grain-de-sel).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "mettre-son-grain-de-sel": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Quête : [Massacre au hakapik](/dofus/quetes/massacre-au-hakapik)"
  ],
  "launch": "Cassiopée Hisane — Frigost, Champs de glace [-82,-48]",
  "reward": "4 431 000 XP ; 50 960 kamas ; 2 x Kama de glace ; 5 x Coquille de Fantimonier",
  "plan": "Combats contre les fantômes du berceau d'Alma ou de l'Épave du Grolandais violent pour 40 x Grain de Sel.",
  "important": "Le donjon du Grolandais violent, fait à 8 personnages minimum, permet de rassembler les grains rapidement.",
  "steps": [
   "Parle à Cassiopée Hisane en [-82,-48] : le gel de la mer a stoppé l'importation de sel, mais le berceau d'Alma en contient.",
   "Affronte les fantômes de la zone pour récupérer 40 x Grain de Sel, droppés automatiquement sur les monstres du berceau d'Alma et de l'Épave du Grolandais violent.",
   "Retourne en [-82,-48] et donne les Grains de Sel à Cassiopée Hisane.",
   "Cette quête débloque : [Mauvaise graine](/dofus/quetes/mauvaise-graine).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "mauvaise-graine": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Mettre son grain de sel](/dofus/quetes/mettre-son-grain-de-sel)"
  ],
  "launch": "Cassiopée Hisane — Frigost, Champs de glace [-82,-48]",
  "reward": "4 564 056 XP ; 57 560 kamas ; 3 x Kama de glace ; 5 x Coeur de Crapeur",
  "plan": "Combats dans les larmes d'Ouronigride : 40 x Graine Hade et 5 x Graine Haye (objets de quête).",
  "important": "Les Graines Hade tombent automatiquement sur les monstres des larmes d'Ouronigride : il faut en vaincre 40.",
  "steps": [
   "Parle à Cassiopée Hisane en [-82,-48] : elle veut renforcer le frostiz avec des graines des larmes d'Ouronigride.",
   "Récupère 40 x Graine Hade en vainquant 40 monstres des larmes d'Ouronigride.",
   "Récolte 5 x Graine Haye sur 9 positions possibles (repop toutes les 5 minutes) : [-64,-86], [-66,-85], [-67,-84], [-69,-87], [-70,-86], [-71,-87], [-71,-83], [-74,-85], [-77,-85].",
   "Retourne en [-82,-48] et donne les graines à Cassiopée Hisane.",
   "Cette quête débloque : [Champ Pomy](/dofus/quetes/champ-pomy).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "champ-pomy": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Mauvaise graine](/dofus/quetes/mauvaise-graine)"
  ],
  "launch": "Cassiopée Hisane — Frigost, Champs de glace [-82,-48]",
  "reward": "4 564 056 XP ; 57 560 kamas ; 3 x Kama de glace ; 5 x Pierre de Mofette",
  "plan": "Quelques salles du donjon Hypogée de l'Obsidiantre (sans vaincre le boss) : 40 x Graine de Basalte et 1 x Graine Houille (objets de quête).",
  "important": "Les Graines de Basalte ne tombent que dans l'Hypogée de l'Obsidiantre : un donjon à 8 personnages suffit pour toutes les récupérer.",
  "steps": [
   "Parle à Cassiopée Hisane en [-82,-48] : elle veut des graines du donjon des larmes d'Ouronigride pour adapter les céréales au changement de température.",
   "Récupère 40 x Graine de Basalte, droppées sur tous les monstres de l'Hypogée de l'Obsidiantre (uniquement dans le donjon).",
   "Récolte 1 x Graine Houille dans l'une de ces salles de l'Hypogée : troisième, quatrième, cinquième, sixième (salle de l'Obsidiantre) ou sortie du donjon après avoir vaincu l'Obsidiantre. Elles repoppent automatiquement.",
   "Retourne en [-82,-48] et donne les graines à Cassiopée Hisane.",
   "Cette quête débloque : [Gant graine](/dofus/quetes/gant-graine).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "gant-graine": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [Champ Pomy](/dofus/quetes/champ-pomy)"
  ],
  "launch": "Circé Réal — Frigost, Champs de glace [-71,-43]",
  "reward": "4 711 728 XP ; 64 560 kamas ; 4 x Kama de glace ; 5 x Laine de Yokaï Givrefoux",
  "plan": "Combats dans la crevasse Perge, le village enseveli et la Tanière Givrefoux : 40 x Grain de Malice et 5 x Graine de Star (objets de quête).",
  "important": "Deux Graines de Star sont cachées derrière un bloc de glace : en [-78,-80] au milieu de la map et en [-80,-75] en bas de la map.",
  "steps": [
   "Parle à Circé Réal en [-71,-43] : elle veut tester de nouveaux croisements de graines et t'envoie dans la crevasse Perge.",
   "Récupère 40 x Grain de Malice, droppés automatiquement sur les monstres de la crevasse Perge, du village enseveli et de la Tanière Givrefoux.",
   "Récolte 5 x Graine de Star dans la crevasse Perge sur 9 positions possibles (repop toutes les 5 minutes) : [-75,-83], [-76,-82], [-76,-81], [-79,-81], [-78,-80], [-76,-78], [-80,-78], [-81,-76], [-80,-75].",
   "Rapporte les graines à Circé Réal en [-71,-43].",
   "Cette quête débloque : [Les graines de la discorde](/dofus/quetes/les-graines-de-la-discorde).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "les-graines-de-la-discorde": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Gant graine](/dofus/quetes/gant-graine)"
  ],
  "launch": "Circé Réal — Frigost, Champs de glace [-71,-43]",
  "reward": "4 874 772 XP ; 71 960 kamas ; 4 x Kama de glace ; 5 x Lamelle de Dramanite",
  "plan": "Combats dans la forêt pétrifiée ou l'Antre du Korriandre : 40 x Graine de Ricin et 5 x Graine de Vesce (objets de quête).",
  "important": "La maire t'autorise à aller au-delà du village enseveli : le village doit donc être accessible.",
  "steps": [
   "Parle à Circé Réal en [-71,-43] : la maire autorise l'accès au-delà du village enseveli pour récupérer des graines dans la forêt pétrifiée.",
   "Récupère 40 x Graine de Ricin, droppées automatiquement sur les monstres de la forêt pétrifiée et de l'Antre du Korriandre.",
   "Ramasse 5 x Graine de Vesce dans la forêt pétrifiée sur 9 positions possibles (repop toutes les 5 minutes) : [-83,-72], [-77,-69], [-73,-73], [-73,-71], [-72,-69], [-80,-68], [-74,-67], [-73,-66], [-76,-65].",
   "Retourne en [-71,-43] et donne les graines à Circé Réal.",
   "Cette quête débloque : [Le champ des héros](/dofus/quetes/le-champ-des-heros).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "le-champ-des-heros": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Les graines de la discorde](/dofus/quetes/les-graines-de-la-discorde)"
  ],
  "launch": "Circé Réal — Frigost, Champs de glace [-71,-43]",
  "reward": "5 053 944 XP ; 79 760 kamas ; 5 x Kama de glace ; 5 x Griffe de Blérauve",
  "plan": "Combats dans les crocs de verre ou les Cavernes du Kolosso : 40 x Graine de Comique et 5 x Graine de Destinée (objets de quête).",
  "important": "Les Graines de Comique tombent à 100 % sur les monstres des crocs de verre et des Cavernes du Kolosso.",
  "steps": [
   "Parle à Circé Réal en [-71,-43] : les graines précédentes ont eu des effets secondaires sur ses cultures ; elle veut des graines des crocs de verre pour les annuler.",
   "Récupère 40 x Graine de Comique, droppées à 100 % sur les monstres des crocs de verre et dans les Cavernes du Kolosso.",
   "Récolte 5 x Graine de Destinée dans les crocs de verre sur 9 positions possibles (repop toutes les 5 minutes) : [-66,-65], [-69,-65], [-68,-70], [-67,-67], [-64,-67], [-64,-66], [-62,-66], [-62,-68], [-62,-69].",
   "Retourne en [-71,-43] et donne les graines à Circé Réal.",
   "Cette quête débloque : [Champ borde le château](/dofus/quetes/champ-borde-le-chateau).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "champ-borde-le-chateau": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Le champ des héros](/dofus/quetes/le-champ-des-heros)"
  ],
  "launch": "Circé Réal — Frigost, Champs de glace [-71,-43]",
  "reward": "5 053 944 XP ; 79 760 kamas ; 5 x Kama de glace ; 5 x Poils de Boulgours ; 1 x Un coup de foudre, un coup de fourche",
  "plan": "Combats contre les monstres de la zone du Mont Torrideau, de la Ruche des Gloursons et de l'Antichambre des Gloursons. À ramener : 40 x Graine Pops et 5 x Graine de Lupin.",
  "important": "Suis les étapes dans l’ordre et note les coordonnées indiquées pour ne pas refaire le trajet.",
  "steps": [
   "Parle à Circé Réal en [-71,-43] : elle veut des graines du Mont Torrideau.",
   "Rassemble 40 x Graine Pops (objet de quête) : elles tombent automatiquement sur les monstres du Mont Torrideau, de la Ruche des Gloursons et de l'Antichambre des Gloursons.",
   "Récolte 5 x Graine de Lupin (objet de quête) dans le Mont Torrideau, à 9 positions : [-63,-72], [-65,-73], [-66,-74], [-64,-74], [-67,-74], [-68,-74], [-69,-74], [-70,-74], [-68,-75].",
   "Les plantes repoussent toutes les 5 minutes.",
   "Retourne voir Circé Réal en [-71,-43] et remets-lui les graines pour terminer la quête.",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "cent-vingt-trois-fleurs-point-comme-les-autres": {
  "level": "Niveau recommandé : 110",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Bisale Vinlenta — Frigost, Champ de glace [-72,-31]",
  "reward": "2 597 190 XP ; 28 560 kamas ; 1 x Kama de glace ; 5 x Oreille de Bouftonmouth",
  "plan": "Combats contre les Boufmouths des Champs de glace ou du donjon. À prévoir : 2 x Perce-Neige ; à ramener : 40 x Yucca Lélé et 5 x Tulipe Ossucion.",
  "important": "Les 2 Perce-Neige s'achètent à l'HDV ou se récoltent avec un alchimiste niveau 200.",
  "steps": [
   "Parle à Bisale Vinlenta en [-72,-31] : il veut croiser des plantes pour obtenir une espèce plus résistante.",
   "Procure-toi 2 x Perce-Neige (HDV ou récolte d'alchimiste 200).",
   "Rassemble 40 x Yucca Lélé (objet de quête) : drop à 100 % sur les Boufmouths des Champs de glace ou du donjon.",
   "Récolte 5 x Tulipe Ossucion (objet de quête) à 9 positions : [-73,-33], [-68,-35], [-68,-38], [-69,-45], [-72,-45], [-75,-47], [-86,-44], [-87,-39], [-85,-36].",
   "Repop de la plante : 5 minutes.",
   "Ramène tout à Bisale Vinlenta en [-72,-31] pour terminer la quête.",
   "Cette quête débloque : [Botanique-nique-nique](/dofus/quetes/botanique-nique-nique).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "botanique-nique-nique": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête : [Cent vingt-trois fleurs, point comme les autres](/dofus/quetes/cent-vingt-trois-fleurs-point-comme-les-autres)"
  ],
  "launch": "Bisale Vinlenta — Frigost, Champs de glace [-72,-31]",
  "reward": "3 236 436 XP ; 33 560 kamas ; 1 x Kama de glace ; 5 x Oreille percée du Fricochère",
  "plan": "Combats contre 40 monstres de la Forêt des pins perdus. À ramener : 40 x Rose Nelson et 5 x Mime Osamodas.",
  "important": "Les Roses Nelson tombent automatiquement sur les monstres de la Forêt des pins perdus : il faut donc 40 monstres au total.",
  "steps": [
   "Parle à Bisale Vinlenta en [-72,-31] : il cherche des plantes de la Forêt des pins perdus pour ses croisements.",
   "Rassemble 40 x Rose Nelson : elles tombent automatiquement sur les monstres de la Forêt des pins perdus (40 monstres à vaincre).",
   "Récolte 5 x Mime Osamodas à 9 positions : [-66,-48], [-68,-47], [-63,-52], [-61,-52], [-60,-52], [-59,-62], [-56,-60], [-65,-61], [-71,-54].",
   "Repop : environ 5 minutes.",
   "Retourne voir Bisale Vinlenta en [-72,-31] et remets-lui les fleurs.",
   "Cette quête débloque : [A fleur de peau](/dofus/quetes/a-fleur-de-peau).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "a-fleur-de-peau": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Quête : [Botanique-nique-nique](/dofus/quetes/botanique-nique-nique)"
  ],
  "launch": "Bisale Vinlenta — Frigost, Champs de glace [-72,-31]",
  "reward": "3 971 945 XP ; 38 960 kamas ; 2 x Kama de glace ; 5 x Peau de Mansobèse",
  "plan": "Combats contre 40 monstres de la zone Lac gelé. À ramener : 40 x Rhubarbe à papa.",
  "important": "Les Rhubarbes à papa tombent automatiquement sur les monstres du Lac gelé : compte 40 monstres vaincus.",
  "steps": [
   "Parle à Bisale Vinlenta en [-72,-31] : il veut des plantes des grottes de glace, fréquentées par les mansots, pour fabriquer des friandises.",
   "Rassemble 40 x Rhubarbe à papa : elles tombent automatiquement sur les monstres de la zone Lac gelé (40 monstres à vaincre).",
   "Ramène les plantes à Bisale Vinlenta en [-72,-31] pour terminer la quête.",
   "Cette quête débloque : [Mes lys fleurs](/dofus/quetes/mes-lys-fleurs).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "mes-lys-fleurs": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Quête : [A fleur de peau](/dofus/quetes/a-fleur-de-peau)"
  ],
  "launch": "Bisale Vinlenta — Frigost, Champs de glace [-72,-31]",
  "reward": "4 431 000 XP ; 50 960 kamas ; 2 x Kama de glace ; 5 x Mât de Fantômat",
  "plan": "Combats contre 40 monstres de la zone Berceau d'Alma. À ramener : 40 x Saule en si.",
  "important": "Les Saules en si tombent automatiquement sur les monstres du Berceau d'Alma : compte 40 monstres vaincus.",
  "steps": [
   "Parle à Bisale Vinlenta en [-72,-31] : il a besoin de plantes détenues par des pirates fantômes pour des potions destinées au médecin de Frigost.",
   "Rassemble 40 x Saule en si : elles tombent automatiquement sur les monstres de la zone Berceau d'Alma (40 monstres à vaincre).",
   "Ramène les plantes à Bisale Vinlenta en [-72,-31] pour terminer la quête.",
   "Cette quête débloque : [Rose à lys, Rose à lys, oh !](/dofus/quetes/rose-a-lys-rose-a-lys-oh).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "rose-a-lys-rose-a-lys-oh": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Mes lys fleurs](/dofus/quetes/mes-lys-fleurs)"
  ],
  "launch": "Bisale Vinlenta — Frigost, Champs de glace [-72,-31]",
  "reward": "4 564 056 XP ; 57 560 kamas ; 3 x Kama de glace ; 5 x Pierre d'Atomystique",
  "plan": "Combats contre 40 monstres de la zone Larmes d'Ouronigride (hors donjon). À ramener : 40 x Rose à lys Cullen et 5 x Rose Delima.",
  "important": "Le drop des Roses à lys Cullen ne fonctionne pas dans le donjon.",
  "steps": [
   "Parle à Bisale Vinlenta en [-72,-31] : il veut des plantes des Larmes d'Ouronigride.",
   "Rassemble 40 x Rose à lys Cullen : elles tombent automatiquement sur les monstres de la zone Larmes d'Ouronigride, hors donjon (40 monstres à vaincre).",
   "Récolte 5 x Rose Delima à 9 positions : [-65,-86], [-66,-86], [-68,-86], [-70,-85], [-70,-88], [-71,-84], [-74,-84], [-75,-85], [-77,-85].",
   "Repop : environ 5 minutes.",
   "Retourne voir Bisale Vinlenta en [-72,-31] et remets-lui les fleurs.",
   "Cette quête débloque : [Fleuries mais rougissent](/dofus/quetes/fleuries-mais-rougissent).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "fleuries-mais-rougissent": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Rose à lys, Rose à lys, oh !](/dofus/quetes/rose-a-lys-rose-a-lys-oh)"
  ],
  "launch": "Bisale Vinlenta — Frigost, Champs de glace [-72,-31]",
  "reward": "4 564 056 XP ; 57 560 kamas ; 3 x Kama de glace ; 5 x Pierre de Fumrirolle",
  "plan": "Quelques salles du donjon Hypogée de l'Obsidiantre (inutile de vaincre le boss). À ramener : 40 x Ellébore d'Hel et 1 x Bétoine Agayne.",
  "important": "Le drop des Ellébores d'Hel ne se fait que dans le donjon : prévois 1 donjon à 8 personnages ou 2 donjons à 4 personnages pour les 40 monstres.",
  "steps": [
   "Parle à Bisale Vinlenta en [-72,-31] : il craint qu'un changement brutal de climat ne détruise les plantes et veut étudier des plantes de climat très chaud.",
   "Rassemble 40 x Ellébore d'Hel : elles tombent automatiquement sur les monstres du donjon Hypogée de l'Obsidiantre, et uniquement dedans (40 monstres à vaincre).",
   "Récolte 1 x Bétoine Agayne dans le donjon, aux 5 endroits possibles : salle 3, salle 4, salle 5, salle 6 (salle de l'Obsidiantre) ou sortie du donjon (après avoir vaincu l'Obsidiantre). Le repop est automatique.",
   "Retourne voir Bisale Vinlenta en [-72,-31] et remets-lui les plantes.",
   "Cette quête débloque : [Heureux qui, comme les lys](/dofus/quetes/heureux-qui-comme-les-lys).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "heureux-qui-comme-les-lys": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [Fleuries mais rougissent](/dofus/quetes/fleuries-mais-rougissent)"
  ],
  "launch": "Éric Azaraille — Frigost, La Bourgade [-81,-44]",
  "reward": "4 711 728 XP ; 64 560 kamas ; 4 x Kama de glace ; 5 x Laine de Maho Givrefoux",
  "plan": "Combats contre 40 monstres de la zone Crevasse Perge. À ramener : 40 x Lys Ander et 5 x Lys Onbobet.",
  "important": "La suite de quêtes se lance désormais auprès de l'alchimiste Éric Azaraille.",
  "steps": [
   "Parle à l'alchimiste Éric Azaraille en [-81,-44].",
   "Rassemble 40 x Lys Ander : ils tombent automatiquement sur les monstres de la zone Crevasse Perge (40 monstres à vaincre).",
   "Récolte 5 x Lys Onbobet à 9 positions : [-76,-83], [-76,-82], [-75,-81], [-80,-81], [-78,-80], [-79,-79], [-76,-78], [-78,-77], [-79,-77].",
   "Repop : environ 5 minutes.",
   "Retourne voir Éric Azaraille en [-81,-44] et remets-lui les fleurs.",
   "Cette quête débloque : [Le nom de la mycose](/dofus/quetes/le-nom-de-la-mycose).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "le-nom-de-la-mycose": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Heureux qui, comme les lys](/dofus/quetes/heureux-qui-comme-les-lys)"
  ],
  "launch": "Éric Azaraille — Frigost, La Bourgade [-81,-44]",
  "reward": "4 874 772 XP ; 71 960 kamas ; 4 x Kama de glace ; 5 x Volve de Fongeur",
  "plan": "Combats contre 40 monstres de la Forêt pétrifiée. À ramener : 40 x Ortyde et 5 x Mysterbe.",
  "important": "Les Ortydes tombent automatiquement sur les monstres de la Forêt pétrifiée : compte 40 monstres vaincus.",
  "steps": [
   "Parle à Éric Azaraille en [-81,-44] : il veut des plantes de la Forêt pétrifiée à étudier.",
   "Rassemble 40 x Ortyde : elles tombent automatiquement sur les monstres de la zone Forêt pétrifiée (40 monstres à vaincre).",
   "Récolte 5 x Mysterbe à 9 positions : [-73,-74], [-73,-73], [-72,-70], [-74,-65], [-75,-67], [-76,-70], [-78,-66], [-79,-69], [-82,-73].",
   "Repop : environ 5 minutes.",
   "Retourne voir Éric Azaraille en [-81,-44] et remets-lui les plantes.",
   "Cette quête débloque : [Crocs n'en bourrent](/dofus/quetes/crocs-nen-bourrent).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "crocs-nen-bourrent": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Le nom de la mycose](/dofus/quetes/le-nom-de-la-mycose)"
  ],
  "launch": "Éric Azaraille — Frigost, La Bourgade [-81,-44]",
  "reward": "5 053 944 XP ; 79 760 kamas ; 5 x Kama de glace ; 5 x Queue de Wolvero",
  "plan": "Combats contre 40 monstres de la zone Crocs de verre. À ramener : 40 x Muguet Ridon et 5 x Tamarin Gard.",
  "important": "Les Muguets Ridon tombent automatiquement sur les monstres des Crocs de verre : compte 40 monstres vaincus.",
  "steps": [
   "Parle à Éric Azaraille en [-81,-44] : il a besoin de plantes des Crocs de verre.",
   "Rassemble 40 x Muguet Ridon : ils tombent automatiquement sur les monstres de la zone Crocs de verre (40 monstres à vaincre).",
   "Récolte 5 x Tamarin Gard à 9 positions : [-66,-65], [-67,-64], [-69,-63], [-69,-66], [-67,-67], [-64,-66], [-63,-67], [-61,-67], [-62,-69].",
   "Repop : environ 5 minutes.",
   "Retourne voir Éric Azaraille en [-81,-44] et remets-lui les fleurs.",
   "Cette quête débloque : [Ville fleurie](/dofus/quetes/ville-fleurie).",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "ville-fleurie": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Crocs n'en bourrent](/dofus/quetes/crocs-nen-bourrent)"
  ],
  "launch": "Éric Azaraille — Frigost, La Bourgade [-81,-44]",
  "reward": "5 053 944 XP ; 79 760 kamas ; 5 x Kama de glace ; 5 x Incisive de Glourmand ; 1 x Un coup de foudre, un coup de fourche",
  "plan": "Combats contre 40 monstres de la zone Mont Torrideau. À ramener : 40 x Pétunia Fron et 5 x Réséda Lida.",
  "important": "Dernière quête de la série du côté alchimiste de Frigost.",
  "steps": [
   "Parle à Éric Azaraille en [-81,-44] : il veut des plantes du Mont Torrideau.",
   "Rassemble 40 x Pétunia Fron : ils tombent automatiquement sur les monstres de la zone Mont Torrideau (40 monstres à vaincre).",
   "Récolte 5 x Réséda Lida à 9 positions : [-63,-72], [-64,-71], [-62,-71], [-65,-73], [-66,-74], [-64,-74], [-63,-75], [-67,-74], [-69,-74].",
   "Repop : environ 5 minutes.",
   "Retourne voir Éric Azaraille en [-81,-44] et remets-lui les fleurs pour terminer la série.",
   "Cette quête compte pour le succès : [Agriculture ou alchimie](/dofus/succes/agriculture-ou-alchimie)."
  ]
 },
 "pauvre-kiki": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Grand-père — Frigost, La bourgade [-79,-42]",
  "reward": "255 937 XP ; 2 995 kamas",
  "plan": "1 combat contre un groupe de rats bougris délavés (réalisable en groupe).",
  "important": "Quête courte : un seul combat dans la cave de Grand-père.",
  "steps": [
   "Parle à Grand-père en [-79,-42] : il veut se débarrasser des rats bougris délavés de sa cave.",
   "Descends à la cave.",
   "Attaque le groupe de rats et vaincs-le.",
   "Retourne voir Grand-père pour lui annoncer la bonne nouvelle et terminer la quête.",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "star-ski-et-dutch": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Quête : [Bricole Girl](/dofus/quetes/bricole-girl)"
  ],
  "launch": "Justin Dwa — Frigost, La bourgade [-82,-46]",
  "reward": "3 971 945 XP ; 38 960 kamas ; 5 x Kama de glace ; 10 x Paire de skis rustiques jetables",
  "plan": "2 x Planche à Repasser, 2 x Planche de Salut, 2 x Planche à Pain, 2 x Planche à Pâtisserie, 35 x Obsidienne, 2 x Fer, 10 x Long poil de Kaniglou, 5 x Sève de Mycos. Combats contre des monstres de zone. Caractéristiques de 200 requises pour les ventes de skis.",
  "important": "Pour vendre les skis, il faut des caractéristiques précises (200 en agilité, chance ou force, sagesse, intelligence ou sagesse selon le client).",
  "steps": [
   "Parle à Justin Dwa en [-82,-46] et accepte de l'aider.",
   "Apporte-lui 2 x Planche à Repasser, 2 x Planche de Salut, 2 x Planche à Pain et 2 x Planche à Pâtisserie.",
   "Reparle à Justin : il veut des outils pour tailler ses skis. Va voir le bricoleur Francky en [-75,-38].",
   "Francky fabrique une Brosse à farter, une paire de Ciseau à bois en obsidienne et un Rabot double lames. Rassemble 35 x Obsidienne (HDV ou mineur 200), 2 x Fer (HDV ou mineur 1), 10 x Long poil de Kaniglou (objet de quête, drop à 100 % sur les Kaniglous) et 5 x Sève de Mycos (objet de quête, drop de 11 à 15 % sur les Ecumouth ou 25 % sur les monstres de la Forêt pétrifiée).",
   "Donne les matériaux à Francky, puis rapporte les outils à Justin en [-82,-46].",
   "Justin ne sait pas faire les bottes : va voir le cordonnier Dutch à l'atelier des cordonniers en [-74,-42].",
   "Parle à Dutch de Justin, puis retourne voir Justin en [-82,-46] pour lui dire que Dutch accepte de s'associer.",
   "Justin te charge de vendre ses skis aux habitants. Ken Tucky en [-80,-46] : marchande si tu as terminé [La marche de l'impératrice](/dofus/quetes/la-marche-de-limperatrice), ou fais une démonstration d'habileté avec 200 d'agilité minimum.",
   "Lisa Kaya en [-81,-41] : vante l'esthétique des skis, avec 200 minimum en chance ou en force.",
   "Maire Cantile en [-77,-42] : parle élection, avec 200 minimum en sagesse.",
   "Jarvi Jukkas en [-60,-59] : baratine-le avec 200 minimum en intelligence, ou argumente sur l'utilité des skis avec 200 minimum en sagesse.",
   "Retourne voir Justin Dwa en [-82,-46] pour terminer la quête.",
   "Un nouveau PNJ du magasin de ski vend alors des skis à 50 kamas, qui téléportent vers 4 lieux si on les utilise dans la bonne sous-zone : souples (entrée Nord de la Bourgade), rustiques (transporteur frigostien), sombres (devant le donjon Mansot Royal), glissants (devant le donjon Royalmouth).",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "gromeo-et-ginette": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Être entre 17h00 et 21h00 (heure de Dofus)."
  ],
  "launch": "Ginette Capoué ou Groméo Montay — La bourgade [-74,-32]",
  "reward": "3 971 945 XP ; 38 960 kamas ; 2 x Kama de glace ; 1 x Document d'inventaire",
  "plan": "2 x Perce-Neige, 1 x Herbe à chacha (1 000 kamas), plus de 300 000 kamas sur soi, 2 combats (réalisables en groupe) : 3 Brigands Frigostien puis le Kanimodo.",
  "important": "Lance la quête entre 17h et 21h : la position des PNJ dépend de l'heure. Il faut avoir plus de 300 000 kamas sur soi pour parler au Vieux Capoué.",
  "steps": [
   "Lance la quête entre 17h et 21h en [-74,-32] en parlant à Ginette Capoué ou Groméo Montay (peu importe). Hors de cette tranche, Ginette est en [-73,-40] et Groméo en [-82,-43]. Il faut innocenter les Capoué du vol des céréales des Montays.",
   "Va au phare en [-85,-36] voir le Capitaine Gneux : les bateaux ont été désassemblés, il t'envoie vers les marins du port.",
   "Au port de givre en [-82,-41], parle au Marin : le vol n'a pas pu passer inaperçu, mais les gardes-côtes sont morts.",
   "Parle à Ginette Capoué pour qu'elle t'aide à interroger sa famille. Il faut un sérum de vérité et te faire passer pour un riche prétendant.",
   "Va voir l'alchimiste Eric Azaraille en [-81,-44] : il ne connaît pas le sérum. Retourne voir le Capitaine Gneux en [-85,-36] : il faut ramener un Kaniglou Apprivoisé à Eric.",
   "Dans la Forêt des Pins Perdus, affronte un Kaniglou pour l'obtenir en personnage suiveur, puis amène-le à Eric Azaraille en [-81,-44].",
   "Eric exige des ingrédients : Sérum de Mansot auprès d'Albert Paisse en [-80,-45] ; Guano de Gélikan cristallisé à ramasser en [-78,-38] ; 2 x Perce-Neige (alchimiste ou HDV) ; 1 x Herbe à chacha achetée 1 000 kamas à la fleuriste Sirea en [6,-21] sur le continent d'Amakna.",
   "Rapporte les ingrédients à Eric Azaraille en [-81,-44] pour obtenir le Sérum de vérité.",
   "Retourne voir Ginette (en [-74,-32] de 17h à 21h, sinon en [-73,-40]) : elle te donne des kamas pour changer de vêtements.",
   "À Astrub en [7,-15], parle au tailleur Alit Elfminate en lui disant que tu veux plaire au père d'une demoiselle : il te crée une Tenue d'Adam (Tenue d'Eve pour un personnage féminin).",
   "Va voir le Vieux Capoué en [-77,-44], avec au moins 300 000 kamas sur toi, et dis-lui que tu veux épouser sa fille.",
   "Il avoue n'avoir rien volé aux Montays : il avait plus de céréales grâce à un arrangement avec Edmond Santho.",
   "Retourne en [-74,-32] : 3 Brigands Frigostien (srams sournois qui deviennent invisibles) t'agressent. Vaincs-les, puis parle à Groméo Montay et raconte-lui ce que tu sais.",
   "Va à la bibliothèque de Brâkmar en [-24,39], monte au second étage et clique sur l'étagère en haut à droite pour obtenir le dossier de la famille Santho.",
   "Aux Champs de Cania en [-26,-36], parle à Robin Marimoni : les Santho veulent acheter ses champs à tout prix.",
   "Va en [13,-7] voir Heike Holo : elle ne parlera que si tu l'aides à s'échapper vers l'île des wabbits.",
   "Parle à Gemfé et distrais-le pour lui voler les clefs de la cellule, puis clique sur la cellule pour libérer Heike Holo.",
   "Conduis Heike Holo devant le bateau pour l'île des wabbits en [9,-2] : elle te confie des documents prouvant que les Santho volaient dans les cales des bateaux venant de Frigost.",
   "Apporte les documents à Groméo Montay en [-82,-43] : Ginette a été enlevée par un Kaniglou.",
   "Cherche des indices en [-66,-62], puis trouve Ginette quelques maps plus haut en [-65,-63].",
   "Combats le Kanimodo pour sauver Ginette. Ses sorts : Mioute (silence 2 tours, 63 PO, relançable tous les 4 tours), Mouvétoile (téléportation 63 PO), Jeyle (700 terre à 63 PO, retire 2 à 4 PM pendant 2 tours).",
   "Termine en parlant à Ginette ou Groméo (en [-74,-32] de 17h à 21h ; sinon Ginette en [-73,-40] et Groméo en [-82,-43]). Groméo te remercie et la quête se termine.",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "la-marche-de-limperatrice": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Ne pas avoir la quête [Épis d'Emi](/dofus/quetes/epis-demi) en cours."
  ],
  "launch": "Ken Tucky — Frigost, La bourgade [-80,-46]",
  "reward": "1 985 972 XP ; 19 480 kamas ; 1 x Huile de Mamansot ; en dénonçant Ken Tucky : 2 x Kama de glace ; en ne dénonçant pas : 25 000 kamas",
  "plan": "6 combats contre un groupe comportant une mamansot, pour la ramener chaque fois à Ken Tucky.",
  "important": "Le choix final : accepter de ne rien dire (25 000 kamas) ou dénoncer Ken Tucky à la milice (2 x Kama de glace).",
  "steps": [
   "Parle à Ken Tucky en [-80,-46] : il veut des Mamansots.",
   "Combats un groupe contenant une mamansot pour l'obtenir en personnage suiveur, puis livre-la à Ken Tucky.",
   "Répète l'opération 6 fois : à la sixième, tu surprends Ken en train de faire du commerce de mamansots.",
   "Choix « Accepter de ne rien dire » : tu gagnes 25 000 kamas et la quête se termine.",
   "Choix « Dénoncer se supercherie à la milice » : va en [-76,-42] parler à Clyde Parker (« Dénoncer Ken Tucky ») pour terminer la quête et gagner 2 x Kama de glace.",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "gene-et-tique": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Jozébo Vez — Frigost, Champs de glace [-69,-42]",
  "reward": "2 047 500 XP ; 23 960 kamas ; 1 x Kama de glace ; 1 x Clavicule de Boufmouth",
  "plan": "Combats contre tous les types de Boufmouths des Champs de glace : 1 sang de chaque espèce (25 % de base) et 10 x Tique de Boufmouth.",
  "important": "Le drop ne fonctionne pas dans le donjon du Royalmouth.",
  "steps": [
   "Parle à Jozébo Vez en [-69,-42] : les tiques ravagent son élevage de Boufmouths et il veut de l'aide du continent.",
   "Va voir Oshimo au Chanil en [9,21] : il est impuissant et te conseille Wogew l'hewmite.",
   "Va voir Wogew l'hewmite en [-1,-39] (map cachée en haut à gauche, descends d'un étage par l'échelle).",
   "Wogew veut des tiques vivantes et des échantillons de sang de boufmouth. Dans les Champs de glace de Frigost, combats chaque type de boufmouth pour obtenir un sang de chaque espèce (25 % de base) et 10 x Tique de Boufmouth (drop sur tous les types, plus fréquent sur certains).",
   "Rapporte le tout à Wogew en [-1,-39] : il relève des similarités avec les tiques des wabbits et te remet une enveloppe pour Otomaï.",
   "Va voir Otomaï dans son arbre en [-55,15] et donne-lui l'enveloppe.",
   "Retourne voir Wogew en [-1,-39] pour lui annoncer qu'Otomaï a commencé ses recherches.",
   "Retourne voir Jozébo Vez en [-69,-42] pour lui annoncer que Otomaï et Wogew travaillent sur son problème de tiques.",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "manque-de-re-peau": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Énergie inférieure à 1000."
  ],
  "launch": "Esprit Zonier — Frigost, Champs de glace [-67,-43]",
  "reward": "1 023 750 XP ; 11 980 kamas ; en dénonçant : 2 x Kama de glace ; en acceptant la proposition de Ghislaine : 20 000 kamas",
  "plan": "1 combat en solo contre un Frigostien Saoul. Énergie inférieure à 1000 pour parler à l'Esprit Zonier.",
  "important": "Chaque fois que tu parles à l'Esprit Zonier, ton énergie doit être inférieure à 1000. Le combat a lieu à 19 heures (heure de Dofus).",
  "steps": [
   "Parle à l'Esprit Zonier en [-67,-43] (énergie < 1000) : assassiné par Jean-Louis qui convoitait ses terres, il te demande d'informer sa femme Ghislaine.",
   "Va voir Ghislaine en [-81,-40] dans la petite maison et explique-lui la situation : elle peine à te croire.",
   "Retourne voir l'Esprit Zonier en [-67,-43] (énergie < 1000) : il te donne une histoire que seuls eux deux connaissent.",
   "Retourne chez Ghislaine en [-81,-40] : elle commence à te croire et te donne rendez-vous à 19 heures.",
   "À 19 heures (heure de Dofus), va en [-85,-42] : un Frigostien Saoul t'attaque. Ses sorts : Attaque Fatale (400 terre, portée 2 maximum), Escroquerie (100 air, en ligne jusqu'à 6 PO), Inapparence (+2 PM 4 tours, invisible 3 tours, relance de 6 tours), Poussée de Chakra (+10 % critique 3 tours).",
   "Après le combat, retourne voir Ghislaine en [-81,-40] : tu la surprends avec Jean-Louis. Elle avoue avoir ordonné l'assassinat de son mari pour son argent, finalement investi dans les champs avant la glaciation.",
   "Choix : accepter sa proposition (20 000 kamas, la quête se termine) ; ou refuser, dénoncer le couple à la Maire Cantille en [-77,-42], puis expliquer l'histoire à l'Esprit Zonier en [-67,-43] (énergie < 1000) pour terminer et gagner 2 x Kama de glace.",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "scierie-bambelle": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau supérieur à 99",
   "Ne pas avoir [Bricole Girl](/dofus/quetes/bricole-girl) en cours (bloque une étape)"
  ],
  "launch": "Bambelle — Frigost, Champs de glace [-64,-51]",
  "reward": "3 236 435 XP ; 67 120 kamas ; 5 x Kama de glace ; 1 x Gland de l'Écumouth ; 5 x Queue d'Écumouth ; 1 x Dent de Smilomouth ; 5 x Poils de Smilomouth",
  "plan": "Ressources : 35 x Bois de Tremble, 20 x Bois de Chêne, 5 x Bakélélite, 5 x Pyrute, 5 x Pizza au boudin de boufmouth, 4 x Huile de Koode, 4 x Metaria rouge, 1 x Marteau de Boisaille.",
  "important": "Pour récupérer les plans, choisis entre voler la clé de Hugo Frais (1 chance sur 2, sinon 2 minutes de prison) et duper Valy Domidat (réussite assurée, mais il faut avoir terminé [Bricole Girl](/dofus/quetes/bricole-girl)).",
  "steps": [
   "Parle à Bambelle en [-64,-51] : sa scierie est en panne et personne n'ose y aller. Elle te demande de chercher l'aide de Francky.",
   "Va voir Francky à l'atelier des bricoleurs en [-75,-38] (pas de [Bricole Girl](/dofus/quetes/bricole-girl) en cours). Il refuse de venir mais te donne une liste de ressources.",
   "Rassemble 1 x Marteau de Boisaille, 4 x Huile de Koode, 4 x Metaria rouge, 5 x Bakélélite, 5 x Pyrute, 20 x Bois de Chêne, 35 x Bois de Tremble et 5 x Pizza au boudin de boufmouth (en vente à l'Épicerie d'Ernest en [-77,-45]).",
   "Rapporte le matériel à Bambelle en [-64,-51] : Gormor s'occupera de la réparation. Elle veut aussi une copie des plans des canalisations, détenus par Hugo Frais et Valy Domidat.",
   "Option Hugo Frais : va à la Tour des archives en [-78,-43], place-toi derrière Hugo Frais et choisis « Remarquer une clef dans sa poche et tenter de la voler discrètement, sur un coup de chance ». 1 chance sur 2 de réussir, sinon prison de 2 minutes (attends, parle au geôlier et retente). Avec la clef, monte au deuxième étage et clique sur l'étagère pour obtenir la copie des plans.",
   "Option Valy Domidat : (il faut avoir terminé [Bricole Girl](/dofus/quetes/bricole-girl)) va voir Valy en [-75,-38] et choisis « Prétendre sentir une odeur de brûlé provenant de l'étage » pour qu'elle et Francky quittent la pièce. Fouille ensuite le coffre en bois pour prendre la Copie des plans des canalisations.",
   "Retourne voir Bambelle en [-64,-51] et donne-lui les plans : elle te demande de modifier toi-même les réglages des canalisations.",
   "Active les vannes : en [-66,-51] celle de la machine ; en [-66,-49] celle de la machine au centre ; en [-65,-49] celle de la tuyauterie dans le coin en haut à droite ; en [-60,-52] celle des tuyauteries.",
   "Retourne voir Bambelle en [-64,-51] pour terminer la quête.",
   "Cette quête débloque : [Semer ses graines](/dofus/quetes/semer-ses-graines).",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "semer-ses-graines": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête : [Scierie Bambelle](/dofus/quetes/scierie-bambelle)"
  ],
  "launch": "Panoramist — Frigost, Champs de glace [-63,-51]",
  "reward": "1 618 218 XP ; 16 780 kamas ; 3 x Kama de glace ; 1 x Étoffe de Kaniglou",
  "plan": "4 combats (réalisables en groupe) déclenchés en cliquant sur des rochers lors de la plantation.",
  "important": "Perdre les combats n'a pas d'importance. En groupe, les personnages qui rejoignent le combat n'ont pas besoin de cliquer sur le rocher : leur quête avance aussi.",
  "steps": [
   "Parle à Panoramist en [-63,-51] : il s'inquiète de la déforestation et te confie des Graines de Panoramist à planter dans la Forêt des pins perdus.",
   "Plante une graine sur chacune de ces maps : [-63,-52], [-66,-47], [-70,-48], [-70,-56], [-66,-58].",
   "Sur l'une de ces maps, le rocher déclenche un combat contre 2 Fricochères, 2 Sanglaciers et 1 Ecumouth.",
   "Plante aussi en [-64,-62] et [-61,-63]. En [-61,-63], le rocher déclenche un combat contre 5 Ecumouths.",
   "Plante aussi en [-60,-62], [-57,-63] et [-58,-55]. En [-58,-55], le rocher déclenche un combat contre 5 Kaniglous.",
   "Plante enfin en [-58,-52] : le rocher déclenche un combat contre 4 Smilomouths et 1 Kaniglou.",
   "Retourne voir Panoramist en [-63,-51] pour terminer la quête.",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "une-blague-vaseuse": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Bricole Girl](/dofus/quetes/bricole-girl) (non obligatoire au lancement)"
  ],
  "launch": "Larry Tutthe — Frigost, Larmes d'Ouronigride [-65,-86]",
  "reward": "2 282 028 XP ; 28 780 kamas ; 3 x Kama de glace ; 5 x Pierre de Fumrirolle",
  "plan": "1 combat (réalisable en groupe) à l'arrivée avec Gaston, plus des combats aléatoires en inspectant les extracteurs.",
  "important": "En inspectant les extracteurs, tu peux être agressé par un groupe de monstres de la zone de façon aléatoire.",
  "steps": [
   "Parle à Larry Tutthe en [-65,-86] : il te demande d'aller voir Lucette Brifian pour obtenir un nouvel assistant.",
   "Va voir Lucette Brifian en [-77,-42] : elle n'a personne et te renvoie vers Valy Domidat.",
   "Va voir Valy en [-75,-38] : elle te conseille de chercher Laurent Gebleuh à la taverne.",
   "Monte à l'étage de la Taverne d'Argent en [-77,-44] : Laurent refuse et t'envoie vers Gaston, un ancien ouvrier.",
   "Va voir Gaston en [-67,-59] et annonce-lui qu'il est muté aux Larmes d'Ouronigride : il te suit.",
   "Amène Gaston en [-65,-86] : un groupe de 3 monstres des Larmes d'Ouronigride t'agresse. Vaincs-le.",
   "Présente Gaston à Larry Tutthe, qui te demande de vérifier les 4 autres extracteurs avec lui.",
   "Inspecte les extracteurs en [-69,-86], [-69,-84], [-72,-84] et [-71,-86].",
   "Retourne voir Larry en [-65,-86] : un extracteur est endommagé. Gaston le surveille, et toi tu dois trouver une caisse d'outils.",
   "Va à l'atelier des bricoleurs en [-75,-38] et demande à Valy une caisse de matériel.",
   "Apporte la caisse à Larry Tutthe en [-65,-86] pour terminer la quête.",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "un-volcan-seteint": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Ogivol Victor — Frigost, Larmes d'Ouronigride [-71,-87]",
  "reward": "4 564 056 XP ; 57 560 kamas ; 2 x Kama de glace",
  "plan": "À ramener à Kimiya : 10 x Bave du Kaskargo, 1 x Pistil du Tynril, 5 x Oeuf de Crapeur. Trajets jusqu'à la Plage de corail.",
  "important": "Les prélèvements d'eau s'obtiennent simplement en visitant chaque map, sans cliquer sur les bassins. Prépare les ressources avant d'aller voir Kimiya pour éviter un aller-retour.",
  "steps": [
   "Parle à Ogivol Victor en [-71,-87] : il veut des prélèvements d'eau à apporter à l'entrepôt d'Ernest Laye.",
   "Visite 6 maps pour effectuer les prélèvements (sans cliquer sur les bassins) : [-68,-86], [-66,-85], [-70,-84], [-72,-85], [-72,-84], [-73,-84].",
   "Retourne voir Ogivol Victor en [-71,-87] : montre-lui les prélèvements et mentionne la créature d'eau étrange.",
   "Va à l'épicerie de la bourgade en [-77,-45] et parle à Ernest Laye pour savoir où déposer les prélèvements.",
   "Va à l'atelier des alchimistes voir Eric Azaraille en [-81,-44] : il te conseille un autre alchimiste.",
   "Va voir Otomaï en [-55,15] : trop occupé, il t'envoie vers son assistant au laboratoire de la plage de corail.",
   "Va voir Kimiya en [-49,9] (zaap [-46,18]) : il accepte d'aider mais veut des ressources.",
   "Rapporte-lui 10 x Bave du Kaskargo, 1 x Pistil du Tynril et 5 x Oeuf de Crapeur.",
   "Kimiya relance la croissance de la créature : ramène-la aux Larmes d'Ouronigride en [-73,-84].",
   "Clique sur le bassin : Oynop apparaît et t'explique qu'un démon l'avait laissée là au stade de larve.",
   "Cette quête débloque : [Art nacre](/dofus/quetes/art-nacre).",
   "Cette quête compte pour le succès : [Problèmes et solutions](/dofus/succes/problemes-et-solutions)."
  ]
 },
 "la-terre-banquise": {
  "level": "Niveau minimum : 50",
  "prerequisites": [
   "Niveau minimum : 50"
  ],
  "launch": "Capitaine Ardier — Baie de Cania [-34,-16]",
  "reward": "1 x Le Guide du Broutard - Visiter Frigost",
  "plan": "Aucun combat ni objet à prévoir : il suffit de parler au Capitaine Ardier pendant la traversée.",
  "important": "Cette quête t'emmène sur l'île de Frigost à bord du navire du Capitaine Ardier.",
  "steps": [
   "Va dans la Baie de Cania en [-34,-16] et parle au Capitaine Ardier.",
   "Continue de lui parler tout au long du voyage en navire jusqu'à Frigost pour terminer la quête.",
   "Cette quête débloque : [La maire de glace](/dofus/quetes/la-maire-de-glace).",
   "Cette quête compte pour le succès : [Fri carré](/dofus/succes/fri-carre)."
  ]
 },
 "la-maire-de-glace": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Quête : [La terre banquise](/dofus/quetes/la-terre-banquise)"
  ],
  "launch": "Mousse Haka — Port de givre [-81,-37]",
  "reward": "307 125 XP",
  "plan": "Aucun combat ni objet à prévoir.",
  "important": "Terminer cette quête débloque deux quêtes à la fois.",
  "steps": [
   "Parle à Mousse Haka en [-81,-37] : il te demande d'aller voir la mairesse de Frigost.",
   "Va à l'étage de l'hôtel de ville en [-77,-42] et parle à la mairesse pour terminer la quête.",
   "Cette quête débloque : [Full contact](/dofus/quetes/full-contact) · [Bienvenue à Frigost](/dofus/quetes/bienvenue-a-frigost).",
   "Cette quête compte pour le succès : [Fri carré](/dofus/succes/fri-carre)."
  ]
 },
 "full-contact": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Quête : [La maire de glace](/dofus/quetes/la-maire-de-glace)"
  ],
  "launch": "Maire Cantille — La bourgade [-77,-42]",
  "reward": "1 228 500 XP ; 14 376 kamas",
  "plan": "Aucun combat : rencontrer une vingtaine d'habitants de la bourgade.",
  "important": "L'ordre des rencontres suit le trajet le plus pratique à travers la bourgade ; tout se fait en parlant aux PNJ.",
  "steps": [
   "Parle à la Maire Cantille en [-77,-42] : elle veut que tu rencontres la plupart des habitants.",
   "Descends au rez-de-chaussée et parle à Lucette Brifian.",
   "Va à la milice en [-76,-42] : parle à Bonnie Barrow, puis à Clyde Parker.",
   "Va voir le Chef Rhonté en [-76,-33].",
   "Va à la taverne en [-77,-38] : parle à Jean-Pierre Kofkof.",
   "Va voir Annette Daimpeau en [-72,-40].",
   "Va à la bibliothèque en [-79,-42] : parle à Hyppolite Tairmy.",
   "Va à la Tour des archives en [-78,-43] : parle à Hugo Frais.",
   "Va à la Taverne en [-77,-44] : parle à Walter Aygo, puis à Germain Danlsak dans la cave, puis à Laurent Gebleuh et Paul Igam à l'étage.",
   "Va à l'entrée de la bourgade en [-76,-46] : parle à Casper Kolateur.",
   "Va chez le docteur Albert Paisse en [-80,-45].",
   "Va voir l'éleveuse de chiens Diana Jaune en [-81,-46].",
   "Va chez le fabricant de skis Justin Dwa en [-82,-46].",
   "À l'atelier des alchimistes en [-81,-44], parle à Eric Azaraille.",
   "À l'atelier des pêcheurs en [-82,-42], parle à Clarisse Tosha.",
   "À la taverne en [-81,-41], parle à Quentin Flush et Firmin Tassion.",
   "Descends en [-81,-39] et parle à Abdoul Heure.",
   "Va voir le Capitaine Gneux dans son phare en [-85,-36].",
   "Retourne voir la Maire Cantile en [-77,-42] pour terminer la quête.",
   "Cette quête compte pour le succès : [Fri carré](/dofus/succes/fri-carre)."
  ]
 },
 "souvenir-souvenir": {
  "level": "Niveau recommandé : 110",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Double-clic sur la Vieille peluche Féca (drop) — Frigost",
  "reward": "32 463 XP ; 357 kamas ; 1 x Fragment de Kama",
  "plan": "Combats contre les Boufmouths des Champs de glace pour obtenir la Vieille peluche Féca (drop de base de 1 %).",
  "important": "La Vieille peluche Féca tombe à seulement 1 % sur les monstres de type Boufmouth des Champs de glace de Frigost.",
  "steps": [
   "Obtiens une Vieille peluche Féca : elle tombe à 1 % de base sur les Boufmouths des Champs de glace de l'île de Frigost.",
   "Double-clique sur la peluche pour lancer la quête.",
   "Va en [-74,-39] et parle à Dazed, la propriétaire, pour lui rendre sa peluche et terminer la quête.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "bricoleur-de-genie": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête journalière."
  ],
  "launch": "Double-clic sur la Gomme à mâcher (objet obtenu en drop) — forêt des pins perdus",
  "reward": "32 364 XP ; 419 Kamas ; 1 x Fragment de Kama",
  "plan": "Combats contre des monstres de la forêt des pins perdus pour obtenir la Gomme à mâcher (drop à 1 %).",
  "important": "La quête ne démarre que si tu as obtenu la Gomme à mâcher, qui tombe à 1 % sur les monstres de la forêt des pins perdus.",
  "steps": [
   "Vaincs des monstres de la forêt des pins perdus (Île de Frigost) jusqu'à obtenir une Gomme à mâcher (drop de base : 1 %).",
   "Double-clique sur la Gomme à mâcher pour lancer la quête.",
   "Rends-toi chez Mac Givré en [-60,-57] (zaap [-78,-41]).",
   "Donne-lui la Gomme à mâcher : il t'explique que ces gommes ont des usages variés.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "un-gros-cube-un-pti-cube": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Quête : [Pêche en eaux gelées](/dofus/quetes/peche-en-eaux-gelees) (pour pouvoir obtenir la Plume Vibrante de mansot)",
   "Quête journalière."
  ],
  "launch": "Double-clic sur la Plume Vibrante de mansot (objet obtenu en drop) — Lac gelé",
  "reward": "255 937 XP ; 2 995 Kamas ; 1 x Apéwicube",
  "plan": "Combats contre des mansots du Lac gelé pour obtenir 1 x Plume Vibrante de mansot (drop à 0,24 %, 1,2 % sur le Mansot Royal).",
  "important": "Les Apéwicubes s'obtiennent aussi en cliquant sur les blocs de glace des salles des donjons Mansot Royal et Tengu Givrefoux.",
  "steps": [
   "Combats des créatures de type mansot dans la zone du Lac gelé jusqu'à obtenir 1 x Plume Vibrante de mansot (0,24 % de drop, 1,2 % sur le Mansot Royal).",
   "Clique sur la plume dans l'onglet « Objets utilisables » de ton inventaire pour lancer la quête.",
   "Va voir Kyrie Lawache à l'entrée du donjon Mansot en [-64,-55] (zaap [-78,-41]).",
   "Demande-lui à quoi sert la plume.",
   "Accepte son échange : plume contre Apéwicube.",
   "Double-clique sur l'Apéwicube pour obtenir une ressource. Tu peux y trouver des objets peu utiles et des fragments élémentaires (Premier à Quatrième Fragment d'Eau, d'Air, de Feu et de Terre) servant à fabriquer une amulette élémentaire dans une autre quête.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "bijoux-de-famille": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Double-clic sur le Coffre familial (objet obtenu en drop) — berceau d'Alma",
  "reward": "553 875 XP ; 6 370 Kamas ; 1 x Kama de glace",
  "plan": "Combats contre des monstres du berceau d'Alma pour obtenir le Coffre familial (drop à 1 %).",
  "important": "Le coffre ne se trouve qu'en drop sur les monstres du berceau d'Alma.",
  "steps": [
   "Vaincs des monstres du berceau d'Alma (Île de Frigost) jusqu'à obtenir un Coffre familial (drop de base : 1 %).",
   "Double-clique sur le coffre pour lancer la quête.",
   "Rends-toi en [-76,-33] pour retrouver son propriétaire.",
   "Parle au Chef Rhonté pour lui rendre ses bijoux de famille.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "obscurantisme": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête journalière."
  ],
  "launch": "Double-clic sur le Livre scellé (objet obtenu en drop) — crevasse Perge / village enseveli",
  "reward": "2 x Fragment de Kama",
  "plan": "Combats contre des monstres de la crevasse Perge et du village enseveli pour obtenir le Livre scellé (drop à 1 %).",
  "important": "Hugo Frais te demande de lui rapporter d'autres livres scellés si tu en retrouves.",
  "steps": [
   "Vaincs des monstres de la crevasse Perge ou du village enseveli jusqu'à obtenir un Livre scellé (drop de base : 1 %).",
   "Double-clique sur le livre pour lancer la quête.",
   "Apporte-le à un spécialiste en [-78,-43].",
   "Montre le Livre scellé à Hugo Frais.",
   "Écoute ses explications : Cantille veut punir le Comte afin d'obtenir la clémence de Djaul et libérer l'île de la malédiction.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "monstre-aux-plantes": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Double-clic sur la Clef végétale pétrifiée (objet obtenu en drop) — forêt pétrifiée",
  "reward": "60 934 XP ; 899 Kamas ; 3 x Fragment de Kama ; 1 x Racine de synthèse",
  "plan": "Obtenir la Clef végétale pétrifiée (1 % sur les monstres de la forêt pétrifiée et sur le Korriandre), puis 1 combat contre Kordis (jusqu'à 8 joueurs).",
  "important": "Kordis est invulnérable dès le début : il faut le pousser sur le seul glyphe noir de rayon 2 (Glyphe de Lumière Blanche de Kordis) pour le rendre vulnérable 2 tours, et le tuer pendant ce laps de temps.",
  "steps": [
   "Obtiens une Clef végétale pétrifiée (drop de base 1 % sur les monstres de la forêt pétrifiée et sur le Korriandre).",
   "Double-clique sur la clef pour lancer la quête.",
   "Va en [-74,-67], dans la forêt pétrifiée : un passage secret mène à une autre map (accessible même sans la clef).",
   "Affronte Kordis sur cette map. Le combat se fait jusqu'à 8 joueurs, avec ou sans la quête, même pour ceux qui l'ont déjà terminée.",
   "Dès le début, Kordis se lance Lumière Noire : invulnérable et pesanteur infinie.",
   "Ses Rayonnements s'enchaînent : Alpha (air, 500, silence 2 tours), Bêta (eau, affaiblissement), Delta, Gamma, puis Oméga (800 neutre sur tous les ennemis, retire l'invulnérabilité 2 tours). Chacun se lance 2 tours après le précédent.",
   "Il pose des glyphes de rayon 3 (Aquaglyphe, Eoglyphe, Pyroglyphe, Geoglyphe, Anaglyphe, Glyphe d'Audace) qui durent 2 tours et font de gros dégâts.",
   "Invoque dès le premier tour : Kordis tue une invocation avec Carnivore (portée 6 max), ce qui le rend Glyphangueur 4 tours. Ce sort se relance tous les 20 tours.",
   "À la fin de cet état, il pose le Glyphe de Lumière Blanche de Kordis (noir, rayon 2, -15 % de résistance). Ne le confonds pas avec l'Anaglyphe, le glyphe blanc.",
   "Pousse Kordis sur ce glyphe noir pour le rendre vulnérable 2 tours et tue-le pendant ce temps.",
   "Si tu rates, Carnivore le soigne d'environ 10 000 PV puis 5 000 PV au tour suivant : il faudra attendre 20 tours pour recommencer.",
   "Autres sorts : Ronce Perfide (300 neutre et poison), Vigne Apaisante (le rend vulnérable 2 tours), Spores Affaiblissants (repousse de 3 cases, -50 % de résistance), Vigne Insolente (1000 dégâts aléatoires à grande distance).",
   "Après la victoire, tu obtiens le livre « En quête d'immortalité » et la quête se termine.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "la-transe-du-crystal": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Double-clic sur le Crystal de résonance (objet obtenu en drop) — crocs de verre",
  "reward": "63 174 XP ; 997 Kamas ; 4 x Fragment de Kama",
  "plan": "Combats contre des monstres des crocs de verre pour obtenir le Crystal de résonance (drop à 1 %), puis visite de 3 maps dans l'ordre. Le village enseveli doit être libéré.",
  "important": "Les 3 maps doivent impérativement être visitées dans l'ordre indiqué, et le village enseveli doit être libéré pour parler à Asselo.",
  "steps": [
   "Vaincs des monstres des crocs de verre (Île de Frigost) jusqu'à obtenir un Crystal de résonance (drop de base : 1 %).",
   "Double-clique sur le crystal pour lancer la quête.",
   "Visite 3 maps dans cet ordre : [-66,-68], [-61,-67], puis [-61,-68].",
   "Sur chacune, clique sur les cristaux entourés.",
   "Va en [-76,-71] pour te renseigner sur la résonance des cristaux.",
   "Parle à l'eniripsa Asselo (le village enseveli doit être libéré).",
   "Donne-lui le Crystal de résonance et explique qu'il a vibré près des cristaux des crocs de verre.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "art-nacre": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Un volcan s'éteint](/dofus/quetes/un-volcan-seteint)"
  ],
  "launch": "Double-clic sur la Broche en nacre (objet obtenu en drop) — larmes d'Ouronigride",
  "reward": "57 050 XP ; 719 Kamas",
  "plan": "Combats contre des monstres des larmes d'Ouronigride pour obtenir la Broche en nacre (drop à 1 %).",
  "important": "La broche se trouve uniquement en drop sur les monstres des larmes d'Ouronigride.",
  "steps": [
   "Vaincs des monstres des larmes d'Ouronigride (Île de Frigost) jusqu'à obtenir une Broche en nacre (drop de base : 1 %).",
   "Double-clique sur la broche pour lancer la quête.",
   "Rends-toi en [-73,-84].",
   "Parle à la sirène Oynop et offre-lui la Broche en nacre.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "glourmandise": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête journalière."
  ],
  "launch": "Double-clic sur l'Oeuf de larve (objet obtenu en drop) — Mont Torrideau / ruche des gloursons",
  "reward": "50 538 XP ; 997 Kamas ; 2 x Fragment de Kama",
  "plan": "Combats contre des monstres du Mont Torrideau et de la ruche des gloursons pour obtenir l'Oeuf de larve (drop à 1 %).",
  "important": "Dans la ruche, prends à gauche avant de descendre le dernier trou menant au donjon, puis descends.",
  "steps": [
   "Vaincs des monstres du Mont Torrideau ou de la ruche des gloursons jusqu'à obtenir un Oeuf de larve (drop de base : 1 %).",
   "Double-clique sur l'oeuf pour lancer la quête.",
   "Rends-toi en [-63,-75].",
   "Descends au fond de la ruche des gloursons, vers le donjon (chemin du donjon Glourséleste). Avant le dernier trou vers le donjon, prends à gauche puis descends.",
   "Clique sur le panneau pour nourrir le tout-puissant Serlecc.",
   "Parle à Willy La Bille pour utiliser le boyau.",
   "Tu arrives dans la forêt des pins perdus : clique sur les résidus gastriques du Serlecc.",
   "Cette quête compte pour le succès : [Objets trouvés](/dofus/succes/objets-trouves)."
  ]
 },
 "antiroyaliste": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Truffo — champs de glace [-84,-49]",
  "reward": "3 883 723 XP ; 20 136 kamas",
  "plan": "1 donjon : Serre du Royalmouth (clef ou trousseau de clefs).",
  "important": "Il suffit de vaincre le Royalmouth : tu obtiens alors une Moumoute du Royalmouth dans ton inventaire de quête.",
  "steps": [
   "Parle à Truffo en [-84,-49] et donne-lui la clef de la Serre du Royalmouth, ou utilise le trousseau de clefs.",
   "Entre dans le donjon de la Serre du Royalmouth.",
   "Vaincs le Royalmouth lors du combat final.",
   "Récupère la Moumoute du Royalmouth, déposée dans ton inventaire de quête.",
   "Sors du donjon en parlant à Truffo.",
   "Cette quête débloque : [Les joyeux de la couronne](/dofus/quetes/les-joyeux-de-la-couronne).",
   "Cette quête compte pour le succès : [Halte au péage](/dofus/succes/halte-au-peage)."
  ]
 },
 "les-joyeux-de-la-couronne": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Lac gelé [-64,-55] (zaap [-78,-41])",
  "reward": "5 174 164 XP ; 26 856 kamas",
  "plan": "1 donjon : Excavation du Mansot Royal (clef ou trousseau de clefs).",
  "important": "Si tu as déjà fait le premier donjon de Frigost (Royalmouth), cette quête débloque l'accès au Berceau d'Alma.",
  "steps": [
   "Va au Lac gelé en [-64,-55] (zaap [-78,-41]).",
   "Parle à Waldos FieldChester Potcobble pour entrer dans le repaire du Mansot Royal.",
   "Donne-lui la clef ou le trousseau de clefs.",
   "Vaincs le Mansot Royal dans l'Excavation du Mansot Royal.",
   "Récupère le Poisskaille royal, déposé dans ton inventaire de quête.",
   "Reparle à Waldos pour quitter le donjon.",
   "Si tu as terminé le donjon du Royalmouth, tu accèdes au Berceau d'Alma par le transporteur frigostien ou par une grotte en [-58,-69].",
   "Cette quête débloque : [Fais dodo, t'auras du gâteau](/dofus/quetes/fais-dodo-tauras-du-gateau).",
   "Cette quête compte pour le succès : [Halte au péage](/dofus/succes/halte-au-peage)."
  ]
 },
 "fais-dodo-tauras-du-gateau": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Quête : [Antiroyaliste](/dofus/quetes/antiroyaliste)",
   "Quête : [Les joyeux de la couronne](/dofus/quetes/les-joyeux-de-la-couronne)"
  ],
  "launch": "Fantômahawk — berceau d'Alma [-60,-84] (zaap [-78,-41])",
  "reward": "5 317 200 XP ; 30 576 kamas",
  "plan": "1 donjon : Épave du Grolandais violent (clef ou trousseau de clefs).",
  "important": "La fin de la quête ouvre l'accès à la zone des larmes d'Ouronigride.",
  "steps": [
   "Va au berceau d'Alma en [-60,-84] (zaap [-78,-41]).",
   "Parle à Fantômahawk et utilise ta clef ou ton trousseau de clefs pour entrer dans le donjon de Ben le Ripate.",
   "Vaincs Ben le Ripate dans l'Épave du Grolandais violent.",
   "Récupère la Prothèse de Ben le Ripate, déposée dans ton inventaire de quête.",
   "Reparle à Fantômahawk et choisis ta destination de sortie.",
   "Tu obtiens l'accès à la zone des larmes d'Ouronigride.",
   "Cette quête débloque : [Lavomatique](/dofus/quetes/lavomatique).",
   "Cette quête compte pour le succès : [Halte au péage](/dofus/succes/halte-au-peage)."
  ]
 },
 "lavomatique": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Fais dodo, t'auras du gâteau](/dofus/quetes/fais-dodo-tauras-du-gateau)"
  ],
  "launch": "Lave Azza — larmes d'Ouronigride [-71,-83]",
  "reward": "5 476 867 XP ; 34 536 kamas",
  "plan": "1 donjon : Hypogée de l'Obsidiantre (clef ou trousseau de clefs).",
  "important": "La quête ouvre l'accès à la crevasse Perge.",
  "steps": [
   "Va aux larmes d'Ouronigride en [-71,-83].",
   "Parle à Lave Azza et utilise ta clef ou ton trousseau de clefs pour entrer dans l'Hypogée de l'Obsidiantre.",
   "Vaincs l'Obsidiantre.",
   "Récupère le Crâne enfoncé, déposé dans ton inventaire de quête.",
   "Parle à Lave Azza pour accéder à la crevasse Perge.",
   "Cette quête débloque : [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave).",
   "Cette quête compte pour le succès : [Halte au péage](/dofus/succes/halte-au-peage)."
  ]
 },
 "cest-frais-mais-cest-pas-grave": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [Lavomatique](/dofus/quetes/lavomatique)"
  ],
  "launch": "Givrihaltès — cavernes Givrefoux [-76,-75]",
  "reward": "5 654 073 XP ; 38 736 kamas",
  "plan": "1 donjon : Tanière Givrefoux (clef ou trousseau de clefs).",
  "important": "Après le combat, un trou dans la salle sert de sortie ; la grotte mène ensuite à la forêt pétrifiée et au village enseveli, où tu peux mémoriser un zaap.",
  "steps": [
   "Va aux cavernes Givrefoux en [-76,-75].",
   "Parle à Givrihaltès et donne-lui ta clef ou ton trousseau de clefs pour accéder au donjon Givrefoux.",
   "Vaincs le Tengu Givrefoux dans la Tanière Givrefoux.",
   "Clique sur l'un des trous de la salle pour sortir.",
   "Continue dans la grotte pour découvrir la forêt pétrifiée et le village enseveli, où tu peux mémoriser un nouveau zaap.",
   "Cette quête débloque : [Sans ma barbe, quelle barbe](/dofus/quetes/sans-ma-barbe-quelle-barbe).",
   "Cette quête compte pour le succès : [Halte au péage](/dofus/succes/halte-au-peage)."
  ]
 },
 "sans-ma-barbe-quelle-barbe": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave)"
  ],
  "launch": "Sylvie Barbe — forêt pétrifiée [-73,-69]",
  "reward": "5 849 726 XP ; 43 176 kamas",
  "plan": "1 donjon : Antre du Korriandre (clef ou trousseau de clefs).",
  "important": "La quête débloque l'accès aux crocs de verre via le transporteur frigostien.",
  "steps": [
   "Va dans la forêt pétrifiée en [-73,-69].",
   "Parle à Sylvie Barbe et donne-lui la clef du donjon ou le trousseau de clefs pour entrer dans l'Antre du Korriandre.",
   "Vaincs le Korriandre.",
   "Ressors du donjon en reparlant à Sylvie Barbe.",
   "Tu débloques l'accès aux crocs de verre (via le transporteur frigostien).",
   "Cette quête débloque : [Là-haut sur la montagne](/dofus/quetes/la-haut-sur-la-montagne).",
   "Cette quête compte pour le succès : [Halte au péage](/dofus/succes/halte-au-peage)."
  ]
 },
 "la-haut-sur-la-montagne": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Sans ma barbe,quelle barbe](/dofus/quetes/sans-ma-barbe-quelle-barbe)"
  ],
  "launch": "Professeur Xa — crocs de verre [-61,-69]",
  "reward": "6 064 732 XP ; 47 856 kamas",
  "plan": "1 donjon : Cavernes du Kolosso (clef ou trousseau de clefs).",
  "important": "À la sortie du donjon, tu es amené automatiquement au Mont Torrideau.",
  "steps": [
   "Va aux crocs de verre en [-61,-69].",
   "Parle au Professeur Xa et utilise la clef du donjon ou le trousseau de clefs pour entrer dans les cavernes du Kolosso.",
   "Vaincs le Kolosso.",
   "Sors du donjon : tu arrives automatiquement au Mont Torrideau.",
   "Cette quête débloque : [Le pic qui glace](/dofus/quetes/le-pic-qui-glace).",
   "Cette quête compte pour le succès : [Halte au péage](/dofus/succes/halte-au-peage)."
  ]
 },
 "le-pic-qui-glace": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Là-haut sur la montagne](/dofus/quetes/la-haut-sur-la-montagne)"
  ],
  "launch": "Willy La Bille — Mont Torrideau [-63,-75]",
  "reward": "6 064 732 XP ; 47 856 kamas",
  "plan": "1 donjon : Antichambre des Gloursons (clef ou trousseau de clefs).",
  "important": "La quête débloque l'accès à Frigost 3.",
  "steps": [
   "Va au Mont Torrideau en [-63,-75].",
   "Parle à Willy La Bille (accès par le chemin vers le Glourséleste) et utilise ta clef ou ton trousseau de clefs pour entrer dans le donjon du Glourséleste.",
   "Vaincs le Glourséleste dans l'Antichambre des Gloursons.",
   "À la fin du donjon, parle à Willy La Bille pour sortir.",
   "Tu débloques l'accès à Frigost 3.",
   "Cette quête compte pour le succès : [Halte au péage](/dofus/succes/halte-au-peage)."
  ]
 },
 "blessure-de-chasse": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100"
  ],
  "launch": "Chasseur blessé — position variable selon le jour : lundi [-68,-46] ; mardi [-70,-48] ; mercredi [-58,-53] ; jeudi [-65,-48] ; vendredi [-58,-57] ; samedi [-61,-52] ; dimanche [-62,-49] (zaap [-78,-41] sauf lundi)",
  "reward": "404 554 XP ; 4 195 kamas ; 1 x Kama de glace",
  "plan": "Aucun combat : escorter le Chasseur blessé jusqu'au médecin.",
  "important": "Le chasseur est soigné au bout de 13 heures ; la quête suivante, [Chasse dangereuse](/dofus/quetes/chasse-dangereuse), se débloque alors.",
  "steps": [
   "Trouve le Chasseur blessé à sa position du jour : lundi [-68,-46] ; mardi [-70,-48] ; mercredi [-58,-53] ; jeudi [-65,-48] ; vendredi [-58,-57] ; samedi [-61,-52] ; dimanche [-62,-49].",
   "Parle-lui : attaqué par deux kaniglous pendant qu'il chassait un écumouth, il te demande de le conduire au docteur de la bourgade, Albert Paisse.",
   "Il te suit en personnage suiveur.",
   "Va en [-80,-45] et entre dans la maison du médecin de Frigost.",
   "Parle à Albert Paisse et choisis « Aider le chasseur blessé à s'asseoir ».",
   "La quête se termine ; le chasseur attend d'être soigné dans un coin de la maison, puis repart chasser au bout de 13 heures.",
   "Cette quête débloque : [Chasse dangereuse](/dofus/quetes/chasse-dangereuse).",
   "Cette quête compte pour le succès : [L'heure, c'est l'heure](/dofus/succes/lheure-cest-lheure)."
  ]
 },
 "chasse-dangereuse": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Quête : [Blessure de chasse](/dofus/quetes/blessure-de-chasse)"
  ],
  "launch": "Chasseur blessé — position variable selon le jour : lundi [-65,-63] ; mardi [-61,-62] ; mercredi [-64,-58] ; jeudi [-69,-60] ; vendredi [-71,-53] ; samedi [-70,-57] ; dimanche [-74,-54] (zaap [-78,-41])",
  "reward": "404 554 XP ; 4 195 kamas ; 1 x Kama de glace",
  "plan": "Aucun combat : escorter à nouveau le Chasseur blessé jusqu'au médecin.",
  "important": "La quête ne se lance que 13 heures minimum après la fin de [Blessure de chasse](/dofus/quetes/blessure-de-chasse).",
  "steps": [
   "Attends au moins 13 heures après la fin de la quête précédente.",
   "Trouve le Chasseur blessé à sa position du jour : lundi [-65,-63] ; mardi [-61,-62] ; mercredi [-64,-58] ; jeudi [-69,-60] ; vendredi [-71,-53] ; samedi [-70,-57] ; dimanche [-74,-54].",
   "Parle-lui : en chassant le sanglacier, il a été frappé et dépouillé par des brigands. Il te demande de l'aider à rejoindre le médecin.",
   "Il te suit en personnage suiveur.",
   "Va en [-80,-45] et parle à Albert Paisse, puis choisis « Aider le chasseur blessé à s'asseoir ».",
   "La quête se termine ; le chasseur patiente dans un coin de la maison, puis repart chasser au bout de 13 heures.",
   "Cette quête débloque : [Rentrer brocouille](/dofus/quetes/rentrer-brocouille).",
   "Cette quête compte pour le succès : [L'heure, c'est l'heure](/dofus/succes/lheure-cest-lheure)."
  ]
 },
 "rentrer-brocouille": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Quête : [Chasse dangereuse](/dofus/quetes/chasse-dangereuse)"
  ],
  "launch": "Chasseur blessé — position variable selon le jour : lundi [-56,-66] ; mardi [-53,-63] ; mercredi [-57,-69] ; jeudi [-60,-65] ; vendredi [-53,-67] ; samedi [-58,-60] ; dimanche [-54,-60] (zaap [-78,-41])",
  "reward": "404 554 XP ; 4 195 kamas ; 1 x Kama de glace",
  "plan": "Aucun combat : escorter une dernière fois le Chasseur blessé jusqu'au médecin.",
  "important": "La quête ne se lance que 13 heures minimum après la fin de [Chasse dangereuse](/dofus/quetes/chasse-dangereuse).",
  "steps": [
   "Attends au moins 13 heures après la fin de la deuxième quête du chasseur.",
   "Trouve le Chasseur blessé à sa position du jour : lundi [-56,-66] ; mardi [-53,-63] ; mercredi [-57,-69] ; jeudi [-60,-65] ; vendredi [-53,-67] ; samedi [-58,-60] ; dimanche [-54,-60].",
   "Parle-lui : en chassant un fricochère, il a tiré sur son chienchien sans réfléchir, puis un rocher détaché d'une paroi l'a blessé à la jambe.",
   "Il te suit en personnage suiveur.",
   "Va en [-80,-45] et confie-le à Albert Paisse avec « Aider le chasseur blessé à s'asseoir ». Le médecin compte le raisonner.",
   "La quête se termine ; le chasseur attend d'être soigné dans un coin de la maison.",
   "Cette quête compte pour le succès : [L'heure, c'est l'heure](/dofus/succes/lheure-cest-lheure)."
  ]
 },
 "labominable-yechti": {
  "level": "Niveau minimum : 150",
  "prerequisites": [
   "Niveau minimum : 150",
   "Quête : [Fais dodo, t'auras du gâteau](/dofus/quetes/fais-dodo-tauras-du-gateau)"
  ],
  "launch": "Chef des chasseurs de YeCh'Ti — crevasse Perge [-80,-81]",
  "reward": "4 711 728 XP ; 64 560 kamas ; 3 x Kama de glace ; 2 x Viande Maigre",
  "plan": "Combats contre des Givrefoux (crevasse Perge ou donjon de la zone) pour récolter 5 x Fourrure intacte de Givrefoux (drop à 3 %).",
  "important": "Les fourrures sont des objets de quête qui tombent à 3 % sur les monstres de type Givrefoux.",
  "steps": [
   "Va en [-80,-81], dans la crevasse Perge, et parle au Chef des chasseurs de YeCh'Ti.",
   "Il veut neutraliser le YeCh'Ti, qui ravage les troupeaux de boufmouths de Frigost, et a besoin de fourrures de givrefoux pour masquer son odeur.",
   "Récupère 5 x Fourrure intacte de Givrefoux (3 % de drop sur les monstres de type Givrefoux de la crevasse Perge ou du donjon de la zone).",
   "Retourne en [-80,-81] et confie les 5 fourrures au Chef des chasseurs.",
   "Il te parle du village enseveli, dont la maire Cantile interdit tout contact avec les habitants, et ne la préviendra pas si tu y vas.",
   "Cette quête compte pour le succès : [L'heure, c'est l'heure](/dofus/succes/lheure-cest-lheure)."
  ]
 },
 "bonmonstres-de-neige": {
  "level": "Niveau minimum : 150",
  "prerequisites": [
   "Niveau minimum : 150",
   "Quête : [Fais dodo, t'auras du gâteau](/dofus/quetes/fais-dodo-tauras-du-gateau)"
  ],
  "launch": "Nico — crevasse Perge [-76,-79]",
  "reward": "1 177 932 XP ; 16 140 kamas ; une récompense supplémentaire au choix du bonmonstre le plus affreux",
  "plan": "Aucun combat : inspecter 5 bonmonstres de neige en moins de 5 minutes.",
  "important": "Tu as 5 minutes pour inspecter les 5 bonmonstres ; en cas d'échec, attends 1 heure pour reparler à Nico et recommencer.",
  "steps": [
   "Parle à Nico en [-76,-79], dans la crevasse Perge : ses amis et lui ont chacun fait un bonmonstre de neige et veulent savoir lequel est le plus affreux.",
   "Inspecte les 5 bonmonstres de neige en moins de 5 minutes (environ 5 secondes par inspection).",
   "Bonmonstre de Nico : [-75,-83].",
   "Bonmonstre de Jojo Akim : [-79,-82].",
   "Bonmonstre de Klétor : [-77,-77].",
   "Bonmonstre de Joe Froid : [-79,-78].",
   "Bonmonstre de Sufur et Elcaste : [-81,-78].",
   "Retourne voir Nico en [-76,-79] et choisis le bonmonstre que tu veux, sachant que chaque choix donne une récompense différente.",
   "Nico : 4 x Kama de glace.",
   "Jojo Akim : 1 x Cadeau de Jojo Hakim (donne au hasard une âme de Royalmouth ou de Mansot Royal).",
   "Sufur : 1 x Le Saut Sifflard + 1 x Clef de l'Hypogée de l'Obsidiantre ou 1 x Clef de la Tanière Givrefoux.",
   "Elcaste : 10 x Poisskaille + 20 x Frostiz + 70 x Obsidienne + 10 x Perce-neige.",
   "Klétor : 3 x Cuir de Maho Givrefoux.",
   "Joe Froid : 40 000 kamas.",
   "Cette quête compte pour le succès : [L'heure, c'est l'heure](/dofus/succes/lheure-cest-lheure)."
  ]
 },
 "le-convoi-le-sage-aussi": {
  "level": "Niveau minimum : 150",
  "prerequisites": [
   "Niveau minimum : 150",
   "Quête : [Fais dodo, t'auras du gâteau](/dofus/quetes/fais-dodo-tauras-du-gateau)"
  ],
  "launch": "Merton Valence — crevasse Perge [-81,-75]",
  "reward": "588 966 XP ; 18 070 kamas ; 4 x Kama de glace ; en cas de victoire : 10 000 Kamas et 3 x Kama de glace supplémentaires, ainsi que des restes de Givrefoux",
  "plan": "1 combat contre des Givrefoux (réalisable en groupe).",
  "important": "Ne perds pas le combat et n'en lance aucun autre sur la map : sinon les PNJ disparaissent et tu n'as que la récompense de base.",
  "steps": [
   "Va en [-81,-75], dans la crevasse Perge, et parle à Merton Valence : son expédition revenant du village enseveli est attaquée par une horde de givrefoux.",
   "Parle au Maho Tsétougivré : la discussion ne sert à rien, il faut se battre.",
   "Remporte le combat (possible en groupe).",
   "Reparle à Merton Valence : il te remercie et te demande de ne rien dire à la maire Cantile, car ils n'ont pas le droit de contacter les habitants du village enseveli.",
   "Victoire : les PNJ survivent, tu obtiens des restes de Givrefoux et Merlan t'offre 10 000 Kamas et 3 x Kama de glace en plus.",
   "Défaite, ou autre combat lancé sur la map (monstre solo par exemple) : tous les PNJ disparaissent sauf Merlan, traumatisé, et tu ne reçois que la récompense de base.",
   "Cette quête compte pour le succès : [L'heure, c'est l'heure](/dofus/succes/lheure-cest-lheure)."
  ]
 },
 "peche-en-eaux-gelees": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Quête : [Bricole Girl](/dofus/quetes/bricole-girl) (bloque une étape)"
  ],
  "launch": "Damar — Frigost, Lac gelé [-67,-54] (zaap [-78,-41])",
  "reward": "7 943 890 XP ; 77 920 kamas ; 6 x Kama de glace ; 1 x Oreille du Fu Mansot ; 5 x Queue du Fu Mansot ; 1 x Arête géante du Shamansot ; 5 x Poil de barbe du Shamansot",
  "plan": "35 x Bois de Tremble ; 30 x Laine de Boufmouth ; 15 x Laine de Boufmouth légendaire ; 1 x Laine du Royalmouth ; 5 x Défense du Sanglacier ; 5 x Dent de Smilomouth ; 50 x Graisse de mansot (objet de quête, 50 mansots à vaincre) ; 1 donjon Excavation du Mansot Royal.",
  "important": "Toutes les ressources doivent être remises d'un seul coup à Damar, et [Bricole Girl](/dofus/quetes/bricole-girl) doit être terminée pour continuer la quête.",
  "steps": [
   "Engage la conversation avec Damar en [-67,-54] : il a besoin de ressources pour réparer ses cannes à pêche et ses foreuses et les alimenter.",
   "Récolte : 35 x Bois de Tremble, 30 x Laine de Boufmouth, 15 x Laine de Boufmouth légendaire, 1 x Laine du Royalmouth, 5 x Défense du Sanglacier, 5 x Dent de Smilomouth.",
   "Récolte aussi 50 x Graisse de mansot : objet de quête absent de l'HDV, il tombe automatiquement sur chaque type de mansot tué, soit 50 mansots à combattre.",
   "Rapporte tout à Damar en [-67,-54], en une seule fois.",
   "Il t'envoie chercher d'autres fournitures à l'atelier des bricoleurs en [-75,-38]. Il faut avoir terminé [Bricole Girl](/dofus/quetes/bricole-girl) pour poursuivre.",
   "Parle à Valy Domidat, qui refuse d'abord d'aider Damar.",
   "Retourne voir Damar en [-67,-54] et explique-lui la situation.",
   "Damar a perdu l'anneau de Valy dans le Mansot Royal et te demande de le récupérer.",
   "Va dans le donjon Mansot Royal : l'anneau tombe automatiquement au combat de la dernière salle.",
   "Rapporte l'alliance de Damar à Valy Domidat en [-75,-38].",
   "Retourne voir Damar et dis-lui que Valy veut le faire attendre à son tour pour finir la quête.",
   "Cette quête compte pour le succès : [Forage à tout va](/dofus/succes/forage-a-tout-va)."
  ]
 },
 "il-est-frais-mon-pichon": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Quête : [Mel au drame](/dofus/quetes/mel-au-drame)"
  ],
  "launch": "Mel — Frigost, Lac gelé [-64,-55] (zaap [-78,-41])",
  "reward": "1 985 972 XP ; 19 480 kamas ; 2 x Kama de glace ; 1 x Oreille du Fu Mansot",
  "plan": "1 combat (réalisable en groupe) sur le trajet vers [-64,-51] ; 3 livraisons en Mansobèse, chacune en 30 minutes maximum.",
  "important": "Chaque livraison doit être faite en 30 minutes maximum, et Bambelle ne te parle pas si [Épis d'Emi](/dofus/quetes/epis-demi) est en cours.",
  "steps": [
   "Parle à Mel pour finir la quête précédente ; celle-ci se lance automatiquement.",
   "Va voir Damar en [-67,-54] et annonce-lui qu'il n'a plus rien à craindre des mansots.",
   "Va voir Ordralfabétist en [-66,-54] : annonce-lui que le réapprovisionnement peut reprendre.",
   "Livre des Mansobèse transporteurs de poisskaille à 3 personnes, avec 30 minutes maximum pour chaque trajet.",
   "Livraison 1 : va en [-61,-58] avec un mansobèse et donne les poisskailles à Aurore Boréale.",
   "Retourne chercher un autre Mansobèse auprès d'Ordralfabétist en [-66,-54].",
   "Livraison 2 : amène le mansobèse en [-64,-51]. À ton arrivée sur la map, un groupe de monstres t'attaque : bats-le.",
   "Donne les poisskailles à Bambelle.",
   "Retourne chercher un autre Mansobèse auprès d'Ordralfabétist en [-66,-54].",
   "Livraison 3 : amène le dernier mansobèse en [-82,-42] et donne les poisskailles à Clarisse Tosha.",
   "Retourne voir Ordralfabétist en [-66,-54] pour terminer la quête.",
   "Cette quête compte pour le succès : [Forage à tout va](/dofus/succes/forage-a-tout-va)."
  ]
 },
 "bienvenue-a-frigost": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête : [La maire de glace](/dofus/quetes/la-maire-de-glace)"
  ],
  "launch": "Maire Cantille — Frigost, la Bourgade [-77,-42]",
  "reward": "3 883 723 XP ; 40 272 kamas ; 1 x Kama de glace",
  "plan": "Terminer 4 quêtes : [La terre banquise](/dofus/quetes/la-terre-banquise), [La maire de glace](/dofus/quetes/la-maire-de-glace), [Full Contact](/dofus/quetes/full-contact) et [Les monologues du vaccin](/dofus/quetes/les-monologues-du-vaccin).",
  "important": "La quête se termine uniquement une fois les 4 quêtes demandées accomplies.",
  "steps": [
   "Parle à la Maire Cantille en [-77,-42] : elle te demande d'aider les habitants de Frigost.",
   "Termine la quête [La terre banquise](/dofus/quetes/la-terre-banquise).",
   "Termine la quête [La maire de glace](/dofus/quetes/la-maire-de-glace).",
   "Termine la quête [Full Contact](/dofus/quetes/full-contact).",
   "Termine la quête [Les monologues du vaccin](/dofus/quetes/les-monologues-du-vaccin).",
   "Retourne voir la Maire Cantile en [-77,-42].",
   "Annonce-lui que tu as découvert un vaccin provisoire contre le rube.",
   "Cette quête débloque : [Ennemis d'état](/dofus/quetes/ennemis-detat).",
   "Cette quête compte pour le succès : [La maire dénie](/dofus/succes/la-maire-denie)."
  ]
 },
 "lessentiel-est-dans-lac-gele": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [Bienvenue à Frigost](/dofus/quetes/bienvenue-a-frigost)"
  ],
  "launch": "Maire Cantille — La bourgade [-77,-42]",
  "reward": "5 174 164 XP ; 53 712 kamas ; 1 Kama de glace",
  "plan": "Aucun combat propre : il faut terminer 5 quêtes de pêche autour du lac gelé, dans l'ordre.",
  "important": "Les 5 quêtes doivent être faites dans l'ordre indiqué avant de retourner voir la Maire.",
  "steps": [
   "Parle à Maire Cantille en [-77,-42] : elle te demande d'aider les pêcheurs du lac gelé.",
   "Termine [Pêche en eaux gelées](/dofus/quetes/peche-en-eaux-gelees).",
   "Termine [La Pêche à Mel](/dofus/quetes/la-peche-a-mel).",
   "Termine [Mel Odieuse](/dofus/quetes/mel-odieuse).",
   "Termine [Mel au drame](/dofus/quetes/mel-au-drame).",
   "Termine [Il est frais mon pichon](/dofus/quetes/il-est-frais-mon-pichon).",
   "Retourne voir Maire Cantille en [-77,-42] pour valider la quête.",
   "Cette quête débloque : [Les rescapés de Frigost](/dofus/quetes/les-rescapes-de-frigost).",
   "Cette quête compte pour le succès : [La maire dénie](/dofus/succes/la-maire-denie)."
  ]
 },
 "les-rescapes-de-frigost": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [L'essentiel est dans Lac Gelé](/dofus/quetes/lessentiel-est-dans-lac-gele)"
  ],
  "launch": "Maire Cantille — La bourgade [-77,-42]",
  "reward": "5 654 073 XP ; 77 472 kamas ; 2 Kama de glace",
  "plan": "Terminer 7 quêtes annexes pour retrouver les villageois disparus.",
  "important": "La quête se résume à enchaîner les 7 quêtes listées avant de retourner voir la Maire.",
  "steps": [
   "Parle à la Maire Cantille en [-77,-42] : plusieurs villageois ont disparu et elle te demande de les retrouver.",
   "Termine [Bricole Girl](/dofus/quetes/bricole-girl).",
   "Termine [Promenons-nous dans les bois](/dofus/quetes/promenons-nous-dans-les-bois).",
   "Termine [Les chasseurs](/dofus/quetes/les-chasseurs).",
   "Termine [Il préfère la mort en mer](/dofus/quetes/il-prefere-la-mort-en-mer).",
   "Termine [Chauffage à moindre frais](/dofus/quetes/chauffage-a-moindre-frais).",
   "Termine [A la recherche de Dan Lavy](/dofus/quetes/a-la-recherche-de-dan-lavy).",
   "Termine [A qui profite le boufmouth](/dofus/quetes/a-qui-profite-le-boufmouth).",
   "Retourne voir la Maire en [-77,-42] pour terminer la quête.",
   "Cette quête compte pour le succès : [La maire dénie](/dofus/succes/la-maire-denie)."
  ]
 },
 "frigost-une-ile-pas-comme-les-autres": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [L'essentiel est dans Lac Gelé](/dofus/quetes/lessentiel-est-dans-lac-gele)"
  ],
  "launch": "Lucette Brifian — La bourgade [-77,-42]",
  "reward": "1 263 486 XP ; 19 940 kamas ; 2 Kama de glace",
  "plan": "Visiter 11 maps de Frigost. Avoir terminé tous les donjons de Frigost 1 et 2 pour accéder à certaines d'entre elles.",
  "important": "Les donjons de Frigost 1 et 2 doivent être faits pour atteindre certaines maps ; les Tunnels de glace s'atteignent par les crocs de verre en [-67,-69].",
  "steps": [
   "Parle à Lucette Brifian en [-77,-42] et demande-lui un guide touristique : elle te remet une carte des maps à visiter à tes risques et périls.",
   "Visite la Serre de Frigost en [-84,-49].",
   "Visite le Transporteur Frigostien en [-68,-34].",
   "Visite la Carrière de glace en [-64,-55].",
   "Visite le Village englouti en [-61,-58].",
   "Visite les Récifs du Berceau d'Alma en [-52,-71].",
   "Visite la Grotte aquatique des larmes d'Ouronigride en [-73,-86].",
   "Visite l'Antre du YeCh'Ti en [-79,-78].",
   "Visite le Cœur de la forêt pétrifiée en [-76,-68].",
   "Visite la Machinerie des crocs de verre en [-64,-65].",
   "Visite les Tunnels de glace en [-70,-72], accessibles via les crocs de verre en [-67,-69].",
   "Visite la Rivière de glace en [-70,-75].",
   "Retourne voir Lucette Brifian en [-77,-42] : impressionnée par ton trajet jusqu'au Mont Torrideau, elle termine la quête.",
   "Cette quête compte pour le succès : [La maire dénie](/dofus/succes/la-maire-denie)."
  ]
 },
 "developpement-durable": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [L'essentiel est dans Lac Gelé](/dofus/quetes/lessentiel-est-dans-lac-gele)"
  ],
  "launch": "Lucette Brifian — La bourgade [-77,-42]",
  "reward": "6 064 732 XP ; 95 712 kamas ; 2 Kama de glace ; 10 Poiskaille en Fricassée",
  "plan": "Choisir une série de 10 quêtes : paysans ou alchimistes, et la terminer.",
  "important": "Il suffit de faire une seule des deux séries, au choix, pas les deux.",
  "steps": [
   "Parle à Lucette Brifian en [-77,-42] : elle t'explique que Frigost était une grande puissance agricole avant la glaciation et te demande d'aider ceux qui tentent de créer de nouvelles plantes et céréales.",
   "Choisis ton camp : aider les paysans ou aider les alchimistes.",
   "Série paysans : termine [En semant, se ment](/dofus/quetes/en-semant-se-ment).",
   "Termine [Pomdeupin vaut mieux que trois tu l'auras](/dofus/quetes/pomdeupin-vaut-mieux-que-trois-tu-lauras).",
   "Termine [Massacre au hakapik](/dofus/quetes/massacre-au-hakapik).",
   "Termine [Mettre son grain de sel](/dofus/quetes/mettre-son-grain-de-sel).",
   "Termine [Mauvaise graine](/dofus/quetes/mauvaise-graine).",
   "Termine [Champ Pomy](/dofus/quetes/champ-pomy).",
   "Termine [Gant graine](/dofus/quetes/gant-graine).",
   "Termine [Les graines de la discorde](/dofus/quetes/les-graines-de-la-discorde).",
   "Termine [Le champ des héros](/dofus/quetes/le-champ-des-heros).",
   "Termine [Champ borde le château](/dofus/quetes/champ-borde-le-chateau).",
   "Série alchimistes : termine [Cent vingt-trois fleurs, point comme les autres](/dofus/quetes/cent-vingt-trois-fleurs-point-comme-les-autres), [Botanique-nique-nique](/dofus/quetes/botanique-nique-nique), [A fleur de peau](/dofus/quetes/a-fleur-de-peau), [Mes lys fleurs](/dofus/quetes/mes-lys-fleurs) et [Rose à lys, Rose à lys, oh !](/dofus/quetes/rose-a-lys-rose-a-lys-oh).",
   "Poursuis avec [Fleuries mais rougissent](/dofus/quetes/fleuries-mais-rougissent), [Heureux qui, comme les lys](/dofus/quetes/heureux-qui-comme-les-lys), [Le nom de la mycose](/dofus/quetes/le-nom-de-la-mycose), [Crocs n'en bourrent](/dofus/quetes/crocs-nen-bourrent) et [Ville fleurie](/dofus/quetes/ville-fleurie).",
   "Retourne voir Lucette Brifian en [-77,-42] : elle te remercie et la quête se termine.",
   "Cette quête compte pour le succès : [La maire dénie](/dofus/succes/la-maire-denie)."
  ]
 },
 "donjons-et-trouffions": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [L'essentiel est dans Lac Gelé](/dofus/quetes/lessentiel-est-dans-lac-gele)"
  ],
  "launch": "Lucette Brifian — La bourgade [-77,-42]",
  "reward": "6 064 732 XP ; 95 712 kamas ; 3 Kama de glace ; 10 Poiskaille en Fricassée",
  "plan": "Vaincre les boss de tous les donjons de Frigost I et II : Serre du Royalmouth, Excavation du Mansot Royal, Epave du Grolandais violent, Hypogée de l'Obsidiantre, Tanière Givrefoux, Antre du Korriandre, Cavernes du Kolosso, Antichambre des Gloursons.",
  "important": "Un donjon déjà terminé au moins une fois est validé automatiquement : inutile de le refaire.",
  "steps": [
   "Parle à Lucette Brifian en [-77,-42] et demande-lui des informations sur les donjons : depuis la glaciation, des monstres ont envahi l'île.",
   "Termine la Serre du Royalmouth.",
   "Termine l'Excavation du Mansot Royal.",
   "Termine l'Epave du Grolandais violent.",
   "Termine l'Hypogée de l'Obsidiantre.",
   "Termine la Tanière Givrefoux.",
   "Termine l'Antre du Korriandre.",
   "Termine les Cavernes du Kolosso.",
   "Termine l'Antichambre des Gloursons.",
   "Retourne voir Lucette en [-77,-42] pour terminer la quête.",
   "Cette quête débloque : [Au fion du trou](/dofus/quetes/au-fion-du-trou).",
   "Cette quête compte pour le succès : [La maire dénie](/dofus/succes/la-maire-denie)."
  ]
 },
 "au-fion-du-trou": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Donjons et trouffions](/dofus/quetes/donjons-et-trouffions)"
  ],
  "launch": "Lucette Brifian — La bourgade [-77,-42]",
  "reward": "6 064 732 XP ; 95 712 kamas ; 1 Crêmatoufair ; 1 Cuir synthétique",
  "plan": "1 donjon : Mine abandonnée de Sakaï (boss Grolloum).",
  "important": "Si tu fais le Dofus des Glaces, attends la quête [La machine à démonter le temps](/dofus/quetes/la-machine-a-demonter-le-temps) qui demande aussi de vaincre Grolloum, pour ne faire le donjon qu'une fois.",
  "steps": [
   "Parle à Lucette Brifian en [-77,-42] et demande-lui s'il existe d'autres donjons : elle te charge d'inspecter la mine de Sakaï pour savoir ce que préparent les gobelins du Comte Harebourg.",
   "Vaincs Grolloum dans le donjon de la Mine abandonnée de Sakaï.",
   "Retourne voir Lucette Brifian en [-77,-42] et révèle-lui ce que tu as trouvé.",
   "Elle t'offre en remerciement la commande qu'elle avait passée à Justin Dwa : rends-toi en [-82,-46].",
   "Parle à Justin Dwa et réclame ta récompense pour terminer la quête.",
   "Cette quête compte pour le succès : [La maire dénie](/dofus/succes/la-maire-denie)."
  ]
 },
 "hotel-de-glace": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Aurore Boréale — Frigost, Lac gelé [-61,-58] (zaap [-78,-41])",
  "reward": "3 971 945 XP ; 38 960 kamas ; 10 Kama de glace ; 10 Queue du Fu Mansot ; 1 Oeuf du Mansot Royal ; 3 Plume du Mansot Royal",
  "plan": "Rapporter 4 types d'outils, 5 exemplaires de chacun (scie, plaque d'acier, masque de protection, gants de protection), à acheter en HDV ou à crafter. Ressources totales pour tout crafter : 150 Fer, 75 Etain, 50 Charbon, 50 Poil de Chachachovage, 50 Poil de barbe du Shamansot, 50 Poils de Smilomouth, 50 Manganèse, 35 Bois de Tremble, 25 Kobalte, 25 Duvet de Mamansot, 25 Laine de Boufmouth légendaire, 25 Laine de Boufmouth, 20 Plume du Timansot, 20 Cuir de Bouftonmouth, 20 Cuir du Sanglacier, 15 Bec du Timansot, 10 Plume de Gélikan, 10 Oreille de Kaniglou, 10 Aile de Mansobèse, 10 Queue d'Ecumouth, 10 Pince de Crabe Hijacob, 5 Huile de Mamansot, 5 Kriptonite, 5 Griffe de Dragoeuf Albâtre, 5 Aluminite, 5 Blague de Soufre, 5 Nacre.",
  "important": "Les outils ne sont pas des objets de quête : tu peux les acheter déjà faits en HDV et ainsi te passer des ressources.",
  "steps": [
   "Parle à Aurore Boréale en [-61,-58] (zaap [-78,-41]) : elle veut réhabiliter le village sous glace et y bâtir un hôtel de glace.",
   "Note la liste d'outils à lui rapporter : 5 scies, 5 plaques d'acier, 5 masques de protection, 5 paires de gants de protection.",
   "Option craft — Scie (forgeur d'épées niveau 100, par exemplaire) : 2 Cuir du Sanglacier, 1 Huile de Mamansot, 2 Plume de Gélikan, 1 Bec du Timansot, 1 Kriptonite, 7 Bois de Tremble, 5 Laine de Boufmouth, 1 Griffe de Dragoeuf Albâtre.",
   "Option craft — Plaque d'acier (mineur niveau 100, par exemplaire) : 5 Charbon, 25 Fer, 10 Etain, 10 Manganèse, 5 Kobalte, 1 Aluminite, 1 Blague de Soufre, 1 Nacre.",
   "Option craft — Masque de protection (tailleur niveau 100, par exemplaire) : 5 Duvet de Mamansot, 5 Laine de Boufmouth légendaire, 2 Oreille de Kaniglou, 2 Cuir du Sanglacier, 2 Bec du Timansot, 5 Charbon, 5 Fer, 5 Etain.",
   "Option craft — Gants de protection (bijoutier niveau 100, par exemplaire) : 4 Plume du Timansot, 2 Aile de Mansobèse, 10 Poil de barbe du Shamansot, 10 Poils de Smilomouth, 2 Queue d'Ecumouth, 4 Cuir de Bouftonmouth, 2 Pince de Crabe Hijacob, 10 Poil de Chachachovage.",
   "Retourne voir Aurore Boréale en [-61,-58] et remets-lui les outils pour terminer la quête.",
   "Cette quête débloque : [La fonte des glaces](/dofus/quetes/la-fonte-des-glaces).",
   "Cette quête compte pour le succès : [Les carrières de glace](/dofus/succes/les-carrieres-de-glace)."
  ]
 },
 "la-fonte-des-glaces": {
  "level": "Niveau recommandé : 130",
  "prerequisites": [
   "Quête : [Hôtel de glace](/dofus/quetes/hotel-de-glace)",
   "Quête : [Bricole Girl](/dofus/quetes/bricole-girl) (ne bloque pas le lancement mais débloque une étape de la quête)",
   "Quête : [Les monologues du vaccin](/dofus/quetes/les-monologues-du-vaccin) (ne bloque pas le lancement mais débloque une étape de la quête)"
  ],
  "launch": "Mac Givré — Frigost, Lac gelé [-60,-57] (zaap [-78,-41])",
  "reward": "3 971 945 XP ; 38 960 kamas ; 5 Kama de glace ; 1 Aile de Mansobèse",
  "plan": "Crafter 4 prototypes d'objets d'élevage (bricoleur niveau 100 minimum ; objets en Bambou à crafter avant, bricoleur niveau 60). Ressources : 80 Bois de Bambou, 11 Poil de Chachachovage, 10 Duvet de Mamansot, 10 Cuir du Sanglacier, 10 Étoffe de Rat Bougri, 10 Poil de barbe du Shamansot, 10 Oreille percée du Fricochère, 10 Pince de Crabe Hijacob, 10 Poils de Smilomouth, 10 Plume du Timansot, 10 Oreille de Kaniglou, 10 Plume de Gélikan, 10 Queue du Fu Mansot, 10 Queue d'Ecumouth, 10 Peau de Mansobèse ; 2 chacun de Gland de l'Écumouth, Œil torve de Fricochère, Œil de Crabe Hijacob, Huile de Mamansot, Bec de Gélikan, Arête géante du Shamansot, Sternum de Chachachovage, Bec du Timansot, Défense du Sanglacier, Aile de Mansobèse, Dent de Smilomouth, Patte de Rat Bougri, Oreille du Fu Mansot, Étoffe de Kaniglou, Serviette de Plage, Chaînes Brisées, Chaîne de Robot Fléau, Carapace Verte, Bois de Tronknyde, Trident Cassé, Noix de Cajou, Lamelle de Champa Bleu ; 1 chacun de Bout de Blop Coco, Écaille de Dragoss Calcaire, Patte de Corbac, Écailles d'Ouroboulos, Œuf de Dragoeuf Ardoise, Papatte de Croc Gland, Tissu Pourpre.",
  "important": "Les prototypes sont des objets de quête non échangeables : vérifie la liste complète des ressources avant de te lancer dans les crafts.",
  "steps": [
   "Parle à Mac Givré en [-60,-57] (zaap [-78,-41]) : il te demande de convaincre la maire Cantille de lui allouer des ouvriers pour le chantier du village de glace.",
   "Va voir la Maire Cantille en [-77,-42] : elle accepte, mais tu dois trouver des volontaires.",
   "Parle à Clarisse Tosha en [-82,-42] : elle cherchera des ouvriers contre un service à lui rendre plus tard.",
   "Parle à Zobie la mousse en [-84,-40] et demande-lui de travailler au village de glace : elle accepte à condition que tu l'escortes.",
   "Escorte Zobie jusqu'en [-60,-57] (zaap [-78,-41]) : aucune attaque n'a lieu.",
   "Parle au Chef Rhonté en [-76,-33] : il refuse d'envoyer ses marins au village de glace.",
   "Parle à la bricoleuse Valy Domidat en [-75,-38] : elle aide pour la décoration des maisons si tu l'aides à réaliser ses prototypes d'objets d'élevage.",
   "Craft d'abord les 4 objets en Bambou : Abreuvoir, Mangeoire, Foudroyeur et Baffeur, chacun avec 20 Bois de Bambou et ses ressources propres.",
   "Prototype d'Abreuvoir frigostien : Abreuvoir en Bambou, 2 Oreille du Fu Mansot, 10 Duvet de Mamansot, 2 Étoffe de Kaniglou, 10 Cuir du Sanglacier, 2 Œil de Crabe Hijacob, 10 Étoffe de Rat Bougri, 2 Œil torve de Fricochère. (Abreuvoir en Bambou : 1 Bout de Blop Coco, 20 Bois de Bambou, 1 Écaille de Dragoss Calcaire, 2 Serviette de Plage, 2 Chaînes Brisées.)",
   "Prototype de Mangeoire frigostienne : Mangeoire en Bambou, 2 Huile de Mamansot, 10 Poil de barbe du Shamansot, 2 Gland de l'Écumouth, 10 Oreille percée du Fricochère, 2 Bec de Gélikan, 10 Pince de Crabe Hijacob, 10 Poils de Smilomouth. (Mangeoire en Bambou : 2 Noix de Cajou, 1 Tissu Pourpre, 20 Bois de Bambou, 1 Poil de Chachachovage, 2 Lamelle de Champa Bleu.)",
   "Prototype de Foudroyeur frigostien : Foudroyeur en Bambou, 2 Arête géante du Shamansot, 10 Plume du Timansot, 2 Défense du Sanglacier, 10 Oreille de Kaniglou, 2 Sternum de Chachachovage, 10 Plume de Gélikan, 2 Bec du Timansot. (Foudroyeur en Bambou : 1 Œuf de Dragoeuf Ardoise, 2 Bois de Tronknyde, 2 Trident Cassé, 1 Papatte de Croc Gland, 20 Bois de Bambou.)",
   "Prototype de Baffeur frigostien : Baffeur en Bambou, 2 Aile de Mansobèse, 10 Queue du Fu Mansot, 2 Dent de Smilomouth, 10 Queue d'Ecumouth, 2 Patte de Rat Bougri, 10 Poil de Chachachovage, 10 Peau de Mansobèse. (Baffeur en Bambou : 1 Patte de Corbac, 2 Chaîne de Robot Fléau, 2 Carapace Verte, 20 Bois de Bambou, 1 Écailles d'Ouroboulos.)",
   "Rapporte les prototypes à Valy Domidat en [-75,-38] (zaap [-78,-41]) : elle te remercie avec 50 000 kamas.",
   "Retourne voir Mac Givré en [-60,-57] pour lui dire de passer voir Valy à l'occasion.",
   "Il te demande 30 vaccins : va les chercher auprès d'Albert Paisse en [-80,-45] (il faut avoir fait [Les monologues du vaccin](/dofus/quetes/les-monologues-du-vaccin) pour lui parler).",
   "Rapporte les 30 doses de vaccin à Mac Givré en [-60,-57] pour terminer la quête.",
   "Cette quête débloque : [L'ombre et la glace](/dofus/quetes/lombre-et-la-glace).",
   "Cette quête compte pour le succès : [Les carrières de glace](/dofus/succes/les-carrieres-de-glace)."
  ]
 },
 "lombre-et-la-glace": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [La fonte des glaces](/dofus/quetes/la-fonte-des-glaces)"
  ],
  "launch": "Mac Givré — Frigost, Lac gelé [-60,-57] (zaap [-78,-41])",
  "reward": "2 155 902 XP ; 22 380 kamas ; 1 Kama de glace ; 1 Huile de Mamansot ; 1 Oeil torve de Fricochère",
  "plan": "Combats contre des monstres de la zone pour récupérer des ressources (drop à 100 %). Prévoir 3 Oreille de Kaniglou et 3 Poil de barbe du Shamansot pour les échanges contre une meilleure combinaison.",
  "important": "Échanger chaque ingrédient contre sa version améliorée auprès des PNJ donne une meilleure combinaison et des effets supplémentaires au sort « Craquelure » utile dans [Lumière sur l'ombre](/dofus/quetes/lumiere-sur-lombre) : conseillé, mais facultatif.",
  "steps": [
   "Parle à Mac Givré en [-60,-57] et demande-lui s'il a besoin de toi : des pêcheurs ont disparu en forant trop profondément et il te faut une combinaison de fortune pour aller les chercher.",
   "Récupère de la Glace Translucide en [-58,-62] : clique sur le bloc de glace (atelier) et fabrique uniquement la Glace Translucide pure.",
   "Récupère une Fourrure Gelée en [-65,-59] en cliquant sur le tas au sol ; tu peux l'échanger contre une Fourrure Gelée tannée auprès de Gormor l'Équarisseur en [-65,-50].",
   "Récolte sur les monstres des environs (drop à 100 %) : 4 Lailait de Mamansot, 4 Graisse de Mansobèse, 4 Graisse de Fricochère, 4 Poils de Sanglacier, 4 Griffes de Smilomouth.",
   "Échanges facultatifs : Lailait de Mamansot artificiel auprès d'Agnès Péha en [-63,-58] ; Vieille Graisse de Mansobèse et Graisse de Fricochère avariée auprès d'Al Shab en [-79,-46].",
   "Échanges facultatifs : Poils de Sanglacier traités auprès de Dutch en [-74,-42] ; Griffes de Smilomouth en céramique auprès de Clyde Parker en [-76,-42].",
   "Rapporte toutes les ressources à Mac Givré en [-60,-57] : il te confectionne une Combinaison thermolactée dont la qualité dépend de tes ressources.",
   "Va voir Mel en [-64,-55] et demande-lui quoi faire de la combinaison : elle t'envoie vers Waldos, sur la même map.",
   "Parle à Waldos FieldChester Potcobble pour terminer la quête ; poursuivre la conversation lance la quête suivante.",
   "Cette quête débloque : [Lumière sur l'ombre](/dofus/quetes/lumiere-sur-lombre).",
   "Cette quête compte pour le succès : [Les carrières de glace](/dofus/succes/les-carrieres-de-glace)."
  ]
 },
 "lumiere-sur-lombre": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [L'ombre et la glace](/dofus/quetes/lombre-et-la-glace)"
  ],
  "launch": "Waldos — Frigost, Lac gelé [-64,-55] (zaap [-78,-41])",
  "reward": "2 155 902 XP ; 22 380 kamas ; 3 Kama de glace",
  "plan": "1 combat contre le Craqueleur de Glace, réalisable en groupe (4 personnages maximum).",
  "important": "Le Craqueleur de Glace est invulnérable : lance le sort « Craquelure » (au corps à corps, le rend vulnérable 1 tour, coûte 1 PM et 3 PO pendant 1 tour) avec un personnage différent chaque tour, tout en frappant.",
  "steps": [
   "Parle à Waldos en [-64,-55] et demande-lui un rapport sur les pêcheurs disparus : ils sont tombés dans une grotte abritant une créature et ont peu de chances d'être vivants. Il faut anéantir la bête.",
   "Descends dans la grotte souterraine avec Waldos : tu y vois un Craqueleur de Glace.",
   "Combat en groupe possible avec des personnages ayant la quête au même niveau ou l'ayant terminée, 4 personnages maximum.",
   "Booste tes personnages, puis retire l'invulnérabilité du Craqueleur avec Craquelure, un personnage par tour ; n'oublie pas de frapper.",
   "Sorts du Craqueleur : Brume Glaciale (600 eau, zone cercle rayon 4, retire 4 PO, pesanteur 1 tour), Libération Glaciale (300 neutre au corps à corps, malus 25 % de résistance 4 tours, repousse de 5 cases), Enchevêtrement Glacial (poison : 10 PV feu par PM utilisé, 2 tours).",
   "Suite de ses sorts : Motivation Glaciale (+4 PM et +1 PA, puis perd 4 PM au tour suivant), Érosion Glaciale (30 % d'érosion et retrait de 50 PA, 2 tours).",
   "Remonte à la surface et annonce ta victoire à Waldos ; demande-lui ce que faisaient les pêcheurs : il refuse de répondre.",
   "Va voir la Maire Cantille en [-77,-42] et demande-lui ce qui se cache sous le village englouti : c'étaient des scientifiques en quête d'indices sur le volcan éteint. La quête se termine.",
   "Cette quête compte pour le succès : [Les carrières de glace](/dofus/succes/les-carrieres-de-glace)."
  ]
 },
 "quest-ce-quon-a-fait-des-tuyaux": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Quête : [La fonte des glaces](/dofus/quetes/la-fonte-des-glaces)",
   "Quête : [Antiroyaliste](/dofus/quetes/antiroyaliste)",
   "Quête : [Les joyeux de la couronne](/dofus/quetes/les-joyeux-de-la-couronne)",
   "Quête : [Bricole Girl](/dofus/quetes/bricole-girl)"
  ],
  "launch": "Agent de la compagnie Asfog et Fils — Frigost, Forêt des pins perdus [-58,-69] (zaap [-78,-41])",
  "reward": "2 215 500 XP ; 25 480 kamas ; 1 Kama de glace ; 1 Dent de Smilomouth ; 1 Arête géante du Shamansot",
  "plan": "1 combat contre Dolores Kimo et 2 Smilomouth dressés, réalisable en groupe.",
  "important": "Pour que tous les personnages du groupe voient la quête avancer, ils doivent avoir choisi « Partir chercher des renforts pour la contraindre par la force » dans le dialogue précédant le combat.",
  "steps": [
   "Parle à l'agent de la compagnie Asfog et Fils en [-58,-69] et demande-lui d'où viennent les hématomes de son visage : il a été agressé et te demande de vérifier si la tuyauterie a été sabotée.",
   "Rends-toi sur la map indiquée et clique sur le tuyau.",
   "Retourne voir l'Agent en [-58,-69] et dis-lui que tu n'as pas la compétence : il te téléporte à la bourgade pour consulter Valy Domidat.",
   "Parle à Valy Domidat en [-75,-38] et demande son avis d'experte : elle vient de réparer une canalisation qui a explosé au port sans raison.",
   "Retourne devant la tuyauterie en [-59,-71] (zaap [-78,-41]) et parle à Valy : la tuyauterie a bien été sabotée.",
   "Va en [-61,-58] interroger Aurore Boréale sur des mouvements suspects : elle n'a rien remarqué.",
   "Parle à Otto Ktone, sur la même map : il n'a rien vu, mais cela lui rappelle le sabotage du Comte Harebourg relaté dans un magazine Voilà.",
   "Va à la bibliothèque d'Hyppolite Tairmy en [-79,-42] et raconte-lui ta discussion avec Otto Ktone : il retrouve le magazine, les coupables étaient des Mini Nuit' et Dolores Kimo, qui vit maintenant à l'est de la forêt des pins perdus.",
   "Parle à Dolores Kimo en [-55,-57] (zaap [-78,-41]) : elle nie, tous les témoins étant morts d'accidents. Choisis de partir chercher des renforts pour la contraindre par la force.",
   "Vaincs Dolores Kimo, accompagnée de deux Smilomouth dressés ; tu peux être aidé même par des joueurs n'ayant pas la quête.",
   "Sorts de Dolores : Yrrej Neb (invoque un Kitsou Nakwatus, un Black Tiwabbitus ou un Kwakus et pose un piège de rayon 2), Patinage (+3 PM 2 tours), Lame d'Okim (200 air, repousse de 4 cases au corps à corps ; en coup critique, gelé 2 tours).",
   "Suite : Lame d'Orelos (+35 puissance et +10 % critique aux alliés, 8 tours, zone croix de taille 1), Lame de Mungam (terre et eau au corps à corps selon ses PV restants ; en coup critique, gelé 3 tours).",
   "Reparle à Dolores et exige des explications sur les sabotages récents : la quête se termine et la suivante se lance automatiquement.",
   "Cette quête débloque : [Lâcher les gaz](/dofus/quetes/lacher-les-gaz).",
   "Cette quête compte pour le succès : [Les carrières de glace](/dofus/succes/les-carrieres-de-glace)."
  ]
 },
 "lacher-les-gaz": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Quête : [Qu'est-ce qu'on a fait des tuyaux ?](/dofus/quetes/quest-ce-quon-a-fait-des-tuyaux)"
  ],
  "launch": "Dolores Kimo — Frigost, Forêt des pins perdus [-55,-57] (zaap [-78,-41])",
  "reward": "2 215 500 XP ; 25 480 kamas ; 3 Kama de glace",
  "plan": "1 combat contre deux créatures de gaz (Fumirolles), réalisable en groupe.",
  "important": "Les Fumirolles ont des sorts qui volent de la portée et retirent de la fuite : garde-toi à distance adaptée de leurs sorts.",
  "steps": [
   "Après le combat contre Dolores, elle t'apprend qu'elle a seulement enseigné le sabotage à des ouvriers du lac gelé.",
   "Va voir Aurore Boréale en [-61,-58] et rapporte-lui les dires de Dolores : elle n'y croit pas. Francky arrive épuisé.",
   "Parle à Francky, sur la même map : une autre chaudière a explosé ; il propose de se rendre au passage vers le berceau d'Alma.",
   "Va devant l'Agent de la compagnie Asfog et Fils en [-58,-69] et demande-lui s'il a vu quelque chose d'inhabituel : il a juste croisé deux ingénieurs.",
   "Parle à Francky : si des ingénieurs étaient là, Valy le saurait.",
   "Entre dans la grotte à la recherche des ingénieurs frigostiens et parle à l'un d'eux : il demande de l'aide.",
   "Parle à l'une des deux créatures de gaz pour les affronter : ce sont des Fumirolles.",
   "Sorts de la Fumirolle : Fumigène (minimise les effets aléatoires 2 tours, portée 3 à 8), Fumisterie (350 neutre, retire 100 fuite 1 tour, portée max 4), Fumoir (450 terre, vole 2 PO 4 tours, portée 3 à 8).",
   "Après le combat, reparle à un ingénieur frigostien pour lui dire que tu sais tout sur eux.",
   "Parle à l'Agent apparu sur la map : il te conseille de les amener à la milice et te y transporte ; entre dans le bâtiment.",
   "Parle à Clyde Parker pour savoir où sont les faux ingénieurs, puis à l'un d'eux : après menaces, ils avouent vouloir empêcher la fin de la malédiction pour sauver leur hôtel de glace, travail de toute une vie.",
   "Va voir Lucette Brifian en [-77,-42] et rapporte-lui les résultats de ton enquête.",
   "Retourne voir Clyde Parker en [-76,-42] pour lui dire de garder les prisonniers : il les a déjà libérés suite à la caution versée par Aurore Boréale.",
   "Retourne voir Aurore Boréale en [-61,-58] (zaap [-78,-41]) et parle-lui des saboteurs : elle défend ceux qui croient en son Hôtel et refuse de livrer ses ouvriers. La quête se termine.",
   "Cette quête compte pour le succès : [Les carrières de glace](/dofus/succes/les-carrieres-de-glace)."
  ]
 },
 "les-rescapes-du-village-enseveli": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Les rescapés de Frigost](/dofus/quetes/les-rescapes-de-frigost)"
  ],
  "launch": "Grobidet — Le village enseveli [-77,-72]",
  "reward": "6 064 732 XP ; 95 712 kamas ; 4 Kama de glace",
  "plan": "Terminer 3 quêtes pour aider les habitants du village enseveli.",
  "important": "Les 3 quêtes annexes doivent toutes être terminées avant de retourner voir Grobidet.",
  "steps": [
   "Parle à Grobidet en [-77,-72] : il te propose d'aider 3 personnes du village enseveli.",
   "Termine [Dépôt de ravitaillement](/dofus/quetes/depot-de-ravitaillement).",
   "Termine [Un ami qui ne vous veut pas que du bien](/dofus/quetes/un-ami-qui-ne-vous-veut-pas-que-du-bien).",
   "Termine [Maya la belle](/dofus/quetes/maya-la-belle).",
   "Retourne voir Grobidet en [-77,-72] et annonce-lui que tu as aidé les habitants pour terminer la quête.",
   "Cette quête compte pour le succès : [L'hiver arrive](/dofus/succes/lhiver-arrive)."
  ]
 },
 "les-derniers-rescapes": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Les rescapés du Village Enseveli](/dofus/quetes/les-rescapes-du-village-enseveli)",
   "Quête : [Chaud et froid](/dofus/quetes/chaud-et-froid) (l'avoir entamée est nécessaire à un moment de la quête pour accéder aux Géofourneaux)"
  ],
  "launch": "Mina Spirite — Entrée du château de Harebourg [-68,-78]",
  "reward": "6 300 000 XP ; 105 552 kamas ; 3 Kama de glace",
  "plan": "Terminer 4 quêtes pour la Garde du Jour sans fin, puis [Au-delà du mur](/dofus/quetes/au-dela-du-mur) et [Crise d'ex-Emma](/dofus/quetes/crise-dex-emma). Accès aux Géofourneaux en [-61,-81] requis.",
  "important": "Il faut avoir entamé [Chaud et froid](/dofus/quetes/chaud-et-froid) pour pouvoir entrer dans les Géofourneaux où se trouve Hazieff Taroun.",
  "steps": [
   "Parle à Mina Spirite en [-68,-78] pour te rendre utile : elle t'envoie aider les membres de la Garde du Jour sans fin, installés de part et d'autre du zaap.",
   "Termine [Rappel à la vie](/dofus/quetes/rappel-a-la-vie).",
   "Termine [Moteur à explosion](/dofus/quetes/moteur-a-explosion).",
   "Termine [La fifile à son papa](/dofus/quetes/la-fifile-a-son-papa).",
   "Termine [Mutinerie chez les Armutins](/dofus/quetes/mutinerie-chez-les-armutins).",
   "Retourne voir Mina Spirite en [-68,-78] : des fuites ont eu lieu sur des missions confidentielles ; pendant son enquête, elle t'envoie voir Hazieff Taroun.",
   "Rends-toi dans les Géofourneaux en [-61,-81] (accès nécessitant d'avoir avancé dans [Chaud et froid](/dofus/quetes/chaud-et-froid)) et demande à Hazieff Taroun comment te rendre utile.",
   "Termine [Au-delà du mur](/dofus/quetes/au-dela-du-mur).",
   "Va voir le Baron d'Ouillard en [-68,-78] et demande-lui si Jean Neige est revenu.",
   "Termine [Crise d'ex-Emma](/dofus/quetes/crise-dex-emma).",
   "Fais ton rapport à Mina Spirite en [-68,-78] : elle te félicite d'avoir trouvé l'identité de l'espion et t'encourage à rencontrer le Comte.",
   "Cette quête compte pour le succès : [L'hiver arrive](/dofus/succes/lhiver-arrive)."
  ]
 },
 "la-vie-de-chateau": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Baron d'Ouillard — Entrée du château de Harebourg [-68,-78]",
  "reward": "6 300 000 XP ; 105 552 kamas ; 5 Kama de glace",
  "plan": "Terminer 5 quêtes pour devenir membre honoraire de la garde du Jour sans Fin.",
  "important": "La quête s'achève automatiquement dès que les 5 quêtes demandées sont terminées.",
  "steps": [
   "Parle au Baron d'Ouillard en [-68,-78] et dis-lui que tu cherches l'aventure : il veut t'intégrer à la garde du Jour sans Fin comme membre honoraire.",
   "Termine [Le tour de guet](/dofus/quetes/le-tour-de-guet).",
   "Termine [Guerre froide](/dofus/quetes/guerre-froide).",
   "Termine [Les desseins de Sylargh](/dofus/quetes/les-desseins-de-sylargh).",
   "Termine [Vous avez demandé la peau lisse ?](/dofus/quetes/vous-avez-demande-la-peau-lisse).",
   "Termine [La dernière carte](/dofus/quetes/la-derniere-carte).",
   "La quête s'achève une fois ces 5 quêtes terminées.",
   "Cette quête compte pour le succès : [L'hiver arrive](/dofus/succes/lhiver-arrive)."
  ]
 },
 "la-machine-a-demonter-le-temps": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Chaud et froid](/dofus/quetes/chaud-et-froid)"
  ],
  "launch": "Hazieff Taroun — Pied de la Tour de la Clepsydre [-61,-81]",
  "reward": "6 300 000 XP ; 105 552 kamas ; 5 Kama de glace ; 10 Oeil de Cycloïde",
  "plan": "3 combats (groupe possible) ; 1 donjon Mine de Sakaï (Grolloum, pour la Pierre d'Autre Temps) ; 7 personnages minimum pour la salle à dalles si l'énigme n'a jamais été résolue ; ressources : 1 Pierre d'Autre Temps, 12 Rouages en Or, 2 Métal Éternel.",
  "important": "Place d'abord le stabilisateur, élimine les 3 chronanomalies, et seulement ensuite active-le : l'activer avec des chronanomalies présentes aurait des conséquences désastreuses.",
  "steps": [
   "Parle à Hazieff Taroun en [-61,-81] : il craint que la Clepsydre ne relâche les jours conservés et ne fasse vieillir les habitants de Frigost.",
   "Va voir le Docteur Hou en [20,25] et parle-lui de la Clepsydre : Hazieff pourrait avoir raison. Il t'oriente vers le Surveillant du Temps, qu'il faut rencontrer à la bonne heure et avec de l'aide.",
   "Rends-toi en [2,1] et entre dans la maison du temps.",
   "Première visite : clique sur l'étoile du mobile au plafond pour déplacer l'étagère en sablier qui cache une porte. Si tu as déjà fait l'énigme, touche le Cadran d'Henual à l'entrée pour être téléporté auprès de lui.",
   "Énigme des dalles (2 salles, 7 personnages minimum) : place-toi comme sur le schéma, actionne les leviers et reproduis la forme prise par les tonneaux dans chaque salle. La porte se ferme vite.",
   "Parle à Henual et signale-lui le problème de Frigost : il faut placer un stabilisateur près de la Clepsydre et te demande une Pierre d'Autre Temps, 12 Rouages en Or et 2 Métal Éternel.",
   "Pierre d'Autre Temps : drop à 100 % sur Grolloum, dans le donjon de la Mine de Sakaï.",
   "Rouages en Or : drop (10 % de base) sur les monstres de la Tour de la Clepsydre.",
   "Métal Éternel : drop (100 % de base) sur les Frimar, présents uniquement dans la Forgefroide de Missiz Frizz ; il n'est pas nécessaire de tuer Missiz Frizz.",
   "Retourne en [2,1], entre dans la maison (Cadran d'Henual si l'énigme est déjà faite) et remets les objets à Henual : il fabrique le Stabilisateur. Pense à vérifier l'absence de chronanomalies avant de l'activer.",
   "Va à la Tour de la Clepsydre en [-59,-84] et dépose le Stabilisateur Temporel au premier étage : 3 chronanomalies apparaissent.",
   "Combat 1 : va à gauche, parle à l'Habitant de Frigost et attaque-le (groupe possible, la quête avance pour tous). Ses sorts : Sad Sneggah (invoque un Kitsou Nakwatus, un Black Tiwabbitus ou un Kwakus et pose un piège de rayon 1), Patinage Ancestral (+3 PM 3 tours), Grand Marteau d'Okim (200 air, repousse de 4 cases, gelé 2 tours en critique).",
   "Suite : Grand Marteau d'Orelos (+40 puissance et +10 % critique aux alliés, 8 tours, croix de taille 1), Grand Marteau de Mungam (terre et eau au corps à corps selon ses PV restants, gelé 3 tours en critique).",
   "Combat 2 : monte de deux étages, va à droite en [-58,-87], parle à l'Ouvrière du Comte et attaque-la. Ses sorts : Bouclier Ouvrier (+15 % de résistance, 20 en critique, 4 tours), Glyphe de l'Ouvrier (glyphe de rayon 3, 2 tours, 350 feu), Feu de l'Ouvrier (100 feu, portée 7 max), Renvoi de l'Ouvrier (renvoie un sort de niveau 6 max, 1 tour).",
   "Combat 3 : redescends à l'étage du stabilisateur, va en haut à droite en [-58,-84], parle à S. Bill Sberg, nouveau capitaine du Salbatroce, et attaque-le. Ses sorts : Lancer de Pièces (80 eau, portée 8 max), Lancer de Pelle (100 terre, portée 4 max), Pelle Massacrante (500 eau, portée 6 max), Sac Animé (invoque un sac qui absorbe ses dégâts).",
   "Retourne à gauche en [-59,-84] et clique à l'endroit où tu as posé le stabilisateur pour l'activer.",
   "Retourne voir Hazieff en [-61,-81] (scaphandre sur toi pour entrer dans les Géofourneaux) et annonce-lui que la Clepsydre est stabilisée : la quête se termine.",
   "Cette quête compte pour le succès : [L'hiver arrive](/dofus/succes/lhiver-arrive) · [La glace répare, la glace remplace](/dofus/succes/la-glace-repare-la-glace-remplace)."
  ]
 },
 "il-faut-mettre-un-terme-aux-maitres": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "N'importe quel PNJ des donjons de Frigost 3 (une fois entré dans l'un des 4 donjons)",
  "reward": "25 200 001 XP ; 211 104 kamas",
  "plan": "4 donjons de Frigost 3 : vaincre le boss de chacun, dans n'importe quel ordre.",
  "important": "L'ordre des donjons n'a pas d'importance ; la quête se termine après le 4e boss.",
  "steps": [
   "Entre dans l'un des 4 donjons de Frigost 3 et parle à un PNJ pour lancer la quête.",
   "Vaincs le boss du Laboratoire de Nileza.",
   "Vaincs le boss du Transporteur de Sylargh.",
   "Vaincs le boss des Salons privés de Klime.",
   "Vaincs le boss de la Forgefroide de Missiz Frizz.",
   "La quête se termine une fois les 4 donjons terminés.",
   "Cette quête débloque : [Un comte de faits divers](/dofus/quetes/un-comte-de-faits-divers).",
   "Cette quête compte pour le succès : [L'hiver arrive](/dofus/succes/lhiver-arrive)."
  ]
 },
 "un-comte-de-faits-divers": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Il faut mettre un terme aux maîtres](/dofus/quetes/il-faut-mettre-un-terme-aux-maitres)"
  ],
  "launch": "Dorléans — Tour de la Clepsydre [-59,-88]",
  "reward": "6 300 000 XP ; 52 776 kamas",
  "plan": "1 donjon : Donjon du Comte Harebourg (clef ou trousseau de clefs nécessaire).",
  "important": "Il faut une clef ou un trousseau de clefs pour entrer dans le donjon du Comte Harebourg.",
  "steps": [
   "Parle à Dorléans en [-59,-88].",
   "Utilise ton trousseau de clefs ou une clef pour entrer dans le donjon du Comte Harebourg.",
   "Vaincs le Comte Harebourg dans son donjon : la quête se termine.",
   "Cette quête compte pour le succès : [L'hiver arrive](/dofus/succes/lhiver-arrive)."
  ]
 },
 "malediction": {
  "level": "Niveau recommandé : 140-170",
  "prerequisites": [
   "Quête : [L'essentiel est dans Lac Gelé](/dofus/quetes/lessentiel-est-dans-lac-gele) (bloque une étape)",
   "Quête : Prologue : La fatalité (brâkmarien) ou La destinée (bontarien) ou La rivalité (neutre)"
  ],
  "launch": "Maître d'ordres selon ton alignement — Brâkmar [-25,33], Bonta [-32,-57] ou Le Château d'Amakna [4,-6]",
  "reward": "5 476 867 XP ; 69 072 kamas ; 5 Kama de glace ; 5 Oreille de Kaniglou ; 5 Pierre d'Atomystique ; 5 Laine de Maho Givrefoux",
  "plan": "1 combat en groupe (Tueur Tromatique), 1 combat en solo (Gardien du Destin), combats contre des monstres de zone : 5 Bave de Kaniglou (drop 30 % de base), 1 Écho du Passé (drop 10 % de base, monstres du berceau d'Alma), 1 Morceau de Futur (drop 15 % de base, Atomystiques), 1 Emballage surprise à acheter.",
  "important": "Il faut avoir terminé [L'essentiel est dans Lac Gelé](/dofus/quetes/lessentiel-est-dans-lac-gele) pour que la Maire Cantile accepte de te parler ; le combat contre le Tueur Tromatique ne met la quête à jour que pour celui qui l'a déclenché.",
  "steps": [
   "Parle à ton maître d'ordres (Brâkmar, Bonta ou Château d'Amakna selon ton alignement) : il organise une enquête sur la malédiction et te remet un message pour ton nouveau commanditaire, au rez-de-chaussée de la Tour de Brâkmar ou de la Tour des ordres.",
   "Remets la lettre : Brâkmarien, au Général Kel Krakdel en [-22,33] ; Bontarien, à Fine Razil en [-34,-58] ; Neutre, à Emmie Nansgriz en [4,-6]. Ta mission est de gagner la confiance de Cantile pour qu'elle révèle ses intentions.",
   "Retourne à Frigost en [-77,-42] et reparle à la Maire Cantille : elle te demande de te renseigner sur la malédiction de Djaul auprès de grands mages d'Amakna.",
   "Parle à Hel Munster dans la Forêt des Abraknydes en [-5,-13] : la glaciation est aussi due à une manipulation du temps et le froid est une source de pouvoir.",
   "Parle au Mage Ax à Astrub en [3,-21] : il ne connaît aucun moyen d'annuler la malédiction et Jébédaï a déjà échoué.",
   "Va voir Bworknroll au Village des Bworks en [-5,10] (entre dans la grotte en forme de crâne, puis va à gauche). Un Tueur Tromatique t'attaque : combat possible en groupe.",
   "Sorts du Tueur Tromatique : Arnaque (environ 150 en agilité), Repérage (200 feu et vol de 70 intelligence 3 tours), Invisibilité (invisible et +1 PM, 4 tours).",
   "Parle au Docteur Hou à Sufokia en [20,25] : la malédiction touche le temps. Il t'offre la Montre Gelée, fabriquée par le Comte.",
   "Lis la pancarte en bois en [1,19] : Badmorva était une sorcière brûlée dont les cendres ont été dispersées dans le Berceau d'Alma.",
   "Retourne voir la Maire Cantile en [-77,-42] et résume tes entretiens ; il reste Badmorva à interroger.",
   "Va dans le Berceau d'Alma en [-54,-76] et clique sur le tonnelet pour faire apparaître le Spectre de Badmorva ; interroge-le sur la malédiction. Il accepte d'en dire plus si tu lui trouves un remède contre le rube.",
   "Va voir Albert Paisse en [-80,-45] : il t'aide à condition de lui apporter 5 Bave de Kaniglou (drop 30 % de base sur les Kaniglou) ; il te remet un Remède Mortel.",
   "Montre le Remède au Spectre de Badmorva en [-54,-76] : il nie avoir maudit l'île et t'envoie voir les Nordes dans la Caverne du Destin. Il te donne un œil de Sorcière pour trouver la caverne ; trois offrandes seront demandées.",
   "Rends-toi dans la crevasse Perge en [-76,-80] et parle au Gardien du Destin, qui réclame les offrandes.",
   "Offrande 1 : droppe 1 Écho du Passé sur les monstres du berceau d'Alma (10 % de base).",
   "Offrande 2 : achète un Emballage surprise à la foire du Trool en [-12,-39], puis emballe un cadeau avec l'atelier de la map (mets une ressource sans valeur, elle sera perdue) pour obtenir un Présent inattendu.",
   "Offrande 3 : droppe 1 Morceau de Futur sur les Atomystiques (15 % de base).",
   "Rapporte les offrandes en [-76,-80], donne-les au Gardien du Destin et défie-le en duel (« Annoncer que vous êtes prêt à lui donner une bonne leçon »). Combat en solo.",
   "Sorts du Gardien : Fourapin du Destin (environ 450 terre en zone marteau, vole la moitié des dégâts en vie), Fournée du Destin (+100 tacle et fuite 3 tours), Fourrage du Destin (attire de 3 cases, portée max 4).",
   "Reparle au Gardien vaincu pour entrer dans la caverne et rencontrer les 3 Nordes : décline gentiment la proposition de Clothurde de te découper, puis parle à Lachandi et à Atroskulda.",
   "Retourne voir la Maire Cantile en [-77,-42] et raconte-lui ce que tu as vécu sans lui révéler les détails la concernant : elle veut que tu trouves les Frigostiens capables de venir à bout de la malédiction.",
   "Fais ton rapport à ton agent de cité (Kel Krakdel en [-22,33], Fine Razil en [-34,-58] ou Emmie Nansgriz en [4,-6]). Côté Brâkmar, Kel veut que tu fasses semblant d'aider Cantille ; le Sram masqué pourrait être un assassin payé pour t'éliminer.",
   "Retourne voir la Maire Cantile en [-77,-42] et annonce-lui que tu veux l'aider : la quête se termine ; poursuivre la discussion lance la suivante.",
   "Cette quête débloque : [Mission Solution](/dofus/quetes/mission-solution).",
   "Cette quête compte pour le succès : [L'âme de glace](/dofus/succes/lame-de-glace)."
  ]
 },
 "mission-solution": {
  "level": "Niveau recommandé : 170-190",
  "prerequisites": [
   "Quête : [Chaud du S.L.I.P](/dofus/quetes/chaud-du-s-l-i-p)",
   "Quête : [Chauffage à moindre frais](/dofus/quetes/chauffage-a-moindre-frais)",
   "Quête : [Malédiction !](/dofus/quetes/malediction)"
  ],
  "launch": "Maire Cantille — Frigost, La bourgade [-77,-42]",
  "reward": "5 849 726 XP ; 86 352 kamas ; 7 Kama de glace ; 5 Scorie d'Obsidiantre ; 5 Queue de Glourséleste",
  "plan": "3 combats en groupe et 1 combat en solo, combats contre des monstres de zone, 3 premières salles du donjon Antichambre des Gloursons, 1 Slip Iholo (à crafter), 29 999 kamas, une partie de la quête de nuit (20h-8h) : 10 Cœur de Blérice (drop 25 % de base). Craft du Slip Iholo : 1 Bitte d'amarrage, 1 Vertèbre d'Obsidiantre, 4 Moustache du Shogun Tofugawa, 7 Téphra d'Atomystique, 10 Pierre de Mofette, 40 Résidu de Solfataré, 1 Chaussette du Kimbo, 6 Étoffe Mystérieuse.",
  "important": "Une partie se déroule uniquement entre 20h et 8h dans les larmes d'Ouronigride ; enlève le Slip Iholo avant le combat contre le S.L.O.P.",
  "steps": [
   "Annonce à la Maire Cantille que tu veux l'aider : elle te donne 3 pistes — une secte au village enseveli, un engrais disparu à vérifier auprès de l'archiviste, et le Sadida Judas Sticau.",
   "Piste 1 : demande à Grobidet, au village enseveli en [-77,-72], des informations sur la secte : il nie son existence.",
   "Rends-toi en [-71,-83] dans les larmes d'Ouronigride entre 20h et 8h (il faut avoir terminé [Chaud du S.L.I.P](/dofus/quetes/chaud-du-s-l-i-p)). Parle à Lave Azza pour entrer dans le donjon et tourne directement à gauche.",
   "Équipe ton Slip Iholo (1 Bitte d'amarrage, récompense de [Chaud du S.L.I.P](/dofus/quetes/chaud-du-s-l-i-p), 1 Vertèbre d'Obsidiantre, 4 Moustache du Shogun Tofugawa, 7 Téphra d'Atomystique, 10 Pierre de Mofette, 40 Résidu de Solfataré, 1 Chaussette du Kimbo, 6 Étoffe Mystérieuse).",
   "Demande à Surlah Taite si le S.L.I.P. peut mettre fin à la malédiction : elle veut le ré-invoquer et exige des cœurs de Blérice en offrande ainsi que de l'huile de kokoko, à récupérer auprès d'Ernest Laye.",
   "Droppe 10 Cœur de Blérice sur les Blérices des crocs de verre (25 % de base).",
   "Va voir Ernest Laye en [-77,-45] et réclame l'huile : il chuchote qu'il n'en a plus et t'envoie vers Joey Skro, contrebandier de la taverne du Paradis Frigostien.",
   "Rends-toi à la taverne en [-77,-38] et dis à Joey Skro que tu cherches de l'huile de kokoko : il la vend 30 000 kamas et marchander ne donne qu'une réduction de 1 kama (29 999 kamas).",
   "Rapporte tous les ingrédients à Surlah Taite en [-72,-83] entre 20h et 8h, équipé du Slip Iholo.",
   "Surlah prend feu : un S.L.O.P. est apparu à la place du S.L.I.P. Remets ton équipement normal, parle au S.L.O.P. et combats-le. Ses sorts : Appel de S.L.O.P. (attire en ligne), Vol du S.L.O.P. (vole 230 PV terre au corps à corps et retire 2 PA esquivables).",
   "Reparle à Surlah : elle refuse de t'aider davantage car tu as acheté l'huile au marché noir.",
   "Piste 2 : va voir Hugo Frais l'archiviste en [-78,-43], dis que tu consultes les archives et demande des infos sur l'engrais magique. À l'étage, clique sur l'étagère de droite : l'engrais est le « Jus d'Ulgrude » et son dernier détenteur est Ed Othnas.",
   "Va au Champ d'Ed Othnas en [-68,-39] et clique sur la charrette rouge : 2 Tueurs Tromatiques Frigorifiés t'attaquent (groupe possible ; mêmes sorts que précédemment). Une fois vaincus, reclique sur la charrette pour trouver un sac de Frostiz Transgénisé.",
   "Rends-toi chez ton donneur d'ordres (Kel Krakdel en [-22,33], Fine Razil en [-34,-58] ou Emmie Nansgriz en [4,-6]) : les tueurs sont payés pour t'éliminer ; Raymond Santho, marchand bontarien, serait le commanditaire.",
   "Va voir Raymond Santho à Astrub en [5,-21] et dis-lui que tu sais qu'il veut t'assassiner : les céréales transgéniques sont à lui et destinées à Ed Othnas, près du village enseveli.",
   "Rends-toi chez Ed en [-82,-73] (extérieur du village) et parle-lui : il envoie un épouvantail de Frostiz Transgénisé t'attaquer (groupe possible).",
   "Épouvantail : beaucoup de PV, peu de dégâts, aucune résistance au feu (privilégie-le) mais 50 % de résistance en neutre.",
   "Reparle à Ed : il s'appelle en réalité Edmond Santho, grand-père de Raymond, et a créé le Frostiz et l'épouvantail avec du Jus d'Ulgrude. Il n'en a plus ; seuls Klime, son collègue ou Ulgrude pourraient en fournir. Il te confie le livre Klime et Châtiments.",
   "Piste 3 : va voir Judas Sticau en [-68,-85] dans les larmes d'Ouronigride (il faut avoir terminé [Chauffage à moindre frais](/dofus/quetes/chauffage-a-moindre-frais)) et demande-lui s'il peut lever la malédiction : propose-lui de lui faire une nouvelle clientèle en Amakna. Il veut un objet ayant appartenu à Djaul, de la glace éternelle et du miel liquide mordoré.",
   "Glace éternelle : va dans les crocs de verre en [-68,-70] (zaap [-77,-73]), carte de la cascade gelée, monte par le plot, entre dans le tunnel et clique sur la cascade.",
   "Miel liquide mordoré : fais le donjon Antichambre des Gloursons jusqu'à la salle 3 pour ramasser du Miel Liquide Mordoré.",
   "Relique de Djaul : va dans la forêt pétrifiée en [-74,-66] (zaap [-77,-73]), parle au Djaulien Perdu, qui te suit, et conduis-le au zaap du Village Enseveli en [-77,-73].",
   "Au zaap, reparle au Djaulien Perdu : il ne tient pas parole, combats-le en solo (beaucoup de PV, peu de dégâts) pour obtenir une Griffe de Givre.",
   "Rapporte les 3 ingrédients à Judas Sticau en [-68,-85], place-toi en face de lui, puis reparle-lui : il lance son sortilège et annonce la malédiction levée, mais ses effets mettront un siècle et demi à 2 siècles à se faire sentir.",
   "Retourne voir la Maire Cantile en [-77,-42] et raconte-lui ton aventure sur les 3 pistes : la quête se termine.",
   "Cette quête débloque : [Chaud et froid](/dofus/quetes/chaud-et-froid).",
   "Cette quête compte pour le succès : [L'âme de glace](/dofus/succes/lame-de-glace)."
  ]
 },
 "chaud-et-froid": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Mission Solution](/dofus/quetes/mission-solution)"
  ],
  "launch": "Maire Cantile — Frigost, La bourgade [-77,-42]",
  "reward": "6 300 000 XP ; 105 552 kamas ; 10 Kama de glace ; 2 Moustache de Klime ; 2 Poil d'aisselle de Missiz Frizz ; 2 Broderie de Nileza ; 2 Laine de Sylargh",
  "plan": "1 combat en groupe (Esprit Dérangé), combats contre des monstres de zone, 4 donjons de Frigost 3 : Laboratoire de Nileza, Transporteur de Sylargh, Salons privés de Klime, Forgefroide de Missiz Frizz. Ressources : 3 Plume de Dodox, 3 Sang de Karkanik, 3 Cuir d'Empaillé, 3 Larme de Givrefoux, 3 Volve de Mérulor.",
  "important": "Les quêtes [Au-delà du mur](/dofus/quetes/au-dela-du-mur), [Les desseins de Sylargh](/dofus/quetes/les-desseins-de-sylargh), [Vous avez demandé la peau lisse ?](/dofus/quetes/vous-avez-demande-la-peau-lisse) et [La dernière carte](/dofus/quetes/la-derniere-carte) demandent les mêmes donjons : pense à les lancer avant pour ne les faire qu'une fois.",
  "steps": [
   "Parle à la Maire Cantile : la solution à la malédiction se trouve sans doute dans la citadelle du mont Torrideau. Un avant-poste de la Garde du Jour sans fin a été érigé sur les remparts du château Harebourg ; elle te demande de voir Mina Spirite.",
   "Rends-toi en [-68,-78], sur les remparts du Château du Comte Harebourg, et dis à Mina Spirite que tu travailles pour Cantile. Elle t'explique que 5 artisans de la clepsydre vivent encore ici et te conseille de rendre visite à Hazieff Taroun, qui se renferme dans ses Géofourneaux.",
   "Descends les escaliers jusqu'au Pied de la Tour de la Clepsydre en [-61,-81], clique sur la petite tourelle (ascenseur) puis sur la porte du piton rocheux.",
   "Dans la salle, tu ne peux pas entrer dans les Géofourneaux sans matériel : clique sur le petit coffre pour obtenir un Scaphandre Cabossé.",
   "Va en [-60,-80] et demande à Liymenske de réparer le scaphandre : il veut 3 Valve Étanche de Mansordide, 3 Cuir Huileux de Grodruche et 3 Casque de Stalak (objets de quête).",
   "Droppe ces ressources (12 % de base) : Valves sur les Mansordides, cuirs sur les Grodruches, casques sur les Stalaks.",
   "Rapporte-les à Liymenske en [-60,-80] : il te rend un Scaphandre Magmatique, lié à ton personnage.",
   "Équipe le scaphandre et retourne devant les Géofourneaux en [-61,-81] ; clique sur la porte et parle à Hazieff Taroun. Il est hanté par les esprits des Frigostiens morts à cause de la glaciation.",
   "Va voir Mina Spirite en [-68,-78] : elle propose des boules antihantise si tu lui rapportes des ressources spéciales.",
   "Ressource 1 : au cimetière en [-57,-82], clique sur la croix pour affronter un Esprit Dérangé (groupe possible, la quête avance pour tous). Il a beaucoup de PV mais frappe peu : évite neutre et terre, privilégie l'agilité. Sort : Coup Spectral (-70 terre au corps à corps, 4 fois par tour). Il drop un Suaire d'Hiver.",
   "Ressource 2 : remonte sur les remparts et va aux Jardins d'Hiver en [-62,-73] ; parle au Glourson Frileux, qui veut des pousses de plantes hygrades en échange de cire céleste.",
   "Récolte les pousses : en [-61,-71] la fougère à gauche de la map ; en [-59,-71] les fougères près de la charrette bleue ; en [-59,-70] celles au pied du gros tube ; en [-58,-73] celle près de la porte ; en [-57,-73] celle près du petit tube ; en [-57,-72] celle près des escaliers.",
   "Rapporte les Pousses de Plante Hygrade au Glourson Frileux en [-62,-73] pour obtenir la Cire Céleste.",
   "Donne la cire et le suaire à Mina Spirite en [-68,-78] : elle te remet les Boules Antihantise.",
   "Apporte les boules à Hazieff en [-61,-81], puis reparle-lui : Jiva a offert le Dofus des Glaces au Comte pour qu'il l'aide à vaincre Djaul. Il te conseille de voir Nileza, qui a fait des expériences avec le Jus d'Ulgrude, et mentionne une potion de longévité.",
   "Fais ton rapport à Mina en [-68,-78] : elle informe la mairesse et t'apprend qu'une jeune fille, l'une des trois Nordes, te demande.",
   "Retourne voir les Nordes en [-76,-80] : parle au Gardien du Destin pour entrer, puis à Atroskulda pour savoir combien de temps tu vivras. Les Nordes décident de t'aider à confectionner un voile de tristesse.",
   "Clique sur le Métier d'Avenir pour tisser le voile : il faut 3 Plume de Dodox, 3 Sang de Karkanik, 3 Cuir d'Empaillé, 3 Larme de Givrefoux et 3 Volve de Mérulor.",
   "Retourne voir Mina Spirite en [-68,-78] et demande l'avis de Cantile : tu reçois un Message du Maire Cantile (double-clic pour le lire). Elle fait confiance à Hazieff et te demande d'obtenir une potion de longévité.",
   "Fais le donjon Laboratoire de Nileza en [-59,-74] (conseil : lance avant [Au-delà du mur](/dofus/quetes/au-dela-du-mur), qui demande aussi de vaincre Nileza) et interroge Nileza à la fin sur la potion de longévité.",
   "Propose tes services à Nileza : il accepte de te prendre sous son aile et veut trois fluides très puissants, collectés sur les artisans du Comte (le dernier sur le Comte lui-même, pas tout de suite).",
   "Fais les donjons Transporteur de Sylargh (conseil : [Les desseins de Sylargh](/dofus/quetes/les-desseins-de-sylargh)), Salons privés de Klime (conseil : [Vous avez demandé la peau lisse ?](/dofus/quetes/vous-avez-demande-la-peau-lisse)) et Forgefroide de Missiz Frizz (conseil : [La dernière carte](/dofus/quetes/la-derniere-carte)) pour obtenir Huile Antigel de Sylargh, Sang Glacé de Klime et Larme de Missiz Frizz.",
   "Retourne à l'entrée du Laboratoire de Nileza, demande à le rencontrer et donne-lui les 3 ingrédients : la quête se termine ; continuer la discussion lance la suivante.",
   "Cette quête débloque : [Le givre des révélations](/dofus/quetes/le-givre-des-revelations).",
   "Cette quête compte pour le succès : [L'âme de glace](/dofus/succes/lame-de-glace)."
  ]
 },
 "le-givre-des-revelations": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Lumière sur l'ombre](/dofus/quetes/lumiere-sur-lombre)",
   "Quête : [Chaud et froid](/dofus/quetes/chaud-et-froid)"
  ],
  "launch": "Nileza — Jardins d'Hiver [-59,-74]",
  "reward": "6 300 000 XP ; 105 552 kamas ; 10 Kama de glace ; 1 Scapula du Comte Harebourg",
  "plan": "1 donjon : Donjon du Comte Harebourg. Pioche à équiper pour miner le Taroudium au lac gelé ; objets de quête à avoir sur soi : Voile de tristesse, Griffe de Givre, œil de Sorcière, montre.",
  "important": "Il faut avoir terminé [Lumière sur l'ombre](/dofus/quetes/lumiere-sur-lombre) pour accéder aux profondeurs du lac gelé ; le scaphandre est nécessaire pour entrer dans les Géofourneaux.",
  "steps": [
   "Parle à Nileza : il a besoin de liquide de la clepsydre ayant touché le Dofus des Glaces, ce qui implique d'affronter le Comte en haut de la tour. Il te donnera une fiole, Hazieff de quoi chauffer la glace, mais il veut d'abord les températures à la base de la tour et à l'entrée du donjon.",
   "Monte en haut de la tour en [-59,-88], devant le donjon du Comte, et relève la température sur le cadran.",
   "Descends au sous-sol de la Tour en [-59,-81] et relève la température du second cadran.",
   "Retourne voir Nileza en [-59,-74] (zaap [-67,-77]), demande à André à le rencontrer et montre-lui les relevés : pendant qu'il fabrique le flacon, il te demande un morceau de Taroudium auprès d'Hazieff.",
   "Va voir Hazieff Taroun dans les Géofourneaux en [-61,-81] (zaap [-67,-77]), scaphandre équipé, et demande du Taroudium de la part de Nileza : il n'en a plus, mais te donne une Pioche Vibrante et indique où en trouver.",
   "Rends-toi en [-64,-55] (zaap [-78,-41]) sur le lac gelé et descends dans les profondeurs en parlant à Waldos.",
   "Équipe la pioche vibrante au corps à corps puis clique sur l'exploitation de Taroudium pour récupérer un Bloc de Taroudium (si ce n'est pas cliquable, sors, reviens, déséquipe et rééquipe la pioche).",
   "Retourne voir Hazieff en [-61,-81] et montre-lui le bloc : il l'enrichit dans le feu du mont Torrideau et te rend un Taroudium Enrichi.",
   "Montre le Taroudium Enrichi à Nileza en [-59,-74] : il te donne la Fiole en Verre d'Hiver. Le Comte a protégé la grande aiguille par un sort ; pour le vaincre, demande de l'aide aux 3 Nordes.",
   "Rends-toi chez les 3 Nordes en [-76,-80], parle au Gardien du Destin pour entrer, puis à Atroskulda pour neutraliser la magie du Comte : elles veulent 3 cadeaux, déjà dans ton inventaire (Voile de tristesse, Griffe de Givre, œil de sorcière).",
   "Donne son présent à Clothurde en lui annonçant ton combat contre le Comte, puis parle à Lachandi : il faut une montre créée par le Comte, enchantée par elle (donne-lui la montre reçue précédemment). Le Comte devra la prendre en main pour lever la protection.",
   "Va devant l'entrée du donjon du Comte en [-59,-88] et vaincs le Comte Harebourg. Donne-lui la montre : il reconnaît sa création, reprends-la aussitôt pour avoir une montre en marche.",
   "Clique sur le socle du Dofus des Glaces pour récupérer du Liquide de la Clepsydre.",
   "Reparle au Comte : il croit que tu veux lui voler son Dofus des Glaces ; Djaul et Jiva arrivent. Le déroulé peut varier selon ton alignement (côté Brâkmarien : parle à Djaul ; Bontarien : à Jiva).",
   "Parle à Djaul et prosterne-toi : il te donne un coup de poing amical, qui octroie un bonus pour 30 combats (Brâkmarien : 50 puissance et 15 dommages ; Bontarien : 6 % de résistance et 12 résistance fixe).",
   "Reparle à Djaul pour discuter de la malédiction : demande-lui de la laisser en place, puis interroge-le sur l'origine de l'hiver éternel. Réponds ensuite par l'une des 3 phrases proposées : les 3 valident la quête.",
   "Parle à Jiva : elle donne sa version de la glaciation. Réponds ensuite par l'une des 3 propositions : la quête se met à jour quel que soit ton choix.",
   "La quête se termine et tu débloques le succès [L'âme de glace](/dofus/succes/lame-de-glace) ; poursuivre la discussion donne deux nouvelles quêtes.",
   "Cette quête débloque : [Mille et un jours, un destin](/dofus/quetes/mille-et-un-jours-un-destin) · [Le Dofus des Glaces](/dofus/quetes/le-dofus-des-glaces).",
   "Cette quête compte pour le succès : [L'âme de glace](/dofus/succes/lame-de-glace)."
  ]
 },
 "inferno": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [A la recherche de Dan Lavy](/dofus/quetes/a-la-recherche-de-dan-lavy)",
   "Avoir la Clef secrète de l'Hypogée de l'Obsidiantre (drop 5 % de base sur l'Obsidiantre)"
  ],
  "launch": "Double-clic sur la Clef secrète de l'Hypogée de l'Obsidiantre (drop 5 % de base sur l'Obsidiantre)",
  "reward": "2 282 028 XP ; 1 Inferno (arme d'incarnation)",
  "plan": "7 personnages minimum (avoir la quête lancée ou terminée), 1 combat en groupe, 25 Kama de glace.",
  "important": "Le combat est très court : il faut 7 personnages minimum, car la Pougnette enragée élimine toute l'équipe au tour 2 ; chacun doit lui retirer 1 PV.",
  "steps": [
   "Double-clique sur la Clef secrète de l'Hypogée de l'Obsidiantre pour lancer la quête, puis rends-toi en [-71,-83].",
   "Clique sur le gros rocher devant le donjon de l'Obsidiantre pour entrer dans un lieu secret : tu es transformé en Résidu de lave et obtiens de nouveaux sorts.",
   "Clique sur le petit rocher magmatique pour combattre une Pougnette enragée.",
   "Combat : la Pougnette a 8 PV seulement, mais tu ne peux lancer que Jet de lave, qui inflige 1 de dégâts par tour. Au tour 2, elle élimine toute l'équipe : il faut 7 joueurs minimum, chacun enlevant 1 PV ; le premier à jouer peut en retirer 2 (il joue avant elle au tour 1 et au tour 2).",
   "À la fin du combat, tu droppes une Caisse de Mamie Rexpress.",
   "Rapporte la caisse à Mamie Rexpress en [-77,-45] : elle t'offre son contenu contre 25 Kama de glace. Tu obtiens l'arme d'incarnation Inferno.",
   "Cette quête compte pour le succès : [Ongles incarnés](/dofus/succes/ongles-incarnes)."
  ]
 },
 "tous-pour-un": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [A qui profite le boufmouth](/dofus/quetes/a-qui-profite-le-boufmouth)",
   "Avoir la Clef secrète de la crevasse Perge (drop 5 % de base sur le Tengu Givrefoux)"
  ],
  "launch": "Double-clic sur la Clef secrète de la crevasse Perge — La crevasse Perge [-78,-78]",
  "reward": "2 355 864 XP ; 1 Styx (arme d'incarnation)",
  "plan": "8 personnages minimum (avoir la quête lancée ou terminée), 1 combat en groupe, 25 Kama de glace.",
  "important": "Il n'y a qu'un tour pour tuer le monstre, sinon il élimine toute l'équipe ; seuls 2 PM sont disponibles, le placement et l'ordre de jeu sont décisifs.",
  "steps": [
   "Double-clique sur la clef dans ton inventaire de quête puis rends-toi en [-78,-78].",
   "Clique sur le bloc de glace : tu arrives dans une salle secrète et te transformes en Glace fondue, avec de nouveaux sorts.",
   "Les sorts se lancent dans l'ordre : Première vague débloque Deuxième vague, et ainsi de suite jusqu'à Huitième vague, qui frappe et tue le monstre.",
   "Lance le combat en cliquant sur le chariot chargé de glace.",
   "Le monstre élimine toute l'équipe si tu ne le tues pas en un tour. Ton initiative change avec la transformation (regarde l'ordre du groupe) ; le personnage ayant le moins d'initiative joue en premier.",
   "Place le premier à jouer le plus loin possible, le second près de lui, etc. Chacun booste le suivant avec la vague ; le dernier lance Huitième vague sur le monstre. Attention : tu n'as que 2 PM.",
   "À la fin du combat, tu droppes une Caisse de Mamie Rexpress.",
   "Rapporte la caisse à Mamie Rexpress en [-77,-45] : elle te l'échange contre 25 Kama de glace. Tu obtiens l'arme d'incarnation Styx.",
   "Cette quête compte pour le succès : [Ongles incarnés](/dofus/succes/ongles-incarnes)."
  ]
 },
 "voleur-en-tout-genre": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Dépôt de ravitaillement](/dofus/quetes/depot-de-ravitaillement)",
   "Avoir la Clef secrète de la forêt pétrifiée (drop 5 % de base sur le Korriandre)"
  ],
  "launch": "Double-clic sur la Clef secrète de la forêt pétrifiée — La forêt pétrifiée [-82,-72]",
  "reward": "2 437 386 XP ; 1 Mandrin (arme d'incarnation)",
  "plan": "8 personnages minimum, quête lancée ou terminée ; 25 Kama de glace.",
  "important": "Il faut occuper simultanément les 8 dalles numérotées pour ouvrir la grille ; ne marche pas sur l'étoile ensuite, sinon tu es éjecté.",
  "steps": [
   "Double-clique sur la clef de ton inventaire de quête puis rends-toi en [-82,-72].",
   "Place-toi sur le rond rouge pour accéder à une grotte secrète contenant des dalles numérotées de 1 à 8.",
   "Placez-vous à 8 sur les dalles (une par personnage) pour ouvrir la grille.",
   "Dépêche-toi de passer de l'autre côté sans toucher l'étoile, sinon tu sors.",
   "Clique sur le squelette pour obtenir une Caisse de Mamie Rexpress.",
   "Rapporte la caisse à Mamie Rexpress en [-77,-45] : elle t'échange son contenu contre 25 Kama de glace. Tu obtiens l'arme d'incarnation Mandrin.",
   "Cette quête compte pour le succès : [Ongles incarnés](/dofus/succes/ongles-incarnes)."
  ]
 },
 "le-travail-cest-la-sante": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Un ami qui ne vous veut pas que du bien."
  ],
  "launch": "Double-clic sur la Clef secrète des crocs de verre (drop sur le Kolosso, 5 % de base) — zone [-65,-67]",
  "reward": "2 526 972 XP ; 1 x Will Killson (arme d'incarnation)",
  "plan": "8 personnages ayant un métier niveau 200 (vous compris si votre métier est 200) ; 25 Kamas de glace ; la clef secrète des crocs de verre.",
  "important": "Le personnage placé devant la grille doit avoir la quête en cours. Si la grille ne s'ouvre pas, descends de ta dalle puis remonte dessus.",
  "steps": [
   "Double-clique sur la Clef secrète des crocs de verre depuis ton inventaire de quête pour lancer la quête.",
   "Rends-toi en [-65,-67] (zaap [-77,-73]).",
   "Entre dans la grotte cachée dans la paroi rocheuse. Seuls les personnages avec la quête en cours ou un métier 200 peuvent y accéder.",
   "Place 8 personnages ayant un métier 200 sur les 8 dalles (tu peux en occuper une si ton métier est 200).",
   "Place un personnage ayant la quête en cours devant la grille pour qu'elle s'ouvre.",
   "Clique sur le coffre pour obtenir la Caisse de Mamie Rexpress.",
   "Apporte la caisse à Mamie Rexpress en [-77,-45].",
   "Accepte son marché : donne-lui 25 Kamas de glace et reçois le contenu de la caisse, l'incarnation Will Killson.",
   "Cette quête compte pour le succès : [Ongles incarnés](/dofus/succes/ongles-incarnes)."
  ]
 },
 "le-dofus-des-glaces": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Le givre des révélations](/dofus/quetes/le-givre-des-revelations)",
   "Quête : [Un comte de faits divers](/dofus/quetes/un-comte-de-faits-divers)",
   "Quête : [La machine à démonter le temps](/dofus/quetes/la-machine-a-demonter-le-temps)"
  ],
  "launch": "Jiva — Tour de la Clepsydre [-59,-88]",
  "reward": "787 500 XP ; 13 194 Kamas",
  "plan": "Aucun combat : simple dialogue avec Jiva, à faire dans la suite de la quête précédente.",
  "important": "Il faut avoir terminé toutes les quêtes du succès Oeuf à la neige pour achever cette quête ; sinon tu pourras revenir dans la salle sans refaire le donjon une fois les quêtes manquantes faites.",
  "steps": [
   "Parle à Jiva dans la Tour de la Clepsydre en [-59,-88], à la suite de la quête précédente.",
   "Relance la conversation avec Jiva : elle t'explique que ta victoire sur le Comte a lié ton destin à celui de Frigost.",
   "Reçois de Jiva un duplicata du Dofus des Glaces. Le vrai reste en haut de la Clepsydre : le retirer détruirait la machine d'Harebourg, et les Frigostiens seraient rattrapés par le temps.",
   "Termine la quête pour débloquer le succès Oeuf à la neige, qui permet de récupérer le Dofus des Glaces.",
   "Cette quête compte pour le succès : [Fraîchement pondu](/dofus/succes/fraichement-pondu)."
  ]
 },
 "mille-et-un-jours-un-destin": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Le givre des révélations](/dofus/quetes/le-givre-des-revelations)"
  ],
  "launch": "Jiva — Tour de la Clepsydre [-59,-88], à la fin du donjon du Comte",
  "reward": "1 575 000 XP ; 26 388 Kamas ; 3 x Kama de glace ; un titre au choix",
  "plan": "Avoir le Liquide de la Clepsydre récolté dans le donjon du Comte ; aucun combat supplémentaire.",
  "important": "Le choix du titre final est unique : tu ne peux choisir qu'un titre parmi les 3 proposés par ton agent de cité.",
  "steps": [
   "Parle à Jiva après le donjon du Comte.",
   "Apporte le Liquide de la Clepsydre à Nileza en [-59,-74] ; parle d'abord à André pour qu'il te laisse entrer.",
   "Donne le liquide à l'alchimiste : il l'ajoute aux ingrédients déjà rapportés, puis verse du Jus d'Ulgrude.",
   "Éloigne-toi de Nileza puis reparle-lui : il boit la potion lui-même et subit des effets indésirables.",
   "Profite-en pour lui voler la fiole et obtenir la Potion de Longévité de Nileza.",
   "Retourne voir la Maire Cantile en [-77,-42] et raconte-lui tes aventures.",
   "Montre-lui la potion et cède-la-lui, sans la prévenir des effets secondaires.",
   "Va voir ton agent de cité : Kel dans la Tour de Brâkmar en [-22,33] si tu es Brâkmarien, ou dans la Tour des ordres en [-34,-58] si tu es Bontarien.",
   "Raconte à Kel tout ce que tu as vécu à Frigost.",
   "Réponds à sa question sur le rôle du Comte Harebourg : 3 réponses possibles, chacune donnant un titre différent.",
   "Choisis ton titre avec soin : la quête se termine et tu obtiens le titre choisi.",
   "Cette quête compte pour le succès : [Épilogue hivernal](/dofus/succes/epilogue-hivernal)."
  ]
 },
 "fight-club": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Quête hebdomadaire."
  ],
  "launch": "Chuck — Frigost, Port de givre [-77,-38]",
  "reward": "525 000 XP ; 10 995 Kamas ; 1 x Frigrowka ; 1 x Savon de Frigost",
  "plan": "1 combat en solo contre un monstre de la cave ; des kamas à miser (jusqu'à 5 000 gagnables par semaine).",
  "important": "Chaque combat te donne un Savon de Frigost, ce qui débloque les quêtes de postage et les titres clandestins selon le nombre de savons possédés.",
  "steps": [
   "Parle à Chuck : il te conduit à la cave des combats clandestins.",
   "Demande à combattre et mise le maximum si tu es sûr de gagner : une victoire te rend le double de ta mise (maximum 5 000 kamas gagnés par semaine).",
   "Affronte l'un des adversaires : Scroutch (dérivé des Écumouths, pousse et frappe), Odrome (dérivé des Mansobèses, gagne des dommages et des PM, tape surtout au corps à corps), Biboulga (dérivé des Kaniglous, gagne des coups critiques et frappe plus fort quand sa vie baisse), Belin (dérivé des Crapeurs, t'attire puis frappe), Foune (dérivé des Kami Givrefoux) ou Toto (dérivé des Wolveros).",
   "Remporte le combat pour obtenir un Savon de Frigost en objet de quête.",
   "Reparle à Chuck pour sortir et terminer la quête.",
   "Avec assez de savons, Chuck te confie une quête de postage : 10 savons pour [Premier postage](/dofus/quetes/premier-postage), 20 pour [Deuxième postage](/dofus/quetes/deuxieme-postage), 30 pour [Troisième postage](/dofus/quetes/troisieme-postage), 40 pour [Quatrième postage](/dofus/quetes/quatrieme-postage), 50 pour [Cinquième postage](/dofus/quetes/cinquieme-postage).",
   "Suite : 60 savons pour [Sixième postage](/dofus/quetes/sixieme-postage), 70 pour [Septième postage](/dofus/quetes/septieme-postage), 80 pour [Huitième postage](/dofus/quetes/huitieme-postage), 90 pour [Neuvième postage](/dofus/quetes/neuvieme-postage), 100 pour [Dixième postage](/dofus/quetes/dixieme-postage).",
   "Suite : 110 savons pour [Onzième postage](/dofus/quetes/onzieme-postage), 120 pour [Douzième postage](/dofus/quetes/douzieme-postage), 130 pour [Treizième postage](/dofus/quetes/treizieme-postage), 140 pour [Quatorzième postage](/dofus/quetes/quatorzieme-postage).",
   "Titres obtenus : 1 savon, Chahuteur Clandestin ; 5, Querelleur Clandestin ; 10, Bagarreur Clandestin ; 50, Lutteur Clandestin ; 75, Combattant Clandestin ; 100, Champion Clandestin.",
   "Cette quête débloque : [Premier postage](/dofus/quetes/premier-postage) · [Deuxième postage](/dofus/quetes/deuxieme-postage) · [Troisième postage](/dofus/quetes/troisieme-postage) · [Quatrième postage](/dofus/quetes/quatrieme-postage) · [Cinquième postage](/dofus/quetes/cinquieme-postage) · [Sixième postage](/dofus/quetes/sixieme-postage) · [Septième postage](/dofus/quetes/septieme-postage) · [Huitième postage](/dofus/quetes/huitieme-postage) · [Neuvième postage](/dofus/quetes/neuvieme-postage) · [Dixième postage](/dofus/quetes/dixieme-postage) · [Onzième postage](/dofus/quetes/onzieme-postage) · [Douzième postage](/dofus/quetes/douzieme-postage) · [Treizième postage](/dofus/quetes/treizieme-postage) · [Quatorzième postage](/dofus/quetes/quatorzieme-postage).",
   "Cette quête compte pour le succès : [Chahuteur clandestin](/dofus/succes/chahuteur-clandestin)."
  ]
 },
 "michel-shel-enquille-un-bouftonmouth": {
  "level": "Niveau minimum : 90",
  "prerequisites": [
   "Niveau minimum : 90",
   "Quête répétable (aléatoirement une fois [Pied joyeux](/dofus/quetes/pied-joyeux) terminée)."
  ],
  "launch": "Clyde Parker — Frigost, La Bourgade [-76,-42]",
  "reward": "440 823 XP ; 7 140 Kamas ; 1 x Kama de glace",
  "plan": "Combats contre les monstres du Champ de glace : au moins 50 monstres pour récolter 50 Dents de sagesse de Boufmouth (drop à 100 %).",
  "important": "Première quête d'une série de 6 quêtes répétables : la première fois, elles doivent être faites dans l'ordre Michel Shel Enquille un Bouftonmouth, [Espèce Menacée](/dofus/quetes/espece-menacee), [Pied joyeux](/dofus/quetes/pied-joyeux), [La mort vous va si bien](/dofus/quetes/la-mort-vous-va-si-bien), [Passe ta larme à gauche](/dofus/quetes/passe-ta-larme-a-gauche), [Une mine patibulaire](/dofus/quetes/une-mine-patibulaire).",
  "steps": [
   "Parle à Clyde Parker en [-76,-42] : il te demande d'exterminer des animaux qui troublent la Bourgade.",
   "Combats les monstres du Champ de glace jusqu'à obtenir 50 Dents de sagesse de Boufmouth (drop à 100 %, donc au moins 50 monstres).",
   "Retourne voir Clyde Parker en [-76,-42] et choisis « Présenter les sinistres trophées ».",
   "Si tu n'as jamais fait la série, continue avec [Espèce Menacée](/dofus/quetes/espece-menacee). Sinon, la quête se relance aléatoirement parmi les 3 premières après [Pied joyeux](/dofus/quetes/pied-joyeux) ; la seconde partie se débloque après les 3 dernières.",
   "Cette quête débloque : [Espèce Menacée](/dofus/quetes/espece-menacee).",
   "Cette quête compte pour le succès : [Chasse gardée](/dofus/succes/chasse-gardee)."
  ]
 },
 "espece-menacee": {
  "level": "Niveau minimum : 90",
  "prerequisites": [
   "Niveau minimum : 90",
   "Quête : [Michel Shel Enquille un Bouftonmouth](/dofus/quetes/michel-shel-enquille-un-bouftonmouth)",
   "Quête répétable (aléatoirement une fois [Pied joyeux](/dofus/quetes/pied-joyeux) terminée)."
  ],
  "launch": "Clyde Parker — Frigost, La Bourgade [-76,-42]",
  "reward": "461 361 XP ; 8 390 Kamas ; 1 x Kama de glace",
  "plan": "Combats contre les monstres de la Forêt des pins perdus : au moins 50 monstres pour récolter 50 Viscères congelés (drop à 100 %).",
  "important": "Deuxième quête de la série de 6 quêtes répétables, à faire dans l'ordre la première fois.",
  "steps": [
   "Parle à Clyde Parker en [-76,-42] : il te demande d'exterminer des animaux qui troublent la Bourgade.",
   "Combats les monstres de la Forêt des pins perdus jusqu'à obtenir 50 Viscères congelés (drop à 100 %, donc au moins 50 monstres).",
   "Retourne voir Clyde Parker en [-76,-42] et choisis « Présenter les sinistres trophées ».",
   "Si tu n'as jamais fait la série, continue avec [Pied joyeux](/dofus/quetes/pied-joyeux). Sinon, tu peux relancer la chasse aléatoire.",
   "Cette quête débloque : [Pied joyeux](/dofus/quetes/pied-joyeux).",
   "Cette quête compte pour le succès : [Chasse gardée](/dofus/succes/chasse-gardee)."
  ]
 },
 "pied-joyeux": {
  "level": "Niveau minimum : 90",
  "prerequisites": [
   "Niveau minimum : 90",
   "Quête : [Espèce Menacée](/dofus/quetes/espece-menacee)",
   "Quête répétable (aléatoirement une fois Pied joyeux terminée)."
  ],
  "launch": "Clyde Parker — Frigost, La Bourgade [-76,-42]",
  "reward": "484 797 XP ; 9 740 Kamas ; 1 x Kama de glace",
  "plan": "Combats contre les monstres du Lac gelé : au moins 50 monstres pour récolter 50 Pieds de Mansot (drop à 100 %).",
  "important": "Terminer cette quête débloque la première partie : les 3 premières quêtes de la série deviennent répétables au hasard.",
  "steps": [
   "Parle à Clyde Parker en [-76,-42] : il te demande d'exterminer des animaux qui troublent la Bourgade.",
   "Combats les monstres du Lac gelé jusqu'à obtenir 50 Pieds de Mansot (drop à 100 %, donc au moins 50 monstres).",
   "Retourne voir Clyde Parker en [-76,-42] et choisis « Présenter les sinistres trophées ».",
   "Si tu n'as jamais fait la série, continue avec [La mort vous va si bien](/dofus/quetes/la-mort-vous-va-si-bien). Sinon, tu peux relancer la chasse aléatoire.",
   "Cette quête débloque : [La mort vous va si bien](/dofus/quetes/la-mort-vous-va-si-bien).",
   "Cette quête compte pour le succès : [Chasse gardée](/dofus/succes/chasse-gardee)."
  ]
 },
 "la-mort-vous-va-si-bien": {
  "level": "Niveau minimum : 140",
  "prerequisites": [
   "Niveau minimum : 140",
   "Quête : [Pied joyeux](/dofus/quetes/pied-joyeux)",
   "Quête répétable (aléatoirement une fois [Une mine patibulaire](/dofus/quetes/une-mine-patibulaire) terminée)."
  ],
  "launch": "Clyde Parker — Frigost, La Bourgade [-76,-42]",
  "reward": "1 107 750 XP ; 12 740 Kamas ; 2 x Kama de glace",
  "plan": "Combats contre les monstres du Berceau d'Alma : 50 Crânes éthérés à récolter (drop à 100 %), donc 50 monstres.",
  "important": "Début de la seconde partie de la série : la quête reçue est tirée au hasard parmi plusieurs après avoir proposé de chasser les monstres dangereux.",
  "steps": [
   "Parle à Clyde Parker en [-76,-42] et propose-lui de chasser les monstres dangereux : une quête aléatoire t'est attribuée.",
   "Combats les monstres du Berceau d'Alma jusqu'à obtenir 50 Crânes éthérés (drop à 100 %, donc 50 monstres).",
   "Retourne voir Clyde pour lui donner tes trophées ; tu peux relancer une quête de chasse.",
   "Si tu n'as jamais fait la série, continue avec [Passe ta larme à gauche](/dofus/quetes/passe-ta-larme-a-gauche).",
   "Cette quête débloque : [Passe ta larme à gauche](/dofus/quetes/passe-ta-larme-a-gauche).",
   "Cette quête compte pour le succès : [Chasse gardée](/dofus/succes/chasse-gardee)."
  ]
 },
 "passe-ta-larme-a-gauche": {
  "level": "Niveau minimum : 140",
  "prerequisites": [
   "Niveau minimum : 140",
   "Quête : [La mort vous va si bien](/dofus/quetes/la-mort-vous-va-si-bien)",
   "Quête répétable (aléatoirement une fois [Une mine patibulaire](/dofus/quetes/une-mine-patibulaire) terminée)."
  ],
  "launch": "Clyde Parker — Frigost, La Bourgade [-76,-42]",
  "reward": "1 141 014 XP ; 14 390 Kamas ; 2 x Kama de glace",
  "plan": "Combats contre les monstres des Larmes d'Ouronigride : 50 Larmes au Rikain à récolter (drop à 100 %), donc 50 monstres.",
  "important": "La quête reçue est tirée au hasard parmi plusieurs après avoir proposé de chasser les monstres dangereux.",
  "steps": [
   "Parle à Clyde Parker en [-76,-42] et propose-lui de chasser les monstres dangereux : une quête aléatoire t'est attribuée.",
   "Combats les monstres des Larmes d'Ouronigride jusqu'à obtenir 50 Larmes au Rikain (drop à 100 %, donc 50 monstres).",
   "Retourne voir Clyde pour lui donner tes trophées ; tu peux relancer une quête de chasse.",
   "Si tu n'as jamais fait la série, continue avec [Une mine patibulaire](/dofus/quetes/une-mine-patibulaire).",
   "Cette quête débloque : [Une mine patibulaire](/dofus/quetes/une-mine-patibulaire).",
   "Cette quête compte pour le succès : [Chasse gardée](/dofus/succes/chasse-gardee)."
  ]
 },
 "une-mine-patibulaire": {
  "level": "Niveau minimum : 140",
  "prerequisites": [
   "Niveau minimum : 140",
   "Quête : [Passe ta larme à gauche](/dofus/quetes/passe-ta-larme-a-gauche)",
   "Quête répétable (aléatoirement une fois Une mine patibulaire terminée)."
  ],
  "launch": "Clyde Parker — Frigost, La Bourgade [-76,-42]",
  "reward": "1 141 014 XP ; 14 390 Kamas ; 2 x Kama de glace",
  "plan": "Combats contre les monstres du donjon Hypogée de l'Obsidiantre (vaincre le boss n'est pas obligatoire) : 40 Larmes magmatiques à récolter (drop à 100 %), donc 40 monstres.",
  "important": "Ici il faut 40 larmes et non 50 : compte au minimum deux donjons à 4 personnages ou un à 8.",
  "steps": [
   "Parle à Clyde Parker en [-76,-42] et propose-lui de chasser les monstres dangereux : une quête aléatoire t'est attribuée.",
   "Combats les monstres du donjon de l'Hypogée de l'Obsidiantre jusqu'à obtenir 40 Larmes magmatiques (drop à 100 %).",
   "Retourne voir Clyde pour lui donner tes trophées ; tu peux relancer une quête de chasse.",
   "La série est alors terminée et la répétabilité des quêtes est débloquée.",
   "Cette quête compte pour le succès : [Chasse gardée](/dofus/succes/chasse-gardee)."
  ]
 },
 "completement-givre": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête journalière.",
   "Le village doit être libéré de l'attaque givrefoux."
  ],
  "launch": "Baka Laïve — Frigost, Le village enseveli [-75,-74]",
  "reward": "1 177 932 XP ; 16 140 Kamas ; 2 x Kama de glace",
  "plan": "Combats contre les monstres de la Crevasse Perge : 50 Givranchys à récolter (drop à 100 %), donc 50 monstres.",
  "important": "La quête ne se lance que si le village est libéré de l'attaque givrefoux.",
  "steps": [
   "Parle à Baka Laïve en [-75,-74] et propose-lui de chasser les créatures dangereuses : une quête aléatoire t'est attribuée.",
   "Combats les monstres de la Crevasse Perge jusqu'à obtenir 50 Givranchys (drop à 100 %, donc 50 monstres).",
   "Retourne voir Baka Laïve pour lui donner tes trophées ; tu peux relancer une quête de chasse.",
   "Cette quête compte pour le succès : [Tire la chasse](/dofus/succes/tire-la-chasse)."
  ]
 },
 "lappel-de-la-foret": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête journalière.",
   "Le village doit être libéré de l'attaque givrefoux."
  ],
  "launch": "Baka Laïve — Frigost, Le village enseveli [-75,-74]",
  "reward": "1 218 693 XP ; 17 990 Kamas ; 2 x Kama de glace",
  "plan": "Combats contre les monstres de la Forêt pétrifiée : 50 Lichens pétrifiés à récolter (drop à 100 %), donc 50 monstres.",
  "important": "La quête ne se lance que si le village est libéré de l'attaque givrefoux.",
  "steps": [
   "Parle à Baka Laïve en [-75,-74] et propose-lui de chasser les créatures dangereuses : une quête aléatoire t'est attribuée.",
   "Combats les monstres de la Forêt pétrifiée jusqu'à obtenir 50 Lichens pétrifiés (drop à 100 %, donc 50 monstres).",
   "Retourne voir Baka Laïve pour lui donner tes trophées ; tu peux relancer une quête de chasse.",
   "Cette quête compte pour le succès : [Tire la chasse](/dofus/succes/tire-la-chasse)."
  ]
 },
 "crocs-en-jambes": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête journalière.",
   "Le village doit être libéré de l'attaque givrefoux."
  ],
  "launch": "Baka Laïve — Frigost, Le village enseveli [-75,-74]",
  "reward": "1 263 486 XP ; 19 940 Kamas ; 2 x Kama de glace",
  "plan": "Combats contre les monstres des Crocs de verre : 50 Objets bizarres à récolter (drop à 100 %), donc 50 monstres.",
  "important": "La quête ne se lance que si le village est libéré de l'attaque givrefoux.",
  "steps": [
   "Parle à Baka Laïve en [-75,-74] et propose-lui de chasser les créatures dangereuses : une quête aléatoire t'est attribuée.",
   "Combats les monstres des Crocs de verre jusqu'à obtenir 50 Objets bizarres (drop à 100 %, donc 50 monstres).",
   "Retourne voir Baka Laïve pour lui donner tes trophées ; tu peux relancer une quête de chasse.",
   "Cette quête compte pour le succès : [Tire la chasse](/dofus/succes/tire-la-chasse)."
  ]
 },
 "ourse-molle": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête journalière.",
   "Le village doit être libéré de l'attaque givrefoux."
  ],
  "launch": "Baka Laïve — Frigost, Village enseveli [-75,-74]",
  "reward": "1 263 486 XP ; 19 940 Kamas ; 2 x Kama de glace",
  "plan": "Combats contre les monstres du Mont Torrideau, de la Ruche des Gloursons ou du donjon : 50 Cuillères à récolter (drop à 100 %), donc 50 monstres.",
  "important": "La quête ne se lance et ne se rend que si le village est libéré de l'attaque givrefoux ; elle est tirée au hasard selon ton niveau parmi les quatre quêtes de Baka Laïve.",
  "steps": [
   "Parle à Baka Laïve en [-75,-74] : il veut que tu extermines des monstres rendus agressifs par la glaciation.",
   "Combats les monstres du Mont Torrideau, de la Ruche des Gloursons ou du donjon jusqu'à obtenir 50 Cuillères (drop à 100 %, donc 50 monstres).",
   "Retourne voir Baka Laïve en [-75,-74] et choisis « Donner les preuves de la chasse ».",
   "Tu peux relancer une quête de chasse du succès [Tire la chasse](/dofus/succes/tire-la-chasse) chaque jour.",
   "Cette quête compte pour le succès : [Tire la chasse](/dofus/succes/tire-la-chasse)."
  ]
 },
 "pas-de-vaccin-pour-les-vilains": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête : [Le mal a dit](/dofus/quetes/le-mal-a-dit)",
   "Quête hebdomadaire."
  ],
  "launch": "Albert Paisse — Frigost, Le port de givre [-80,-45]",
  "reward": "323 643 XP ; 4 195 Kamas ; 1 x Kama de glace ; 1 x Bon de Pharmacie",
  "plan": "1 combat contre un Boufmouth pour obtenir un échantillon de sang.",
  "important": "Quête hebdomadaire : un seul Boufmouth à vaincre suffit.",
  "steps": [
   "Parle au médecin Albert Paisse en [-80,-45] : il veut un échantillon de sang de Boufmouth.",
   "Vaincs un Boufmouth pour récupérer l'échantillon.",
   "Retourne voir Albert Paisse en [-80,-45] et donne-lui l'échantillon pour terminer la quête.",
   "Cette quête compte pour le succès : [Une piqûre de plus](/dofus/succes/une-piqure-de-plus)."
  ]
 },
 "faire-le-tas-de-pins": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Gormor l'Équarrisseur — La forêt des pins perdus [-65,-50]",
  "reward": "1 294 574 XP ; 16 780 Kamas ; 1 x Kama de glace",
  "plan": "1 combat en solo contre un groupe de 3 monstres de la zone (ex. Sanglaciers ou Kaniglous) ; quête répétable toutes les 24 h.",
  "important": "Le combat se déclenche automatiquement à la troisième demande de troncs à Gormor.",
  "steps": [
   "Demande du travail à Gormor l'Équarrisseur en [-65,-50] : il te charge de livrer des troncs à la Bourgade.",
   "Apporte les troncs au Chef Rhonté en [-76,-33] : il t'en réclame davantage.",
   "Retourne voir Gormor en [-65,-50] et redemande des troncs ; il te met en garde contre les créatures sauvages.",
   "Livre ces troncs au Chef Rhonté en [-76,-33] : il en veut encore.",
   "Retourne chez Gormor et redemande des troncs : un groupe de 3 monstres de la zone t'attaque aussitôt (Sanglaciers ou Kaniglous par exemple). Vaincs-les pour avoir tes troncs.",
   "Ramène les troncs au Chef Rhonté en [-76,-33] : il en demande encore.",
   "Retourne chez Gormor en [-65,-50] pour un dernier voyage de Troncs de Pin, puis apporte-les au Chef Rhonté.",
   "Reçois du Chef Rhonté un reçu qui fixe le délai de 24 h avant de pouvoir relancer la quête.",
   "Retourne voir Gormor en [-65,-50] : il n'a plus de troncs, la quête se termine. Reviens dans 24 h.",
   "Cette quête compte pour le succès : [L'hiver sera rude](/dofus/succes/lhiver-sera-rude)."
  ]
 },
 "vacances-sur-glace": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête hebdomadaire."
  ],
  "launch": "Aurore Boréale — Frigost, Le lac gelé [-61,-58] (zaap [-78,-41])",
  "reward": "1 294 574 XP ; 16 780 Kamas ; 1 x Kama de glace",
  "plan": "Rassembler 70 Bois de Tremble et 1 Planche de Gravure.",
  "important": "Quête hebdomadaire : prépare les ressources avant de retourner voir Aurore Boréale.",
  "steps": [
   "Parle à Aurore Boréale en [-61,-58] (zaap [-78,-41]) et demande-lui des informations sur ses projets.",
   "Elle veut bâtir un hôtel de glace et un village sous la glace, mais manque de matériaux : elle réclame 70 Bois de Tremble et 1 Planche de Gravure.",
   "Réunis les 70 Bois de Tremble et la Planche de Gravure.",
   "Retourne la voir en [-61,-58] et donne-lui les ressources pour terminer la quête.",
   "Cette quête compte pour le succès : [Tourisme hivernal](/dofus/succes/tourisme-hivernal)."
  ]
 },
 "adoption-ephemere": {
  "level": "Niveau recommandé : 1",
  "prerequisites": [
   "Quête : [La fonte des glaces](/dofus/quetes/la-fonte-des-glaces)"
  ],
  "launch": "Agnès Péha — Le lac gelé [-63,-58] (zaap [-78,-41])",
  "reward": "1 x Timansot chenapan",
  "plan": "1 Poisskaille ; quête répétable toutes les 24 h.",
  "important": "Le Timansot chenapan donne 10 de prospection pendant 3 combats.",
  "steps": [
   "Parle à Agnès Péha en [-63,-58] : elle recueille les Timansots orphelins et t'en cède un contre un Poisskaille.",
   "Donne-lui 1 Poisskaille.",
   "Reçois un Timansot chenapan (+10 prospection pour 3 combats). La quête peut être relancée dans 24 h.",
   "Cette quête compte pour le succès : [Parent indigne](/dofus/succes/parent-indigne)."
  ]
 },
 "porte-royalmouth-tresor": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête : [Antiroyaliste](/dofus/quetes/antiroyaliste)"
  ],
  "launch": "Truffo — Serre du Royalmouth [-84,-49]",
  "reward": "323 643 XP ; 3 356 Kamas",
  "plan": "1 donjon Serre du Royalmouth ; une clef ou le trousseau de clefs.",
  "important": "Il suffit de vaincre le Royalmouth pour valider la quête.",
  "steps": [
   "Parle à Truffo en [-84,-49] : il te laisse entrer en échange d'une clef ou du trousseau de clefs.",
   "Traverse la serre et vaincs le Royalmouth.",
   "Cette quête compte pour le succès : [Porte, monstre, trésor](/dofus/succes/porte-monstre-tresor)."
  ]
 },
 "porte-mansot-royal-tresor": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [Les joyeux de la couronne](/dofus/quetes/les-joyeux-de-la-couronne)"
  ],
  "launch": "Waldos FieldChester Potcobble — Le lac gelé [-64,-55] (zaap [-78,-41])",
  "reward": "431 180 XP ; 4 476 Kamas",
  "plan": "1 donjon Excavation du Mansot Royal ; une clef du Mansot Royal ou le trousseau.",
  "important": "Il faut atteindre la dernière salle en vainquant le Mansot Royal.",
  "steps": [
   "Parle à Waldos FieldChester Potcobble : il t'invite à entrer dans la grotte derrière lui.",
   "Remets-lui une clef du Mansot Royal ou le trousseau pour accéder à l'excavation.",
   "Atteins la dernière salle et vaincs le Mansot Royal.",
   "Reparle à Waldos, qui te prête sa serviette pour t'essuyer.",
   "Cette quête compte pour le succès : [Porte, monstre, trésor](/dofus/succes/porte-monstre-tresor)."
  ]
 },
 "porte-ben-le-ripate-tresor": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Quête : [Fais dodo, t'auras du gâteau](/dofus/quetes/fais-dodo-tauras-du-gateau)"
  ],
  "launch": "Fantômahawk — Le berceau d'Alma [-60,-84] (zaap [-78,-41])",
  "reward": "443 100 XP ; 5 096 Kamas",
  "plan": "1 donjon Épave du Golandais Violent ; une clef.",
  "important": "Il faut atteindre la dernière salle en vainquant Ben le Ripate.",
  "steps": [
   "Parle à Fantômahawk : Ben lui a tout volé et il te laisse entrer dans l'épave si tu possèdes une clef.",
   "Atteins la dernière salle du donjon en vainquant Ben le Ripate.",
   "Cette quête compte pour le succès : [Porte, monstre, trésor](/dofus/succes/porte-monstre-tresor)."
  ]
 },
 "porte-obsidiantre-tresor": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Lavomatique](/dofus/quetes/lavomatique)"
  ],
  "launch": "Lave Azza — Les larmes d'Ouronigride [-71,-83]",
  "reward": "456 405 XP ; 5 756 Kamas",
  "plan": "1 donjon Hypogée de l'Obsidiantre ; une clef ou le trousseau.",
  "important": "Lave Azza déconseille d'entrer mais te laisse passer avec une clef ou le trousseau.",
  "steps": [
   "Parle à Lave Azza en [-71,-83] : elle te laisse entrer dans l'Hypogée si tu as une clef ou le trousseau.",
   "Vaincs l'Obsidiantre pour atteindre la dernière salle du donjon.",
   "Cette quête compte pour le succès : [Porte, monstre, trésor](/dofus/succes/porte-monstre-tresor)."
  ]
 },
 "porte-tengu-givrefoux-tresor": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave)"
  ],
  "launch": "Givrihaltès — Cavernes Givrefoux [-76,-75]",
  "reward": "471 172 XP ; 6 456 Kamas",
  "plan": "1 donjon Tanière Givrefoux ; une clef ou le trousseau.",
  "important": "Givrihaltès exige une clef ou le trousseau pour te laisser voir le roi.",
  "steps": [
   "Parle à Givrihaltès en [-76,-75] et donne-lui une clef ou le trousseau pour rencontrer le roi.",
   "Vaincs le Tengu Givrefoux pour découvrir la dernière salle du donjon.",
   "Cette quête compte pour le succès : [Porte, monstre, trésor](/dofus/succes/porte-monstre-tresor)."
  ]
 },
 "porte-korriandre-tresor": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Sans ma barbe,quelle barbe](/dofus/quetes/sans-ma-barbe-quelle-barbe)"
  ],
  "launch": "Sylvie Barbe — La forêt pétrifiée [-73,-69]",
  "reward": "487 477 XP ; 7 196 Kamas",
  "plan": "1 donjon Antre du Korriandre ; une clef ou le trousseau.",
  "important": "Sylvie Barbe te laisse entrer contre une clef ou le trousseau.",
  "steps": [
   "Parle à Sylvie Barbe en [-73,-69] : des mineurs ont besoin d'un vaccin à base d'une plante au fond de l'antre du Korriandre, mais personne n'ose y aller.",
   "Donne-lui une clef ou le trousseau pour entrer dans le donjon.",
   "Vaincs le Korriandre pour découvrir la dernière salle.",
   "Cette quête compte pour le succès : [Porte, monstre, trésor](/dofus/succes/porte-monstre-tresor)."
  ]
 },
 "porte-kolosso-tresor": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [Là-haut sur la montagne](/dofus/quetes/la-haut-sur-la-montagne)"
  ],
  "launch": "Professeur Xa — Les crocs de verre [-61,-69] (zaap [-77,-73])",
  "reward": "505 394 XP ; 7 976 Kamas",
  "plan": "1 donjon Cavernes du Kolosso ; une clef ou le trousseau de clefs.",
  "important": "Il faut vaincre le Kolosso pour découvrir la dernière salle des cavernes.",
  "steps": [
   "Parle au Professeur Xa en [-61,-69] (zaap [-77,-73]) : il te fait entrer contre une clef ou le trousseau de clefs.",
   "Vaincs le Kolosso pour découvrir la dernière salle des cavernes.",
   "Cette quête compte pour le succès : [Porte, monstre, trésor](/dofus/succes/porte-monstre-tresor)."
  ]
 },
 "porte-glourseleste-tresor": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Le pic qui glace](/dofus/quetes/le-pic-qui-glace)"
  ],
  "launch": "Willy La Bille — Le Mont Torrideau [-63,-75]",
  "reward": "505 394 XP ; 7 976 Kamas",
  "plan": "1 passage dans le donjon Antichambre des Gloursons, avec une clef ou le trousseau de clefs.",
  "important": "Il suffit de vaincre le Glourséleste pour terminer la quête et accéder à la dernière salle de l'antichambre.",
  "steps": [
   "Parle à Willy La Bille en [-63,-75] : il te laisse entrer en échange d'une clef ou du trousseau de clefs.",
   "Traverse le donjon Antichambre des Gloursons.",
   "Vaincs le Glourséleste pour découvrir la dernière salle de l'antichambre.",
   "Cette quête compte pour le succès : [Porte, monstre, trésor](/dofus/succes/porte-monstre-tresor)."
  ]
 },
 "le-calendrier-des-recoltes": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Lancement automatique en démarrant une quête de récolte de la Bourgade",
  "reward": "Aucune",
  "plan": "Une quête de récolte de la Bourgade à terminer (une seule fois par jour).",
  "important": "La quête ne peut être faite qu'une fois par jour ; elle se lance toute seule à ton premier départ de quête de récolte de la journée.",
  "steps": [
   "Lance l'une des quêtes de récolte de la Bourgade pour la première fois de la journée : celle-ci démarre automatiquement.",
   "Termine la quête de récolte pour achever Le calendrier des récoltes.",
   "Quêtes de récolte concernées : Michons Fleuris (Alchimiste) ; On se lève tous pour Annette (Paysan) ; Heureusement il a faim, Duss (Pêcheur) ; Mmmh, Shab Al (Chasseur) ; Mines Anti-personnel (Mineur) ; Chaudière au charbon (Bûcheron).",
   "Cette quête compte pour le succès : [Intérimaire frigostien](/dofus/succes/interimaire-frigostien)."
  ]
 },
 "jaurais-voulu-etre-un-artisan": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Lancement automatique en démarrant une quête d'artisanat de la Bourgade",
  "reward": "Aucune",
  "plan": "Une quête d'artisanat de la Bourgade à terminer (une seule fois par jour).",
  "important": "La quête ne peut être faite qu'une fois par jour ; elle se lance toute seule à ton premier départ de quête d'artisanat de la journée.",
  "steps": [
   "Lance l'une des quêtes d'artisanat de la Bourgade pour la première fois de la journée : celle-ci démarre automatiquement.",
   "Termine la quête d'artisanat pour achever J'aurais voulu être un artisan.",
   "Quêtes concernées : C'est bon pour le moral (Paysan 200) ; Le jeu du Slibou (Sculpteur 200) ; Gastronomie en Culotte Courte (Pêcheur 200) ; Marche ou tombe (Cordonnier 200) ; Dessine-moi un bouton (Tailleur 200) ; Une famille en or (Bijoutier 200) ; Du plomb dans la cervelle (Chasseur 200) ; Caisse qui dit (Bricoleur 200).",
   "Autres quêtes concernées : Monsieur n'est pas une tapette, Scie sans soixante si, Aux armes, citoyens !, Couic ! Quand tu nous tiens, Tourner ma neige (Forgeron 200) ; Tir au but, Mener à la baguette (Sculpteur 200) ; L'ultime rempart (Façonneur 200).",
   "Cette quête compte pour le succès : [Intérimaire frigostien](/dofus/succes/interimaire-frigostien)."
  ]
 },
 "et-lemmental": {
  "level": "Niveau recommandé : 163",
  "prerequisites": [
   "Quête : [Un volcan s'éteint](/dofus/quetes/un-volcan-seteint)",
   "Avoir 1 x Amulette Ementaire équipée pour lancer la quête"
  ],
  "launch": "Oynop — Larmes d'Ouronigride [-73,-84]",
  "reward": "2 282 028 XP ; 1 x Amulette Ementaire Deluxe",
  "plan": "1 Amulette Ementaire équipée, 1 Corde d'escalade, 1 Fiole à élément, l'aide d'un ami, puis 5 Pierre d'Atomystique, 1 Téphra d'Atomystique, 5 Cœur de Crapeur, 1 Œuf de Crapeur, 5 Résidu de Solfataré et 1 Ulna de Solfataré.",
  "important": "Le jet et les éventuels exos de ton Amulette Ementaire disparaissent au profit de la nouvelle amulette.",
  "steps": [
   "Équipe l'Amulette Ementaire (craft avec une Pierre de chaque élément, ou achat en HDV) puis parle à Oynop en [-73,-84].",
   "Une Pierre se fusionne à l'atelier de forgemagie avec 4 fragments différents de chaque élément. Les fragments viennent des Apewicubes, très rares : drop sur les monstres de La Bourgade, Port de givre, Champs de glace, Forêt des pins perdus et Lac gelé ; récolte sur les blocs de glace des donjons Mansot Royal et Tengu Givrefoux ; ou plume vibrante du mansot royal ([Un gros cube, un p'ti cube](/dofus/quetes/un-gros-cube-un-pti-cube)).",
   "Montre l'amulette à Oynop.",
   "Va à l'atelier des alchimistes en [-81,-44] et demande une potion de brise quadramentale à Éric : il n'en a pas et t'envoie voir Hel Munster.",
   "Rejoins Hel Munster dans le Bois des Arak-haï en [-5,-13] : il t'explique comment obtenir la potion.",
   "Prépare une Corde d'escalade (30 Chanvre, 5 Fil de Soie, 1 Fil de Néfileuse) et une Fiole à élément (10 Silicate, 1 Eau Potable), par craft ou achat.",
   "Retrouve un ami en [-22,-27].",
   "Pour descendre la falaise : place ton ami sur la case bleue à gauche du petit rocher, mets-toi sur la case rouge devant la paroi à plante grimpante, clique sur la plante (Corde d'escalade dans l'inventaire), puis place-toi sur la croix au sol : tu obtiens la Potion de brise quadramentale.",
   "Pour repartir, place-toi sur la case rouge indiquée.",
   "Retourne voir Oynop en [-73,-84] et donne-lui la potion.",
   "Apporte-lui ensuite 5 Pierre d'Atomystique, 1 Téphra d'Atomystique, 5 Cœur de Crapeur, 1 Œuf de Crapeur, 5 Résidu de Solfataré et 1 Ulna de Solfataré.",
   "Reçois l'Amulette Ementaire Deluxe : la quête est terminée.",
   "Cette quête compte pour le succès : [Ondine ensemble ce soir](/dofus/succes/ondine-ensemble-ce-soir)."
  ]
 },
 "chaud-du-s-l-i-p": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête à faire entre 20h00 et 8h00",
   "Dépôt de ravitaillement entamé, jusqu'à ce que la quête indique de faire celle-ci"
  ],
  "launch": "Hypogée de l'Obsidiantre — [-71,-83]",
  "reward": "4 874 772 XP ; 71 960 Kamas ; 10 x Kama de glace ; 1 x Bitte d'amarrage",
  "plan": "Donjons Serre du Royalmouth et Hypogée de l'Obsidiantre ; 5 Laine de Yokaï Givrefoux, 5 Malléole de Yomi Givrefoux, 1 Queue de Yomi Givrefoux, 5 Laine de Maho Givrefoux, 1 Cuir de Maho Givrefoux, 5 Lamelle de Dramanite, 1 Pédoncule de Fongeur ; un slip (Slip du Chef Bwork, Slip de Rechange du Captain Chafer ou autre).",
  "important": "Les PNJ ne sont présents qu'entre 20h00 et 8h00 et le village enseveli doit être libéré pour leur parler. Si tu craftes ton slip, ne le vends pas : il servira pour [Mission Solution](/dofus/quetes/mission-solution).",
  "steps": [
   "Entre dans l'Hypogée de l'Obsidiantre en [-71,-83] ; dans la première salle, prends à gauche jusqu'aux PNJ de la quête.",
   "Parle à Surlah Taite : il t'envoie voir Lulu, Lebar et Lesson. Parle à chacun pour mettre la quête à jour.",
   "Réunis les ressources pour Bowisse : 5 Laine de Yokaï Givrefoux, 5 Malléole de Yomi Givrefoux, 1 Queue de Yomi Givrefoux, 5 Laine de Maho Givrefoux, 1 Cuir de Maho Givrefoux, 5 Lamelle de Dramanite et 1 Pédoncule de Fongeur.",
   "Va en [5,1] et donne-les à Bowisse ; ferme le dialogue, puis rouvre-le pour récupérer le caleçon confectionné.",
   "Procure-toi un slip (Slip du Chef Bwork, Slip de Rechange du Captain Chafer, Slip du Captain Chafer, Subligar de Barbéryl, Slipwaïï, Slip de Khan Karkass ou Slip Iholo ; tous les slips, strings et caleçons semblent convenir, prends le moins cher).",
   "Rends-toi au donjon du Royalmouth en [-84,-49] et fais toutes les salles.",
   "Face au boss, équipe uniquement ton slip (Dofus et trophées autorisés) et vaincs le Royalmouth ; des alliés équipés normalement peuvent t'aider.",
   "Cherche les trois plantes soufrières : la première à Feudala en [17,-34], la deuxième dans un souterrain de la Désolation de Sidimote en [-20,22], la troisième après avoir battu l'Obsidiantre dans son donjon en [-71,-83] (salle avant la sortie).",
   "Apporte les 3 plantes à Asselo dans le village enseveli en [-76,-71] pour obtenir un parfum soufrier.",
   "Retourne dans la première salle du donjon de l'Obsidiantre et donne le parfum à Lulu Cotte.",
   "Parle à Lebar pour lui raconter ton exploit contre le Royalmouth.",
   "Donne le caleçon de Bowisse à Lesson.",
   "Parle à Surlah Taite pour terminer la quête.",
   "Cette quête compte pour le succès : [Slip ou caleçon ?](/dofus/succes/slip-ou-calecon)."
  ]
 },
 "rappel-a-la-vie": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Les derniers rescapés](/dofus/quetes/les-derniers-rescapes) lancée"
  ],
  "launch": "Darwin Chester — Entrée du château de Harebourg [-65,-76]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 6 x Kama de glace ; 1 x Carapace de Termystique",
  "plan": "1 combat (faisable en groupe) contre Biofiente, plus quelques combats dans la zone des Jardins d'Hiver pour les Résidu d'alchillusion (drop à 100 %).",
  "important": "Parle au Professeur Imagarihs avant le combat pour que la quête avance chez tous les membres du groupe.",
  "steps": [
   "Parle à Darwin Chester : il te charge de retrouver le Professeur Imagarihs, parti faire des recherches sur les remparts.",
   "Va en [-60,-73] et clique sur la caisse en bas à gauche pour obtenir l'Extrait du Carnet du Professeur Imagarihs.",
   "Rejoins le Professeur Imagarihs en [-58,-72] et écoute son histoire : il a créé par erreur un monstre, Biofiente.",
   "Combats Biofiente (en groupe possible). Sorts : Sporange mécanique (+2 PM pour 2 tours à lui et ses alliés), Nuage de spores (affaiblit et vole 2 PA), Morsure virulente (dégâts de feu, déclenche des dégâts d'eau à chaque tour pendant 4 tours, 15 % d'érosion), Caduk (dégâts neutres et vol de 4 PM, 2 fois par tour), Stigmatraque (dégâts de terre en croix, vol de PA, poussée), Vignes Agrippantes (-50 % de résistance et pesanteur sur les ennemis en ligne).",
   "Après le combat, reparle au Professeur inerte et prends la Note du Professeur Imagarihs dans sa main.",
   "Récupère des Résidu d'alchillusion en combattant les monstres de la zone des Jardins d'Hiver (drop à 100 %).",
   "Va en [-61,-69], descends les escaliers et clique sur les fleurs bleues au milieu de la map pour obtenir des Feuilles de paie.",
   "Va voir Bisale Vinlenta en [-72,-31] et demande-lui des Pétales Ofsynfonia en lui expliquant que c'est pour aider Imagarihs.",
   "Apporte les trois ingrédients à Éric Azaraille en [-81,-44] et montre-lui la note du Professeur : il fabrique un Antidote pour le Professeur Imagarihs.",
   "Retourne voir le Professeur en [-58,-72] et utilise l'antidote pour le réanimer ; il décide de disparaître.",
   "Rejoins Darwin Chester en [-65,-76] et annonce-lui la disparition du Professeur.",
   "Cette quête compte pour le succès : [Mais où qu'ils sont les Frigostiens ?](/dofus/succes/mais-ou-quils-sont-les-frigostiens)."
  ]
 },
 "moteur-a-explosion": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Les derniers rescapés](/dofus/quetes/les-derniers-rescapes) lancée"
  ],
  "launch": "Karla Shnikoff — Entrée du château de Harebourg [-65,-76]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 6 x Kama de glace ; 1 x Queue de Brikoglours",
  "plan": "3 combats (faisables en groupe) contre des Brikoléreux et des monstres de la zone.",
  "important": "Si tu perds un combat, Idrissa Boteur disparaît : reprends-le à l'endroit où tu l'avais pris comme personnage suiveur. Les combats comptent même perdus.",
  "steps": [
   "Parle à Karla Shnikoff : elle t'envoie voir Idrissa Boteur.",
   "Va en [-51,-78] (Remparts à vent) et parle à Idrissa Boteur : tu dois l'escorter jusqu'au transporteur de Sylargh. Il te suit.",
   "Rends-toi en [-49,-82] : un groupe de 2 monstres de la zone t'agresse. Combat possible en groupe, mais seul le personnage agressé avance dans la quête ; la quête avance même en cas de défaite.",
   "Fouille le rebord du rempart : des Brikoléreux enlèvent Idrissa.",
   "Poursuis-les jusqu'en [-54,-83] puis suis le chemin jusqu'en [-53,-84].",
   "Parle à Idrissa Boteur et défends-le contre ses ravisseurs (combat possible en groupe, quête mise à jour pour tous). Les sorts des monstres figurent dans la page du Transporteur de Sylargh.",
   "Reparle à Idrissa : il veut récupérer sa Caisse d'outils et sa Caisse d'explosifs.",
   "Reprends le chemin inverse et récupère la Caisse d'outils en [-54,-86].",
   "Remonte les escaliers et reviens en [-49,-82] pour récupérer la Caisse d'explosifs.",
   "Retourne voir Idrissa en [-53,-84] et donne-lui les deux caisses ; il te demande de l'amener au Transporteur de Sylargh et te suit de nouveau.",
   "Va à droite de l'entrée du Transporteur de Sylargh en [-51,-86] et parle à Idrissa.",
   "Des Brikoléreux t'attaquent pour que tu fasses diversion pendant qu'Idrissa pose ses explosifs (combat possible en groupe, quête mise à jour même en cas de défaite).",
   "Retourne voir Karla Shnikoff en [-65,-76] et annonce-lui la réussite de la mission d'Idrissa.",
   "Cette quête compte pour le succès : [Mais où qu'ils sont les Frigostiens ?](/dofus/succes/mais-ou-quils-sont-les-frigostiens)."
  ]
 },
 "la-fifile-a-son-papa": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Les derniers rescapés](/dofus/quetes/les-derniers-rescapes) lancée"
  ],
  "launch": "Baron d'Ouillard — Entrée du château de Harebourg [-68,-78]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 6 x Kama de glace ; 1 x Cervelle de Peunch",
  "plan": "Aucun combat ; plus de 500 dans une caractéristique (agilité, force, chance ou intelligence) pour le choix de dialogue avec le Serviteur du Marquis.",
  "important": "Une seule caractéristique supérieure à 500 suffit pour convaincre le Serviteur du Marquis.",
  "steps": [
   "Parle au Baron d'Ouillard : sa petite-fille Diana a disparu et il te demande de la retrouver.",
   "Va au zaap en [-67,-77] et interroge Ness Gessé : Diana a tenté de l'utiliser puis s'est dirigée vers le transporteur à l'ouest.",
   "Parle au Pilote de la compagnie Asfog et Fils en [-73,-84] et demande-lui de t'emmener là où il est allé ce jour-là.",
   "Cherche des traces en [-62,-90] et parle à Emma Sculai : elle a entendu des cris venant d'une caisse portée par deux hommes qui ont pris le transporteur.",
   "Retourne au transporteur en [-66,-93] (ou potion de rappel puis zaap et transporteur le plus proche) et demande au Pilote si des gens du Marquis Petrovitchi l'ont utilisé. Il avoue avoir menti et indique qu'ils iront à la Taverne d'Argent.",
   "Va dans la Bourgade en [-77,-44] et interroge Walter Aygo : les serviteurs ont décommandé, mais parlent souvent avec Germain Danlsak.",
   "Descends à la cave interroger Germain Danlsak : si c'était vrai, la marchandise serait entreposée dans une cave.",
   "Va voir Valy Domidat, le bricoleur, en [-75,-38] et demande son aide pour forcer la cave du Marquis Petrovitchi ; elle fait croire au Marquis qu'il a gagné une rénovation.",
   "Entre dans la cave du Marquis Petrovitchi en [-80,-44].",
   "Examine la Chachatte Empaillée : elle porte un collier au nom de Diana.",
   "Parle au Serviteur du Marquis et choisis une méthode : intimider (force > 500), raisonner (intelligence > 500), bluffer (chance > 500) ou embrouiller (agilité > 500).",
   "Prends la Chachatte Rousse empaillée.",
   "Rapporte-la au Baron d'Ouillard en [-68,-78] et donne-la-lui.",
   "Cette quête compte pour le succès : [Mais où qu'ils sont les Frigostiens ?](/dofus/succes/mais-ou-quils-sont-les-frigostiens)."
  ]
 },
 "mutinerie-chez-les-armutins": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Les derniers rescapés](/dofus/quetes/les-derniers-rescapes) lancée",
   "Quête : [Chauffage à moindre frais](/dofus/quetes/chauffage-a-moindre-frais) à terminer pour poursuivre la quête à un moment"
  ],
  "launch": "Mina Spirite — Entrée du château de Harebourg [-68,-78]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 6 x Kama de glace ; 1 x Moustache de Frimar",
  "plan": "1 combat (faisable en groupe, jusqu'à 7 joueurs) contre 5 monstres de la zone, en protégeant Kasper Erra.",
  "important": "Les monstres sont invulnérables : protège Kasper Erra pendant 11 tours, après quoi son Exorcisme les tue tous. Si Kasper meurt, le combat est à refaire.",
  "steps": [
   "Parle à Mina Spirite : elle veut briser le lien entre les Armutins et Missiz Frizz grâce à l'enchanteur Merrin Lencastré.",
   "Va voir Merrin Lencastré en [-69,-85] et dis-lui que tu viens de la part de Mina : il réclame une statuette et une bougie magique pour faire fondre la glace.",
   "Va en [-65,-76] voir Karla Shnikoff et demande-lui une bougie magique pour un exorcisme.",
   "Va en [-69,-89] en haut des remparts et clique sur le bloc de glace pour libérer la Statuette de Pashushu ; une bourrasque te ramène sous les remparts.",
   "Rends la statuette à Merrin Lencastré en [-69,-85] : elle doit d'abord être enchantée.",
   "Va voir Judas Sticau en [-68,-85] (avoir terminé [Chauffage à moindre frais](/dofus/quetes/chauffage-a-moindre-frais)) et demande-lui d'enchanter la Statuette de Pashushu.",
   "Rapporte la statuette enchantée à Merrin en [-69,-85] et prends de ses nouvelles : il devient fantôme et te conseille de trouver Kasper Erra.",
   "Rejoins Kasper Erra dans la Tourbière nauséabonde, île d'Otomaï, en [-62,-10] (zaap [-46,18]) et insiste pour qu'il t'aide.",
   "Retourne en [-69,-85] (bas des remparts) et donne la statuette à Kasper Erra.",
   "Dis à Kasper que tu es prêt à le défendre : 5 monstres de la zone t'agressent (7 combattants maximum, Kasper prenant la dernière place).",
   "Tiens 11 tours sans que Kasper meure : son sort Exorcisme tue alors tous les ennemis à son tour 11. Repousse-le, protège-le et ralentis les monstres ; sa Protection contre les esprits réduit les dégâts et rend 100 PV. Sorts des monstres : page du Donjon Forgefroide de Missiz Frizz.",
   "Reparle à Kasper pour le remercier.",
   "Retourne voir Mina Spirite en [-68,-78] et annonce-lui la réussite de l'exorcisme.",
   "Cette quête compte pour le succès : [Mais où qu'ils sont les Frigostiens ?](/dofus/succes/mais-ou-quils-sont-les-frigostiens)."
  ]
 },
 "au-dela-du-mur": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Les derniers rescapés](/dofus/quetes/les-derniers-rescapes)"
  ],
  "launch": "Pied de la Tour de la Clepsydre — [-61,-81]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 6 x Kama de glace ; 10 x Broderie de Nileza",
  "plan": "Donjon Laboratoire de Nileza (1 fois) et 1 combat contre des Stalaks errants (à 8 joueurs c'est largement faisable). Scaphandre à porter pour entrer aux Géofourneaux.",
  "important": "Dans la dernière salle du donjon de Nileza, clique d'abord sur la machine à droite de la map avant de lancer le combat. Pense à faire en même temps [Chaud et froid](/dofus/quetes/chaud-et-froid).",
  "steps": [
   "Parle à Hazieff Taroun dans les Géofourneaux (scaphandre obligatoire) : il s'inquiète pour Jean Neige, qui lui apporte nourriture et magazines Olala et n'a plus donné de nouvelles.",
   "Interroge le Baron d'Ouillard en [-68,-78] : Jean, son Bras Droit, doit trouver le point faible de chaque maître-artisan (déguisé en jardinier pour Nileza, caché dans une caisse de pièces détachées pour Sylargh, notable en manque d'affection pour Klime).",
   "Va dans les Laboratoires de Nileza en [-59,-74] ; dans la dernière salle du donjon, clique sur la machine à droite avant le combat.",
   "Vaincs Nileza dans son donjon, puis interroge-la sur son jardinier : elle l'a renvoyé car il était incapable.",
   "Va à l'entrée du Transporteur de Sylargh en [-52,-87] et demande à Hiroze où sont les caisses de pièces détachées : elles sont dans un entrepôt.",
   "Entre dans l'entrepôt en [-52,-84] et clique sur les caisses : Jean y était, mais n'y est plus.",
   "Va voir Domie Natrix en [-63,-93] et demande si un notable en quête d'excitation est passé.",
   "Retourne voir le Baron d'Ouillard en [-68,-78] : il te demande d'entrer à une soirée privée de Klime pour trouver le Seigneur Petitorteil, alias Jean Neige.",
   "Va voir Hazieff Taroun en [-61,-81] (scaphandre) et demande une invitation : tu reçois l'Invitation d'Hazieff Taroun.",
   "Montre l'invitation à Domie Natrix en [-63,-93] (zaap [-67,-77]) pour accéder à la salle 8.",
   "Parle à tout le monde pour constater que Jean n'est pas là, puis parle à la Maîtresse K pour sortir.",
   "Va voir Noo en [-71,-88] : il a sympathisé avec un certain Jean parti vers le Sud.",
   "Sous les remparts en [-71,-83], parle au Stalak errant et combats-le (groupe possible, quête mise à jour pour tous ; 2 monstres très résistants et puissants, mêmes sorts que dans la Forgefroide de Missiz Frizz et le Laboratoire de Nileza).",
   "Parle à l'esprit de Jean Neige : il a bu une potion de Nileza et est devenu un Armutin, puis t'attend au phénix.",
   "Rejoins-le au phénix en [-57,-81] et dis-lui qu'Hazieff est inquiet.",
   "Va voir Hazieff Taroun en [-61,-81] : annonce-lui que Jean va bien et qu'il a son dernier numéro d'Olala.",
   "Cette quête débloque : [Crise d'ex-Emma](/dofus/quetes/crise-dex-emma).",
   "Cette quête compte pour le succès : [Mais où qu'ils sont les Frigostiens ?](/dofus/succes/mais-ou-quils-sont-les-frigostiens)."
  ]
 },
 "crise-dex-emma": {
  "level": "Niveau minimum : 190",
  "prerequisites": [
   "Niveau minimum : 190",
   "Quête : [Au-delà du mur](/dofus/quetes/au-dela-du-mur)",
   "Quête : [Il faut mettre un terme aux maîtres](/dofus/quetes/il-faut-mettre-un-terme-aux-maitres) pour accéder à la Tour de la Clepsydre"
  ],
  "launch": "Baron d'Ouillard — Entrée du château de Harebourg [-68,-78]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 6 x Kama de glace ; 1 x Bec de Strigide",
  "plan": "1 combat (faisable en groupe) contre Emma Sculai et ses Sinistros, dans la Tour de la Clepsydre.",
  "important": "Pour que le combat compte pour tout le groupe, chaque joueur doit avoir parlé à Emma sans avoir lancé le combat.",
  "steps": [
   "Parle au Baron d'Ouillard : Jean Neige est revenu, le Comte est devenu fou à cause du Dofus des Glaces, et Emma Sculai a disparu.",
   "Parle à Mina Spirite sur la même map : elle te confie des biscuits à faire analyser.",
   "Va voir Éric en [-81,-44] ; reparle-lui après l'analyse : les biscuits contiennent un remède alchimique qui assomme.",
   "Rapporte les résultats à Mina Spirite en [-68,-78] : les biscuits étaient destinés à Merrin Lencastré. Elle te demande de voir Idrissa pour savoir s'il a parlé de sa mission à Emma Sculai.",
   "Retrouve Idrissa dans les grottes gelées en [-71,-72] (transporteur des crocs de verre, puis le nord) et parle-lui : il avoue avoir parlé à Emma de l'exorcisme et du sabotage du transporteur de Sylargh.",
   "Rapporte-le au Baron d'Ouillard en [-68,-78] : la fuite vient d'Emma, enquête sur elle.",
   "Interroge Ness Gessé en [-67,-77] : Emma s'intéresse au fonctionnement du zaap.",
   "Interroge Darwin Chester en [-65,-76] : Emma a un crâne avec deux tourmenteurs et une rose tatoués.",
   "Parle à Karla Shnikoff sur la même map : Emma se promène en tenue légère pour distraire les gardes, et s'est disputée avec la chachatte du Baron.",
   "Fais ton rapport au Baron en [-68,-78] : il te demande de retrouver Emma et de la tuer.",
   "Entre dans la Tour de la Clepsydre en [-58,-86] (après [Il faut mettre un terme aux maîtres](/dofus/quetes/il-faut-mettre-un-terme-aux-maitres)). Monte au 2e étage, va sur la map du haut et clique sur la carte posée sur la caisse : tu obtiens les Notes de Missiz Frizz.",
   "Reviens à la map centrale, monte au 3e étage et va sur la map en haut à gauche.",
   "Attaque Emma Sculai et ses Sinistros. Sorts d'Emma : Pulsion hormonale (invulnérable au 1er tour), Invisibilité visuelle (rend un allié invisible, +3 PM et +10 CC), Double non-conforme (invoque un double, tous les 5 tours), Poisse insidieusement empoissonnée (minimise les effets aléatoires), Repérage perceptif (dégâts d'intelligence, vol de 50 d'intelligence, attire de 2 cases), Attaque mortellement mortelle (900 de terre à 2 PO max, 3 fois par tour). Sorts des Sinistros : page du Donjon du Comte Harebourg.",
   "Récupère le Carnet d'Emma Sculai, puis reparle à Emma au sujet des notes de Missiz Frizz : elle avoue tout (meurtre de la fille du Professeur Imagarihs, ordres de Missiz Frizz) puis se suicide. Tu obtiens le Secret d'Emma Sculai.",
   "Retourne voir le Baron d'Ouillard en [-68,-78] et confie-lui le Secret d'Emma Sculai.",
   "Cette quête compte pour le succès : [Mais où qu'ils sont les Frigostiens ?](/dofus/succes/mais-ou-quils-sont-les-frigostiens)."
  ]
 },
 "le-tour-de-guet": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [La vie de château](/dofus/quetes/la-vie-de-chateau) lancée"
  ],
  "launch": "Baron d'Ouillard — Entrée du château de Harebourg [-68,-78]",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 4 x Kama de glace ; 10 x Astragale de Mécanofoux",
  "plan": "1 combat (faisable en groupe) contre un Mécanofoux, sur un tour complet des remparts.",
  "important": "Il faut découvrir toutes les cartes des remparts ; le seul combat se déroule à l'Escalier du Bastion.",
  "steps": [
   "Parle au Baron d'Ouillard : il t'intègre à la garde du Jour sans Fin comme membre honoraire et t'envoie patrouiller sur les remparts.",
   "Fais le tour des remparts en découvrant toutes les cartes, en partant vers la droite.",
   "Passe par la Tourelle de l'Alchimiste, l'Escalier des Jardins, l'Entrée du laboratoire, le Transporteur des Jardins, la Tourelle du Brigandin et le Transporteur du Vent.",
   "Continue jusqu'à l'Entrée du Transporteur de Sylargh, recule d'une map, puis rejoins l'Escalier du Vent et la Tourelle du Bricoleur.",
   "Passe devant l'Entrée des Salons privés de Klime, monte l'Escalier de la Tannerie, puis passe le Transporteur de la Tannerie et la Tourelle du Cordonnier.",
   "Descends jusqu'à l'Escalier du Bastion et parle au Mécanofoux.",
   "Prends la sacoche du Messager Grippé pour lancer le combat (groupe possible, quête mise à jour pour tous). Sorts : Pétarade (dégâts d'eau, retire 4 PM, pousse d'1 case, en ligne droite sans ligne de vue), Rota Pousse (boost de dommages de poussée et poussée de 3 cases au corps à corps pendant 2 tours).",
   "Tu obtiens la Sacoche de Messager. Termine la patrouille : Entrée de la Forgefroide de Missiz Frizz, Transporteur du Bastion et Tourelle de la Forgemage.",
   "Annonce au Baron que la patrouille s'est bien passée et donne-lui la sacoche : il te l'envoie faire ouvrir par Ness Gessé.",
   "Donne la sacoche à Ness Gessé, sur la map de droite devant le zaap : elle la désamorce.",
   "Reparle au Baron sur la map adjacente pour lui dire que Ness a la sacoche.",
   "Cette quête débloque : [Guerre froide](/dofus/quetes/guerre-froide).",
   "Cette quête compte pour le succès : [Noblesse oblige](/dofus/succes/noblesse-oblige)."
  ]
 },
 "guerre-froide": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Le tour de guet](/dofus/quetes/le-tour-de-guet)"
  ],
  "launch": "Baron d'Ouillard — Entrée du château de Harebourg [-68,-78]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 4 x Kama de glace ; 10 x Oeil de Harrogant ; 10 x Sang de Ventrublion ; 10 x Bave de Nessil ; 10 x Canine de Kanimate",
  "plan": "Combats contre des monstres de plusieurs zones : 5 monstres par zone.",
  "important": "Tu dois tuer 5 monstres de chaque zone avant de retourner voir le Baron.",
  "steps": [
   "Parle au Baron d'Ouillard à la suite de la quête précédente : il veut que tu casses les jouets des maîtres-artisans de Harebourg.",
   "Tue 5 monstres de chaque zone.",
   "Retourne voir le Baron d'Ouillard en [-68,-78] : Ness a ouvert la sacoche et y a trouvé un message illisible.",
   "Cette quête débloque : [Les desseins de Sylargh](/dofus/quetes/les-desseins-de-sylargh).",
   "Cette quête compte pour le succès : [Noblesse oblige](/dofus/succes/noblesse-oblige)."
  ]
 },
 "les-desseins-de-sylargh": {
  "level": "Niveau minimum : 180",
  "prerequisites": [
   "Niveau minimum : 180",
   "Quête : [Guerre froide](/dofus/quetes/guerre-froide)"
  ],
  "launch": "Baron d'Ouillard — Entrée du château de Harebourg [-68,-78]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 4 x Kama de glace ; 2 x Laine de Sylargh",
  "plan": "1 passage dans le donjon Transporteur de Sylargh ; 3 000 Kamas pour la traduction du message.",
  "important": "Dans la salle 3 du donjon, il faut cliquer sur la Carte aérienne inachevée avant de continuer. Pense à faire en même temps [Chaud et froid](/dofus/quetes/chaud-et-froid).",
  "steps": [
   "Parle au Baron d'Ouillard : il te confie le message illisible de Sylargh (Message Énigmatique) ; double-clique dessus pour le lire.",
   "Le message est écrit en gobelin : chaque lettre est reculée d'une lettre dans l'alphabet.",
   "Va dans la Plaine de Sakaï en [-53,-41] (zaap [7,-4]) et parle à Gobiling, le gobelin tout bleu.",
   "Demande-lui de traduire le message contre 3 000 Kamas, puis double-clique sur le Message Traduit pour le lire.",
   "Rapporte la traduction au Baron d'Ouillard en [-68,-78] : il te demande de fouiller le transporteur de Sylargh.",
   "Va à l'entrée du Transporteur de Sylargh en [-52,-87] et lance le donjon.",
   "En salle 3, clique sur la Carte aérienne inachevée posée sur une caisse pour l'obtenir.",
   "Termine le donjon et vaincs Sylargh.",
   "Avant de partir, montre la carte à Sylargh : il explique que Klime recopiera son plan sur une peau magique pour guider les armutins hors du château.",
   "Retourne voir le Baron d'Ouillard en [-68,-78] et expose-lui les plans des maîtres-artisans ; propose-lui d'aller voir Klime.",
   "Cette quête débloque : [Vous avez demandé la peau lisse ?](/dofus/quetes/vous-avez-demande-la-peau-lisse).",
   "Cette quête compte pour le succès : [Noblesse oblige](/dofus/succes/noblesse-oblige)."
  ]
 },
 "vous-avez-demande-la-peau-lisse": {
  "level": "Niveau minimum : 180",
  "prerequisites": [
   "Niveau minimum : 180",
   "Quête : [Les desseins de Sylargh](/dofus/quetes/les-desseins-de-sylargh)"
  ],
  "launch": "Baron d'Ouillard — Entrée du château de Harebourg [-68,-78]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 4 x Kama de glace ; 2 x Moustache de Klime",
  "plan": "1 passage dans le donjon Salons privés de Klime.",
  "important": "La Peau Magique se récupère en salle 3 du donjon. Pense à faire en même temps [Chaud et froid](/dofus/quetes/chaud-et-froid).",
  "steps": [
   "Parle au Baron d'Ouillard : il t'ordonne de récupérer la peau magique dont Sylargh a parlé.",
   "Va en [-63,-93] et lance le donjon des Salons privés de Klime.",
   "En salle 3, clique sur la commode jaune pour obtenir la Peau Magique.",
   "Termine le donjon et vaincs Klime.",
   "Parle à Klime et montre-lui la peau : il avoue que tu as peut-être retardé les plans de Missiz, qui possède déjà une carte et prépare l'attaque du Village Enseveli.",
   "Va informer le Baron d'Ouillard en [-68,-78] et donne-lui la peau et la carte inachevée.",
   "Cette quête débloque : [La dernière carte](/dofus/quetes/la-derniere-carte).",
   "Cette quête compte pour le succès : [Noblesse oblige](/dofus/succes/noblesse-oblige)."
  ]
 },
 "la-derniere-carte": {
  "level": "Niveau minimum : 180",
  "prerequisites": [
   "Niveau minimum : 180",
   "Quête : [Vous avez demandé la peau lisse ?](/dofus/quetes/vous-avez-demande-la-peau-lisse)"
  ],
  "launch": "Baron d'Ouillard — Entrée du château de Harebourg [-68,-78]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 4 x Kama de glace ; 2 x Poil d'aisselle de Missiz Frizz",
  "plan": "1 passage dans le donjon Forgefroide de Missiz Frizz.",
  "important": "Vaincre Missiz Frizz te donne le Plan d'Invasion du village Enseveli ; la quête débloque le succès Noblesse oblige. Pense à faire en même temps [Chaud et froid](/dofus/quetes/chaud-et-froid).",
  "steps": [
   "Parle au Baron d'Ouillard : il te charge de vaincre Missiz Frizz et de lui voler sa carte pour qu'elle n'attaque pas le Village Enseveli.",
   "Va devant le donjon de la Forgefroide de Missiz Frizz en [-71,-88] et lance le donjon.",
   "Vaincs Missiz Frizz pour obtenir le Plan d'Invasion du village Enseveli.",
   "Rapporte le plan au Baron d'Ouillard en [-68,-78] : il te félicite et t'offre le titre de Garde du jour sans fin.",
   "Cette quête compte pour le succès : [Noblesse oblige](/dofus/succes/noblesse-oblige)."
  ]
 },
 "blouson-noir": {
  "level": "Niveau minimum : 180",
  "prerequisites": [
   "Niveau minimum : 180",
   "Quête répétable (directement)"
  ],
  "launch": "Darwin Chester — Entrée du Château de Harebourg [-65,-76]",
  "reward": "1 312 500 XP ; 21 990 Kamas ; 3 x Kama de glace",
  "plan": "Tuer 50 monstres de la zone Tannerie Écarlate pour récolter 50 Cuir épais.",
  "important": "Le drop ne fonctionne pas en donjon. La quête peut être relancée directement auprès de Darwin Chester.",
  "steps": [
   "Parle à Darwin Chester et propose-toi comme chasseur des créatures du Comte et de ses sbires.",
   "La chasse est aléatoire ; ici, chasse les monstres de la zone Tannerie Écarlate.",
   "Tue 50 monstres de la zone pour obtenir 50 Cuir épais (hors donjon).",
   "Donne les 50 Cuir épais à Darwin Chester.",
   "Cette quête compte pour le succès : [Carnage de glace](/dofus/succes/carnage-de-glace)."
  ]
 },
 "boite-de-conserve": {
  "level": "Niveau minimum : 180",
  "prerequisites": [
   "Niveau minimum : 180",
   "Quête répétable (directement)"
  ],
  "launch": "Darwin Chester — Entrée du Château de Harebourg [-65,-76]",
  "reward": "1 312 500 XP ; 21 990 Kamas ; 3 x Kama de glace",
  "plan": "Tuer 50 monstres de la zone Bastion des froides légions pour récolter 50 Frosplasme.",
  "important": "Le drop ne fonctionne pas en donjon. La quête peut être relancée directement auprès de Darwin Chester.",
  "steps": [
   "Parle à Darwin Chester et propose-toi comme chasseur des créatures du Comte et de ses sbires.",
   "La chasse est aléatoire ; ici, chasse les monstres de la zone Bastion des froides légions.",
   "Tue 50 monstres de la zone pour obtenir 50 Frosplasme (hors donjon).",
   "Donne les 50 Frosplasme à Darwin Chester.",
   "Cette quête compte pour le succès : [Carnage de glace](/dofus/succes/carnage-de-glace)."
  ]
 },
 "le-cinquieme-element": {
  "level": "Niveau minimum : 180",
  "prerequisites": [
   "Niveau minimum : 180",
   "Quête répétable (directement)"
  ],
  "launch": "Darwin Chester — Entrée du Château de Harebourg [-65,-76]",
  "reward": "1 312 500 XP ; 21 990 Kamas ; 3 x Kama de glace",
  "plan": "Tuer 50 monstres de la zone Jardins d'Hiver pour récolter 50 Cendres élémentaires.",
  "important": "Le drop ne fonctionne pas en donjon. La quête peut être relancée directement auprès de Darwin Chester.",
  "steps": [
   "Parle à Darwin Chester et propose-toi comme chasseur des créatures du Comte et de ses sbires.",
   "La chasse est aléatoire ; ici, chasse les monstres de la zone Jardins d'Hiver.",
   "Tue 50 monstres de la zone pour obtenir 50 Cendres élémentaires (hors donjon).",
   "Donne les 50 Cendres élémentaires à Darwin Chester.",
   "Cette quête compte pour le succès : [Carnage de glace](/dofus/succes/carnage-de-glace)."
  ]
 },
 "pousse-mousse": {
  "level": "Niveau minimum : 180",
  "prerequisites": [
   "Niveau minimum : 180",
   "Quête répétable (directement)"
  ],
  "launch": "Darwin Chester — Entrée du Château Harebourg [-65,-76]",
  "reward": "1 312 500 XP ; 21 990 Kamas ; 3 x Kama de glace",
  "plan": "Tuer au minimum 50 monstres de la zone Remparts à vent pour récolter 50 Planche renforcée (drop à 100 %).",
  "important": "Le drop ne fonctionne pas en donjon. La quête peut être relancée directement auprès de Darwin Chester.",
  "steps": [
   "Parle à Darwin Chester en [-65,-76] et accepte son aide : il te confie au hasard l'une de ses cinq quêtes de chasse.",
   "Chasse les monstres de la zone Remparts à vent : ils lâchent des Planche renforcée à 100 %.",
   "Récupère 50 Planche renforcée (hors donjon).",
   "Retourne voir Darwin Chester en [-65,-76] et donne-lui les 50 Planche renforcée.",
   "Cette quête compte pour le succès : [Carnage de glace](/dofus/succes/carnage-de-glace)."
  ]
 },
 "trop-sinistre": {
  "level": "Niveau minimum : 180",
  "prerequisites": [
   "Niveau minimum : 180",
   "Quête : [Il faut mettre un terme aux maîtres](/dofus/quetes/il-faut-mettre-un-terme-aux-maitres)",
   "Quête répétable (directement)"
  ],
  "launch": "Darwin Chester — Entrée du château de Harebourg [-65,-76]",
  "reward": "1 312 500 XP ; 21 990 Kamas ; 3 x Kama de glace",
  "plan": "Tuer au minimum 50 Sinistros de la zone Tour de la Clepsydre pour récolter 50 Mécanisme cassé (drop à 100 %).",
  "important": "Le drop ne fonctionne pas en donjon. La quête peut être relancée directement auprès de Darwin Chester.",
  "steps": [
   "Parle à Darwin Chester en [-65,-76] et choisis de chasser n'importe quelle famille de créatures des remparts et de la Tour de la Clepsydre : il te confie au hasard l'une de ses cinq quêtes de chasse.",
   "Combats les monstres de type Sinistros de la zone Tour de la Clepsydre : ils lâchent des Mécanisme cassé à 100 %.",
   "Récupère 50 Mécanisme cassé (hors donjon).",
   "Retourne voir Darwin Chester en [-65,-76] et donne-lui les 50 Mécanisme cassé.",
   "Cette quête compte pour le succès : [Carnage de glace](/dofus/succes/carnage-de-glace)."
  ]
 },
 "porte-nileza-tresor": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir déjà fait une fois le donjon"
  ],
  "launch": "André Vauld — Jardins d'Hiver [-59,-74]",
  "reward": "525 000 XP ; 8 796 Kamas",
  "plan": "1 passage dans le donjon Laboratoire de Nileza.",
  "important": "Il suffit de vaincre Nileza dans son donjon pour terminer la quête.",
  "steps": [
   "Parle à André Vauld en [-59,-74] et demande à entrer dans le donjon de Nileza.",
   "Traverse le donjon Laboratoire de Nileza.",
   "Vaincs Nileza pour terminer la quête.",
   "Cette quête compte pour le succès : [Donjons à l'ancienne](/dofus/succes/donjons-a-lancienne)."
  ]
 },
 "porte-sylargh-tresor": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir déjà fait une fois le donjon"
  ],
  "launch": "Hiroze — Remparts à vent [-52,-87]",
  "reward": "525 000 XP ; 8 796 Kamas",
  "plan": "1 passage dans le donjon Transporteur de Sylargh.",
  "important": "Il suffit de vaincre Sylargh dans son donjon pour terminer la quête.",
  "steps": [
   "Parle à Hiroze en [-52,-87] et demande à entrer dans le donjon de Sylargh.",
   "Traverse le donjon Transporteur de Sylargh.",
   "Vaincs Sylargh pour terminer la quête.",
   "Cette quête compte pour le succès : [Donjons à l'ancienne](/dofus/succes/donjons-a-lancienne)."
  ]
 },
 "porte-klime-tresor": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir déjà fait une fois le donjon"
  ],
  "launch": "Domie Natrix — Tannerie Écarlate [-63,-93]",
  "reward": "525 000 XP ; 8 796 Kamas",
  "plan": "1 passage dans le donjon Salons privés de Klime.",
  "important": "Il suffit de vaincre Klime dans son donjon pour terminer la quête.",
  "steps": [
   "Parle à Domie Natrix en [-63,-93] et demande à entrer dans le donjon de Klime.",
   "Traverse le donjon Salons privés de Klime.",
   "Vaincs Klime pour terminer la quête.",
   "Cette quête compte pour le succès : [Donjons à l'ancienne](/dofus/succes/donjons-a-lancienne)."
  ]
 },
 "porte-missiz-frizz-tresor": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir déjà fait une fois le donjon"
  ],
  "launch": "No — Bastion des froides légions [-71,-88]",
  "reward": "525 000 XP ; 8 796 Kamas",
  "plan": "1 passage dans le donjon Forgefroide de Missiz Frizz.",
  "important": "Il suffit de vaincre Missiz Frizz dans son donjon pour terminer la quête.",
  "steps": [
   "Parle à No en [-71,-88] pour entrer dans le donjon de Missiz Frizz.",
   "Traverse le donjon Forgefroide de Missiz Frizz.",
   "Vaincs Missiz Frizz pour terminer la quête.",
   "Cette quête compte pour le succès : [Donjons à l'ancienne](/dofus/succes/donjons-a-lancienne)."
  ]
 },
 "porte-comte-harebourg-tresor": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir déjà fait une fois le donjon."
  ],
  "launch": "Dorléans — Tour de la Clepsydre [-59,-88]",
  "reward": "525 000 XP ; 8 796 Kamas",
  "plan": "1 passage dans le donjon du Comte Harebourg.",
  "important": "Il suffit de vaincre le Comte Harebourg dans son donjon pour terminer la quête.",
  "steps": [
   "Parle à Dorléans à la Tour de la Clepsydre en [-59,-88].",
   "Entre dans le donjon du Comte Harebourg.",
   "Vaincs le Comte Harebourg pour terminer la quête.",
   "Cette quête compte pour le succès : [Donjons à l'ancienne](/dofus/succes/donjons-a-lancienne)."
  ]
 },
 "passer-du-cocalane": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir une Bouteille de Cocalane.",
   "Quête journalière."
  ],
  "launch": "Double-clic sur la Bouteille de Cocalane — Jardins d'Hiver",
  "reward": "52 499 XP ; 1 099 Kamas ; 3 x Fragment de Kama",
  "plan": "Combats contre les monstres de la zone Jardins d'Hiver pour obtenir une Bouteille de Cocalane.",
  "important": "La bouteille se dropue à 1 % de base sur les monstres des Jardins d'Hiver ; la quête peut être relancée à chaque nouvelle bouteille.",
  "steps": [
   "Vaincs des monstres des Jardins d'Hiver jusqu'à obtenir une Bouteille de Cocalane (1 % de base).",
   "Double-clique sur la bouteille pour lancer la quête.",
   "Va en [-65,-76].",
   "Montre la bouteille à Karla Shnikoff.",
   "Karla goûte le contenu, reconnaît l'authenticité et te récompense.",
   "Cette quête compte pour le succès : [Regarde ce que j'ai trouvé](/dofus/succes/regarde-ce-que-jai-trouve)."
  ]
 },
 "le-jour-de-la-serviette": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir une Serviette égarée.",
   "Quête journalière."
  ],
  "launch": "Double-clic sur la Serviette égarée — Remparts à vent",
  "reward": "52 499 XP ; 1 099 Kamas ; 3 x Fragment de Kama",
  "plan": "Combats contre les monstres de la zone Remparts à vent pour obtenir une Serviette égarée.",
  "important": "La serviette se dropue à 1 % de base ; la quête peut être relancée à chaque nouvelle serviette.",
  "steps": [
   "Vaincs des monstres des Remparts à vent jusqu'à obtenir une Serviette égarée (1 % de base).",
   "Double-clique sur la serviette pour lancer la quête.",
   "Va en [-60,-80].",
   "Donne la serviette à Taylor Parfait pour être récompensé.",
   "Cette quête compte pour le succès : [Regarde ce que j'ai trouvé](/dofus/succes/regarde-ce-que-jai-trouve)."
  ]
 },
 "un-string-de-caractere": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir un String en poils de nez.",
   "Quête journalière."
  ],
  "launch": "Double-clic sur le String en poils de nez — Tannerie Écarlate",
  "reward": "52 499 XP ; 1 099 Kamas ; 3 x Fragment de Kama",
  "plan": "Combats contre les monstres de la Tannerie Écarlate ; Scaphandre Magmatique à équiper pour entrer dans la salle.",
  "important": "Équipe ton Scaphandre Magmatique (obtenu via la quête [Chaud et froid](/dofus/quetes/chaud-et-froid)) avant d'entrer dans la salle.",
  "steps": [
   "Vaincs des monstres de la Tannerie Écarlate jusqu'à obtenir un String en poils de nez (1 % de base).",
   "Double-clique sur le string pour lancer la quête.",
   "Équipe ton Scaphandre Magmatique.",
   "Va en [-61,-81].",
   "Montre le string à Hazieff Taroun, puis donne-le lui.",
   "Cette quête compte pour le succès : [Regarde ce que j'ai trouvé](/dofus/succes/regarde-ce-que-jai-trouve)."
  ]
 },
 "voila-ou-ca-nous-mene": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir dropé un Vieux magazine sur les monstres du Bastion des froides Légions.",
   "Quête journalière."
  ],
  "launch": "Double-clic sur le Vieux magazine — Bastion des froides Légions",
  "reward": "52 499 XP ; 1 099 Kamas ; 3 x Fragment de Kama",
  "plan": "Combats contre les monstres du Bastion des froides Légions pour obtenir un Vieux magazine.",
  "important": "Le village enseveli doit avoir été libéré des givrefoux pour parler à Aimé Ryckeno ; la quête est relançable avec un nouveau magazine.",
  "steps": [
   "Vaincs des monstres du Bastion des froides Légions jusqu'à obtenir un Vieux magazine.",
   "Double-clique sur le magazine pour lancer la quête.",
   "Va en [-75,-75].",
   "Parle à Aimé Ryckeno et montre-lui le magazine Voila.",
   "Aimé, ancien rédacteur en chef, te rachète le magazine pour sa valeur sentimentale.",
   "Cette quête compte pour le succès : [Regarde ce que j'ai trouvé](/dofus/succes/regarde-ce-que-jai-trouve)."
  ]
 },
 "ya-pas-ecrit-le-poste": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Avoir une Lettre de noblesse.",
   "Quête journalière."
  ],
  "launch": "Double-clic sur la Lettre de noblesse — Tour de la Clepsydre",
  "reward": "52 499 XP ; 1 099 Kamas ; 3 x Fragment de Kama",
  "plan": "Combats contre les monstres de la Tour de la Clepsydre pour obtenir une Lettre de noblesse.",
  "important": "La lettre se dropue à 1 % de base ; la quête peut être relancée à chaque nouvelle lettre.",
  "steps": [
   "Vaincs des monstres de la Tour de la Clepsydre jusqu'à obtenir une Lettre de noblesse (1 % de base).",
   "Double-clique sur la lettre pour lancer la quête.",
   "Va en [-67,-75].",
   "Clique sur la boîte à lettres pour poster le courrier.",
   "Cette quête compte pour le succès : [Regarde ce que j'ai trouvé](/dofus/succes/regarde-ce-que-jai-trouve)."
  ]
 },
 "ponctions-letales": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Ninae Charpe — Roc des Salbatroces [-84,-60] (zaap [-78,-41])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Patte de Tabacille ; 5 x Oeil de Verminocule ; 3 x Kama de glace",
  "plan": "Combattre 5 fois chacun des krobes concernés pour relever 5 Kroboplasme de chaque type, puis repérer le bon krobe isolé parmi trois positions.",
  "important": "Le Kroboplasme se récolte automatiquement en combat ; la position du bon krobe isolé varie selon un critère, parmi trois emplacements possibles.",
  "steps": [
   "Parle à Ninae Charpe en [-84,-60] : elle veut exterminer les krobes pour les analyser.",
   "Récupère le Ponctionneur de kroboplasme qu'elle te donne.",
   "Combats 5 fois chaque type de krobe pour obtenir 5 Kroboplasme de chacun (drop automatique).",
   "Donne tous les prélèvements à Ninae.",
   "Prends la solution expérimentale qu'elle te remet.",
   "Vaporise-la sur un krobe isolé : il se trouve à l'une des trois positions possibles, selon un critère variable.",
   "Exemple : en [-83,-61], la solution sur une virustine isolée te transforme en Virustine.",
   "Une fois la bonne position trouvée, retourne voir Ninae Charpe en [-84,-60] et tente de lui parler.",
   "Ninae te reconnaît et te rend ta forme d'origine avec une autre solution : tu peux ensuite te transformer en l'un des trois krobes à volonté.",
   "Cette quête compte pour le succès : [C'est assez](/dofus/succes/cest-assez)."
  ]
 },
 "grand-corps-malade": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Capitaine Pol Ouatnos — Roc des Salbatroces [-83,-58] (zaap [-78,-41])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Antenne de Bacterrib ; 5 x Coquille de Virustine ; 3 x Kama de glace",
  "plan": "1 combat (solo) contre un Pataugerbe ; premières salles du donjon Ventre de la Baleine à traverser jusqu'à la salle 4.",
  "important": "Ne termine pas le donjon Ventre de la Baleine maintenant : [Qui dit baume](/dofus/quetes/qui-dit-baume) demandera de vaincre le boss.",
  "steps": [
   "Parle au Capitaine Pol Ouatnos : il propose de nettoyer le roc des déchets laissés par les hommes.",
   "Va en [-83,-59] et clique sur les déchets.",
   "Va en [-84,-59] et clique sur les déchets.",
   "Va en [-83,-61] et clique sur les déchets : tu te blesses à la main.",
   "Retourne voir Pol Ouatnos en [-83,-58], puis va voir Ninae Charpe en [-84,-60] et parle-lui de ton infection.",
   "Ninae veut de l'Herbe Usse ; Albert Paisse te soignera contre de la Plante Ureuse.",
   "Va aux Jardins d'Hiver en [-60,-69], entre dans la serre et va tout droit : ramasse l'Herbe Usse.",
   "Sors de la serre et va en [-58,-72] : entre dans la serre, pars sur la gauche et ramasse la Plante Ureuse.",
   "Va voir Albert Paisse en [-80,-45] et explique-lui ton problème : il te prépare un remède à avaler.",
   "Un combat se lance contre un Pataugerbe (la quête avance même en cas de défaite).",
   "Pataugerbe invoque une Malamibe : tue-la tous les deux tours, sinon tu es éliminé en un coup. Elle se sacrifie sur le Pataugerbe ; ses dommages subis sont divisés par deux, mais ceux du sacrifice sur le Pataugerbe sont normaux. Frappe donc le Pataugerbe, ou les deux en même temps.",
   "Pour éliminer le Pataugerbe, frappe-le dans les 4 éléments (Terre, Feu, Eau, Air) à chaque tour pendant 3 tours consécutifs.",
   "Ramène l'Herbe Usse à Ninae en [-84,-60] : elle te confie un Inoculateur à apporter à Disnez Loth dans le Ventre de la Baleine.",
   "Entre dans le donjon Ventre de la Baleine en [-85,-59] et rends-toi en salle 4.",
   "Donne l'inoculateur à Disnez Loth, sans terminer le donjon.",
   "Retourne voir le Capitaine Pol Ouatnos en [-83,-58] pour annoncer le succès de ta mission.",
   "Cette quête compte pour le succès : [C'est assez](/dofus/succes/cest-assez)."
  ]
 },
 "qui-dit-baume": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Jangakuq — Roc des Salbatroces [-84,-57]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 2 x Peau de Pataugerme ; 2 x Noyau de Protozorreur ; 1 x Sel de Baleine ; 6 x Kama de glace",
  "plan": "1 donjon Ventre de la Baleine (boss Protozorreur) ; un forgeron niveau 200 pour crafter les Couteaux sacrés : 1 Pyrute, 7 Obsidienne, 1 Ossements sacrés de Givrefoux, 1 Vomer d'Apériglours, 1 Écorce d'Abrazif, 7 Bois de Tremble, 1 Perce-Neige, 1 Pain de Frostiz.",
  "important": "Fais [Grand corps malade](/dofus/quetes/grand-corps-malade) avant de combattre le Protozorreur dans le donjon.",
  "steps": [
   "Parle à Jangakuq en [-84,-57] pour en apprendre plus sur la baleine.",
   "Il propose d'aider la baleine Kidibom : collecte les déchets toxiques des environs.",
   "Ramasse un déchet toxique en [-84,-58], un autre en [-83,-59], le dernier en [-83,-61].",
   "Donne les déchets toxiques à Jangakuq en [-84,-57].",
   "Jangakuq te donne une ressource et te demande de fabriquer de nouveaux couteaux et d'invoquer les esprits ancestraux.",
   "Trouve un forgeron niveau 200 pour crafter les Couteaux sacrés (ingrédients listés dans le plan).",
   "Apporte les couteaux à Otto Ktone en [-61,-58] (zaap [-78,-41]) : il te donne des ressources de quête et les lieux d'invocation.",
   "Va en [-59,-57] et double-clique sur le Poisskaille sacré : l'esprit Mansot te bénit.",
   "Va en [-76,-78] et utilise la Viande sacrée : l'esprit Givrefoux te bénit.",
   "Va en [-79,-68] et utilise l'Engrais sacré : l'esprit Sylvain te bénit.",
   "Va en [-71,-75] et utilise le miel sacré : l'esprit Glourson te bénit.",
   "Retourne voir Jangakuq en [-84,-57] et donne-lui la paire de couteaux sacrés : il te demande de combattre le plus gros des Krobes.",
   "Va à l'entrée du donjon Ventre de la Baleine en [-85,-59] et vaincs le Protozorreur.",
   "Parle à Kidibom pour prendre de ses nouvelles : elle te montre les méfaits des Douziens sur la nature.",
   "Ramène la boursouflure de protozorreur à Jangakuq en [-84,-57] : il te remercie.",
   "Cette quête compte pour le succès : [C'est assez](/dofus/succes/cest-assez)."
  ]
 },
 "frappez-ami-et-entrez": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Deor Morfont devant la Porte de Ferfroid — Forêt pétrifiée [-69,-71] (zaap [-77,-73])",
  "reward": "1 312 500 XP ; 10 995 Kamas",
  "plan": "1 combat (réalisable en groupe) contre 2 Brise-glace nimbos ; quelques kamas pour payer deux tournées à la taverne.",
  "important": "Pour obtenir la Choppe de l'amitié, sers « De la Morve Subite » puis « De la Chauffe » à Lambik.",
  "steps": [
   "Parle à Deor Morfont en [-69,-71] : il enquête sur les Nimbos pour le Baron d'Ouillard.",
   "Frappe à la porte en interagissant avec elle : rien ne bouge.",
   "Reparle à Deor Morfont pour lui annoncer ton échec.",
   "Descends en [-70,-69] et parle à l'un des deux Brise-glace nimbos : dis-lui que tu veux visiter le royaume de Martegel. Il faut être un ami du clan, donc d'abord prouver ta force.",
   "Combat contre 2 Brise-glace nimbos (possible en groupe). Nimpatience : +1 PM infini. Marteau pillon : 600 eau en croix de 1 PO, retire 4 PA esquivables pour 1 tour. Nimpulsion : repousse de 2 cases, s'attire de 2 cases et inflige -50 % de critique pour 2 tours.",
   "Reparle à un Brise-glace nimbos : il te conseille de boire une bière à la taverne.",
   "Entre dans la taverne de la même map et parle à Lambik : décide de suivre sa suggestion.",
   "Sers d'abord « De la Morve Subite », puis une dernière tournée de « De la Chauffe » : tu reçois une Choppe de l'amitié.",
   "Retourne à la porte en [-69,-71] et clique dessus : tu entres dans le royaume des Martegel.",
   "Fais demi-tour et reparle à Deor Morfont ; choisis « Le saluer et se tourner vers Plénie ».",
   "Cette quête débloque : [De Brikke et de Brokke](/dofus/quetes/de-brikke-et-de-brokke).",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "de-brikke-et-de-brokke": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Frappez, ami, et entrez](/dofus/quetes/frappez-ami-et-entrez)",
   "Quête : Le fléau de Burin (bloque une étape)",
   "Quête : Légende d'automne (bloque une étape)"
  ],
  "launch": "Plénie Potentiel devant la Porte de Ferfroid — Forêt pétrifiée [-69,-71] (zaap [-77,-73])",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 2 x Chope de Bière ; 3 x Armure de Tanklume",
  "plan": "1 combat (réalisable en groupe) contre 5 monstres au temple Sram ; 1 donjon Brasserie du roi Dazak ; quêtes [Les ennemis de mes ennemis sont mes ennemis.](/dofus/quetes/les-ennemis-de-mes-ennemis-sont-mes-ennemis), [Les Ninsoumis](/dofus/quetes/les-ninsoumis) et [La bible des rancunes](/dofus/quetes/la-bible-des-rancunes) à faire en cours de route.",
  "important": "Plusieurs étapes sont bloquées tant que les quêtes liées ne sont pas faites, dont l'étape de Volkaragnar dans Le fléau de Burin et Légende d'automne.",
  "steps": [
   "Parle à Plénie Potentiel en [-69,-71] et réponds que tu es prêt : elle veut se faire des alliés chez les Nimbos et te demande de trouver Brikke.",
   "Passe les portes et va en [-66,-72] : entre dans la forge par la grille.",
   "Parle à Brikke la forgeronne (« Savoir ce qui la rend si occupée ») et propose-lui ton aide : elle te demande de négocier le délai de la commande avec son commanditaire.",
   "Termine la quête [Les ennemis de mes ennemis sont mes ennemis.](/dofus/quetes/les-ennemis-de-mes-ennemis-sont-mes-ennemis).",
   "Retourne voir Brikke en [-66,-72] et dis que le général Boll n'a plus besoin urgent de protéger ses troupes. Elle t'explique que le roi Dazak enrage car sa monture Gulnimborstik a été copiée en masse par un forgeron.",
   "Va en [-63,-70] et parle à la Générale Antyre pour savoir où trouver le doyen des généraux : le Général Dourak est retenu en otage par les Ninsoumis.",
   "Termine la quête [Les Ninsoumis](/dofus/quetes/les-ninsoumis).",
   "Parle au Général Dourak : le forgeron serait Volkaragnar, et le marteau runique créé par la mère et la tante de Brikke a été volé.",
   "Retourne voir Plénie Potentiel en [-69,-71] et raconte ce que tu as appris de Brikke et de Dourak. Il faut avoir atteint la rencontre avec Volkaragnar dans Le fléau de Burin pour continuer. Plénie propose de retrouver le marteau volé.",
   "Va en [-23,21], entre dans la mine, descends au plus profond et clique sur l'enclume.",
   "Parle à Volkaragnar (« Aborder le sujet du problème de Volkaragnar avec le clan Martegel ») : il n'a pas volé le marteau et te conseille de voir le dragon Rathrosk.",
   "Termine Légende d'automne pour continuer.",
   "Va dans la salle du conseil en [4,-19] et parle à Rathrosk : il ne sait rien du marteau mais une voix des morts lui parle de livres.",
   "Va à la bibliothèque d'Astrub en [7,-19] et parle à Aisling (« Parler des Nimbos et du marteau brisé ») : elle te conseille deux ouvrages.",
   "Au rez-de-chaussée, consulte Le Crépuscule de jade (guerre d'Astrub entre les Nimbos de la reine Tressa et les Crocodailles du Saigneur de Jade ; la reine y perd son marteau) et Les Sept Clans (Barbe-Monde, Dure-Tête, Boutefeu, Ventrepierre, Martegel, Vert-de-gris, Blanchebière).",
   "Remonte voir Aisling et dis que Brokke n'est pas mentionnée et que tu ignores si le marteau de la reine Tressa est le même : elle t'oriente vers les objets d'un collectionneur confiés à René Gossian.",
   "Va en [3,-19] et parle à René Gossian : le lot est vendu, mais il contenait un marteau ; l'acheteuse est une Sram repartie vers Amakna le village.",
   "Va au temple Sram en [-4,0] (tout au fond) et parle à la Chasseuse de reliques, qui refuse de rendre le marteau.",
   "Combat contre 5 monstres (possible en groupe). Sorts notables : Inapparence (invisible, +2 PM), Doublage (se dédouble, invisible, +100 puissance infinie par coup reçu), Piège (feu, pose un piège), Attaque fatale (600 terre), Sans se mouiller (350 eau, retire 3 PA esquivables), Coupe Circulaire (450 feu, retire 3 PA esquivables).",
   "Double-clique sur la Note confidentielle obtenue : le marteau a été volé par le Seigneur des Ténèbres, brisé sur le crâne du dieu Iop, puis perdu jusque dans une collection astrubienne.",
   "Retourne voir Brikke en [-66,-72] et montre-lui le marteau brisé ; aide-la à le réparer (« Aller chercher l'eau de trempe »).",
   "Clique sur le seau dans le coin du haut de la pièce, puis reparle à Brikke : « Rester près d'elle », « Verser l'eau de trempe ». Il faut deux seaux : dis-lui que tu n'as plus d'eau.",
   "Clique deux fois sur le seau, puis reparle à Brikke : « Verser l'eau de trempe », « Attendre », « Verser l'eau de trempe », « Écouter patiemment ».",
   "Répète les incantations « Nimbosium ! », « Martegelur ! », « Krakazadum ! » pour finir la réparation.",
   "Va en [-62,-70] et parle à Triboulette pour entrer dans le donjon Brasserie du roi Dazak ; vaincs le roi Dazak.",
   "Ne sors pas du donjon : parle à Dazak Martegel (« Annoncer que vous avez un cadeau pour les Martegel »), montre-lui le marteau runique puis rends-le lui en demandant de meilleures relations avec la Garde du Jour sans fin. Il exige que tu répares trois affronts listés dans son livre.",
   "Clique sur le livre à droite de Dazak Martegel : la quête [La bible des rancunes](/dofus/quetes/la-bible-des-rancunes) se lance ; termine-la.",
   "Reparle à Dazak Martegel (« Dire que vous avez effacé trois affronts de la liste de ses doléances ») : il promet de ne plus attaquer la Garde du Jour sans fin.",
   "Retourne voir Plénie Potentiel en [-69,-71] pour lui annoncer la conclusion de l'entretien.",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "les-ninsoumis": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Être à l'étape de la quête [De Brikke et de Brokke](/dofus/quetes/de-brikke-et-de-brokke) qui demande de faire celle-ci."
  ],
  "launch": "Générale Antyre — Royaume des Martegel [-63,-70] (zaap [-77,-73])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Dent de Vatenbière",
  "plan": "1 combat (groupe possible) contre Graillevent pour la nourriture ; 1 combat solo de 4 vagues ; couvertures à récupérer à la Tannerie écarlate.",
  "important": "Une fois la viande obtenue, rapporte-la à Junlak Mechanlon dans les 3 minutes, sinon reprends-la à Graillevent (sans refaire le combat).",
  "steps": [
   "Parle à la Générale Antyre en [-63,-70] : les Ninsoumis retiennent Dourak en otage tant que le roi Dazak ne cède pas.",
   "Passe derrière la grille de la même map pour monter à l'aire d'envol et parle à Junlak Mechanlon, chef des fourmisses Ninsoumises : il refuse de te laisser parler à Dourak avant satisfaction.",
   "Il faut lui rapporter de la nourriture et des couvertures.",
   "Couvertures : va à la Tannerie écarlate en [-64,-92], entre dans la maison en face et clique sur les couvertures sur la table.",
   "Nourriture : va en [-65,-72] et demande du pain et de la viande à Graillevent pour les Ninsoumis ; il refuse, un combat se lance (groupe possible).",
   "Sorts de Graillevent : Hachis (500 à 800 terre en croix de taille 3, retire 6 PO), Gigantosité (état pesanteur 1 tour), Marteau pillon (580 eau en cercle de taille 5, retire 4 PA esquivables), Nimpulsion (repousse et avance de 2 cases, -50 % de critique 2 tours).",
   "Rapporte la nourriture et les couvertures à Junlak Mechanlon en [-63,-70].",
   "Parle au Général Dourak pour l'interroger sur Gulnimborstik : il ne parlera que libéré.",
   "Reparle à Junlak Mechanlon : il refuse de le libérer mais organise une parole boxée, un combat.",
   "Combat solo en 4 vagues, une toutes les 3 tours : vague 1 un Ninsoumis au discours percutant ; vague 2 un Ninsoumis au discours tranchant ; vague 3 un de chaque ; vague 4 Junlak Mechanlon.",
   "Sorts : Marteau pillon, Nimpulsion, Hachis (ne frappe normalement pas si tu le tacles), Gigantosité, Coup de cornes (800 feu au corps à corps, 20 % d'érosion 2 tours), Bélier (+1065 PB 2 tours, inoffensif si tu évites son corps à corps).",
   "Reparle à Junlak Mechanlon : il accepte de libérer Dourak.",
   "Cette quête débloque : [De Brikke et de Brokke](/dofus/quetes/de-brikke-et-de-brokke).",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "la-bible-des-rancunes": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Être au niveau de la quête [De Brikke et de Brokke](/dofus/quetes/de-brikke-et-de-brokke) qui demande de faire celle-ci."
  ],
  "launch": "Livre du roi Dazak — Brasserie du roi Dazak [-62,-70] (zaap [-77,-73])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Fronde de Boufbos",
  "plan": "20 victoires sur des monstres des Remparts à vent ; 1 combat (groupe possible) ; 20 x Poiskaille en Fricassée, 20 x Pain de Frostiz, 20 x Pizza au boudin de boufmouth, 20 x Friswein ; 6000 pods libres ; 10 millions de kamas fournis par la banque.",
  "important": "Dès qu'une des trois tâches est finie, revenir sur la map d'entrée du donjon déclenche une agression : un combat de 3 monstres.",
  "steps": [
   "Consulte la Bible du roi Dazak, à droite du roi, à la fin du donjon de la Brasserie : elle liste ceux à qui il en veut.",
   "Tâche 1 : vaincs au moins 20 monstres des Remparts à vent pour obtenir 20 x Morceau de Brikoléreux (drop automatique).",
   "Tâche 2 : va voir Plénie en [-69,-71] (« Évoquer le dédommagement ») : elle ne peut pas livrer dix millions de kamas seule.",
   "Montre la lettre de Plénie à la Maire Cantile en [-77,-42] : elle accepte et t'envoie chercher les kamas à la banque.",
   "Va en [-77,-41] et parle au Banquier (« Se présenter et montrer le message de Plénie signé par Cantile ») : tu obtiens un coffre de kamas.",
   "Prépare les victuailles : 20 Poiskaille en Fricassée et 20 Pain de Frostiz (HDV ou craft), 20 Pizza au boudin de boufmouth (10 kamas pièce en [-77,-45]), 20 Friswein (2 kamas pièce en [-77,-44]).",
   "Tâche 3 : va en [-65,-71] et parle à Ystrion Bannisterre, abattu car le roi veut l'exiler alors que son âme sœur a besoin de lui.",
   "Va parler à Shea en [-66,-70] : elle ne veut plus le voir et te demande de lui rendre son gage d'amour.",
   "Retourne voir Ystrion en [-65,-71] et rends-lui le gage : il refuse de partir. Il faut l'assommer et l'enfermer dans une caisse.",
   "Va en [-67,-70] et clique sur les caisses : l'une convient, mais il faut des trous pour respirer.",
   "Va en [-66,-69] et clique sur les outils pour prendre une perceuse.",
   "Retourne à la caisse en [-67,-70] et perce-la.",
   "Va en [-65,-71], place-toi derrière Ystrion et parle-lui pour l'assommer et le mettre dans la caisse.",
   "Parle à la caisse (« Ystrion Bannisterre ») pour la prendre : 6000 pods libres minimum sont nécessaires.",
   "Va voir Deor Morfont en [-69,-71] pour lui demander d'expédier la caisse à la Bourgade.",
   "Retourne dans la salle de sortie du donjon en [-62,-70] avec les ressources de la tâche 2.",
   "Un groupe de trois monstres t'agresse dès ton arrivée (groupe possible). Sorts notables : Tailler (160 feu en ligne, retire 3 PM), Lame du Jugement, Mâtin (350 terre, état Rage), Forme bestiale (+3 PM, intaclable, +20 % de dommages finaux), Sérénité (soin d'environ 600 PV), Fouguefoux (400 neutre, retire 10 PM).",
   "Parle à Triboulette (« Dire que le roi Dazak attend de vos nouvelles ») : inutile de refaire le donjon.",
   "Remets les marchandises du banquet de réconciliation à Séninchale Umo.",
   "Donne le coffre de kamas et la reconnaissance de dettes au Trésorier du roi.",
   "Parle à Dazak Martegel (« Dire que vous avez effacé trois affronts de la liste de ses doléances »).",
   "Cette quête débloque : [De Brikke et de Brokke](/dofus/quetes/de-brikke-et-de-brokke).",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "la-derniere-barbe-avant-la-fin-du-monde": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Frappez, ami, et entrez](/dofus/quetes/frappez-ami-et-entrez)"
  ],
  "launch": "Lambik, taverne Le Bateau ivre — Forêt pétrifiée [-70,-69]",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Barbarbe ; 5 x Poils de barbe de Barbélier",
  "plan": "10 Boulglours à vaincre ; 4 premières salles de l'Antre du Korriandre ; 4 combats solo contre des Glutins Égarés ; Alchimiste niveau 10 minimum ; 100 kamas.",
  "important": "Distiller la liqueur à l'Alambic de la taverne exige d'être alchimiste niveau 10 minimum.",
  "steps": [
   "Parle à Lambik dans la taverne Le Bateau ivre en [-70,-69] : il a reconstitué la recette de la Barbarbe, bière disparue avec la malédiction de Djaul, et cherche des ingrédients.",
   "Récupère 10 x Miel de Boulglours (objet de quête) : vaincs 10 Boulglours au Mont Torrideau, le drop est automatique.",
   "Récupère 4 x Poudre de Korriandre (objet de quête) : dans l'antre du Korriandre en [-73,-69], clique sur les champignons phosphorescents des salles 1, 2, 3 et 4 (inutile de vaincre le boss).",
   "Rapporte le tout à Lambik en [-70,-69] : sa liqueur est de mauvaise qualité, il faut en fabriquer une meilleure.",
   "Procure-toi 10 x Orange amère (objet de quête), 4 x Sucre glace et 1 x Eau-de-vie vernale.",
   "Oranges amères : va dans la tour en [-58,-75] et clique sur l'oranger pour obtenir les 10.",
   "Sucre glace : à la Crevasse Perge, parle aux Glutins Égarés en [-75,-81], [-78,-79], [-77,-78] et [-81,-76] puis attaque-les (combats solo) pour obtenir le sucre.",
   "Sorts des Glutins : Boolkiroul (180 terre, état Pas sage, poison air 1 à 5), Namas'Pamouss (80 air et 80 terre, repousse de 3 cases, retire 2 PM esquivables, poison terre 3 à 7), Embouledeneigement (retire 5 PO, dégâts eau/terre/air en cercle de rayon 3 sans ligne de vue, retire 3 PM et 2 PA esquivables).",
   "Eau-de-vie vernale : achète-en 1 pour 100 kamas à Salah Connol, taverne du Dernier Refuge, village enseveli en [-78,-75].",
   "Retourne à la taverne en [-70,-69] et montre les ingrédients à Lambik.",
   "Distille l'alcool à l'Alambic de la taverne.",
   "Donne la liqueur d'orange à Lambik, puis goûte la bière : tu te transformes en Nimbos.",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "laches-de-glace": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Lamoria — Royaume des Martegel [-64,-68] (zaap [-77,-73])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Fronde de Boufbos",
  "plan": "4 combats (groupe possible) contre des monstres identiques à ceux de Sakaï.",
  "important": "Sur 7 positions à visiter, seules 4 déclenchent un combat ; les autres ne présentent rien de notable.",
  "steps": [
   "Parle à Lamoria en [-64,-68] : des gobelins attaquent les Nimbos à cinq contre un, elle te demande de les massacrer.",
   "Sur la map de départ [-64,-68], entre dans la mine et clique sur le tonneau : combat.",
   "Va en [-63,-70] et franchis la grille : rien à signaler.",
   "Va en [-63,-69] : rien à signaler.",
   "Va en [-66,-71] et clique sur le trio de tonneaux : combat.",
   "Va en [-68,-72] (monte au plus haut) et clique sur la planche : combat.",
   "Va en [-69,-71] : rien à signaler.",
   "Va en [-70,-70] et clique sur les planches : combat.",
   "Retourne voir Lamoria en [-64,-68] pour lui annoncer que les gobelins ont été corrigés.",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "le-gang-des-postiches": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Lili Crindacier, coiffeuse des Nimbos — Royaume des Martegel [-66,-70] (zaap [-77,-73])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Poils de barbe de Barbélier",
  "plan": "3 combats (groupe possible) contre des imposteurs : un roublard, une zobal et un féca.",
  "important": "Sur les 5 Nimbos suspects, seuls 3 sont des imposteurs et déclenchent un combat.",
  "steps": [
   "Parle à Lili Crindacier en [-66,-70] : des imposteurs se cachent parmi les Nimbos, elle te demande de les démasquer.",
   "En [-65,-69], parle au Nimbos suspect : ce n'est pas un imposteur.",
   "En [-64,-70], parle au Nimbos suspect : combat contre un roublard.",
   "En [-67,-71], parle à la Nimbos suspecte : combat contre une zobal.",
   "En [-68,-72] (monte d'une map), parle à la Nimbos suspecte : ce n'est pas une imposteuse.",
   "En [-67,-72], parle au Nimbos suspect : combat contre un féca.",
   "Sorts des imposteurs : Escopette (300 air), Coup de Feu (400 feu), Finauderie (se quadruple), Couteaux Boomerang (250 air), Ruement (s'attire sur toi), Retour de Bâton (vole 80 force 3 tours, 320 terre), Palissade (invulnérable en mêlée 1 tour), Trombe (vole 60 agilité 3 tours, 250 air en zone).",
   "Retourne voir Lili Crindacier en [-66,-70] pour lui annoncer le travail accompli.",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "nincassable": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Dundivad — Royaume des Martegel [-65,-68] (zaap [-77,-73])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Jambière de Kasrok",
  "plan": "3 combats solo accompagné de Dundivad, qui fait l'essentiel du travail.",
  "important": "Dundivad te suit ; si tu le perds après une défaite, récupère-le à sa position de départ. La mine du Jour sans fin n'est accessible qu'à cette étape de la quête.",
  "steps": [
   "Parle à Dundivad en [-65,-68] : seul survivant d'un éboulement, il n'a jamais été malade et rêve d'une personne en fauteuil roulant. Aide-le à la trouver ; il te suit.",
   "Va aux Crocs de verre devant les Cavernes du Kolosso en [-61,-69] et présente Dundivad au Professeur Xa. Selon lui, son pouvoir n'agit qu'en défense ; accepte de le tester contre ses élèves.",
   "Combat solo avec Dundivad contre 4 monstres de la zone. Ninvulnérable rend le Nimbos invulnérable à l'infini ; Hachis (600 à 1000 terre en croix de taille 3, vole 3 PO).",
   "Reparle au Professeur Xa pour avoir son avis : Dundivad est invulnérable et doit avoir un don de détection du danger. Accompagne-le jusqu'à la mine.",
   "Va en [-64,-67] et entre dans la mine du Jour sans fin.",
   "Parle à Dundivad pour le tester et l'interroger sur les mineurs : il découvre qu'un Enutrof est un assassin.",
   "Parle au Mineur du Jour sans fin à la tunique orange : il t'attaque. Combat solo avec Dundivad ; chaque coup de l'Enutrof sur le Nimbos annule son invulnérabilité et lui retire 1 PM 1 tour. Sorts : Sac Animé du Mineur (invoque un sac qui prend ses dommages), Lancer de Kamas (170 eau), Remblayage (210 terre).",
   "Reparle à Dundivad : il ressent un appel au Nord-Ouest.",
   "Va en [-69,-70] et parle à Monsieur Glace, auteur du message : ce Sram a provoqué les accidents pour trouver le héros survivant. Il refuse de se rendre : attaque-le.",
   "Combat solo avec Dundivad ; chaque coup du Sram annule l'invulnérabilité du Nimbos et lui retire 1 PM 1 tour, et s'il le bloque au corps à corps le Nimbos ne frappe pas. Sorts : Submersion (450 eau), Verification (invoque un Griffe de verre, 250 feu avec repousse et 400 eau), Copie (invoque un double).",
   "Reparle à Dundivad pour terminer la quête.",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "planche-neige-et-les-sept-nimb": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Star ski et Dutch](/dofus/quetes/star-ski-et-dutch)"
  ],
  "launch": "Planche-Neige — Royaume des Martegel [-66,-69] (zaap [-77,-73])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 10 x Paire de skis souples jetables ; 10 x Paire de skis sombres jetables ; 10 x Paire de skis rustiques jetables ; 10 x Paire de skis glissants jetables ; 5 x Dent de Vatenbière",
  "plan": "3 combats (groupe possible) pour récupérer 4 types de skis.",
  "important": "Les skis souples s'obtiennent sans combat en disant au Nimbos nigaud que ses skis ne servent à rien.",
  "steps": [
   "Parle à Planche-Neige en [-66,-69] : envoyée vendre des skis par Justin Dwa, elle a été dépouillée par les Nimbos. Dis-lui de sécher ses larmes et propose de récupérer ce qui a été volé.",
   "Skis souples : va en [-64,-69], parle au Nimbos nigaud et réponds que ses skis ne servent à rien : il les rend sans violence.",
   "Skis sombres : va en [-63,-55] (zaap [-78,-41]) sur le Lac Gelé et parle au Nimbos ronchon : combat (groupe possible). Sorts : Triple attaque (900 terre, retire 50 fuite 2 tours en croix de taille 1, lancée trois fois par tour), Hachis (500 à 800 terre en croix de taille 3, retire 6 PO), Gigantosité (état pesanteur).",
   "Skis rustiques : va en [-69,-36] et parle au Nimbos guilleret, des traces de skis à ses côtés : combat (groupe possible). Sorts : Ninrmure (échange de position avec un allié, +570 PB, intercepte ses dommages), Triple attaque, Marteau pillon (580 eau en cercle de taille 5, retire 4 PA esquivables), Nimpulsion, Coup de cornes (1000 feu, 20 % d'érosion), Bélier (+570 PB 2 tours).",
   "Skis glissants : va en [-84,-48] et parle au Nimbos ninstruit qui tente de s'enfuir : combat (groupe possible). Sorts : Forte tête (repousse, retire 4 PM esquivables), Lance-pierre (1800 air à distance), Moubilité (+3 PM 2 tours).",
   "Retourne voir Planche-Neige en [-66,-69] pour lui rendre les 4 paires de skis.",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "les-ennemis-de-mes-ennemis-sont-mes-ennemis": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Être à l'étape de la quête [De Brikke et de Brokke](/dofus/quetes/de-brikke-et-de-brokke) qui demande de faire celle-ci."
  ],
  "launch": "Brikke — Royaume des Martegel [-66,-72] (zaap [-77,-73])",
  "reward": "2 625 000 XP ; 43 980 Kamas ; 5 x Jambière de Kasrok",
  "plan": "Combats contre les monstres des Bastions des froides légions pour 8 Métal maudit ; 2 combats solo : un contre Ratse, un contre 8 Armutins avec des alliés.",
  "important": "Le combat contre 8 Armutins est difficile à cause du placement de départ en mêlée : garde les deux Nimbos en vie et méfie-toi des Verglasseurs que tes alliés frappent au risque de perdre presque toute leur vitalité.",
  "steps": [
   "Parle à Brikke en [-66,-72] : elle te demande de convaincre Boll de repousser sa commande d'armes.",
   "Va en [-66,-69] et parle au Général Boll : il attend ses boucliers pour attaquer les Cras douziens qui harcèlent ses troupes.",
   "Parlemente avec Edolor pour qu'il se rende : les Cras refusent, craignant d'être torturés.",
   "Reparle au Général Boll pour lui annoncer le refus des éclaireurs.",
   "Va à la milice de Frigost 3 en [-68,-78] et demande à Mina Spirite s'il existe un moyen de forcer les Armutins à apparaître à un endroit précis, pour les faire affronter ensemble par les Nimbos et la Garde du Jour sans fin.",
   "Récupère 8 x Métal maudit (objet de quête) sur les monstres des Bastions des froides légions (drop de base 30 %).",
   "Retourne voir Mina Spirite en [-68,-78] et donne-lui le métal : elle lui applique une magie pour ré-invoquer les Armutins où tu veux.",
   "Ratse, éclaireuse de la Garde du Jour sans fin, s'oppose à toi : combat solo. Sorts : Projectile Critique (+14 % critique 4 tours), Trait d'Immobilisation (400 eau, vole 3 PM esquivables), Trait d'Expiation (600 eau à distance, état pesanteur ; sort à charge qui gagne 36 de dommages au lancer suivant). Tacle-la pour l'empêcher de le lancer.",
   "Retourne en [-66,-69] et clique sur les troncs de bois pour déposer le métal et invoquer les Armutins.",
   "Combat solo contre 8 Armutins, avec l'aide de 2 Nimbos et de 3 Crâ. Le Nimbos au marteau est un Kasrok (mêlée), celui à la hache un Vatenbière (mi-distance) ; ils tapent fort, garde-les en vie. Les Armutins sont ceux des Bastions des froides légions avec plus de vitalité et des sorts plus forts.",
   "Parle à Edolor : les Cras partent sans bagarre.",
   "Parle au Général Boll : il laisse partir les Cras et accorde un délai supplémentaire pour sa commande.",
   "Cette quête débloque : [De Brikke et de Brokke](/dofus/quetes/de-brikke-et-de-brokke).",
   "Cette quête compte pour le succès : [Là-bas sous la montagne](/dofus/succes/la-bas-sous-la-montagne)."
  ]
 },
 "la-garde-meurt-mais-ne-se-rend-pas": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Pêcheur du Jour sans fin — Caserne du Jour sans fin [-72,-79]",
  "reward": "5 250 000 XP ; 87 960 Kamas ; 5 x Brûlâme encapsulé ; 3 x Kama de glace",
  "plan": "3 combats (groupe possible) contre des Armutins améliorés ; 10 monstres de chaque type de la zone à vaincre.",
  "important": "Les combats contre les casques d'armutin comptent pour tous les joueurs du groupe, même ceux qui n'ont pas cliqué. La quête permet d'obtenir un Poiskaille fantôme lors de la quête Nordalie.",
  "steps": [
   "Rends-toi en [-72,-79] : depuis l'entrée, va à droite deux fois, descends les escaliers, puis va à droite. Parle au Pêcheur du Jour sans fin et accepte sa quête.",
   "Vaincs 10 monstres de chaque type de la zone.",
   "Premier casque : va en [-76,-81] (depuis l'entrée principale, tout droit deux fois vers le haut, puis à gauche). Clique sur le casque d'armutin : combat contre 3 Armutins améliorés (les mêmes qu'en zone Missiz).",
   "Deuxième casque : va en [-70,-77] (reviens à la porte au dessin de Mériana, descends sur la map du bas, monte les escaliers, va à droite). Clique sur le casque : combat contre 2 Armutins améliorés.",
   "Troisième casque : va en [-70,-75] (retourne en arrière, descends les escaliers, va sur la map de droite). Clique sur le casque : combat contre 3 Armutins améliorés.",
   "Retourne voir le Pêcheur du Jour sans fin en [-72,-79] et annonce que tu as montré aux Brûlâmes et aux Armutins qu'ils n'étaient pas en terrain conquis."
  ]
 },
 "la-peche-a-mel": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Quête : [Pêche en eaux gelées](/dofus/quetes/peche-en-eaux-gelees)"
  ],
  "launch": "Mel — [-64,-55] (zaap [-78,-41])",
  "reward": "Aucune",
  "plan": "1 combat contre un groupe de Mansots.",
  "important": "Dès que cette quête est terminée, la quête [Mel Odieuse](/dofus/quetes/mel-odieuse) se lance automatiquement.",
  "steps": [
   "Parle à Mel en [-64,-55] pour lancer la quête.",
   "Combats un groupe de Mansots.",
   "Retourne voir Mel et annonce-lui la mort des Mansots.",
   "Cette quête débloque : [Mel Odieuse](/dofus/quetes/mel-odieuse)."
  ]
 },
 "mel-au-drame": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Quête : [Mel Odieuse](/dofus/quetes/mel-odieuse)"
  ],
  "launch": "Mel — [-64,-55] (zaap [-78,-41])",
  "reward": "Aucune",
  "plan": "1 combat contre un groupe de Mansots.",
  "important": "Dès que cette quête est terminée, la quête [Il est frais mon pichon](/dofus/quetes/il-est-frais-mon-pichon) se lance automatiquement.",
  "steps": [
   "Parle à Mel en [-64,-55] pour lancer la quête.",
   "Combats un groupe de Mansots.",
   "Retourne voir Mel et annonce-lui la mort des Mansots.",
   "Cette quête débloque : [Il est frais mon pichon](/dofus/quetes/il-est-frais-mon-pichon)."
  ]
 },
 "mel-odieuse": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Quête : [La Pêche à Mel](/dofus/quetes/la-peche-a-mel)"
  ],
  "launch": "Mel — [-64,-55] (zaap [-78,-41])",
  "reward": "Aucune",
  "plan": "1 combat contre un groupe de Mansots.",
  "important": "Dès que cette quête est terminée, la quête [Mel au drame](/dofus/quetes/mel-au-drame) se lance automatiquement.",
  "steps": [
   "Parle à Mel en [-64,-55] pour lancer la quête.",
   "Combats un groupe de Mansots.",
   "Retourne voir Mel et annonce-lui la mort des Mansots.",
   "Cette quête débloque : [Mel au drame](/dofus/quetes/mel-au-drame)."
  ]
 },
 "larene-et-le-roi": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Être Brakmarien ou Bontarien."
  ],
  "launch": "Jamy Rocaille (Brakmarien) ou Michèle Seyroth (Bontarien) — La Bourgade [-76,-46]",
  "reward": "1 203 320 XP ; 19 940 Kamas ; 5 x Kama de glace ; 1 x Le Vilain Petit Sylargh",
  "plan": "Enchaîner la série de huit quêtes listées dans les étapes.",
  "important": "Parle à Jamy Rocaille si tu es Brakmarien, à Michèle Seyroth si tu es Bontarien.",
  "steps": [
   "Parle à Jamy Rocaille en [-76,-46] si tu es Brakmarien, ou à Michèle Seyroth si tu es Bontarien.",
   "Termine la quête [Monarchie absolue](/dofus/quetes/monarchie-absolue).",
   "Termine la quête [Monarchie parlementaire](/dofus/quetes/monarchie-parlementaire).",
   "Termine la quête [Piwates des sept mers et demies](/dofus/quetes/piwates-des-sept-mers-et-demies).",
   "Termine la quête [Pour qui sonne le glagla](/dofus/quetes/pour-qui-sonne-le-glagla).",
   "Termine la quête [Guerriers foux](/dofus/quetes/guerriers-foux).",
   "Termine la quête [Donjon sans dragon](/dofus/quetes/donjon-sans-dragon).",
   "Termine la quête [C'est Rébro](/dofus/quetes/cest-rebro).",
   "Termine la quête [Glourson et Lumière](/dofus/quetes/glourson-et-lumiere)."
  ]
 },
 "monarchie-absolue": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Être Brakmarien ou Bontarien d'alignement niveau 1 minimum.",
   "Quête : [Antiroyaliste](/dofus/quetes/antiroyaliste)"
  ],
  "launch": "Jamy Rocaille (Brakmarien) ou Michèle Seyroth (Bontarien) — La Bourgade [-76,-46]",
  "reward": "3 082 320 XP ; 33 560 Kamas ; 2 x Kama de glace",
  "plan": "1 passage dans la Serre du Royalmouth pour vaincre le Royalmouth.",
  "important": "Parle à Jamy Rocaille si tu es Brakmarien, à Michèle Seyroth si tu es Bontarien.",
  "steps": [
   "Parle à Jamy Rocaille (Brakmarien) ou Michèle Seyroth (Bontarien) en [-76,-46] : il te demande de vaincre le Royalmouth pour le capturer.",
   "Rends-toi en [-84,-49] et fais la Serre du Royalmouth.",
   "Vaincs le Royalmouth.",
   "Retourne voir l'agent de ta cité en [-76,-46] et annonce que tu as capturé le Royalmouth.",
   "Cette quête débloque : [Monarchie parlementaire](/dofus/quetes/monarchie-parlementaire)."
  ]
 },
 "monarchie-parlementaire": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Être Brakmarien ou Bontarien d'alignement niveau 10 minimum",
   "Quête : [Monarchie absolue](/dofus/quetes/monarchie-absolue)",
   "Quête : [Les joyeux de la couronne](/dofus/quetes/les-joyeux-de-la-couronne)"
  ],
  "launch": "Agent d'alignement de ta cité — La bourgade [-76,-46]",
  "reward": "4 106 480 XP ; 44 760 Kamas ; 2 x Kama de glace",
  "plan": "Un combat de donjon contre le Mansot Royal (Excavation du Mansot Royal) en [-64,-55].",
  "important": "Le PNJ dépend de ton alignement : Jamy Rocaille pour Brakmar, Michèle Seyroth pour Bonta.",
  "steps": [
   "Parle à Jamy Rocaille (alignement Brakmarien) ou à Michèle Seyroth (alignement Bontarien) en [-76,-46].",
   "Accepte de retourner capturer le Mansot Royal.",
   "Va en [-64,-55] et fais l'Excavation du Mansot Royal.",
   "Vaincs le Mansot Royal.",
   "Retourne voir l'agent de ta cité en [-76,-46].",
   "Annonce-lui que tu as capturé le Mansot Royal.",
   "Cette quête débloque : [Piwates des sept mers et demies](/dofus/quetes/piwates-des-sept-mers-et-demies)."
  ]
 },
 "piwates-des-sept-mers-et-demies": {
  "level": "Niveau recommandé : 150",
  "prerequisites": [
   "Être Brakmarien ou Bontarien d'alignement niveau 20 minimum",
   "Quête : [Monarchie parlementaire](/dofus/quetes/monarchie-parlementaire)",
   "Quête : [Fais dodo, t'auras du gâteau](/dofus/quetes/fais-dodo-tauras-du-gateau)"
  ],
  "launch": "Agent d'alignement de ta cité — La bourgade [-76,-46]",
  "reward": "4 220 000 XP ; 50 960 Kamas ; 2 x Kama de glace",
  "plan": "Un combat de donjon contre Ben le Ripate (Epave du Grolandais violant) en [-60,-84].",
  "important": "Le PNJ dépend de ton alignement : Jamy Rocaille pour Brakmar, Michèle Seyroth pour Bonta.",
  "steps": [
   "Parle à Jamy Rocaille (alignement Brakmarien) ou à Michèle Seyroth (alignement Bontarien) en [-76,-46].",
   "Accepte de retourner capturer Ben le Ripate.",
   "Va en [-60,-84] et fais l'Epave du Grolandais violant.",
   "Vaincs Ben le Ripate.",
   "Retourne voir l'agent de ta cité en [-76,-46].",
   "Annonce-lui que tu as capturé Ben le Ripate.",
   "Cette quête débloque : [Pour qui sonne le glagla](/dofus/quetes/pour-qui-sonne-le-glagla)."
  ]
 },
 "pour-qui-sonne-le-glagla": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Être Brakmarien ou Bontarien d'alignement niveau 30 minimum",
   "Quête : [Piwates des sept mers et demies](/dofus/quetes/piwates-des-sept-mers-et-demies)",
   "Quête : [Lavomatique](/dofus/quetes/lavomatique)"
  ],
  "launch": "Agent d'alignement de ta cité — La bourgade [-76,-46]",
  "reward": "4 346 720 XP ; 57 560 Kamas ; 2 x Kama de glace",
  "plan": "Un combat de donjon contre l'Obsidiantre (Hypogée de l'Obsidiantre) en [-71,-83].",
  "important": "Le PNJ dépend de ton alignement : Jamy Rocaille pour Brakmar, Michèle Seyroth pour Bonta.",
  "steps": [
   "Parle à Jamy Rocaille (alignement Brakmarien) ou à Michèle Seyroth (alignement Bontarien) en [-76,-46].",
   "Accepte de retourner capturer l'Obsidiantre.",
   "Va en [-71,-83] et fais l'Hypogée de l'Obsidiantre.",
   "Vaincs l'Obsidiantre.",
   "Retourne voir l'agent de ta cité en [-76,-46].",
   "Annonce-lui que tu as capturé l'Obsidiantre.",
   "Cette quête débloque : [Guerriers foux](/dofus/quetes/guerriers-foux)."
  ]
 },
 "guerriers-foux": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Être Brakmarien ou Bontarien d'alignement niveau 40 minimum",
   "Quête : [Pour qui sonne le glagla](/dofus/quetes/pour-qui-sonne-le-glagla)",
   "Quête : [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave)"
  ],
  "launch": "Agent d'alignement de ta cité — La bourgade [-76,-46]",
  "reward": "4 487 360 XP ; 64 560 Kamas ; 4 x Kama de glace",
  "plan": "Un combat de donjon contre le Tengu Givrefoux (Tanière Givrefoux) en [-80,-75].",
  "important": "Le PNJ dépend de ton alignement : Jamy Rocaille pour Brakmar, Michèle Seyroth pour Bonta.",
  "steps": [
   "Parle à Jamy Rocaille (alignement Brakmarien) ou à Michèle Seyroth (alignement Bontarien) en [-76,-46].",
   "Accepte de retourner capturer le Tengu Givrefoux.",
   "Va en [-80,-75] et fais la Tanière Givrefoux.",
   "Vaincs le Tengu Givrefoux.",
   "Retourne voir l'agent de ta cité en [-76,-46].",
   "Annonce-lui que tu as capturé le Tengu.",
   "Cette quête débloque : [Donjon sans dragon](/dofus/quetes/donjon-sans-dragon)."
  ]
 },
 "donjon-sans-dragon": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Être Brakmarien ou Bontarien d'alignement niveau 50 minimum",
   "Quête : [Guerriers foux](/dofus/quetes/guerriers-foux)",
   "Quête : [Sans ma barbe,quelle barbe](/dofus/quetes/sans-ma-barbe-quelle-barbe)"
  ],
  "launch": "Agent d'alignement de ta cité — La bourgade [-76,-46]",
  "reward": "4 642 640 XP ; 71 960 Kamas ; 4 x Kama de glace",
  "plan": "Un combat de donjon contre le Korriandre (Antre du Korriandre) en [-73,-69].",
  "important": "Le PNJ dépend de ton alignement : Jamy Rocaille pour Brakmar, Michèle Seyroth pour Bonta.",
  "steps": [
   "Parle à Jamy Rocaille (alignement Brakmarien) ou à Michèle Seyroth (alignement Bontarien) en [-76,-46].",
   "Accepte de retourner capturer le Korriandre.",
   "Va en [-73,-69] et fais l'Antre du Korriandre.",
   "Vaincs le Korriandre.",
   "Retourne voir l'agent de ta cité en [-76,-46].",
   "Annonce-lui que tu as capturé le Korriandre.",
   "Cette quête débloque : [C'est Rébro](/dofus/quetes/cest-rebro)."
  ]
 },
 "cest-rebro": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Être Brakmarien ou Bontarien d'alignement niveau 60 minimum",
   "Quête : [Donjon sans dragon](/dofus/quetes/donjon-sans-dragon)",
   "Quête : [Là-haut sur la montagne](/dofus/quetes/la-haut-sur-la-montagne)"
  ],
  "launch": "Agent d'alignement de ta cité — La bourgade [-76,-46]",
  "reward": "4 813 280 XP ; 79 760 Kamas ; 4 x Kama de glace",
  "plan": "Un combat de donjon contre le Kolosso (Cavernes du Kolosso) en [-61,-69].",
  "important": "Le PNJ dépend de ton alignement : Jamy Rocaille pour Brakmar, Michèle Seyroth pour Bonta.",
  "steps": [
   "Parle à Jamy Rocaille (alignement Brakmarien) ou à Michèle Seyroth (alignement Bontarien) en [-76,-46].",
   "Accepte de retourner capturer le Kolosso.",
   "Va en [-61,-69] (zaap en [-77,-73]) et fais la Cavernes du Kolosso.",
   "Vaincs le Kolosso.",
   "Retourne voir l'agent de ta cité en [-76,-46].",
   "Annonce-lui que tu as capturé le Kolosso.",
   "Cette quête débloque : [Glourson et lumière](/dofus/quetes/glourson-et-lumiere)."
  ]
 },
 "glourson-et-lumiere": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Être Brakmarien ou Bontarien d'alignement niveau 70 minimum",
   "Quête : [C'est Rébro](/dofus/quetes/cest-rebro)",
   "Quête : [Le pic qui glace](/dofus/quetes/le-pic-qui-glace)"
  ],
  "launch": "Agent d'alignement de ta cité — La bourgade [-76,-46]",
  "reward": "4 813 280 XP ; 79 760 Kamas ; 4 x Kama de glace",
  "plan": "Un combat de donjon contre le Glourséleste (Antichambre des Gloursons) en [-63,-75].",
  "important": "Dernière quête de la série liée aux alignements à Frigost. Le PNJ dépend de ton alignement : Jamy Rocaille pour Brakmar, Michèle Seyroth pour Bonta.",
  "steps": [
   "Parle à Jamy Rocaille (alignement Brakmarien) ou à Michèle Seyroth (alignement Bontarien) en [-76,-46].",
   "Accepte de retourner capturer le Glourséleste.",
   "Va en [-63,-75] et fais l'Antichambre des Gloursons.",
   "Vaincs le Glourséleste.",
   "Retourne voir l'agent de ta cité en [-76,-46].",
   "Annonce-lui que tu as capturé le Glourséleste."
  ]
 },
 "un-chasseur-qui-a-du-coffre": {
  "level": "Niveau minimum : 130",
  "prerequisites": [
   "Niveau minimum : 130"
  ],
  "launch": "Djauns — Berceau d'Alma [-54,-74] (zaap [-78,-41])",
  "reward": "1 107 750 XP ; 12 740 Kamas ; 1 x Kama de glace",
  "plan": "Prévoir 5 000 kamas. Aucun combat. Quête chronométrée : 20 minutes maximum.",
  "important": "Une fois la quête lancée, termine-la en 20 minutes maximum : sinon elle échoue définitivement et tu ne pourras plus la relancer.",
  "steps": [
   "Parle à Djauns en [-54,-74] (zaap [-78,-41]) : il veut un attelage de chienchiens pour transporter son trésor.",
   "Va en [-81,-46] et parle à Diana Jaune.",
   "Paie-lui les 5 000 kamas pour louer l'attelage de chienchiens des neiges.",
   "Retourne en [-54,-74] voir Djauns et montre-lui l'attelage.",
   "Récupère ta part du trésor : la quête est terminée."
  ]
 },
 "premier-postage": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Avoir 10 Savons de Frigost grâce à la quête [Fight club](/dofus/quetes/fight-club)"
  ],
  "launch": "Lancement automatique après 10 validations de [Fight club](/dofus/quetes/fight-club) — [-77,-38]",
  "reward": "1 petit parchemin de caractéristique dans un élément aléatoire, en plus de la récompense de la quête",
  "plan": "Aucun combat : une simple livraison de lettre dans la Bourgade.",
  "important": "La quête se lance toute seule en [-77,-38] dès que tu as terminé Fight club 10 fois.",
  "steps": [
   "Récupère la lettre à livrer, proposée en [-77,-38].",
   "Va voir Abdhoul Heure en [-81,-39].",
   "Donne-lui la lettre : la quête est terminée."
  ]
 },
 "deuxieme-postage": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Avoir 20 Savons de Frigost grâce à la quête [Fight club](/dofus/quetes/fight-club)"
  ],
  "launch": "Lancement automatique après 20 validations de [Fight club](/dofus/quetes/fight-club) — [-77,-38]",
  "reward": "1 petit parchemin de caractéristique dans un élément aléatoire, en plus de la récompense de la quête",
  "plan": "Aucun combat : une simple livraison de lettre dans la Bourgade.",
  "important": "La quête se lance toute seule en [-77,-38] dès que tu as terminé Fight club 20 fois.",
  "steps": [
   "Récupère la lettre à livrer, proposée en [-77,-38].",
   "Va voir Jean-Pierre Kofkof, dans la même taverne, en [-77,-38].",
   "Donne-lui la lettre : la quête est terminée."
  ]
 },
 "troisieme-postage": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Avoir 30 Savons de Frigost grâce à la quête [Fight club](/dofus/quetes/fight-club)"
  ],
  "launch": "Chuck — lancement automatique après 30 validations de [Fight club](/dofus/quetes/fight-club) — [-77,-38]",
  "reward": "1 petit parchemin de caractéristique dans un élément aléatoire, en plus de la récompense de la quête",
  "plan": "Aucun combat : une simple livraison de lettre dans la Bourgade.",
  "important": "La quête se lance toute seule en [-77,-38] dès que tu as terminé Fight club 30 fois.",
  "steps": [
   "Prends la lettre que Chuck te demande de livrer, en [-77,-38].",
   "Va voir Bisale Vinlenta en [-72,-31].",
   "Donne-lui la lettre : la quête est terminée."
  ]
 },
 "quatrieme-postage": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Avoir 40 Savons de Frigost grâce à la quête [Fight club](/dofus/quetes/fight-club)"
  ],
  "launch": "Chuck — lancement automatique après 40 validations de [Fight club](/dofus/quetes/fight-club) — [-77,-38]",
  "reward": "1 petit parchemin de caractéristique dans un élément aléatoire, en plus de la récompense de la quête",
  "plan": "Aucun combat : une simple livraison de lettre dans la Bourgade.",
  "important": "La quête se lance toute seule en [-77,-38] dès que tu as terminé Fight club 40 fois.",
  "steps": [
   "Prends la lettre que Chuck te demande de livrer, en [-77,-38].",
   "Va voir Capitaine Gneux en [-85,-36].",
   "Donne-lui la lettre : la quête est terminée.",
   "Cette quête débloque : [Cinquième postage](/dofus/quetes/cinquieme-postage)."
  ]
 },
 "cinquieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 50 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Quatrième postage](/dofus/quetes/quatrieme-postage)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — Port de givre [-77,-38]",
  "reward": "2 371 540 XP ; 33 004 Kamas ; 5 x Kama de glace ; parchemins de caractéristiques et quelques ressources aléatoires",
  "plan": "Aucun combat : une livraison de lettre. Il faut 50 Savons de Frigost dans l'inventaire de quête, obtenus à raison d'un par semaine via la quête hebdomadaire [Fight club](/dofus/quetes/fight-club).",
  "important": "Pour entrer dans la cave, parle d'abord à Chuck et choisis « Visiter la cave ».",
  "steps": [
   "Va en [-77,-38] dans la cave de la Taverne du Paradis Frigostien (parle à Chuck : « Visiter la cave »).",
   "Parle à Chuck 'Niouke' Pala et choisis « Accepter » pour livrer la lettre discrètement.",
   "Va dans la taverne de Lisa Kaya en [-81,-41].",
   "Remets la lettre à Quentin Flush : la quête est terminée.",
   "Cette quête débloque : [Sixième postage](/dofus/quetes/sixieme-postage)."
  ]
 },
 "sixieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 60 Savons grâce à la quête [Fight club](/dofus/quetes/fight-club)",
   "Quête : [Cinquième postage](/dofus/quetes/cinquieme-postage)"
  ],
  "launch": "Chuck — Port de givre [-77,-37]",
  "reward": "2 395 640 XP ; 34 105 Kamas ; 6 x Kama de glace ; 1 Petit Parchemin d'Agilité ; 1 Obsidienne ; 1 Parchemin de Chance ; 1 Grand Parchemin de Force",
  "plan": "Aucun combat : une livraison de lettre sur le Lac gelé.",
  "important": "Remets la lettre à Mac Givré en toute discrétion.",
  "steps": [
   "Parle à Chuck, qui te demande de livrer une lettre à une personne de Frigost.",
   "Récupère la lettre de Tyler 'Dent Dure'.",
   "Va voir Mac Givré sur le Lac gelé en [-60,-57] (zaap [-78,-41]).",
   "Donne-lui la lettre discrètement : la quête est terminée.",
   "Cette quête débloque : [Septième postage](/dofus/quetes/septieme-postage)."
  ]
 },
 "septieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 70 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Sixième postage](/dofus/quetes/sixieme-postage)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — [-77,-38]",
  "reward": "2 420 448 XP ; 35 224 Kamas ; 7 x Kama de glace",
  "plan": "Aucun combat : une livraison de lettre. Il faut 70 Savons de Frigost obtenus via la quête répétable [Fight club](/dofus/quetes/fight-club).",
  "important": "La quête se lance dans la cave de la taverne, en [-77,-38].",
  "steps": [
   "Va dans la cave de la Taverne du Paradis Frigostien en [-77,-38].",
   "Parle à Chuck 'Niouke' Pala : il te confie une lettre à remettre en main propre.",
   "Rends-toi dans la zone Larmes d'Ouronigride en [-65,-86].",
   "Donne la lettre à Larry Tutthe : la quête est terminée.",
   "Cette quête débloque : [Huitième postage](/dofus/quetes/huitieme-postage)."
  ]
 },
 "huitieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 80 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Septième postage](/dofus/quetes/septieme-postage)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — [-77,-38]",
  "reward": "2 445 975 XP ; 36 361 Kamas ; 8 x Kama de glace",
  "plan": "Aucun combat : une livraison de lettre. Il faut 80 Savons de Frigost obtenus via la quête répétable [Fight club](/dofus/quetes/fight-club).",
  "important": "La quête se lance dans la cave de la taverne, en [-77,-38].",
  "steps": [
   "Va dans la cave de la Taverne du Paradis Frigostien en [-77,-38].",
   "Parle à Chuck 'Niouke' Pala : il te confie une lettre à remettre en main propre.",
   "Monte au nord de la bourgade, dans la Taverne d'Argent en [-77,-44].",
   "Donne la lettre à Germain Danlsak : la quête est terminée.",
   "Cette quête débloque : [Neuvième postage](/dofus/quetes/neuvieme-postage)."
  ]
 },
 "neuvieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 90 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Huitième postage](/dofus/quetes/huitieme-postage)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — La bourgade [-77,-38]",
  "reward": "2 472 231 XP ; 37 516 Kamas ; 9 x Kama de glace",
  "plan": "Aucun combat : une livraison de lettre. Il faut 90 Savons de Frigost obtenus via la quête répétable [Fight club](/dofus/quetes/fight-club).",
  "important": "La quête se lance dans la cave de la taverne, en [-77,-38].",
  "steps": [
   "Va dans la cave de la Taverne du Paradis Frigostien en [-77,-38].",
   "Parle à Chuck 'Niouke' Pala : il te confie une lettre à remettre en main propre.",
   "Rends-toi à l'atelier des pêcheurs en [-82,-42].",
   "Donne la lettre à Clarisse Tosha (« Donner la lettre ») : la quête est terminée.",
   "Cette quête débloque : [Dixième postage](/dofus/quetes/dixieme-postage)."
  ]
 },
 "dixieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 100 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Neuvième postage](/dofus/quetes/neuvieme-postage)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — Port de givre [-77,-38]",
  "reward": "2 499 226 XP ; 38 689 Kamas ; 10 x Kama de glace",
  "plan": "Aucun combat : une livraison de lettre. Il faut 100 Savons de Frigost obtenus via la quête répétable [Fight club](/dofus/quetes/fight-club).",
  "important": "La quête se lance dans la cave de la taverne, en [-77,-38].",
  "steps": [
   "Va dans la cave de la Taverne du Paradis Frigostien en [-77,-38].",
   "Parle à Chuck 'Niouke' Pala : il te confie une lettre à remettre en main propre.",
   "Rends-toi chez le médecin de Frigost en [-80,-45].",
   "Donne la lettre à Albert Paissé (« Donner la lettre ») : la quête est terminée.",
   "Cette quête débloque : [Onzième postage](/dofus/quetes/onzieme-postage)."
  ]
 },
 "onzieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 110 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Dixième postage](/dofus/quetes/dixieme-postage)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — Port de givre [-77,-38]",
  "reward": "2 526 972 XP ; 39 880 Kamas ; 11 x Kama de glace ; parchemins de caractéristiques et quelques ressources aléatoires",
  "plan": "Aucun combat : une livraison de lettre. Il faut 110 Savons de Frigost dans l'inventaire de quête, obtenus à raison d'un par semaine via la quête hebdomadaire [Fight club](/dofus/quetes/fight-club).",
  "important": "Baka Laïve n'est accessible que si le Village enseveli est libéré de l'attaque des givrefoux.",
  "steps": [
   "Va dans la cave de la Taverne du Paradis Frigostien en [-77,-38] (parle à Chuck : « Visiter la cave »).",
   "Parle à Chuck 'Niouke' Pala et choisis « Accepter » pour livrer la lettre.",
   "Rends-toi dans le Village enseveli en [-75,-74].",
   "Donne la lettre à Baka Laïve (« Donner la lettre ») : la quête est terminée.",
   "Cette quête débloque : [Douzième postage](/dofus/quetes/douzieme-postage)."
  ]
 },
 "douzieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 120 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Onzième postage](/dofus/quetes/onzieme-postage)",
   "Quête : [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave) (bloque une étape)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — Port de givre [-77,-38]",
  "reward": "2 555 476 XP ; 41 089 Kamas ; 12 x Kama de glace",
  "plan": "Aucun combat dans la quête elle-même : une livraison de lettre. Il faut 120 Savons de Frigost obtenus via la quête répétable [Fight club](/dofus/quetes/fight-club).",
  "important": "Il faut avoir accès au Village enseveli, donc avoir terminé au moins une fois le donjon du Tengu Givrefoux via [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave).",
  "steps": [
   "Va dans la cave de la Taverne du Paradis Frigostien en [-77,-38].",
   "Parle à Chuck 'Niouke' Pala : il te confie une lettre à remettre en main propre.",
   "Rends-toi au Village enseveli en [-75,-75].",
   "Donne la lettre à Aimé Ryckeno (« Donner la lettre ») : la quête est terminée.",
   "Cette quête débloque : [Treizième postage](/dofus/quetes/treizieme-postage)."
  ]
 },
 "treizieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 130 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Douzième postage](/dofus/quetes/douzieme-postage)",
   "Village enseveli libéré (bloque une étape)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — Port de givre [-77,-38]",
  "reward": "2 584 751 XP ; 42 316 Kamas ; 13 x Kama de glace ; parchemins de caractéristiques et quelques ressources aléatoires",
  "plan": "Aucun combat : une livraison de lettre. Il faut 130 Savons de Frigost dans l'inventaire de quête, obtenus à raison d'un par semaine via la quête hebdomadaire [Fight club](/dofus/quetes/fight-club).",
  "important": "Surlah Taite n'est joignable que si le village est libéré des givrefoux ; entre 20h et 8h, il se trouve dans le donjon Obsidiantre (première salle à gauche).",
  "steps": [
   "Va dans la cave de la Taverne du Paradis Frigostien en [-77,-38] (parle à Chuck : « Visiter la cave »).",
   "Parle à Chuck 'Niouke' Pala et choisis « Accepter » pour livrer la lettre discrètement.",
   "Rends-toi dans le Village enseveli en [-77,-72].",
   "Donne la lettre à Surlah Taite (« Donner la lettre ») : la quête est terminée.",
   "Cette quête débloque : [Quatorzième postage](/dofus/quetes/quatorzieme-postage)."
  ]
 },
 "quatorzieme-postage": {
  "level": "Niveau minimum : 100",
  "prerequisites": [
   "Niveau minimum : 100",
   "Avoir 140 x Savon de Frigost (via la quête [Fight club](/dofus/quetes/fight-club))",
   "Quête : [Treizième postage](/dofus/quetes/treizieme-postage)",
   "Village enseveli libéré (bloque une étape)"
  ],
  "launch": "Chuck 'Niouke' Pala, cave de la Taverne du Paradis Frigostien — Port de givre [-77,-38]",
  "reward": "2 614 805 XP ; 43 561 Kamas ; 14 x Kama de glace ; parchemins de caractéristiques et quelques ressources aléatoires",
  "plan": "Aucun combat : une livraison de lettre. Il faut 140 Savons de Frigost dans l'inventaire de quête, obtenus à raison d'un par semaine via la quête hebdomadaire [Fight club](/dofus/quetes/fight-club).",
  "important": "C'est le dernier postage : il n'y en a pas d'autre ensuite.",
  "steps": [
   "Va dans la cave de la Taverne du Paradis Frigostien en [-77,-38] (parle à Chuck : « Visiter la cave »).",
   "Parle à Chuck 'Niouke' Pala et choisis « Accepter » pour livrer la lettre discrètement.",
   "Rends-toi dans la taverne du Dernier Refuge en [-78,-75].",
   "Donne la lettre à Salah Connol : la quête est terminée."
  ]
 },
 "mer-il-et-foux": {
  "level": "Niveau recommandé : 170",
  "prerequisites": [
   "Quête : [C'est frais, mais c'est pas grave](/dofus/quetes/cest-frais-mais-cest-pas-grave)"
  ],
  "launch": "Gaby Yarno — Village enseveli [-74,-73]",
  "reward": "1 177 932 XP ; 16 140 Kamas ; 1 x Kama de glace",
  "plan": "Aucun combat : un sondage auprès des 8 habitants du Village enseveli (ordre libre).",
  "important": "Au final : 2 habitants sont contre les poupées, 4 pour et 2 sans avis.",
  "steps": [
   "Parle à Gaby Yarno en [-74,-73] : il hésite à acheter une Poupée Aycepay et veut l'avis des habitants.",
   "En [-75,-74], demande son avis à Baka Laïve (« Demander son avis sur la Poupée Aycepay ») : contre.",
   "En [-75,-75], interroge Aimé Rickeno : plutôt pour, mais après un essai.",
   "Au zaap en [-77,-73], demande son avis au Père Doby : contre.",
   "En [-77,-72], interroge le chef du village Grobidet : il n'a pas d'avis.",
   "En [-76,-71], parle à Asselo : pour, si l'usage reste raisonnable.",
   "Dans la taverne du Dernier Refuge en [-78,-75], parle à Salah Connol : elle s'en moque.",
   "En [-80,-73], parle à Albert Lioz : pour, il recommande la poupée.",
   "Toujours en [-80,-73], parle à Moutou Louse : pour, il aurait aimé en avoir une plus jeune.",
   "Retourne voir Gaby Yarno en [-74,-73] et rapporte les réponses : il décide de s'acheter la poupée."
  ]
 },
 "qpvsrvpj-ubou-ef-ibjof": {
  "level": "Niveau recommandé : non précisé",
  "prerequisites": [
   "Niveau minimum : 1"
  ],
  "launch": "Hywan Kenoby, gobelin — Île de Sakaï, Forêt enneigée [-52,-45]",
  "reward": "Aucune",
  "plan": "Un combat de donjon contre Grolloum dans la Mine de Sakaï (1 donjon).",
  "important": "La quête se lance dès la première entrée dans le donjon. Les gobelins parlent en décalé : avance chaque lettre de 1 dans l'alphabet pour les comprendre (le titre se traduit « Pourquoi tant de haine ? »).",
  "steps": [
   "Parle à Hywan Kenoby en [-52,-45] sur l'île de Sakaï (la quête se lance à ta première entrée dans le donjon).",
   "Décode son message : il veut que tu corriges Grolloum afin de lui voler la pépite qu'il appelle « Sa Précieuse ».",
   "Entre dans le donjon de la Mine de Sakaï.",
   "Vaincs Grolloum.",
   "Ne sors pas tout de suite : parle à Hywan Kenoby à la fin du donjon pour recevoir ses remerciements."
  ]
 }
};
