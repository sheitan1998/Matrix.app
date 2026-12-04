// Fiches des quêtes d'alignement Brâkmar et des apprentissages d'ordre.
export const BRAKMAR_QUEST_DETAILS = {
 "cliquetis-fou": {
  "level": "Niveau recommandé : 31",
  "prerequisites": [
   "Aucun prérequis."
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "22 539 XP",
  "plan": "Apporter 10 Dagues de Boisaille pour devenir Brâkmarien, puis remporter 1 combat contre Mak Gahan.",
  "important": "Il faut être d'alignement Brâkmarien pour lancer la quête ; cela s'obtient en remettant 10 Dagues de Boisaille à Oto Mustam.",
  "steps": [
   "Remets 10 Dagues de Boisaille à Oto Mustam en [-25,33] pour devenir Brâkmarien.",
   "Parle à Oto Mustam dans la milice de Brâkmar en [-25,33] : il veut éprouver ta valeur.",
   "Vaincs Mak Gahan, présent sur la même map (combat possible en groupe). Il utilise Trancher (frappe de 20 feu, 3 PA) et Coup de Mak (frappe de 30 terre, 2 PA).",
   "Récupère l'Os de Mak Gahan à la fin du combat.",
   "Remets l'os à Oto Mustam.",
   "Cette quête débloque : [Le professionnel](/dofus/quetes/le-professionnel)."
  ]
 },
 "le-professionnel": {
  "level": "Niveau recommandé : 32",
  "prerequisites": [
   "Quête : [Cliquetis fou](/dofus/quetes/cliquetis-fou)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "24 395 XP",
  "plan": "Enquêter à la taverne du Chabrulé ; prévoir 1 Bière du Chabrulé ou 2 kamas.",
  "important": "Pense à emporter 2 kamas (ou une Bière du Chabrulé) pour payer l'ivrogne.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : le patron de la taverne du Chabrulé a été assassiné et il veut retrouver le meurtrier.",
   "Rends-toi à la Taverne du Chabrulé en [-28,38].",
   "Interroge la serveuse Bruli Ounim : l'ivrogne présent était là lors du meurtre.",
   "Achète une bière du Chabrulé à la serveuse.",
   "Offre la bière à l'ivrogne anonyme et interroge-le : il note le nom de l'assassin sur un papier.",
   "Retourne voir Oto Mustam en [-25,33] et remets-lui le nom du coupable.",
   "Cette quête débloque : [Un coup de fouet](/dofus/quetes/un-coup-de-fouet)."
  ]
 },
 "un-coup-de-fouet": {
  "level": "Niveau recommandé : 33",
  "prerequisites": [
   "Quête : [Le professionnel](/dofus/quetes/le-professionnel)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "101 902 XP",
  "plan": "Fabriquer et apporter 20 Potions Raide Dite (5 Sauge et 1 Blé chacune).",
  "important": "Il faut rassembler 20 Potions Raide Dite avant de revenir voir Oto.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : son armée a subi une lourde défaite et il lui faut des potions Raide Dite.",
   "Prépare 20 Potions Raide Dite. Recette d'une potion : 5 Sauge et 1 Blé.",
   "Remets les 20 potions à Oto Mustam.",
   "Cette quête débloque : [Le dentiste dément](/dofus/quetes/le-dentiste-dement)."
  ]
 },
 "le-dentiste-dement": {
  "level": "Niveau recommandé : 34",
  "prerequisites": [
   "Quête : [Un coup de fouet](/dofus/quetes/un-coup-de-fouet)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "109 908 XP",
  "plan": "Tuer 32 Chafers pour récolter exactement 32 Dents de Chafer, avec l'arracheur de dents de Bout d'chair.",
  "important": "Il faut exactement 32 dents, ni plus ni moins, sinon il faut recommencer. Chaque Chafer tué donne automatiquement 1 dent.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut des dents de chafer pour fabriquer un dentier.",
   "Va voir Bout d'chair en [-22,37] pour obtenir l'Arracheur de Dents (dans l'inventaire de quête).",
   "Tue 32 Chafers : chacun donne 1 Dent de Chafer.",
   "Zones où trouver des chafers : Cimetière des Héros, Cimetière des Torturés, Cimetière, Bois de Litneg (seulement si la zone est envahie), grotte en [-13,-17] (cachée derrière le gros rocher en haut à gauche), Donjon des Squelettes.",
   "Rapporte les 32 dents à Oto Mustam en [-25,33].",
   "Cette quête débloque : [La revanche de Mak](/dofus/quetes/la-revanche-de-mak)."
  ]
 },
 "la-revanche-de-mak": {
  "level": "Niveau recommandé : 35",
  "prerequisites": [
   "Quête : [Le dentiste dément](/dofus/quetes/le-dentiste-dement)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "28 637 XP",
  "plan": "1 combat contre Mak Gahan (réalisable en groupe).",
  "important": "Mak Gahan revient avec de nouveaux sorts : une glyphe de feu et une attaque qui retire des PM.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : Mak veut sa revanche.",
   "Affronte de nouveau Mak Gahan (combat possible en groupe). Il utilise Inflammation (glyphe carrée 3x3, 1 à 5 dommages feu pendant 3 tours) et Trancher (frappe de 3 feu, retire 2 PM esquivables).",
   "Remets à Oto Mustam la nouvelle preuve de ta victoire.",
   "Cette quête débloque : [La noirceur des armes blanches](/dofus/quetes/la-noirceur-des-armes-blanches)."
  ]
 },
 "la-noirceur-des-armes-blanches": {
  "level": "Niveau recommandé : 36",
  "prerequisites": [
   "Quête : [La revanche de Mak](/dofus/quetes/la-revanche-de-mak)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "30 789 XP",
  "plan": "5 allers-retours entre Seci Ves [-22,34] et la milice pour ramener 5 caisses d'armes.",
  "important": "Une seule caisse peut être portée à la fois : il faut effectuer 5 voyages.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : de nombreuses armes ont été abîmées à l'entraînement et il faut en récupérer de nouvelles à la Tour de Brâkmar.",
   "Rends-toi sur la map sous la Tour de Brâkmar en [-22,34] et demande une caisse d'armes à Seci Ves : tu reçois une Caisse d'armes blanches.",
   "Apporte la caisse à Oto à la milice.",
   "Répète l'opération 5 fois au total, jusqu'à avoir 5 Reçus de caisse dans l'inventaire de quête.",
   "Cette quête débloque : [La mise à mort](/dofus/quetes/la-mise-a-mort)."
  ]
 },
 "la-mise-a-mort": {
  "level": "Niveau recommandé : 37",
  "prerequisites": [
   "Quête : [La noirceur des armes blanches](/dofus/quetes/la-noirceur-des-armes-blanches)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "32 033 XP",
  "plan": "1 combat contre l'écureuil bagarreur (réalisable en groupe).",
  "important": "L'écureuil peut se cacher derrière un bâtiment ; il se rend invisible en combat.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un écureuil a volé la clé de la salle du Prisme de Brâkmar.",
   "Trouve l'écureuil bagarreur en [-24,32] (il peut être caché derrière un bâtiment).",
   "Combats-le (possible en groupe). Il utilise Camouflage (invisible 2 tours, 2 PA), Casse-noisettes (frappe de 240 neutre et 25 terre, 3 PA) et Frappe (20 terre, 3 PA).",
   "Récupère la clef de Brâkmar à la fin du combat.",
   "Remets la clef à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Les gardes d'honneur... à punir](/dofus/quetes/les-gardes-dhonneur-a-punir)."
  ]
 },
 "les-gardes-dhonneur-a-punir": {
  "level": "Niveau recommandé : 38",
  "prerequisites": [
   "Quête : [La mise à mort](/dofus/quetes/la-mise-a-mort)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "68 681 XP",
  "plan": "Enquête auprès de 2 informateurs puis de 3 miliciens ; prévoir 1 Bière du Chabrulé ou 2 kamas.",
  "important": "Garde de quoi acheter une bière (2 kamas) pour faire parler l'ivrogne.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : certains gardes ne prennent pas leur pause à la Taverne et il faut trouver les coupables.",
   "Va voir la Guerrière Silvia Bicelk en [-23,34] : elle te donne une première liste de soldats qui prennent leur pause.",
   "Rends-toi à la Taverne du Chabrulé en [-28,38] et achète une bière à la tenancière pour faire parler l'Ivrogne anonyme.",
   "L'ivrogne te donne une seconde liste de soldats en pause. Il reste 3 miliciens qui ne prennent pas leur pause.",
   "Parle au Guerrier Xale DuGros en [-30,35] et recueille ses aveux.",
   "Parle au Guerrier Nager Nacmeil en [-23,39] et recueille ses aveux.",
   "Parle au Guerrier Bishom Pot en [-28,32] et recueille ses aveux.",
   "Retourne voir Oto Mustam en [-25,33] et montre-lui les aveux de chaque milicien.",
   "Cette quête débloque : [Un oubli regrettable](/dofus/quetes/un-oubli-regrettable)."
  ]
 },
 "un-oubli-regrettable": {
  "level": "Niveau recommandé : 39",
  "prerequisites": [
   "Quête : [Les gardes d'honneur... à punir](/dofus/quetes/les-gardes-dhonneur-a-punir)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "142 690 XP",
  "plan": "Acheter 1 Bière de la Tabasse à la taverne de la Tabasse et la rapporter.",
  "important": "La taverne de la Tabasse est éloignée de Brâkmar, en [-35,-55].",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut qu'on lui rapporte une bière de la Tabasse.",
   "Va à la taverne de la Tabasse en [-35,-55] et achète une Bière de la Tabasse au tavernier Garret Abass.",
   "Rapporte la bière à Oto à la milice.",
   "Cette quête débloque : [Tête de gland](/dofus/quetes/tete-de-gland)."
  ]
 },
 "tete-de-gland": {
  "level": "Niveau recommandé : 40",
  "prerequisites": [
   "Quête : [Un oubli regrettable](/dofus/quetes/un-oubli-regrettable)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "152 560 XP",
  "plan": "1 combat contre un Croc Gland Enragé dans la Bordure de Brâkmar (réalisable à plusieurs).",
  "important": "Le monstre peut être absent de la zone : fais-le réapparaître ou repasse plus tard.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un croc gland enragé rôde près de la ville et il faut l'éliminer.",
   "Trouve un Croc Gland Enragé dans la zone Bordure de Brâkmar et combats-le (possible en groupe).",
   "Récupère la Dent de Croc Gland enragé dans l'inventaire de quête.",
   "Remets la dent à Oto Mustam.",
   "Cette quête débloque : [Pauvre larve](/dofus/quetes/pauvre-larve)."
  ]
 },
 "pauvre-larve": {
  "level": "Niveau recommandé : 51",
  "prerequisites": [
   "Quête : [Tête de gland](/dofus/quetes/tete-de-gland)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "504 341 XP",
  "plan": "Vaincre 10 Larves Bleues (10 Yeux de Larve bleue), terminer le Donjon Nid du Kwakwa pour l'Œuf de Kwakwa, puis 1 combat final contre les larves écloses.",
  "important": "La Grappe d'Œufs de larve obtenue en combattant les larves doit être conservée jusqu'au retour chez Oto.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut des yeux de larves bleues et un œuf de Kwakwa frais.",
   "Combats 10 Larves Bleues pour obtenir 10 Yeux de Larve bleue (on en trouve un peu partout dans les zones indiquées).",
   "Tu obtiens automatiquement une Grappe d'Œufs de larve en combattant les larves.",
   "Rends-toi devant le donjon du Kwakwa en [-4,-7] et vaincs un Kwakwa.",
   "Avant de quitter le donjon, clique sur l'œuf pour obtenir un Œuf de Kwakwa dans l'inventaire de quête.",
   "Rapporte le tout à Oto Mustam en [-25,33].",
   "La grappe d'œufs éclot : combats les larves nées (combat possible en groupe).",
   "À la fin du combat, une larve dorée te suit comme personnage suiveur.",
   "Cette quête débloque : [Pauvre larve... dorée](/dofus/quetes/pauvre-larve-doree)."
  ]
 },
 "pauvre-larve-doree": {
  "level": "Niveau recommandé : 52",
  "prerequisites": [
   "Quête : [Pauvre larve](/dofus/quetes/pauvre-larve)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "532 661 XP",
  "plan": "Terminer le Donjon des larves en gardant la Larve Dorée comme suiveur.",
  "important": "La Larve Dorée de la quête précédente doit te suivre pendant le donjon (différente de la larve servant de clef). Si tu l'as perdue, retourne voir Oto Mustam pour refaire un combat et la récupérer.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il te demande de ramener la larve dorée à ses parents.",
   "Va voir Harry Stote en [4,1] et montre-lui la Larve Dorée qui te suit.",
   "Harry Stote te dit de rapporter la larve dans la grotte légendaire aux larves dorées.",
   "Rends-toi à l'entrée du donjon des larves en [-2,-5].",
   "Fais le donjon des larves et tue la Larve Dorée.",
   "Une fois le donjon terminé, parle à la Larve Dorée et laisse-la partir.",
   "Retourne voir Oto Mustam en [-25,33] et annonce que les larves ne menacent plus Brâkmar.",
   "Cette quête débloque : [Agent double et demi](/dofus/quetes/agent-double-et-demi)."
  ]
 },
 "agent-double-et-demi": {
  "level": "Niveau recommandé : 53",
  "prerequisites": [
   "Quête : [Pauvre larve... dorée](/dofus/quetes/pauvre-larve-doree)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "274 410 XP",
  "plan": "Retrouver le rapport de Finche Aticus en suivant la piste Finche, taverne de la Bagrutte, Karl la Saumure.",
  "important": "Le rapport se trouve chez Karl la Saumure, dans la maison de sa map.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : Finche Aticus a infiltré la milice de Bonta et il faut récupérer son rapport.",
   "Trouve Finche en [-33,-56] et demande-lui le rapport : il l'a perdu dans la loge d'une danseuse de la taverne de la Bagrutte.",
   "Rends-toi à la taverne de la Bagrutte en [-29,-59] et demande à Dame Cloude où est la loge de la déesse Kha.",
   "Dame Cloude explique que Kha a été renvoyée par Karl la Saumure et que sa loge a été vidée ; il se trouve dans le quartier des boulangers.",
   "Trouve Karl la Saumure en [-34,-55] et entre dans la maison présente sur la map.",
   "Karl a nettoyé la loge et allait jeter les papiers : récupère le Rapport de Finche Aticus.",
   "Rapporte le rapport à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Livreur de mauvaise nouvelle](/dofus/quetes/livreur-de-mauvaise-nouvelle)."
  ]
 },
 "livreur-de-mauvaise-nouvelle": {
  "level": "Niveau recommandé : 54",
  "prerequisites": [
   "Quête : [Agent double et demi](/dofus/quetes/agent-double-et-demi)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "144 678 XP",
  "plan": "Chaîne de PNJ pour récupérer les dagues du chasseur de fantômes chez Mulic Bere.",
  "important": "Les dagues à rapporter sont celles que Mulic Bere a améliorées contre les spectres.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il n'a pas de mission et t'envoie aider le garde de l'entrée nord.",
   "Rends-toi à l'entrée nord de Brâkmar en [-26,31] : Brank Thoof veut que Tink Berval le remplace.",
   "Va voir Tink Berval en [-28,37] : il remplacera Brank après sa pause à la Taverne du Chabrulé et te demande de récupérer les dagues commandées par Oto à Mulic Bere.",
   "Trouve Mulic Bere en [-28,33] et demande-lui les dagues, améliorées pour tuer les spectres comme les humains.",
   "Tu obtiens les dagues du chasseur de fantômes.",
   "Rapporte les dagues à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Une collection digne de Xilébo](/dofus/quetes/une-collection-digne-de-xilebo)."
  ]
 },
 "une-collection-digne-de-xilebo": {
  "level": "Niveau recommandé : 55",
  "prerequisites": [
   "Quête : [Livreur de mauvaise nouvelle](/dofus/quetes/livreur-de-mauvaise-nouvelle)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — Brâkmar, La Cuirasse [-25,33]",
  "reward": "297 876 XP",
  "plan": "Tuer 15 Chafers d'Élite pour récupérer 15 Casques de Chafer d'Élite.",
  "important": "Les Chafers d'Élite se trouvent surtout dans le Cimetière des Torturés.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut équiper sa propre armée de chafers avec les casques des chafers d'élite du cimetière.",
   "Tue 15 Chafers d'Élite pour obtenir 15 Casques de Chafer d'Élite.",
   "Zones : surtout le Cimetière des Torturés, mais aussi le Cimetière des Héros et le Cimetière d'Amakna.",
   "Remets les casques à Oto Mustam.",
   "Cette quête débloque : [D'égout pillé](/dofus/quetes/degout-pille)."
  ]
 },
 "degout-pille": {
  "level": "Niveau recommandé : 56",
  "prerequisites": [
   "Quête : [Une collection digne de Xilébo](/dofus/quetes/une-collection-digne-de-xilebo)",
   "Quête : Intrusion chez les wabbits (n'empêche pas le lancement, mais bloque la suite de la quête)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "313 632 XP",
  "plan": "Récupérer de l'alcool de cawotte, se faire vacciner, puis tuer un Rat contaminé dans les égouts pour obtenir 1 Sang de rat contaminé.",
  "important": "Le sang de rat contaminé se récupère automatiquement en battant un Rat contaminé dans les égouts.",
  "steps": [
   "Va voir Lilou la Lenalde sur l'île de la Cawotte en [24,-3] : elle a besoin d'alcool de cawotte pour finir son vaccin expérimental.",
   "Rends-toi en [26,-8], dans la cabane d'entrée des souterrains, et clique sur le pot pour récupérer de l'essence de cawotte.",
   "Rapporte l'alcool de cawotte à Lilou en [24,-3] et donne-le lui : elle te vaccine.",
   "Retourne voir Oto Mustam en [-25,33] et explique-lui que tu es vacciné.",
   "Entre dans les égouts par l'entrée en [-21,36] (sortie Est de la ville).",
   "Dans les égouts, va sur la map de gauche en [-22,36] et clique sur la machine verte.",
   "Attaque un Rat contaminé pour obtenir 1 Sang de rat contaminé.",
   "Donne l'échantillon de sang à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Le tabi mangeur de blops](/dofus/quetes/le-tabi-mangeur-de-blops)."
  ]
 },
 "le-tabi-mangeur-de-blops": {
  "level": "Niveau recommandé : 57",
  "prerequisites": [
   "Quête : [D'égout pillé](/dofus/quetes/degout-pille)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "322 600 XP",
  "plan": "Rassembler 1 Bout de Blop Indigo, 1 Bout de Blop Reinette, 1 Bout de Blop Griotte et 1 Bout de Blop Coco, puis les faire concasser et améliorer.",
  "important": "Les 4 bouts de blop doivent être en ta possession avant de passer au Concasseur de l'atelier des forgemages.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut empoisonner le tabi de son rival Amayiro et a besoin de bouillie de fleurs de blop.",
   "Rends-toi à l'atelier des forgemages en [-26,38] et utilise le Concasseur.",
   "Fusionne 1 Bout de Blop Coco, 1 Bout de Blop Griotte, 1 Bout de Blop Indigo et 1 Bout de Blop Reinette pour obtenir la Bouillie de Fleurs de Blop.",
   "Apporte la bouillie à Oto Mustam en [-25,33] : il la juge de mauvaise qualité et t'envoie chez le maître de temple Sadida.",
   "Va au temple Sadida en [-1,9] et parle à Epuop Tik, qui améliore la bouillie avec des plantes exotiques et te remet des Fleurs de Blop concassées.",
   "Rapporte les Fleurs de Blop concassées à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Alchimie malfaisante](/dofus/quetes/alchimie-malfaisante)."
  ]
 },
 "alchimie-malfaisante": {
  "level": "Niveau recommandé : 58",
  "prerequisites": [
   "Quête : [Le tabi mangeur de blops](/dofus/quetes/le-tabi-mangeur-de-blops)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "339 187 XP",
  "plan": "Acheter une recette de poison pour 1000 kamas, puis livrer un message dans le Repaire des roublards et rapporter la réponse.",
  "important": "Prévois 1000 kamas pour acheter la recette de poison à Tamiat.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il cherche quelqu'un qui s'y connaît en poison magique.",
   "Va en [-22,37], devant l'atelier des chasseurs, et demande une recette de poison magique à Tamiat.",
   "Paie 1000 kamas : Tamiat te remet la recette du Sonacixem.",
   "Retourne voir Oto Mustam en [-25,33] et donne-lui la recette : il abandonne le poison et te charge de livrer un message.",
   "Rends-toi en [10,16] et demande à Boude Spenssour de te laisser entrer dans le Repaire des roublards.",
   "Donne la lettre d'Oto Mustam à Vil Smisse : il te remet une réponse.",
   "Rapporte la réponse de Vil Smisse à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Des capes typiques](/dofus/quetes/des-capes-typiques)."
  ]
 },
 "des-capes-typiques": {
  "level": "Niveau recommandé : 59",
  "prerequisites": [
   "Quête : [Alchimie malfaisante](/dofus/quetes/alchimie-malfaisante)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "697 234 XP",
  "plan": "Se procurer 5 Capes Brâkmariennes (1 Teinture magique sombre, 1 Laine de Boufton noir et 1 Os de chafer par cape), puis terminer le donjon de la Gélaxième Dimension pour obtenir du Glucide aminé.",
  "important": "L'accès au donjon de la Gélaxième Dimension demande une Multygely, craftable par les paysans à partir du niveau 60.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il a besoin de 5 Capes Brâkmariennes.",
   "Achète en HDV ou fabrique 5 Capes Brâkmariennes : chacune demande 1 Teinture magique sombre (10 Ailes de Moskito + 10 Pattes d'Arakne), 1 Laine de Boufton noir et 1 Os de chafer.",
   "Donne les 5 capes à Oto Mustam : il te demande alors de récupérer du glucide aminé.",
   "Fais le donjon de la Gélaxième Dimension (accès avec une Multygely).",
   "Avant de sortir du donjon, clique sur l'arbre de gelées jaune pour récupérer du Glucide aminé.",
   "Rapporte le Glucide aminé à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Le testament du papa](/dofus/quetes/le-testament-du-papa)."
  ]
 },
 "le-testament-du-papa": {
  "level": "Niveau recommandé : 60",
  "prerequisites": [
   "Quête : [Des capes typiques](/dofus/quetes/des-capes-typiques)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "366 055 XP",
  "plan": "Fabriquer 1 Pelle de Boisaille (3 Peaux de Gloot et 3 Bois de Frêne), consulter le défunt Ixa Mustam, puis déterrer son testament en [13,-3].",
  "important": "Équipe la Pelle de Boisaille à la place de ton corps à corps avant d'arriver sur la map [13,-3].",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut que tu ailles interroger son père défunt sur l'emplacement de son testament.",
   "Rends-toi en [-13,37] et examine le caveau éclairé pour y entrer.",
   "Dans le caveau, place-toi devant (ou sur) Ixa Mustam et parle-lui : tu obtiens les Paroles d'Ixa Mustam, qui indiquent que le testament est caché au phare du port de Madrestam.",
   "Fabrique une Pelle de Boisaille avec 3 Peaux de Gloot et 3 Bois de Frêne.",
   "Équipe la pelle à la place de ton corps à corps.",
   "Va en [13,-3] et place-toi sur le côté de l'arbre (case marquée en rouge) pour déterrer le Testament d'Ixa Mustam.",
   "Rapporte le testament à Oto Mustam en [-25,33] : son père n'avait que des dettes.",
   "Cette quête débloque : [Amadouer ou corrompre ?](/dofus/quetes/amadouer-ou-corrompre) · [Apprentissage : Disciple de Djaul](/dofus/quetes/apprentissage-disciple-de-djaul) · [Apprentissage : Disciple de Brumaire](/dofus/quetes/apprentissage-disciple-de-brumaire) · [Apprentissage : Disciple d'Hécate](/dofus/quetes/apprentissage-disciple-dhecate)."
  ]
 },
 "amadouer-ou-corrompre": {
  "level": "Niveau recommandé : 71",
  "prerequisites": [
   "Quête : [Le testament du papa](/dofus/quetes/le-testament-du-papa)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "533 631 XP",
  "plan": "3 combats (réalisables en groupe) contre des Vers à soif en Astrub, plus 500 kamas pour l'emballage et 1000 kamas de supplément pour Oto.",
  "important": "Prévois 1500 kamas au total : 500 pour l'emballage de corruption et 1000 pour Oto Mustam.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il a le moral dans les chaussettes.",
   "Va voir le cordonnier Artok en [-29,33], qui veut fabriquer de nouvelles chaussures pour Oto.",
   "Prends la boîte de vers à soif posée sur la table à droite de l'atelier et donne-la à Artok : le contenu se renverse, il faut aller chercher des cocons de ver à soif en Astrub.",
   "Rends-toi chez Erty Trapchet en [1,-21], entre dans la maison et clique sur le ver vert à gauche.",
   "Bats le Ver à soif vert (combat possible en groupe) : il invoque un Boo, frappe en eau avec Larvement (retrait de PA) et renvoie les sorts de niveau 3 maximum avec Retour de flamme. Tu obtiens un Cocon de ver à soif.",
   "Descends au sous-sol et clique sur la larve orange : combat contre un Ver à soif orange (en groupe possible). Il se protège avec Carapace et frappe en terre avec Frappe.",
   "Clique ensuite sur la larve bleue : combat contre un Ver à soif bleu (en groupe possible), qui invoque un Champa Vert.",
   "Ramène les cocons à Artok en [-29,33] : il fabrique des Pompes cirées et te conseille de les emballer.",
   "Va voir Jean Balle en [-12,-39], à la foire du Trool, et dans la tente demande un paquet cadeau.",
   "Achète un Emballage de corruption pour 500 kamas et donne-le à Jean Balle : tu obtiens un Cadeau de corruption pour Oto Mustam.",
   "Apporte le cadeau à Oto Mustam en [-25,33], avec un supplément de 1000 kamas.",
   "Cette quête débloque : [Taxe gratuite](/dofus/quetes/taxe-gratuite)."
  ]
 },
 "taxe-gratuite": {
  "level": "Niveau recommandé : 72",
  "prerequisites": [
   "Quête : [Amadouer ou corrompre ?](/dofus/quetes/amadouer-ou-corrompre)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "1 113 220 XP",
  "plan": "2 combats en solo dans des tavernes, puis le donjon des Pitons Rocheux des Craqueleurs pour obtenir 1 Dent en Or du Craqueleur Légendaire.",
  "important": "Les deux combats de taverne se font seul ; la dent en or tombe sur le boss du donjon des Craqueleurs.",
  "steps": [
   "En [-27,33], récupère l'impôt auprès d'Aldir Atolmond.",
   "En [-25,37], Jiaye Djaul refuse de payer : bats 1 Videur de la taverne de Djaul en solo (son Lancer de pain frappe en feu et retire 1 PM). Tu obtiens un Chèque de la Taverne de Djaul.",
   "En [-21,39], récupère l'impôt auprès de Malicia Misère.",
   "En [-23,34], Krachan Porterr refuse de payer : bats 1 Champion de la taverne du Bworkball en solo. Il lance Éclair en Série (feu, zone), invoque un Tofu Maléfique et frappe avec Tornade (agilité, poussée). Tu obtiens le Chèque de la Taverne du Bwork.",
   "En [-28,38], Bruli Ounim te remet son chèque pour payer l'impôt.",
   "Rapporte tous les chèques à Oto Mustam en [-25,33] : il réclame une dent en or du Craqueleur Légendaire.",
   "Rends-toi en [-3,-7], fais le donjon des Pitons Rocheux des Craqueleurs et récupère la Dent en Or du Craqueleur Légendaire sur le boss.",
   "Donne la dent en or à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Par la force ou par la finesse ?](/dofus/quetes/par-la-force-ou-par-la-finesse)."
  ]
 },
 "par-la-force-ou-par-la-finesse": {
  "level": "Niveau recommandé : 73",
  "prerequisites": [
   "Quête : [Taxe gratuite](/dofus/quetes/taxe-gratuite)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "569 586 XP",
  "plan": "1 combat en solo contre la bijoutière Azra Lazarus pour obtenir le Poumon des plaines.",
  "important": "Le combat contre Azra Lazarus se fait seul ; elle pousse, frappe en zone autour de son corps à corps et se protège avec Protection d'Azra.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut que tu voles le Poumon des plaines, un collier sans prix.",
   "Va voir la bijoutière en [0,2] et tente de lui voler le collier : combat contre Azra Lazarus en solo.",
   "Pendant le combat, elle utilise Laminage (terre, poussée de 2 cases), Virevolte (air, zone autour de son corps à corps), Kassos (poussée et bonus de fuite) et Protection d'Azra (poussée de PM et fuite pendant 2 tours).",
   "À la fin du combat, récupère le Poumon des plaines.",
   "Rapporte le collier à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Le dur travail d'éplucheur de patates](/dofus/quetes/le-dur-travail-deplucheur-de-patates)."
  ]
 },
 "le-dur-travail-deplucheur-de-patates": {
  "level": "Niveau recommandé : 74",
  "prerequisites": [
   "Quête : [Par la force ou par la finesse ?](/dofus/quetes/par-la-force-ou-par-la-finesse)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "593 562 XP",
  "plan": "Rapporter à Sbab 25 Pommes de Terre épluchées, 4 Ailes de Dragodinde et 4 Ailes de Dragodinde Rousse Sauvage.",
  "important": "Dans les sous-sols les plus profonds, prévois d'être deux : l'un entre dans les cages pour ramasser les patates, l'autre reste dehors pour rouvrir la grille.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut que tu aides la cuisinière à préparer le repas de midi.",
   "Descends les escaliers de la milice, va à gauche et parle à Sbab dans les cuisines : demande-lui ce dont elle a besoin.",
   "Récupère 4 Ailes de Dragodinde et 4 Ailes de Dragodinde Rousse Sauvage, qui tombent sur les dragodindes Amandes Sauvages et Rousses Sauvages.",
   "Ramasse 25 Pommes de Terre un peu partout dans les sous-sols, puis épluche-les à l'établi.",
   "Donne les 25 Pommes de Terre épluchées et les ailes à Sbab.",
   "Cette quête débloque : [Cruel, mais à quel point](/dofus/quetes/cruel-mais-a-quel-point)."
  ]
 },
 "cruel-mais-a-quel-point": {
  "level": "Niveau recommandé : 75",
  "prerequisites": [
   "Quête : [Le dur travail d'éplucheur de patates](/dofus/quetes/le-dur-travail-deplucheur-de-patates)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "607 091 XP",
  "plan": "Combattre des Dopeuls pour obtenir 5 Testicules de dopeuls (ou, en cas de refus, 10 Oreilles de Koalak Immature).",
  "important": "Si tu refuses la proposition de Sbab, il faut lui rapporter 10 Oreilles de Koalak Immature au lieu des 5 Testicules de dopeuls.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il te confie une lettre pour Sbab.",
   "Descends aux sous-sols de la milice, va directement à gauche et raconte à Sbab la mission que t'a confiée Oto.",
   "Sbab accepte de te couvrir et te demande 5 Testicules de dopeuls pour le prochain repas. Si tu refuses, elle réclame 10 Oreilles de Koalak Immature à la place.",
   "Récupère 5 Testicules de dopeuls (drop automatique). Une grotte à dopeuls libre d'accès se trouve en [-29,-10] si ton alliance ne possède pas la zone.",
   "Variante en cas de refus : récupère 10 Oreilles de Koalak Immature sur les monstres du même nom, dans la zone des Lacs enchantés.",
   "Rapporte les trophées à Sbab dans la cave de la milice.",
   "Retourne voir Oto Mustam et mens-lui sur la réaction de Sbab.",
   "Cette quête débloque : [Activités volcaniques](/dofus/quetes/activites-volcaniques)."
  ]
 },
 "activites-volcaniques": {
  "level": "Niveau recommandé : 76",
  "prerequisites": [
   "Quête : [Cruel, mais à quel point](/dofus/quetes/cruel-mais-a-quel-point)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "626 065 XP",
  "plan": "1 combat (réalisable en groupe) pour escorter Raaga, après avoir collecté 4 Échantillons de lave.",
  "important": "Raaga combat à tes côtés : protège-le pendant le combat dans la grotte, puis suis-le jusqu'à la fin pour obtenir le rapport complet.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il n'a plus de nouvelles du soldat chargé d'un rapport sur l'activité magmatique des mines.",
   "Va à l'entrée de la mine en [-23,21] et traverse le dédale de maps jusqu'au fond.",
   "Demande le rapport à Raaga : il veut d'abord des échantillons de lave et te remet une liste dans ton inventaire de quête.",
   "Quitte la mine et récolte 4 Échantillons de lave en cliquant sur la pointe rocheuse en [-25,21], [-24,24], [-25,29] et [-27,28].",
   "Retourne dans la mine (entrée en [-25,22]), descends l'échelle et donne les échantillons à Raaga : il te demande de l'escorter près d'une rivière de lave. Tu obtiens une première partie de rapport et Raaga te suit.",
   "Entre dans la grotte en [-20,22], descends les escaliers et passe la première map sans encombre.",
   "Sur la deuxième map, bats les monstres qui s'approchent (Raaga combat avec toi, tu peux être aidé). Ils soignent, érodent, frappent en eau, feu et terre, et La Boum frappe fort en zone ; Raaga t'aide avec Neutralisation sismique, Raagression et Raage.",
   "Après le combat, tu obtiens une Pierre de Troublefette. Reparle à Raaga pour repartir.",
   "Avance de deux maps dans la grotte : à la map suivante, tu obtiens le rapport complet de Raaga.",
   "Rapporte le rapport à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Chasse à l'espion](/dofus/quetes/chasse-a-lespion)."
  ]
 },
 "chasse-a-lespion": {
  "level": "Niveau recommandé : 77",
  "prerequisites": [
   "Quête : [Activités volcaniques](/dofus/quetes/activites-volcaniques)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "323 088 XP",
  "plan": "Obtenir un laissez-passer auprès d'une sentinelle, puis interroger un suspect dans les prisons de la milice.",
  "important": "Dans la salle d'interrogatoire, n'importe quelle réponse fait avancer la quête.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un espion de Bonta s'est enfui avec des documents confidentiels.",
   "Va voir la sentinelle au nord de Brâkmar en [-25,2] : un suspect a été arrêté et conduit en salle d'interrogatoire. Emide te procure un Laissez-passer pour les salles d'interrogatoires.",
   "Retourne à la milice en [-25,33] et monte les étages jusqu'aux prisons.",
   "Montre le laissez-passer à la gardienne Grace Bruth pour entrer dans la salle d'interrogatoire.",
   "Parle à Satirev Refibrom et dénonce un coupable parmi les suspects (n'importe quelle réponse convient).",
   "Annonce à Oto Mustam que l'espion a été arrêté.",
   "Cette quête débloque : [Un petit oubli](/dofus/quetes/un-petit-oubli)."
  ]
 },
 "un-petit-oubli": {
  "level": "Niveau recommandé : 78",
  "prerequisites": [
   "Quête : [Chasse à l'espion](/dofus/quetes/chasse-a-lespion)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "336 103 XP",
  "plan": "Combattre des Crocs Glands dans la Désolation de Sidimote jusqu'à obtenir les Documents volés (drop de 5 à 7 %).",
  "important": "Le taux de drop de base des documents est de 5 à 7 % : prévois plusieurs combats et de la prospection.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : l'espion arrêté a laissé tomber ses documents dans les landes.",
   "Combats des Crocs Glands dans la Désolation de Sidimote jusqu'à obtenir les Documents volés (drop de 5 à 7 %, un équipement de prospection aide).",
   "Ramène les documents à la milice et donne-les à Oto Mustam.",
   "Cette quête débloque : [Du venin sinon rien](/dofus/quetes/du-venin-sinon-rien)."
  ]
 },
 "du-venin-sinon-rien": {
  "level": "Niveau recommandé : 79",
  "prerequisites": [
   "Quête : [Un petit oubli](/dofus/quetes/un-petit-oubli)",
   "Quête : Où est passée la 7e compagnie ? (n'empêche pas le lancement, mais bloque la suite de la quête)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "1 373 749 XP",
  "plan": "Terminer le donjon du Laboratoire de Brumen Tinctorias (vaincre Nelween) et récupérer du Venin de scorbute.",
  "important": "Avant de quitter le donjon, clique sur la réserve de venin de scorbute pour obtenir le venin.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il t'envoie voir Penih Tencier.",
   "Monte aux étages supérieurs de la milice et parle à Penih Tencier : il veut du venin de scorbute fabriqué par Brumen Tinctoris, à voler dans son laboratoire.",
   "Rends-toi en [-27,17], fais le donjon du Laboratoire de Brumen Tinctorias et vaincs Nelween.",
   "Avant de quitter le donjon, clique sur la réserve de venin de scorbute pour obtenir du Venin de scorbute.",
   "Ramène le venin à Penih Tencier, devant la prison de Brâkmar, et donne-le lui.",
   "Cette quête débloque : [Le défi du maître guerrier](/dofus/quetes/le-defi-du-maitre-guerrier)."
  ]
 },
 "le-defi-du-maitre-guerrier": {
  "level": "Niveau recommandé : 80",
  "prerequisites": [
   "Quête : [Du venin sinon rien](/dofus/quetes/du-venin-sinon-rien)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar (La Cuirasse) [-25,33]",
  "reward": "178 491 XP",
  "plan": "1 combat contre Puja Mustam, à perdre volontairement, avec plus de 2090 points d'énergie.",
  "important": "Tu dois perdre le combat (abandonne) et avoir plus de 2090 points d'énergie pour ne pas devenir fantôme. Si tu élimines Puja, retourne voir Oto, va au cimetière et attends 13 heures avant de terminer la quête.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut que tu distraies son fils en le défiant, sans jamais gagner.",
   "Va voir Puja Mustam, le fils d'Oto, en [-26,36].",
   "Entre dans la maison et accepte le combat contre Puja.",
   "Abandonne le combat pour le perdre et mettre la quête à jour.",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Joie de courte durée](/dofus/quetes/joie-de-courte-duree)."
  ]
 },
 "joie-de-courte-duree": {
  "level": "Niveau recommandé : 91",
  "prerequisites": [
   "Quête : [Le défi du maître guerrier](/dofus/quetes/le-defi-du-maitre-guerrier)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "241 685 XP",
  "plan": "Quête de dialogue sans combat : enquête dans le quartier des forgerons, puis intimidation d'Iakos.",
  "important": "Pour que Iakos cède, menace-le de s'en prendre aux familles qu'il a aidées avec son compère.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : des Bontariens aident les Brâkmariens dans le besoin, il faut les arrêter.",
   "Va dans le quartier des forgerons en [-28,35] et demande à Boulor s'il a remarqué des changements.",
   "Boulor te dit que les gens sourient depuis l'arrivée de deux Bontariens.",
   "Rends-toi en [-29,34] et parle à Iakos en prétendant avoir besoin de son aide.",
   "Menace de t'en prendre aux familles qu'il a aidées, lui et son compère, s'il continue : il accepte d'arrêter.",
   "Retourne voir Oto Mustam en [-25,33] et annonce-lui que le problème est réglé.",
   "Cette quête débloque : [Au combat !](/dofus/quetes/au-combat)."
  ]
 },
 "au-combat": {
  "level": "Niveau recommandé : 92",
  "prerequisites": [
   "Quête : [Joie de courte durée](/dofus/quetes/joie-de-courte-duree)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 000 630 XP",
  "plan": "1 combat à distance avec un arc spécial fourni par Mulic Bere ; rapporter une Touffe de cheveux.",
  "important": "L'arc doit être équipé en arme avant le combat et il tape dans l'élément force : prévois de la vitalité et de la force.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : les Bontariens attaquent le rempart Est.",
   "Va voir Mulic Bere en [-28,33] pour obtenir un arc à très longue portée.",
   "Équipe l'arc comme arme de corps à corps. Il disparaît après un combat, gagné ou perdu ; en cas de défaite, Mulic Bere t'en redonne un.",
   "Rends-toi en [-22,35] auprès du Meneur Rocopal et propose-lui ton aide pour la défense.",
   "Combat : des chafers t'aident, aucun autre allié ne peut rejoindre. Attaque avec l'arc pour ne pas manquer de portée (sauf si tu es Crâ).",
   "Tu obtiens une Touffe de cheveux en fin de combat.",
   "Retourne voir Oto Mustam en [-25,33] et annonce la défaite des Bontariens.",
   "Cette quête débloque : [Un assassin... à Bonta ?](/dofus/quetes/un-assassin-a-bonta)."
  ]
 },
 "un-assassin-a-bonta": {
  "level": "Niveau recommandé : 93",
  "prerequisites": [
   "Quête : [Au combat !](/dofus/quetes/au-combat)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 039 274 XP",
  "plan": "1 donjon (Antre de la Reine Nyée) pour rapporter une Fiole de Poison.",
  "important": "Récupère le poison sur la dernière map du donjon avant de le quitter.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut du poison de la Reine Nyée.",
   "Rends-toi en [-6,-15] et fais le donjon de l'Antre de la Reine Nyée.",
   "Sur la dernière map, ramasse le poison pour obtenir une Fiole de Poison de la Reine Nyée.",
   "Rapporte la fiole à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Un dentier pour l'ami Mak](/dofus/quetes/un-dentier-pour-lami-mak)."
  ]
 },
 "un-dentier-pour-lami-mak": {
  "level": "Niveau recommandé : 94",
  "prerequisites": [
   "Quête : [Un assassin... à Bonta ?](/dofus/quetes/un-assassin-a-bonta)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 054 728 XP",
  "plan": "Cueillir des plantes enchantées, récupérer 1 Poussière magik dans le Chapiteau des Magik Riktus (salles 1 à 2) et ramener le tout à Sotsiah Peh.",
  "important": "La Poussière magik se trouve sur le Bozoteur, uniquement dans le donjon : inutile de le terminer.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il faut fournir un nouveau dentier à Mak Gahan.",
   "Va voir Sotsiah Peh en [-22,33] et demande-lui son aide pour le dentier.",
   "Sotsiah a besoin de poussière et de plantes enchantées, qu'il n'a plus : à toi de les rapporter.",
   "Cueille des plantes enchantées en [-17,-7], dans les lacs enchantés (elles poussent au bord d'un lac).",
   "Récupère 1 Poussière magik, lâchée à 100 % par le Bozoteur. Ce monstre n'existe que dans le donjon Chapiteau des Magik Riktus en [-22,12] : entre-y sans le finir.",
   "Rapporte les ingrédients à Sotsiah Peh en [-22,33].",
   "Retourne voir Oto Mustam en [-25,33] et annonce que le dentier est en cours de confection.",
   "Cette quête débloque : [Un choix difficile](/dofus/quetes/un-choix-difficile)."
  ]
 },
 "un-choix-difficile": {
  "level": "Niveau recommandé : 95",
  "prerequisites": [
   "Quête : [Un dentier pour l'ami Mak](/dofus/quetes/un-dentier-pour-lami-mak)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "268 599 XP",
  "plan": "Quête de dialogue sans combat : rencontre avec le fantôme de Domen dans la Tour des Ordres et choix d'une bague.",
  "important": "Choix décisif : rendre la bague à Domen te range du côté de Djaul ; la passer au doigt te range du côté de Brumaire.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : les 3 Maîtres de la Tour des Ordres se plaignent de voir des fantômes.",
   "Va dans la Tour des Ordres en [-22,33] et suis le chemin indiqué jusqu'au fantôme.",
   "Écoute Domen, qui t'explique l'histoire de la guerre entre Brâkmar et Bonta, resurgies en 635.",
   "Domen t'apprend que Brâkmar est divisée : le camp de Brumaire veut la vengeance contre Bonta, celui de Djaul veut le pouvoir absolu et la mort de toute chose.",
   "Domen te donne une Bague d'allégeance : la lui rendre te place du côté de Djaul, la mettre te place du côté de Brumaire.",
   "Domen te remet aussi une lettre pour Oto.",
   "Retourne voir Oto Mustam en [-25,33], donne-lui la lettre et dis-lui que le spectre est Domen.",
   "Cette quête débloque : [Arrivée à bon port](/dofus/quetes/arrivee-a-bon-port)."
  ]
 },
 "arrivee-a-bon-port": {
  "level": "Niveau recommandé : 96",
  "prerequisites": [
   "Quête : [Un choix difficile](/dofus/quetes/un-choix-difficile)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 110 717 XP",
  "plan": "1 combat (possible en groupe) contre le commando d'Amayiro ; rapporter des Badges Bontariens.",
  "important": "Le combat peut se faire en groupe ; les ennemis ont des sorts de zone et de glyphe, reste attentif au placement.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un commando bontarien s'entraîne près du port de Bonta, il faut le détruire avant qu'Amayiro n'attaque Brâkmar.",
   "Rends-toi à Bonta en [-37,-55] pour interrompre l'entraînement.",
   "Combat (en groupe possible). Sorts des ennemis : Flammes Vampiriques (90 feu, vol de vie, zone autour du lanceur), Fureur Bontarienne (+200 puissance 2 tours aux alliés proches), Guisarme (110 terre en ligne sur 3 cases), Soufre Brûlant (35 feu, glyphe) et Transpercer (10 % d'érosion 2 tours, 55 agilité).",
   "Tu obtiens des Badges Bontariens en fin de combat.",
   "Rapporte les badges à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Humiliation sans précédent](/dofus/quetes/humiliation-sans-precedent)."
  ]
 },
 "humiliation-sans-precedent": {
  "level": "Niveau recommandé : 97",
  "prerequisites": [
   "Quête : [Arrivée à bon port](/dofus/quetes/arrivee-a-bon-port)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 131 066 XP",
  "plan": "Récupérer 3 Couronnes de Fourbasse et 1 Cervelle de Tortue en combattant des Fourbasses et des Tortues, puis ramener le tout à Sbab.",
  "important": "La Cervelle de Tortue doit être rapportée à Sbab moins de 5 minutes après son drop : récolte les couronnes en premier.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un émissaire Kaniboul vient dîner, il faut aider la cuisinière Sbab.",
   "Descends dans les cuisines de la milice et parle à Sbab : elle veut faire une salade de couronne de Fourbasse mais ne peut pas sortir chercher les ingrédients.",
   "Récupère 3 Couronnes de Fourbasse, droppées à 100 % de base sur les Fourbasses de la Jungle Interdite.",
   "Récupère 1 Cervelle de Tortue, droppée à 50 % sur les Tortues de la Plage de la Tortue.",
   "Rapporte vite le tout à Sbab : la cervelle doit être livrée dans les 5 minutes suivant son drop. En cas de refus, refais un drop et reviens à temps.",
   "Glisse la cervelle de tortue dans le plat (la blague d'Oto).",
   "Retourne voir Oto Mustam et annonce-lui que le plat sera bientôt prêt.",
   "Cette quête débloque : [Opposition aux opposants](/dofus/quetes/opposition-aux-opposants)."
  ]
 },
 "opposition-aux-opposants": {
  "level": "Niveau recommandé : 98",
  "prerequisites": [
   "Quête : [Humiliation sans précédent](/dofus/quetes/humiliation-sans-precedent)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "292 157 XP",
  "plan": "1 combat (possible en groupe) contre Boris et ses deux acolytes, dont Gary le Kaskargo ; rapporter le Casque de Boris.",
  "important": "Mieux vaut être au moins deux à cause de Gary (Kaskargo), dont la Bave Cendrée peut tuer sur place.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : des opposants se réunissent dans le quartier des alchimistes, il faut leur faire peur.",
   "Rends-toi en [-22,36] et affronte Boris, qui critique Oto.",
   "Combat : Boris est accompagné de deux acolytes. Il vaut mieux être au moins deux à cause de Gary (Kaskargo).",
   "Sorts à connaître : Fourvoiement (20 d'érosion 3 tours, vol de 35 agilité et force, dégâts agilité et force au corps à corps), Désinvocation (150 feu en ligne), Lancer de Pièces (70 eau), Pelle Massacrante (210 eau).",
   "Gary : Bave Cendrée pose une glyphe d'1 case, très dangereuse si tu commences ton tour dessus ; Coopération Baveuse échange la place de Gary avec un de tes alliés, souvent pour te placer sur une glyphe.",
   "Tu obtiens le Casque de Boris en fin de combat.",
   "Rapporte le casque à Oto Mustam en [-25,33] et annonce que les opposants ne sont plus une menace.",
   "Cette quête débloque : [à la rescousse d'un incapable](/dofus/quetes/a-la-rescousse-dun-incapable)."
  ]
 },
 "a-la-rescousse-dun-incapable": {
  "level": "Niveau recommandé : 99",
  "prerequisites": [
   "Quête : [Opposition aux opposants](/dofus/quetes/opposition-aux-opposants)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 189 667 XP",
  "plan": "1 combat (possible en groupe) contre les gardes de la prison ennemie, puis escorte de Trof Hapyus jusqu'à Oto.",
  "important": "Après le combat, actionne le levier puis repasse vite sur la map de la prison pour sortir Trof Hapyus avant que la grille ne se referme.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un apprenti capturé par Bonta connaît les plans d'attaque et doit être libéré.",
   "Rends-toi à la Prison ennemie en [-32,-57] et parle à Trof Hapyus, le guerrier capturé : il faut maîtriser les gardes et actionner un levier pour ouvrir la grille.",
   "Passe sur la map adjacente et engage le combat contre les gardes (en groupe possible). Leurs sorts : Laminage (50 terre au corps à corps) et Virevolte (80 air sur les 4 cases adjacentes, avec poussée de 40).",
   "Une fois les gardes vaincus, actionne le levier et repasse rapidement sur la map de la prison.",
   "Parle à Trof Hapyus et escorte-le avant que la grille ne se referme : il te suit.",
   "Ramène-le à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Mulanthropie](/dofus/quetes/mulanthropie)."
  ]
 },
 "mulanthropie": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Quête : [à la rescousse d'un incapable](/dofus/quetes/a-la-rescousse-dun-incapable)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 457 000 XP",
  "plan": "Enlever Thierry Celeux sur l'île d'Otomaï et faire le donjon Tanière du Meulou pour rapporter un échantillon de Mojo du Meulou.",
  "important": "Le Mojo du Meulou est lâché automatiquement à la défaite du Meulou, à la fin du donjon des Canidés.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il cherche quelqu'un capable de transformer ses troupes d'élite en Mulous, sur l'île d'Otomaï.",
   "Va en [-48,19] et demande au Professeur Fournesol qui connaît la Mulanthropie : il t'envoie au laboratoire des plaines herbeuses.",
   "Rends-toi en [-57,19] et parle à Thierry Celeux, qui a étudié la Mulanthropie pendant environ 50 ans. Assomme-le et enlève-le.",
   "Ramène ton prisonnier à Oto Mustam en [-25,33].",
   "Monte à la prison aux étages supérieurs pour interroger Thierry : il réclame du Mojo de Meulou frais de qualité.",
   "Rends-toi en [-23,0] et fais le donjon des Canidés (Tanière du Meulou). Vaincre le Meulou te donne un échantillon de Mojo du Meulou.",
   "Rapporte le mojo à Thierry en [-25,33].",
   "Thierry demande ensuite un vrai laboratoire : transmets sa demande à Oto Mustam, qui promet de le transférer dans un laboratoire dès qu'un sera assez sécurisé.",
   "Cette quête débloque : [Triple X](/dofus/quetes/triple-x) · [Apprentissage : Surineur](/dofus/quetes/apprentissage-surineur) · [Apprentissage : Espion Sombre](/dofus/quetes/apprentissage-espion-sombre) · [Apprentissage : Apprenti Sombre](/dofus/quetes/apprentissage-apprenti-sombre)."
  ]
 },
 "triple-x": {
  "level": "Niveau recommandé : 111",
  "prerequisites": [
   "Quête : [Mulanthropie](/dofus/quetes/mulanthropie)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 167 436 XP",
  "plan": "Enquête à Bonta (3 000 kamas à payer, ou 1 combat contre le tavernier), puis donjon Sousouricière du Rat Noir pour obtenir un antidote.",
  "important": "Le tavernier Bagrutta Ventrepierre réclame 3 000 kamas ; si tu refuses, tu devras l'attaquer.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut trouver une personnalité de Bonta prête à servir Brâkmar.",
   "Va à la tour de Bonta en [-34,-58].",
   "Monte à la salle juste avant le toit : escaliers vers le 1er étage, à gauche, escaliers vers le 2e étage, à droite, puis passage vers le haut.",
   "Clique sur l'étagère près de la fenêtre pour trouver un morceau de papier déchiré : quelqu'un a fait en sorte qu'une enquête n'aboutisse pas.",
   "Rends-toi à la Taverne de la Bagrutte en [-29,-59] et interroge Bagrutta Ventrepierre au sujet d'un certain X.",
   "Il te donne trois noms commençant par X contre 3 000 kamas (sinon, il faut le combattre).",
   "Va voir Xélora Busai en [-32,-55] et demande-lui si elle a écrit le papier : elle n'est jamais allée dans la tour, mais cite un certain Xephirès.",
   "Retourne voir Oto Mustam en [-25,33] avec le papier et parle-lui de Xephirès.",
   "Tu te sens mal : Oto t'ordonne d'obtenir un antidote auprès du Rat Noir pour ne contaminer personne.",
   "Rends-toi en [-29,35], devant la Sousouricière du Rat Noir (entrée des égouts à la même position), et vaincs le Rat Noir : l'Antidote du Rat Noir tombe automatiquement dans ton inventaire de quête.",
   "Utilise l'antidote sur toi, puis retourne voir Oto Mustam en [-25,33] et reparle-lui une fois guéri.",
   "Cette quête débloque : [X comme Xephirès](/dofus/quetes/x-comme-xephires)."
  ]
 },
 "x-comme-xephires": {
  "level": "Niveau recommandé : 112",
  "prerequisites": [
   "Quête : [Triple X](/dofus/quetes/triple-x)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 630 596 XP",
  "plan": "Enquête auprès des tavernes et commerçants de Bonta, puis 1 combat (possible en groupe) dans la Forêt Sombre.",
  "important": "Exoram est caché derrière un arbre : active l'affichage des personnages en transparence pour le voir.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il envoie des recrues enquêter sur Xephirès, tandis que tu interroges les taverniers de Bonta.",
   "En [-36,-58], parle à Agatha Lakarte : elle connaît Xephirès et te conseille de voir le tailleur Paro Cabanne.",
   "Toujours en [-36,-58], monte à l'étage pour parler au Chef Pinchaut.",
   "En [-35,-56], parle à Nek Feubuk, qui t'envoie à la taverne Alakarte.",
   "En [-35,-55], parle à Garret Abass, qui ne connaît pas Xephirès.",
   "En [-29,-59], parle à Bagrutta Ventrepierre, qui ne connaît pas Xephirès non plus.",
   "Va voir Paro Cabanne en [-33,-54] et interroge-la sur Xephirès : elle lui fait des costumes mais ignore où il habite, et t'envoie vers Marge Gondersun.",
   "Rends-toi à l'atelier des bijoutiers en [-33,-55] et interroge Marge Gondersun : Xephirès a connu des difficultés d'argent, puis, après des affaires douteuses, il est devenu influent dans la société bontarienne.",
   "Retourne voir Oto Mustam en [-25,33] et rapporte-lui ces informations : un sram ayant travaillé avec Xephirès se trouverait dans la forêt des Abraknydes.",
   "Va dans la Forêt Sombre en [-11,-12] et trouve Exoram caché derrière un arbre.",
   "Exoram promet des informations si tu vérifies que son chemin de retour au Nord est sûr.",
   "Monte en [-11,-16] : un combat se déclenche automatiquement (en groupe possible). Sorts ennemis : Javeline (20 neutre à distance) et Impact Sournois (10 terre, poussée de 4 cases).",
   "Retourne au bosquet d'Exoram en [-11,-12] et clique dessus : Exoram a disparu, il y a des traces de lutte.",
   "Retourne voir Oto Mustam en [-25,33] et annonce la disparition d'Exoram.",
   "Cette quête débloque : [Opération commando](/dofus/quetes/operation-commando)."
  ]
 },
 "operation-commando": {
  "level": "Niveau recommandé : 113",
  "prerequisites": [
   "Quête : [X comme Xephirès](/dofus/quetes/x-comme-xephires)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 656 767 XP",
  "plan": "2 combats (possibles en groupe) ; 1 Corde d'escalade par personnage, avec deux compagnons munis chacun d'une corde.",
  "important": "Pour la descente de la falaise, venez à trois, chacun avec sa Corde d'escalade, et ne vous prêtez pas les cordes : vous seriez bloqués.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut que tu sauves le Sram au campement des Bworks et te donne quelques potions utiles.",
   "Découvre l'entrée du Campement des Gobelins en [-4,5], puis l'enclos des prisonniers en [-3,4].",
   "Parle à Kelog Korflex, en haut de son piton rocheux : capturé par les gobelins, il a croisé Exoram et ne révélera où il est que si tu le délivres.",
   "Combat (en groupe possible, conseillé). Sorts ennemis : Absorption Troollesque (rend 200 PV 2 tours), Coup Troollesque Rikiki (150 neutre, retrait de 1 PM esquivable), Écrasement Troollesque Rikiki (160 terre, retrait de 1 PA esquivable), Reculpa (état de 1 tour : +10 tacle, +20 esquive PM) et Impact Sournois (30 terre avec poussée).",
   "À la fin, tu obtiens la Clef de l'enclos. Reparle à Kelog pour le libérer : il te donne 2 Pains aux Céréales (inventaire de quête) et indique où trouver le sram.",
   "Rends-toi en [-3,-4] : la quête se met à jour.",
   "Prépare 1 Corde d'escalade (achat en HDV, ou craft par un bricoleur niveau 1 ou plus : 30 Chanvre, 5 Fil de Soie, 1 Fil de Néfileuse).",
   "Rends-toi en [-4,-6] avec deux amis ayant chacun une corde. Descendez la falaise et traversez la première map.",
   "Parle à Exoram quand chacun est placé sur l'une des 3 dalles au sol.",
   "Exoram, réfugié sur la corniche d'en face, demande un pont de singe construit avec tes amis, puis une escorte jusqu'au temple sram.",
   "Une fois Exoram passé, un combat contre des gobelins se déclenche. Sorts ennemis : Javeline (20 neutre à distance) et Impact Sournois (10 terre, poussée de 4 cases). Exoram te suit ensuite.",
   "Escorte-le jusqu'au temple Sram en [-4,0] : il te remet un Document sur Xephirès.",
   "Rapporte le document à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Rencontre du premier type](/dofus/quetes/rencontre-du-premier-type)."
  ]
 },
 "rencontre-du-premier-type": {
  "level": "Niveau recommandé : 114",
  "prerequisites": [
   "Quête : [Opération commando](/dofus/quetes/operation-commando)",
   "Quête : Le réveil de Pandala (nécessaire pour accéder à l'île de Pandala)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 705 059 XP",
  "plan": "Quête de dialogue sans combat : rencontre de Xephirès à Pandala, puis liste d'ingrédients à rapporter d'après le bijoutier Milone Corichel.",
  "important": "Xephirès n'est présent à la taverne de Pandala que de 16h00 à 24h00 ; l'accès à Pandala est indispensable.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il t'envoie proposer un arrangement à Xephirès.",
   "Rends-toi à la taverne de Pandala en [20,-29] et fais ta proposition à Xephirès : il refuse et te chasse.",
   "Xephirès n'est là que de 16h00 à 24h00. Pour le faire apparaître hors de ces heures, demande au tavernier Hintikou si Xephirès est ponctuel et paie 10 000 kamas pour 1 Fiole de Pandaburf à moitié prix ; change de map puis reviens.",
   "Retourne voir Oto Mustam à la Milice de Brâkmar et raconte l'échec : il décide de l'acheter avec un bijou.",
   "Va voir Marge Gondersun en [-33,-55] : Xephirès aime les diamants, les rubis et surtout les objets exotiques.",
   "Va voir le bijoutier Milone Corichel en [-29,34] et parle-lui de la demande d'Oto.",
   "Milone ne te donne finalement pas la couronne du Roi des Borins, mais accepte d'en créer une comparable et te remet la liste des ingrédients à récupérer.",
   "Rapporte la liste à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Joyau... ze fête](/dofus/quetes/joyau-ze-fete)."
  ]
 },
 "joyau-ze-fete": {
  "level": "Niveau recommandé : 115",
  "prerequisites": [
   "Quête : [Rencontre du premier type](/dofus/quetes/rencontre-du-premier-type)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 732 009 XP",
  "plan": "Réunir 50 Silicate, 1 Nacre, 1 Fluide de Kilibriss, 2 Dorades au four et d'autres ingrédients, puis tout rapporter à Oto en un seul voyage.",
  "important": "Le Fluide de Kilibriss est un objet de quête : il ne s'achète pas en HDV et ne tombe qu'une fois la quête lancée.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : ses hommes ont déjà les ingrédients les plus simples de la recette du bijoutier ; le reste est pour toi, avec un casse-croûte pour le chef.",
   "Réunis 50 Silicate (mineurs).",
   "Prépare 1 Nacre (polie par un mineur).",
   "Prépare 2 Dorades au four (cuisinées par un pêcheur).",
   "Récupère 1 Fluide de Kilibriss, droppé à 50 % de base par le Kilibriss dans les Plaines herbeuses, une fois la quête lancée.",
   "Rassemble aussi : 3 Nacres brutes, 10 Eau Potable, 6 Dorades Grises, 1 Mesure de sel et 1 Orchidée Freyesque.",
   "Rapporte l'ensemble à Oto Mustam à la Milice de Brâkmar.",
   "Cette quête débloque : [Le cristal de Kain Dharyn](/dofus/quetes/le-cristal-de-kain-dharyn)."
  ]
 },
 "le-cristal-de-kain-dharyn": {
  "level": "Niveau recommandé : 116",
  "prerequisites": [
   "Quête : [Joyau... ze fête](/dofus/quetes/joyau-ze-fete)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "1 781 736 XP",
  "plan": "2 combats (en groupe possible), 2 000 kamas, un Brâkmarien d'alignement 10 ou plus pour accompagner, un joaillomage, un mineur et un alchimiste niveau 116 ou plus, 3 potions (Étincelle, Courant d'Air, Secousse), 1 Nacre et 50 Silicate.",
  "important": "Prépare les trois potions avant d'enchanter le cristal : il faut un joaillomage, un mineur et un alchimiste niveau 116 minimum (toi ou tes accompagnants) dans le sous-sol de l'atelier des alchimistes.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : le bijoutier de Brâkmar veut un cristal que possède le Captain Starsky. Pour l'obtenir, il faut enlever sa nièce Sabine.",
   "Va en [-34,-60], entre dans la maison, monte à l'étage et vaincs Sabine (combat possible en groupe ; son Mot Vampirique frappe environ 250 en Chance, en ligne, avec vol de vie).",
   "Ramène Sabine à la milice en [-25,33] et annonce sa capture à Oto.",
   "Oto veut un garde pour la prison : place un Brâkmarien d'alignement 10 ou plus sur la première marche à droite devant Oto, puis mets-toi devant Mak Gahan pour le présenter à Oto.",
   "Va voir Piétinor, le rival de Starsky : il t'envoie vers son fournisseur de dragodindes, Klako.",
   "Rends-toi au zaap du Village des Éleveurs en [-16,1] et demande à Klako s'il connaît Starsky. Il fait du commerce avec lui : demande-lui de transmettre le message de rançon.",
   "Va devant la prison de Sabine en [-28,35] et entre dans la maison gardée par deux miliciens : un combat automatique démarre contre 2 Miliciens Infiltrés (Laminage : environ 70 en terre au corps à corps ; Virevolte : 90 en agilité avec poussée, environ 140 de dommages de poussée).",
   "Après le combat, sors et parle à l'un des Geôliers de Sabine : Oto veut faire passer un second message à Starsky (sa nièce risque de finir comme ses miliciens).",
   "Retourne voir Klako en [-16,1], dicte-lui la menace et donne-lui 2 000 kamas pour qu'il accepte de la transmettre.",
   "Retourne devant la prison en [-28,35] et entre dans la maison : Starsky est venu en personne et te remet le Cristal de Kain Dharyn.",
   "Apporte le cristal à Oto Mustam en [-25,33] : il te demande de l'enchanter.",
   "Rassemble les ingrédients des trois potions : 5 Métaria rouge, 1 Fiole à élément et 100 Pépite ; 5 Métaria verte, 1 Fiole à élément et 100 Pépite ; 5 Métaria jaune, 1 Fiole à élément et 100 Pépite. Fabrique 1 Potion d'Étincelle, 1 Potion de Courant d'Air et 1 Potion de Secousse.",
   "Va à l'atelier des alchimistes en [-22,35] et descends au sous-sol en passant derrière l'arbre.",
   "Active les socles de métiers (joaillomage, mineur et alchimiste, niveau 116 ou plus ; une même personne peut en activer plusieurs), puis clique sur le socle carré avec les 3 potions sur toi pour enchanter le cristal.",
   "Retourne voir Oto en [-25,33] avec le Cristal de Kain Dharyn enchanté, 1 Nacre et 50 Silicate, puis montre-lui le cristal.",
   "Cette quête débloque : [Cambriolage](/dofus/quetes/cambriolage)."
  ]
 },
 "cambriolage": {
  "level": "Niveau recommandé : 117",
  "prerequisites": [
   "Quête : [Le cristal de Kain Dharyn](/dofus/quetes/le-cristal-de-kain-dharyn)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "1 809 477 XP",
  "plan": "1 combat contre des voleurs (en groupe possible, évitable en choisissant de s'enfuir).",
  "important": "Le combat contre les voleurs peut être évité en répondant « S'enfuir lâchement ».",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : des voleurs vont dérober le bijou de Milone. Va prévenir le bijoutier.",
   "Rends-toi en [-29,34] et préviens Milone Corichel : une horde de voleurs t'attaque. Combat possible en groupe, ou évite-le en répondant « S'enfuir lâchement ».",
   "Après le combat, tu obtiens une lettre du chef des voleurs. Reparle à Milone, qui te demande de dire à Oto que le bijou sera bientôt fini.",
   "Va en [-27,34], entre dans la maison des voleurs, monte au dernier étage et parle au chef des voleurs.",
   "Tente de le convaincre de travailler pour Oto Mustam en lui promettant du sang.",
   "Retourne voir Oto en [-25,33] pour lui rendre compte.",
   "Cette quête débloque : [Livraison rapide](/dofus/quetes/livraison-rapide)."
  ]
 },
 "livraison-rapide": {
  "level": "Niveau recommandé : 118",
  "prerequisites": [
   "Quête : [Cambriolage](/dofus/quetes/cambriolage)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "1 860 659 XP",
  "plan": "Fabriquer 3 Pâtes à Tra Khben (3 Cawottes Transgéniques, 45 Défenses du Sanglier, 9 Œils d'Abrakne), verser 500 kamas, puis 1 combat contre Jissey Pandamme (en groupe possible).",
  "important": "Dépose la pâte aux trois endroits de la maison de Pandalida (canapé, objet à l'étage, tonneaux du sous-sol) avant d'aller la voir à la taverne.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : tu dois donner rendez-vous à Xephirès à la tour de Bonta. Tu reçois une lettre pour Xephirès.",
   "Va à la Taverne du Pandazaap en [20,-29] et interroge Hintikou sur Pandalida. Il refuse de donner sa nouvelle adresse mais, contre 500 kamas, il te donne la recette de la pâte à Tra Khben utilisée par ses admirateurs pour recouvrir sa précédente demeure.",
   "Rassemble les ressources et va à l'atelier des Forgemages en [-26,38]. Avec le concasseur, fabrique 3 Pâtes à Tra Khben (chacune : 15 Défenses du Sanglier, 1 Cawotte Transgénique, 3 Œils d'Abrakne).",
   "Va en [19,-29] et entre dans la maison de Pandalida (en haut à droite de la map). Dépose la pâte sur le canapé de l'entrée, sur l'objet dans le coin gauche à l'étage et sur les tonneaux du sous-sol.",
   "Retourne voir Pandalida à la taverne en [20,-29]. Intimide-la en annonçant que tu es le coupable et que tu voulais la faire chanter : elle envoie Jissey s'occuper de toi.",
   "Combat contre Jissey Pandamme (en groupe possible) : Vulnérabilité Incandescente (-10 % de résistance feu pendant 2 tours), Picole (état saoul, -1 PM pendant 4 tours), Coup de Poing Enflammé (environ 270 en feu).",
   "Après le combat, retourne devant la maison de Pandalida en [19,-29] et remets-lui la lettre pour Xephirès.",
   "Retourne voir Oto Mustam en [-25,33] et annonce-lui que le message a été délivré.",
   "Cette quête débloque : [Le moment de vérité](/dofus/quetes/le-moment-de-verite)."
  ]
 },
 "le-moment-de-verite": {
  "level": "Niveau recommandé : 119",
  "prerequisites": [
   "Quête : [Livraison rapide](/dofus/quetes/livraison-rapide)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "1 889 202 XP",
  "plan": "1 combat contre Nana moche (en groupe possible), 1 000 kamas, et trois classes différentes pour activer les leviers (Sram/Roublard/Enutrof, Sadida/Xélor/Zobal, Osamodas/Ouginak/Pandawa).",
  "important": "Chacun des 3 leviers du repaire des bandits exige une classe précise : amène des accompagnants des classes manquantes.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il te confie le joyau et des instructions pour Xephirès. Tu reçois une Nouvelle lettre pour Xephirès et le Joyau de Milone.",
   "Va voir Xephirès en [20,-29]. Il hésite à trahir Bonta et te donne d'abord un travail : tu reçois une Caisse de marchandises.",
   "Apporte la caisse à Pandarin Sudopong en [22,-29].",
   "Rends-toi à la Tour de Bonta en [-34,-58], monte tout en haut dans le grenier : Xephirès accepte de servir Brâkmar en échange du joyau.",
   "Annonce la bonne nouvelle à Oto Mustam en [-25,33] : le joyau a disparu, il faut le retrouver.",
   "Va voir Jiaye Djaul en [-25,37] : il te conseille de voir Rekojel.",
   "Va voir Rekojel en [-29,36], parle-lui du joyau et offre-lui 1 000 kamas : il t'indique où se cache le groupe de voleurs.",
   "Rends-toi au repaire des bandits en [-24,39] et entre dans la maison. Pour descendre, active 3 leviers qui ouvrent des passages secrets.",
   "Première salle : un Sram, un Roublard ou un Enutrof active le levier (trappe vers la deuxième salle).",
   "Deuxième salle : un Sadida, un Xélor ou un Zobal active le levier (chemin vers la troisième salle).",
   "Troisième salle : un Osamodas, un Ouginak ou un Pandawa active le levier (passage derrière la bibliothèque).",
   "Dans la planque, parle à Nana moche puis attaque-la (en groupe possible). Ses sorts : Vol du Temps Séculaire (vole 2 PA esquivables), Ralentissement Séculaire (retire 2 PA esquivables), Poussière Temporelle Séculaire (retire 1 PA esquivable, environ 100 en feu en zone), Fourvoiement (15 % d'érosion, vole 60 agilité/force aux personnages à son corps à corps pendant 3 tours, frappe environ 160 en force et en agilité), Invisibilité (invisible et +1 PM pendant 4 tours).",
   "Récupère le Joyau de Milone après le combat et rapporte-le à Oto : il t'annonce qu'il ne respectera pas le contrat avec Xephirès et se débarrassera de lui et de Milone une fois la mission achevée.",
   "Cette quête débloque : [Le puits sans fond](/dofus/quetes/le-puits-sans-fond)."
  ]
 },
 "le-puits-sans-fond": {
  "level": "Niveau recommandé : 120",
  "prerequisites": [
   "Quête : [Le moment de vérité](/dofus/quetes/le-moment-de-verite)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "1 941 861 XP",
  "plan": "Fabriquer 3 Pierres de souillure (20 Gelées Bleuet, 20 Gelées Citron, 20 Gelées Menthe, 30 Potions Ghetto Raide, 30 Eaux Potables), apporter 3 Cubitus de Momie Koalak, capturer 3 âmes de bandits (3 Petites pierres d'âme), puis 1 combat avec 4 Brâkmariens d'alignement supérieur à 20.",
  "important": "Au Puits des âmes, ne choisis que l'option de souillure des âmes après le combat, sinon il faudra refaire le placement sur les dalles et le combat.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] et demande une nouvelle mission : il veut asservir des bandits pour attaquer les convois d'armes bontariens, ce qui demande un enchantement. Tu obtiens les recettes des Pierres de souillure impures et des Pierres de souillure.",
   "Rassemble 20 Gelées Bleuet, 20 Gelées Citron, 20 Gelées Menthe, 30 Potions Ghetto Raide et 30 Eaux Potables.",
   "À l'atelier des Forgemages en [-26,38], fabrique 10 Pierres de souillure impures de chaque couleur : jaune (2 Gelées Citron + 1 Potion Ghetto Raide), verte (2 Gelées Menthe + 1 Potion Ghetto Raide), bleue (2 Gelées Bleuet + 1 Potion Ghetto Raide), chacune pour 10 pièces.",
   "Fabrique ensuite les Pierres de souillure bleue, verte et jaune : chacune demande 10 Pierres impures de la couleur et 10 Eaux Potables.",
   "Montre le tout à Oto Mustam en [-25,33].",
   "Va dans la Tour des ordres en [-22,33] (second étage) et demande à Divad Dleifrepok où se trouve le Puits des Âmes Souillées : il veut 3 Cubitus de Momie Koalak.",
   "Rapporte-lui les 3 cubitus en [-22,33] puis choisis « Lui donner les cubitus de Momie Koalak demandés en échange de renseignements à propos du Puits des âmes souillées » et « Le remercier pour ces indications et se mettre en route ».",
   "Munis-toi de 3 Petites pierres d'âme, équipe-les dans tes consommables de combat et fais 3 combats dans le Territoire des Bandits (au-dessus de Sufokia) en lançant à chaque fois le sort de capture d'âmes. La pierre ne capture qu'un bandit aléatoire par combat, donc 3 combats sont obligatoires.",
   "Obtiens les trois pierres : Âme de Boulanger Sombre, Âme de Forgeron Sombre et Âme de Mineur Sombre.",
   "Rends-toi en [14,18] avec 4 Brâkmariens d'alignement supérieur à 20, entre dans la grotte et place-toi sur les dalles pour ouvrir la grille.",
   "Derrière la grille, combats le Gardien du puits et ses compagnons (aide possible ; gérable seul). Ses sorts : Éventration (environ 400 neutre au corps à corps), Lancer de Pain (90 feu, -1 PM), Arnaque (180 agilité), Griffe Souillé (200 feu), Invocation d'outre-tombe (invoque un Fantôme Brave, +400 puissance à un allié pendant 1 tour), Déplacement Souillé (+4 PM à une invocation pendant 3 tours ou +2 PM à un allié pendant 2 tours, retire 1 PM si un ennemi est au corps à corps de l'allié).",
   "Après le combat, demande au gardien de souiller les âmes des bandits, sans choisir autre chose.",
   "Rapporte la Pierre des Âmes Souillées à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Le carnage des plaines](/dofus/quetes/le-carnage-des-plaines)."
  ]
 },
 "le-carnage-des-plaines": {
  "level": "Niveau recommandé : 131",
  "prerequisites": [
   "Quête : [Le puits sans fond](/dofus/quetes/le-puits-sans-fond)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "1 208 377 XP",
  "plan": "1 combat automatique en solo sur le champ de bataille des plaines.",
  "important": "Le combat démarre dès ton arrivée sur la map en [-29,-12] ; il est difficilement perdable, ton camp bénéficiant d'un léger avantage.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un affrontement entre Brâkmar et Bonta a lieu dans les plaines, il veut que tu ailles aider tes compatriotes.",
   "Rends-toi en [-29,-12] : le combat se lance automatiquement, avec 5 guerriers bontariens contre 5 guerriers brâkmariens et toi dans leur camp.",
   "À la fin du combat, tu obtiens 5 Insignes de la patrouille de Bonta.",
   "Retourne voir Oto en [-25,33] et raconte-lui ta victoire : il te demande l'avis de Kaffra Kyper sur une attaque de Bonta.",
   "Va voir Kaffra en [-22,33], au premier étage à droite de la tour : il juge l'attaque envisageable mais conseille d'espionner d'abord intensivement.",
   "Retourne voir Oto en [-25,33] et rapporte-lui l'avis de Kaffra : il soupçonne que les troupes bontariennes étaient volontairement sous-équipées.",
   "Cette quête débloque : [Dans la peau de Sphincter Cell](/dofus/quetes/dans-la-peau-de-sphincter-cell)."
  ]
 },
 "dans-la-peau-de-sphincter-cell": {
  "level": "Niveau recommandé : 132",
  "prerequisites": [
   "Quête : [Le carnage des plaines](/dofus/quetes/le-carnage-des-plaines)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "2 478 712 XP",
  "plan": "Apporter 10 Bières de la Bagrutte (vendues à la Taverne de la Bagrutte de Bonta) pour voler une caisse d'équipement bontarien et la faire expertiser.",
  "important": "Pense à acheter les 10 Bières de la Bagrutte avant de partir : Ybur Effel ne donne les clefs qu'en échange.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : mission d'infiltration, il faut voler de l'équipement bontarien et le faire expertiser par le forgeron de Brâkmar.",
   "Rends-toi dans la salle de droite de la milice de Bonta en [-32,-57] et donne 10 Bières de la Bagrutte à Ybur Effel en échange des clefs de l'entrepôt.",
   "Va dans la salle de gauche pour entrer dans l'entrepôt et clique sur la caisse à côté du tonneau bleu : tu obtiens une caisse d'équipement bontarien.",
   "Apporte la caisse au forgeron de Brâkmar, Mulic Bere, en [-28,33], et demande une expertise de l'armement.",
   "Reparle à Mulic pour obtenir son rapport : l'équipement est « pourri ».",
   "Remets le rapport d'expertise à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Le forgeron aux deux mains gauches](/dofus/quetes/le-forgeron-aux-deux-mains-gauches)."
  ]
 },
 "le-forgeron-aux-deux-mains-gauches": {
  "level": "Niveau recommandé : 133",
  "prerequisites": [
   "Quête : [Dans la peau de Sphincter Cell](/dofus/quetes/dans-la-peau-de-sphincter-cell)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "5 026 366 XP",
  "plan": "Fabriquer ou acheter 5 Marteaux Martel (3 Pétales Diaphanes et 3 Bois de Frêne chacun) et verser 1 000 kamas.",
  "important": "Après avoir parlé à Latem Sa, sors de la forge et rentre à nouveau : il sera parti et tu pourras remplacer les outils.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : l'équipement bontarien a bien été forgé par un forgeron incompétent. Il faut se procurer 5 Marteaux Martel pour les échanger avec ses outils.",
   "Fabrique ou achète 5 Marteaux Martel (chacun : 3 Pétales Diaphanes et 3 Bois de Frêne) et montre-les à Oto.",
   "Oto te demande d'éloigner le forgeron de Bonta de l'approvisionnement, de féliciter le forgeron incompétent de la part de Bonta et de remplacer ses marteaux par les tiens.",
   "Va voir Kosuke Ichazum, forgeron de Bonta, en [-30,-56] et demande qui fournit les équipements de la Milice : c'est Latem Sa, dans la forge d'Astrub.",
   "Va voir Latem Sa en [7,-16], parle de son travail pour Bonta et encourage-le avec une prime de 1 000 kamas : il doit récupérer des ressources auprès de Deudoiné et te conseille de partir.",
   "Sors puis entre à nouveau dans la forge : Latem Sa est parti, remplace les outils par les 5 Marteaux Martel et vole du minerai. Tu obtiens les Marteaux de Forgeron et une Caisse de minerai.",
   "Retourne voir Oto en [-25,33] et annonce la réussite de la mission.",
   "Cette quête débloque : [Mon nom est poison](/dofus/quetes/mon-nom-est-poison)."
  ]
 },
 "mon-nom-est-poison": {
  "level": "Niveau recommandé : 134",
  "prerequisites": [
   "Quête : [Le forgeron aux deux mains gauches](/dofus/quetes/le-forgeron-aux-deux-mains-gauches)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "2 547 974 XP",
  "plan": "Combats contre des Disciples Zoth pour obtenir 1 Poison Zoth (taux de base de 5 à 7 %) et 10 Ficelles en Lin.",
  "important": "Le Poison Zoth a un faible taux de drop : prévois plusieurs combats contre des Disciples Zoth.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : les espions ont repéré un Bontarien assassinable mais n'ont pas de poison. Il faut leur en apporter.",
   "Combats des Disciples Zoth dans le Village de la Canopée pour obtenir 1 Poison Zoth (taux de base de 5 à 7 %).",
   "Apporte le poison au chef des espions en [-36,-55] : il demande une planque habitée, dont les habitants devront être ligotés.",
   "Prépare 10 Ficelles en Lin puis rends-toi en [-30,-59].",
   "Entre dans la maison, monte à l'étage, assomme et ligote Highlambert.",
   "Retourne voir le chef des espions en [-36,-55] et donne-lui l'emplacement de la maison réquisitionnée.",
   "Cette quête débloque : [Un maître ès pion](/dofus/quetes/un-maitre-es-pion)."
  ]
 },
 "un-maitre-es-pion": {
  "level": "Niveau recommandé : 135",
  "prerequisites": [
   "Quête : [Mon nom est poison](/dofus/quetes/mon-nom-est-poison)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "Aucune",
  "plan": "1 combat en solo contre 2 Truchmuches repues, puis un choix face au Tacticien de Bonta : l'expulser, lui donner 50 000 kamas ou l'attaquer (combat).",
  "important": "Ton choix face au Tacticien détermine la quête suivante. Les trois quêtes sont identiques, seul leur nom change.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : des truches reconverties en chiens de garde de la milice de Bonta ont attaqué les espions. Il faut trouver un mercenaire caché dans la bibliothèque de Bonta.",
   "Rends-toi devant la bibliothèque de Bonta en [-35,-57] (un groupe de monstres t'attaque dès ton arrivée sur la map).",
   "Combat contre 2 Truchmuches repues. Leurs sorts : Pourriture intestinale (environ 250 en chance, retire 2 PM esquivables, états pesanteur, affaibli et insoignable pendant 1 tour), Laxatif (environ 300 en neutre, retire 2 PM esquivables et 50 fuite/tacle, 75 en coup critique, pendant 1 tour), Indigestion contagieuse (30 % d'érosion pendant 2 tours), Indigestion contaminée (retire 2 PA esquivables pendant 1 tour), Struthio (+1 PA pendant 2 tours et +100 puissance pendant 1 tour), Diarrhée affaiblissante (-100 % de résistance pendant 1 tour).",
   "Entre dans la bibliothèque et parle au Tacticien de Bonta. Trois choix : lui ordonner de quitter la cité (quête [Le magnanime](/dofus/quetes/le-magnanime)) ; lui donner 50 000 kamas puis l'escorter jusqu'à Oto Mustam, qui te rend 51 000 kamas (quête [Les kamas résolvent tout](/dofus/quetes/les-kamas-resolvent-tout)) ; l'attaquer dans un combat (quête [Assassinat effectué](/dofus/quetes/assassinat-effectue)).",
   "Cette quête débloque : [Le magnanime](/dofus/quetes/le-magnanime) · [Les kamas résolvent tout](/dofus/quetes/les-kamas-resolvent-tout) · [Assassinat effectué](/dofus/quetes/assassinat-effectue)."
  ]
 },
 "le-magnanime": {
  "level": "Niveau recommandé : 135",
  "prerequisites": [
   "Quête : [Un maître ès pion](/dofus/quetes/un-maitre-es-pion)"
  ],
  "launch": "Bonta - Coeur immaculé [-35,-57] (à la suite de [Un maître ès pion](/dofus/quetes/un-maitre-es-pion), en ordonnant au Tacticien de quitter la cité)",
  "reward": "5 027 462 XP",
  "plan": "Traverser les quatre premières salles du donjon Volière de la Haute Truche pour récupérer la Méthode d'élevage aviaire.",
  "important": "Cette quête est obtenue en répondant « Lui ordonner de quitter la cité et de jamais y revenir » au Tacticien de Bonta.",
  "steps": [
   "La quête démarre en [-35,-57] à la suite de la précédente : tu expulses le Tacticien de Bonta.",
   "Retourne voir Oto Mustam en [-25,33] : il te demande de trouver le secret du domptage des Truches dans la bibliothèque de Bonta.",
   "Va à la bibliothèque de Bonta en [-35,-57], monte à l'étage et clique sur le livre rouge ouvert posé sur la pile de livres près de la rambarde.",
   "Va voir Riyou Tchevlakouk en [-30,-58] et interroge-le sur les Truches : il les dresse pour payer la caution de mise en quarantaine de ses chachas à Danathor, et a perdu sa méthode d'élevage aviaire dans la Volière de la Haute Truche.",
   "Rends-toi à la Volière de la Haute Truche en [-10,-44] et récupère la Méthode d'élevage aviaire dans la quatrième salle.",
   "Remets la Méthode d'élevage à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Supermilicien](/dofus/quetes/supermilicien)."
  ]
 },
 "les-kamas-resolvent-tout": {
  "level": "Niveau recommandé : 135",
  "prerequisites": [
   "Quête : [Un maître ès pion](/dofus/quetes/un-maitre-es-pion)"
  ],
  "launch": "Bonta - Coeur immaculé [-35,-57] (à la suite de [Un maître ès pion](/dofus/quetes/un-maitre-es-pion), en proposant 50 000 kamas au Tacticien)",
  "reward": "5 027 462 XP",
  "plan": "Avancer 50 000 kamas (rendus par Oto avec un supplément) et traverser le donjon Volière de la Haute Truche jusqu'à la salle 4 (sans affronter le boss).",
  "important": "Tu perds 50 000 kamas au départ mais Oto Mustam te rend 51 000 kamas. Tu peux quitter le donjon sans affronter le boss.",
  "steps": [
   "La quête démarre en [-35,-57] si tu as proposé 50 000 kamas au Tacticien : tu perds 50 000 kamas et le Tacticien te suit.",
   "Présente le Tacticien à Oto Mustam à la milice en [-25,33] : il te rembourse 51 000 kamas et te demande de découvrir le secret du domptage des Truches.",
   "Retourne à la bibliothèque de Bonta en [-35,-57], monte à l'étage et clique sur le livre rouge ouvert posé sur la pile de livres près de la rambarde : il indique qui dresse les Truches et où le trouver.",
   "Va en [-30,-58] voir Riyou Tchevlakouk et choisis « L'interroger au sujet des Truches ». Il dresse les Truches pour payer la caution de ses chachas mis en quarantaine par Danathor. Il refuse de rejoindre Brâkmar, de peur que ses chachas soient exécutés, mais te propose sa méthode d'élevage aviaire, perdue dans le donjon de la Volière de la Haute Truche.",
   "Rends-toi à la Volière de la Haute Truche en [-10,-44], va jusqu'à la salle 4 et clique sur le livre au sol pour obtenir la Méthode d'élevage aviaire.",
   "Remets le livre à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Supermilicien](/dofus/quetes/supermilicien)."
  ]
 },
 "assassinat-effectue": {
  "level": "Niveau minimum : 130",
  "prerequisites": [
   "Quête : [Un maître ès pion](/dofus/quetes/un-maitre-es-pion)"
  ],
  "launch": "Bonta - Coeur immaculé [-35,-57] (à la suite de [Un maître ès pion](/dofus/quetes/un-maitre-es-pion), en attaquant le Tacticien)",
  "reward": "5 108 600 XP",
  "plan": "1 combat contre le Tacticien de Bonta (en groupe possible) et traversée du donjon Volière de la Haute Truche jusqu'à la salle 4.",
  "important": "Tu peux quitter le donjon sans affronter le boss.",
  "steps": [
   "La quête démarre en [-35,-57] si tu as choisi d'attaquer le Tacticien de Bonta : un combat se lance contre lui (en groupe possible).",
   "Va à la milice de Brâkmar en [-25,33] et choisis « Annoncer la mort du tacticien » auprès d'Oto Mustam : il te demande de trouver le secret du domptage des Truches.",
   "Retourne à la bibliothèque de Bonta en [-35,-57], monte à l'étage et clique sur le livre rouge ouvert posé sur la pile de livres près de la rambarde.",
   "Va en [-30,-58] voir Riyou Tchevlakouk et choisis « L'interroger au sujet des Truches ». Il dresse les Truches pour payer la caution de ses chachas mis en quarantaine par Danathor. Il refuse de rejoindre Brâkmar, de peur que ses chachas soient exécutés, mais te propose sa méthode d'élevage aviaire, perdue dans la Volière de la Haute Truche.",
   "Rends-toi à la Volière de la Haute Truche en [-10,-44], va jusqu'à la salle 4 et clique sur le livre au sol pour obtenir la Méthode d'élevage aviaire.",
   "Retourne voir Oto Mustam en [-25,33] et choisis « Donner la méthode d'élevage aviaire ».",
   "Cette quête débloque : [Supermilicien](/dofus/quetes/supermilicien)."
  ]
 },
 "supermilicien": {
  "level": "Niveau recommandé : 136",
  "prerequisites": [
   "Quête : [Le magnanime](/dofus/quetes/le-magnanime) ou [Les kamas résolvent tout](/dofus/quetes/les-kamas-resolvent-tout) ou [Assassinat effectué](/dofus/quetes/assassinat-effectue)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "Perche Sautée",
  "plan": "Vaincre 1 Truchmuche dans la zone Cirque de Cania pour l'obtenir comme personnage suiveur, puis 1 combat contre un milicien bontarien (en groupe possible, évitable en fuyant).",
  "important": "Le combat contre le milicien est évitable : choisir « Fuir » met tout de même la quête à jour.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : des guerriers brâkmariens ont été attaqués sur la route d'Astrub. Il veut d'abord une âme de Truchmuche.",
   "Vaincs une Truchmuche dans la zone Cirque de Cania (inutile de la capturer) pour l'obtenir en personnage suiveur.",
   "Montre-la à Oto : il te confie une Truchmuche fraîchement domptée et le lieu de l'embuscade. Tu obtiens un Sifflet d'appel et une Truchmuche fraîchement domptée.",
   "Va en [-10,-20] pour simplement visiter la map.",
   "Va en [-9,-19], monte l'échelle et clique sur la longue-vue : tu aperçois un milicien bontarien en [-5,-22].",
   "Choisis « Attaquer » pour le combattre (en groupe possible, la Truchmuche domptée t'aide) ou « Fuir » : la quête avance dans les deux cas. Sorts du milicien : Bond bontarien, Poinçonnage (environ 250 en neutre, retire 1 PM), Attirance bontarienne, Électrochoc bontarien (environ 250 en agilité en zone).",
   "Après le combat, tu obtiens un Badge du puissant milicien.",
   "Retourne voir Oto en [-25,33] : dis-lui que tu as affronté un simple milicien très bien équipé et remets-lui la Truchmuche, qu'il veut vendre au boucher de Brâkmar. Tu reçois de la Perche Sautée.",
   "Cette quête débloque : [Le forgeron](/dofus/quetes/le-forgeron)."
  ]
 },
 "le-forgeron": {
  "level": "Niveau recommandé : 137",
  "prerequisites": [
   "Quête : [Supermilicien](/dofus/quetes/supermilicien)"
  ],
  "launch": "Oto Mustam, milice de Brâkmar — La Cuirasse [-25,33]",
  "reward": "5 134 361 XP",
  "plan": "3 combats dont 2 en groupe et 1 en solo, avec 3 accompagnants (4 personnes au minimum) ; apporter 1 Philtre d'Amour, 1 Langue de Truchmuche, 10 Huiles à frire et 5 Planches de Gravure.",
  "important": "Prends le Philtre d'Amour, la Langue de Truchmuche, les 10 Huiles à frire et les 5 Planches de Gravure avant d'entrer dans la grotte : ils servent pour la quête suivante. Il faut 4 personnes au minimum pour les dalles.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : Bonta a engagé un nouveau forgeron compétent, il faut le retrouver et lui proposer de travailler pour Brâkmar.",
   "Rends-toi à l'atelier des forgerons en [3,29] et entre : Norb indique que le forgeron ne travaille pas là, mais qu'un ami travaillant pour Bonta vit dans une grotte au sud-ouest, dans le territoire Porcos.",
   "Va en [1,32], entre dans la grotte et actionne le levier. Avant d'aller plus loin, vérifie que tu as 1 Philtre d'Amour, 1 Langue de Truchmuche, 10 Huiles à frire et 5 Planches de Gravure (pour la quête suivante), et fais-toi accompagner de 3 personnes pour les dalles.",
   "Premier combat (se faire accompagner : il est difficile). Sorts : Lancer de Pièces (environ 130 en eau à distance) et Piègection (invoque une Lame Vorpale indéplaçable qui tacle). Sorts de l'invocation : Décapitation (200 en eau à 2 PO, 2 fois par tour et 1 fois par cible, mort instantanée en coup critique), Bouge de là (20 en terre avec poussée, environ 450 de dommages de poussée), Miroir Magique (renvoie un sort de niveau 6 maximum pendant 5 tours : pense à désenvoûter), Robo-houla-hoop (100 en terre aux personnages à son corps à corps), Disfonction (220 en intelligence en zone).",
   "Tu arrives dans une salle où il faut récupérer des Pièces mécaniques portant chacune une lettre : 1 personnage combat dans la salle N, 2 personnages combattent à tour de rôle dans la salle A et 1 personnage dans la salle R. Les autres combattent dans une salle au hasard pour avancer ; celui qui fait la quête a intérêt à choisir la salle N. Les monstres ne s'affrontent qu'en solo.",
   "Salle N : Explosion Poisseuse (150 en feu, minimise les effets aléatoires pendant 1 tour) et Pousse-Mousse (120 en eau avec poussée d'environ 100, malus de 10 en retrait PM pendant 2 tours).",
   "Salle R : Incendiesel (150 en feu, 20 % d'érosion pendant 1 tour) et Onde Sismique (se soigne de 137 PV). Le monstre tue instantanément au tour 6 : dépêche-toi de le vaincre.",
   "Salle A : le monstre est invulnérable (Détraquage), il est tué automatiquement au tour 11 si tu es encore en vie. Sorts : Flammekueche (200 en feu) et Botulisme (120 en neutre, 15 % d'érosion pendant 2 tours, retire 1 PA/PM pendant 1 tour).",
   "Une fois chaque lettre récupérée, entre dans la salle suivante et place chaque personnage sur la case de sa lettre : la grille s'ouvre. Fais passer tout le monde en évitant les trous au sol (une chute mène au sous-sol, il suffit de remonter) ; la grille reste ouverte assez longtemps.",
   "Dans la salle suivante, un autre combat t'attend.",
   "Arrive devant le forgeron Nara et explique-lui que Brâkmar veut l'embaucher. Ne pars pas tout de suite : la quête suivante se lance et se fait ici.",
   "Cette quête débloque : [Paranoïa aigüe](/dofus/quetes/paranoia-aigue)."
  ]
 },
 "paranoia-aigue": {
  "level": "Niveau recommandé : 138",
  "prerequisites": [
   "Quête : [Le forgeron](/dofus/quetes/le-forgeron)"
  ],
  "launch": "Territoire des Porcos [1,32]",
  "reward": "2 573 736 XP",
  "plan": "Rapporter 1 Philtre d'Amour, 1 Langue de Truchmuche, 10 Huile à frire et 5 Planche de Gravure à Nara, puis le vaincre lors d'un combat réalisable en groupe.",
  "important": "Dans le combat, la Lame Vorpale invoquée est indéplaçable et tacle votre personnage : il faut la tuer pour pouvoir bouger. Pensez à retirer les effets du Miroir Magique, qui renvoie les sorts de niveau 6 maximum pendant 5 tours.",
  "steps": [
   "Rapporte à Nara : 1 Philtre d'Amour, 1 Langue de Truchmuche, 10 Huile à frire et 5 Planche de Gravure.",
   "Donne les ingrédients à Nara. Il se méfie toujours de toi et te demande de partir.",
   "Reparle à Nara et attaque-le (combat réalisable en groupe).",
   "Dans le combat, Nara frappe avec Coud'marto (250 neutre, en zone marteau) et Lancer de Pièces (130 eau, à distance).",
   "Il invoque un Robot Fléau avec Robo-Fléau et une Lame Vorpale indéplaçable avec Piègection ; cette lame tacle ton personnage et doit être tuée pour que tu puisses bouger.",
   "La Lame Vorpale lance Décapitation (200 eau, 2 PO max, 2 fois par tour et 1 fois par cible, mort instantanée sur coup critique), Bouge de là (20 terre, poussée d'environ 450 de dommages), Robo-houla-hoop (100 terre sur les personnages au corps à corps) et Disfonction (220 feu, en zone).",
   "Elle lance aussi Miroir Magique, qui renvoie les sorts de niveau 6 maximum pendant 5 tours : débuffe-la.",
   "À la fin du combat, tu reçois le marteau de Nara dans ton inventaire de quête.",
   "Retourne voir Oto Mustam en [-25,33] et annonce-lui la mort de Nara.",
   "Cette quête débloque : [À la manière des Brâkmariens](/dofus/quetes/a-la-maniere-des-brakmariens)."
  ]
 },
 "a-la-maniere-des-brakmariens": {
  "level": "Niveau recommandé : 139",
  "prerequisites": [
   "Quête : [Paranoïa aigüe](/dofus/quetes/paranoia-aigue)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "5 160 740 XP",
  "plan": "Attaquer le convoi d'armes en [-14,-20] (1 combat réalisable en groupe), puis remettre le butin à Piétinor.",
  "important": "Si tu as déjà fait ce combat pour aider un ami, le PNJ n'est plus là : passe directement à la suite de la quête sans combattre.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut s'emparer d'un convoi d'armes d'officiers en route vers Bonta et la cargaison doit être remise à Piétinor.",
   "Rends-toi en [-14,-20], de préférence avec des amis.",
   "Parle au Chef du convoi pour l'attaquer (combat réalisable en groupe). S'il est absent parce que tu as déjà fait ce combat pour un ami, saute cette étape.",
   "Le Chef du convoi se booste en puissance (+200 pour 2 tours) et frappe surtout en air : Virevolte, Flèche Harcelante, Flèche Absorbante (vol de vie), Flèche de Recul (poussée) ; Laminage frappe en terre.",
   "Il soigne aussi ses alliés avec Mot Revitalisant (soin de zone d'environ 220 PV) et Mot de Régénération.",
   "À la fin du combat, tu obtiens le Butin du convoi dans ton inventaire de quête.",
   "Apporte le Butin à Piétinor en [-25,33].",
   "Descends à l'étage inférieur et annonce à Oto Mustam que la mission est réussie.",
   "Cette quête débloque : [Le trésor de La Descemer](/dofus/quetes/le-tresor-de-la-descemer)."
  ]
 },
 "le-tresor-de-la-descemer": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [À la manière des Brâkmariens](/dofus/quetes/a-la-maniere-des-brakmariens)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 587 082 XP",
  "plan": "Interroger plusieurs PNJ autour de Madrestam pour retrouver la trace du navire La Descemer, sans combat ; location d'une embarcation à 500 kamas.",
  "important": "La quête ne demande ni combat ni objet. Elle débloque aussi les quêtes d'apprentissage d'ordre selon ton ordre.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il te demande d'intercepter la cargaison du navire La Descemer.",
   "Va voir la Capitaine Lily en [9,-2]. Elle ignore tout de l'arrivée de La Descemer et te conseille de te renseigner auprès des habitants des environs.",
   "Parle à Heûl Leise en [8,-2] : il n'en sait pas plus.",
   "Parle à Verumacha en [8,-4] : La Descemer n'accoste plus ici depuis longtemps ; seul Squale Lerouge saurait si la cargaison était de la contrebande.",
   "Parle à Squale Lerouge en [9,-4] : il n'est pas au courant non plus.",
   "Parle à Gemfé Labelle en [13,-7] : enfermé dans sa prison, il ne peut pas te renseigner.",
   "Retourne voir la Capitaine Lily en [9,-2] et reparle-lui de La Descemer. Elle te conseille d'interroger son ami le Capitaine Banwana et te loue une embarcation pour 500 kamas.",
   "Parle au Capitaine Ghezen en [10,-5] : La Descemer n'accostera pas au port de Madrestam.",
   "Retourne faire ton rapport à Oto Mustam en [-25,33] : les Bontariens vous ont dupés, car Xephirès a été arrêté et ses informations étaient fausses.",
   "Cette quête débloque : [Une rumeur alléchante](/dofus/quetes/une-rumeur-allechante) · [Apprentissage : Chevalier du Désespoir](/dofus/quetes/apprentissage-chevalier-du-desespoir) · [Apprentissage : Chasseur d'Âmes](/dofus/quetes/apprentissage-chasseur-dames) · [Apprentissage : Adepte des Douleurs](/dofus/quetes/apprentissage-adepte-des-douleurs)."
  ]
 },
 "une-rumeur-allechante": {
  "level": "Niveau recommandé : 151",
  "prerequisites": [
   "Quête : [Le trésor de La Descemer](/dofus/quetes/le-tresor-de-la-descemer)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 666 200 XP",
  "plan": "Rapporter 1 Griffe de Phorrêveur, 1 Peau de Métaphorreur, 1 Corne de Père Phorreur et 1 Œil de Phozami au Tavernier, puis enchaîner plusieurs PNJ pour localiser la corne.",
  "important": "Laura Soho te donne la recette du Gloutoburg, à fabriquer dans la quête suivante.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut récupérer la puissante corne magique pour anéantir Bonta.",
   "Va voir le Tavernier du Ripate en [12,24] et renseigne-toi sur la corne. Il parlera en échange de restes de phorreurs.",
   "Récupère 1 Griffe de Phorrêveur, 1 Peau de Métaphorreur, 1 Corne de Père Phorreur et 1 Œil de Phozami.",
   "Donne-les au Tavernier : la corne se trouve sur une île, mais seul Harry Stote en sait davantage.",
   "Va voir Harry Stote en [4,1] et parle-lui de la corne magique. Elle provient de la créature Thélama, vaincue par le disciple Pandawushu Edfrit ; elle est passée entre les mains de son maître Pandawa, puis de Moon, qui a colonisé l'île portant son nom.",
   "Rends-toi à la taverne d'Amakna en [2,-1] et interroge Laura Soho sur la Corne Edfrit. Des gens auraient aperçu le gardien de la corne sur l'île de Moon, déguisés en Fourbasse après avoir bu une bouteille de Gloutoburg.",
   "Laura te donne la recette du Gloutoburg.",
   "Retourne voir Oto Mustam en [-25,33] et rapporte-lui que la corne serait sur l'île de Moon.",
   "Cette quête débloque : [Enquête à Moon](/dofus/quetes/enquete-a-moon)."
  ]
 },
 "enquete-a-moon": {
  "level": "Niveau recommandé : 152",
  "prerequisites": [
   "Quête : [Une rumeur alléchante](/dofus/quetes/une-rumeur-allechante)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 673 886 XP",
  "plan": "Se procurer ou fabriquer 1 Fourbacoiffe et 1 Bouteille de Gloutoburg (5 Pandaburg, 1 Glouto Rhum, 10 Feuilles de Salace), puis interroger Turorte sur l'île de Moon.",
  "important": "Bois la bouteille de Gloutoburg et équipe la Fourbacoiffe avant d'entrer sur la map secrète, et garde la coiffe équipée pour parler à Turorte.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il t'envoie chercher des indices sur l'île de Moon.",
   "Procure-toi ou fabrique 1 Fourbacoiffe : 5 Kole, 13 Feuille de Fourbasse, 3 Dent du Kharnozor, 4 Plume de Domoizelle, 4 Peau de Moon et 2 Substrat de Bosquet.",
   "Achète 5 Pandaburg à 40 kamas l'unité auprès de Hintikou, à la taverne du Pandazaap en [20,-29].",
   "Avec un alchimiste de niveau 151 minimum, fabrique 1 Bouteille de Gloutoburg (recette secrète) : 5 Pandaburg, 1 Glouto Rhum et 10 Feuilles de Salace.",
   "Rends-toi en [31,8] avec la Fourbacoiffe et la bouteille.",
   "Bois la bouteille de Gloutoburg et équipe la Fourbacoiffe, puis clique derrière le tronc pour entrer sur la map secrète.",
   "Parle à Turorte, coiffe équipée, pour en savoir plus sur la Corne Edfrit. Il sait où elle est mais refuse de le révéler.",
   "Retourne en [-25,33] et parle de Turorte à Oto Mustam.",
   "Cette quête débloque : [Manière forte](/dofus/quetes/maniere-forte)."
  ]
 },
 "maniere-forte": {
  "level": "Niveau recommandé : 153",
  "prerequisites": [
   "Quête : [Enquête à Moon](/dofus/quetes/enquete-a-moon)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "Aucune",
  "plan": "Fabriquer un Blopisier empoisonné puis une Salace de poissons empoisonnée (12 Requin Marteau-Faucille, 3 Bâton de crabe, 2 Citron, 4 Feuille de Salace, 1 Huile de Fantimonier) et l'offrir à Turorte ; aucun combat.",
  "important": "À chaque visite chez Turorte, équipe la Fourbacoiffe et bois une Bouteille de Gloutoburg si l'effet précédent a expiré.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il te demande de soutirer l'information à Turorte par la force.",
   "Retourne en [31,8] avec la Fourbacoiffe et une Bouteille de Gloutoburg si l'effet est terminé.",
   "Clique derrière l'arbre, Fourbacoiffe équipée et Gloutoburg bu, puis menace Turorte et cherche un moyen de l'empoisonner.",
   "Interroge Robinson en [33,12] : il te donne la recette de la salace de poissons empoisonnés, un plat apprécié des tortues.",
   "Achète un Bol à Rika Charmé en [-22,34].",
   "Avec un paysan de niveau 30 minimum, fabrique 1 Blopisier empoisonné (recette secrète) : 10 Graine de Scorbute, 5 Bout de Blop Reinette, 3 Cerise et 1 Bol.",
   "Avec un pêcheur de niveau 153 minimum, fabrique 1 Salace de poissons empoisonnée (recette secrète) : 12 Requin Marteau-Faucille, 3 Bâton de crabe, 2 Citron, 4 Feuille de Salace, 1 Huile de Fantimonier et 1 Blopisier empoisonné.",
   "Rapporte la salace à Turorte en [31,8], Fourbacoiffe équipée et Gloutoburg bu, en cliquant derrière le tronc.",
   "Offre-lui la salace : il se régale mais ne révèle toujours rien.",
   "Retourne voir Oto Mustam en [-25,33] pour lui annoncer cet échec.",
   "Cette quête débloque : [Retour aux origines](/dofus/quetes/retour-aux-origines)."
  ]
 },
 "retour-aux-origines": {
  "level": "Niveau recommandé : 154",
  "prerequisites": [
   "Quête : [Manière forte](/dofus/quetes/maniere-forte)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "1 344 754 XP",
  "plan": "Faire traverser un Bwak avec 1 Corde d'escalade, puis vaincre 2 Bandits du clan des Roublards (combat réalisable en groupe) et interroger Oshimo et Lelievwe Pâle Pitane.",
  "important": "La Corde d'escalade s'achète en HDV ou se fabrique avec le métier de mineur (niveau 1 ou plus).",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il t'ordonne de te renseigner sur la tortue auprès d'un spécialiste des animaux.",
   "Va voir Oshimo en [9,21]. Il t'en apprendra plus si tu aides un bwak à traverser d'une rive à l'autre.",
   "Procure-toi 1 Corde d'escalade, achetée en HDV ou fabriquée par un mineur niveau 1 ou plus : 30 Chanvre, 5 Fil de Soie et 1 Fil de Néfileuse.",
   "Rends-toi en [11,19], place-toi sur le ponton et fais traverser le petit Bwak de feu.",
   "Une fois le Bwak passé, bats-toi contre deux Bandits du clan des Roublards : Lancer de Hachette (50 terre) et Persécution (40 neutre).",
   "Retourne voir Oshimo en [9,21] et interroge-le sur Turorte : elle a vécu dans les égouts d'Amakna avec Sphincter Cell, battu Lelievwe Pâle Pitane lors d'un marathon, puis a été transportée sur l'île des wabbits pour rejoindre l'île de Moon à la nage.",
   "Va voir Lelievwe Pâle Pitane en [21,-12], avec l'aide du chemin wabbit si besoin, et parle-lui.",
   "Il te révèle le point faible de Turorte : elle ne peut pas se gratter le dos.",
   "Cette quête débloque : [Une faille dans sa carapace](/dofus/quetes/une-faille-dans-sa-carapace)."
  ]
 },
 "une-faille-dans-sa-carapace": {
  "level": "Niveau recommandé : 155",
  "prerequisites": [
   "Quête : [Retour aux origines](/dofus/quetes/retour-aux-origines)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "5 394 897 XP",
  "plan": "Vaincre Sphincter Cell dans son donjon pour récupérer les clefs de Mulic Bere, puis fabriquer un Grattoir à dos avec un forgeron, un sculpteur et un bricoleur de niveau 155 minimum.",
  "important": "À chaque atelier de Mulic, choisis le deuxième choix de dialogue. Un bug empêche l'artisan de t'inviter à forger : donne-lui les ressources et récupère l'objet par échange.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il t'ordonne de fabriquer un grattoir à dos pour convaincre Turorte.",
   "Va voir Mulic Bere en [-28,33]. Il t'aidera à condition que tu récupères les clefs de son atelier spécial.",
   "Va voir Fidji Merline en [-29,36], à l'atelier des Bricoleurs, et demande-lui les clefs de Mulic : elles lui ont été volées par la vermine du château d'Amakna.",
   "Rends-toi au Repaire de Sphincter Cell en [5,-8] et vaincs Sphincter Cell dans son donjon pour récupérer les clefs.",
   "Rapporte les clefs à Mulic Bere en [-28,33].",
   "Procure-toi 1 Tailladeuse de Manche (3 Pétale Diaphane et 1 Fer) et 1 Marteau de Forgeur de Grattoir (3 Pétale Diaphane et 3 Ortie), fabriqués par un forgeron niveau 2 minimum.",
   "Si tu n'as pas les métiers Forgeron, Sculpteur et Bricoleur niveau 155 minimum, fais appel à des artisans.",
   "Ouvre la porte de l'atelier spécial de Mulic.",
   "Sculpte le Manche du Grattoir avec un sculpteur niveau 155 minimum et la Tailladeuse de Manche, en choisissant le deuxième choix « Sculpter un grattoir avec Mulic Bere » : 1 Planche de Gravure, 1 Talon d'Achille de l'Abrakleur Sombre et 5 Poils de Pétartifoux.",
   "Forge l'Extrémité du Grattoir avec un forgeron niveau 155 minimum et le Marteau de Forgeur de Grattoir, en choisissant le deuxième choix « Forger un grattoir avec Mulic Bere » : 3 Dents de Wabbit vampire, 1 Kobalite et 3 Plume de fesse du Kido.",
   "Bricole le Grattoir à dos inachevé avec un bricoleur niveau 155 minimum, outil Tailladeuse de Manche équipé, en choisissant le deuxième choix « Bricoler un grattoir avec Mulic Bere » : 1 Extrémité du Grattoir, 1 Manche du Grattoir et 1 Crinière de Scélérat Strubien.",
   "Fabrique enfin le Grattoir à dos Spentox à l'atelier tout en haut de la forge, sans métier requis : 1 Grattoir à dos inachevé et 1 Peau de Mob l'Éponge.",
   "Retourne voir Oto Mustam en [-25,33] et montre-lui ton travail.",
   "Cette quête débloque : [Les documents avant tout](/dofus/quetes/les-documents-avant-tout)."
  ]
 },
 "les-documents-avant-tout": {
  "level": "Niveau recommandé : 156",
  "prerequisites": [
   "Quête : [Une faille dans sa carapace](/dofus/quetes/une-faille-dans-sa-carapace)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "Aucune",
  "plan": "Rejoindre l'espion blessé en [-27,-31] ; sans combat. La quête suivante dépend de ta rapidité.",
  "important": "La quête suivante dépend du temps mis pour rejoindre l'espion : environ plus de 10 minutes mène à « On m'appelle l'Escargot ».",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un de ses espions, chargé de voler des documents à Bonta, est blessé. Retrouve-le et récupère les documents avant que ses poursuivants ne l'atteignent.",
   "Rejoins l'espion blessé en [-27,-31].",
   "Parle à l'espion blessé.",
   "Cette quête débloque : [Les ordres sont-ils les ordres ?](/dofus/quetes/les-ordres-sont-ils-les-ordres) · [On m'appelle l'Escargot](/dofus/quetes/on-mappelle-lescargot)."
  ]
 },
 "les-ordres-sont-ils-les-ordres": {
  "level": "Niveau recommandé : 156",
  "prerequisites": [
   "Quête : [Les documents avant tout](/dofus/quetes/les-documents-avant-tout)"
  ],
  "launch": "Routes Rocailleuses [-27,-31]",
  "reward": "1 352 736 XP",
  "plan": "Récupérer les documents auprès de l'espion, avec ou sans combat, puis les remettre à Oto Mustam.",
  "important": "Cette quête n'est obtenue que si tu as rejoint l'espion à temps (environ 5 à 10 minutes maximum) et qu'il est toujours là. Aider l'espion déclenche un combat, l'abandonner n'en déclenche aucun.",
  "steps": [
   "Arrive en [-27,-31] à temps : l'espion est toujours là et tente de rentrer à Brâkmar.",
   "Demande-lui les documents.",
   "Choisis d'aider l'espion contre ses assaillants (combat) ou de prendre les documents et de l'abandonner à son sort (aucun combat).",
   "Retourne voir Oto Mustam en [-25,33] et donne-lui les documents.",
   "Cette quête débloque : [Contre-espion](/dofus/quetes/contre-espion)."
  ]
 },
 "on-mappelle-lescargot": {
  "level": "Niveau recommandé : 156",
  "prerequisites": [
   "Quête : [Les documents avant tout](/dofus/quetes/les-documents-avant-tout)"
  ],
  "launch": "Routes Rocailleuses [-27,-31]",
  "reward": "1 352 736 XP",
  "plan": "Rapporter 1 Armée de Tiques de Poolay, obtenue sur les Poolays de l'Arbre Hakam avec un taux de drop de base de 10%.",
  "important": "La quête doit être active pour que l'Armée de Tiques de Poolay puisse tomber.",
  "steps": [
   "Arrive en [-27,-31] après plus de 10 minutes : l'espion n'est plus là et la quête se lance.",
   "Retourne voir Oto Mustam en [-25,33] et annonce-lui que tu es arrivé trop tard. Pour te punir, il te demande 1 Armée de Tiques de Poolay.",
   "Combats les Poolays de l'Arbre Hakam jusqu'à obtenir 1 Armée de Tiques de Poolay (drop de base de 10%).",
   "Retourne en [-25,33] et donne l'Armée de Tiques de Poolay à Oto Mustam.",
   "Cette quête débloque : [Contre-espion](/dofus/quetes/contre-espion)."
  ]
 },
 "contre-espion": {
  "level": "Niveau recommandé : 157",
  "prerequisites": [
   "Quête : [Les ordres sont-ils les ordres ?](/dofus/quetes/les-ordres-sont-ils-les-ordres) ou [On m'appelle l'Escargot](/dofus/quetes/on-mappelle-lescargot)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 713 583 XP",
  "plan": "Récupérer les documents volés, en donner de faux à Larry Poller, puis faire boire un poison à Selma Ruta ; sans combat.",
  "important": "Il faut remettre les vrais documents à Oto Mustam après avoir donné les faux à Larry Poller.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : un Bontarien a volé des documents de la milice. Récupère-les et transmets-en de faux à Bonta.",
   "Va voir l'espion en [-25,13]. Il te remet les documents sans protester et t'apprend qu'il devait les donner à Larry Poller.",
   "Tu obtiens les documents brâkmariens secrets.",
   "Va voir Larry Poller en [-34,-58] et donne-lui les faux documents.",
   "Ramène les vrais documents à Oto Mustam en [-25,33]. Il te confie un nouveau travail et te remet un sachet de poison.",
   "Apporte le sachet de poison à Roshi en [-22,35]. Il te donne une Fiole de Poison à faire boire à Selma Ruta.",
   "Va voir Selma Ruta en [-21,39], dans la taverne de la Misère. Propose-lui une bonne bière dans laquelle tu dissimules le poison ; elle te prend pour un Bontarien infiltré.",
   "Retourne voir Oto Mustam à la milice en [-25,33].",
   "Cette quête débloque : [Histoires de salaces](/dofus/quetes/histoires-de-salaces)."
  ]
 },
 "histoires-de-salaces": {
  "level": "Niveau recommandé : 158",
  "prerequisites": [
   "Quête : [Contre-espion](/dofus/quetes/contre-espion)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 721 779 XP",
  "plan": "Acheter trois recettes (2000 kamas au total) et fabriquer 1 Pain Phecte, 1 Salade Houbée, 1 Plat de Gravette et 1 Philtre de Longévité, avec des métiers Paysan, Bûcheron, Alchimiste, Pêcheur et Chasseur de niveau 158 minimum ; 10 Ongle de Kanigrou à fournir.",
  "important": "Il faut les métiers Paysan, Bûcheron, Alchimiste, Pêcheur et Chasseur niveau 158 ou plus, par toi ou des accompagnants, pour fabriquer les plats et activer la grotte du chaudron.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : les documents révèlent l'emplacement du chaudron primordial et une recette irrésistible pour Turorte. Tu obtiens la recette du plat irrésistible dans ton inventaire de quête.",
   "Descends dans les cuisines de Brâkmar et demande à Sbab la recette de la Salade Houbée ; il ne la connaît pas et te conseille Bout d'chair.",
   "Va voir Bout d'chair en [-22,37] : il ne la connaît pas non plus et t'oriente vers Sim le Soft.",
   "Prépare 10 Ongle de Kanigrou, puis rends-toi en [-25,-14] et demande la recette de la Salade Houbée à Sim le Soft. Il te la donne contre les 10 Ongle de Kanigrou et te conseille son ami Nikos Monote.",
   "Va voir Nikos Monote en [-36,-10] et demande-lui la recette du Plat de Gravette, contre 1000 kamas.",
   "Va voir Merlan l'Enchaîneur en [-29,-54] et demande-lui la recette du Philtre de Longévité, contre 1000 kamas non remboursables.",
   "Va voir Sancho Croa à Astrub en [5,-21] et demande la recette du Pain Phecte ; il ne la connaît pas.",
   "Va voir le boulanger Kelog Korflex en [3,0] : en remerciement de ton aide dans le campement des Gobelins, il te donne gratuitement la recette du Pain Phecte.",
   "Va voir Shika Ingalsse en [5,6] et demande-lui la recette de la Farine Humée. Tu l'obtiens.",
   "Avec un paysan niveau 158 minimum, fabrique 2 Farine Humée ; chacune demande 20 Chanvre, 1 Poudre de Perlinpainpain, 4 Oignon et 2 Cendres Éternelles.",
   "Avec un paysan niveau 158 minimum, fabrique 1 Pain Phecte : 2 Farine Humée, 5 Eau Potable et 2 Levure de Boulanger.",
   "Avec un chasseur niveau 158 minimum, fabrique 1 Salade Houbée : 5 Daube aux Épices, 2 Fleur de Blopignon et 10 Racine d'Abraknyde.",
   "Avec un pêcheur niveau 158 minimum, fabrique 1 Plat de Gravette : 10 Beignet de Greuvette, 5 Citron et 10 Feuille de Salace.",
   "Avec un alchimiste niveau 158 minimum, fabrique 1 Philtre de Longévité : 2 Sang de Likrone, 2 Potion de Vieillesse, 2 Potion de Souvenir et 2 Potion des Ancêtres.",
   "Vérifie que tu as les quatre plats dans ton inventaire, puis rends-toi en [-14,-9], avec l'aide d'artisans ou seul si tu as tous les métiers requis.",
   "Prends le passage secret derrière le rocher en haut à gauche pour atteindre une grotte avec un chaudron.",
   "Fais activer les objets des 5 métiers (Paysan, Bûcheron, Alchimiste, Pêcheur, Chasseur) par des personnages de niveau 158 ou plus dans le métier correspondant ; un même personnage peut en activer plusieurs.",
   "Une fois tous les objets actifs, clique sur le chaudron au centre pour obtenir une Salace fourrée au pollen.",
   "Retourne voir Oto Mustam en [-25,33] et montre-lui le plat.",
   "Cette quête débloque : [Affrontement !](/dofus/quetes/affrontement)."
  ]
 },
 "affrontement": {
  "level": "Niveau recommandé : 159",
  "prerequisites": [
   "Quête : [Histoires de salaces](/dofus/quetes/histoires-de-salaces)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 730 063 XP",
  "plan": "Donner la salace et le grattoir à Turorte (1 Bouteille de Gloutoburg et 1 Fourbacoiffe nécessaires), puis vaincre seul un Sadida en cape bontarienne.",
  "important": "Ne combats pas Turorte : ce serait une perte de temps. Le combat contre le Sadida se fait seul.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : Brâkmar a toujours une longueur d'avance sur la recherche de la corne. Il te demande de convaincre Turorte de révéler l'emplacement de la corne en échange de la salace et du grattoir.",
   "Si besoin, refabrique une Bouteille de Gloutoburg : 1 Glouto Rhum, 10 Feuilles de Salace et 5 Pandaburg, et prends ta Fourbacoiffe.",
   "Rends-toi en [31,8], sur l'île de Moon.",
   "Clique derrière l'arbre, Fourbacoiffe équipée et Gloutoburg bu.",
   "Donne la salace et le grattoir à Turorte : il révèle l'emplacement de la corne. Ne l'affronte pas.",
   "Rends-toi en [32,4] et clique derrière le tronc d'arbre pour prendre le passage secret vers la corne.",
   "Suis scrupuleusement le chemin indiqué.",
   "Parle au Sadida en cape bontarienne, arrivé avant toi, et affronte-le seul.",
   "Dans le combat, il lance Poison Paralysant (état Infecté pendant 4 tours : 2 PV de feu perdus par PA utilisé), Ronce (250 terre), Herbe Folle (200 feu en zone, retire 3 PM esquivables pendant 1 tour) et La Solitaire (invoque une poupée qui lance accélération poupesque, +3 PM pour 3 tours, et soin poupesque, 250 PV).",
   "Une fois l'ennemi vaincu, clique sur le bazar au pied du palmier : la corne n'est plus là, quelqu'un s'en est emparé pendant le combat.",
   "Retourne annoncer la mauvaise nouvelle à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Légitime défense](/dofus/quetes/legitime-defense)."
  ]
 },
 "legitime-defense": {
  "level": "Niveau recommandé : 160",
  "prerequisites": [
   "Quête : [Affrontement !](/dofus/quetes/affrontement)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "5 476 867 XP",
  "plan": "Livrer 4 caisses d'équipement aux guerriers aux sorties de Brâkmar, payer 1500 kamas de renseignement, retrouver la sram Trape, puis vaincre Kanigroula dans son donjon (PDA désactivée).",
  "important": "Prévois au moins 1600 kamas. Le choix de dialogue avec Trape change la suite : accepter les kamas et la nuit torride puis la laisser en vie valide simplement l'étape, alors que laisser Trape en vie après la nuit seule impose de rapporter 50 Bronze, 50 Malt et 50 Sauge à Oto Mustam.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il te demande de remettre une caisse d'équipement aux guerriers postés aux 4 sorties de Brâkmar.",
   "En [-21,36], donne une caisse au Guerrier Jack Rottance.",
   "En [-30,35], donne une caisse au Guerrier Xale DuGros.",
   "En [-26,31], aux portes de Brâkmar, donne une caisse au Guerrier Brank Thoof.",
   "En [-25,40], donne une caisse à la Guerrière Kady Maxy.",
   "Retourne voir Oto Mustam en [-25,33] : la corne Edfrit aurait été récupérée par les Bontariens. Il te demande de retrouver une sram qui lui doit de l'argent et de l'éliminer.",
   "Renseigne-toi sur les salles de jeux auprès de Rekojel en [-29,36] : contre 1500 kamas, il t'indique la Taverne du Chabrulé.",
   "Va voir Bruli Ounim en [-28,38], dans la Taverne du Chabrulé, et demande l'accès à la salle de jeux à la serveuse. Tu obtiens la clef de la salle de jeu.",
   "Entre par la petite porte derrière le comptoir et parle à Baal O'Char. Mise une somme (une chance sur deux de gagner le double ou de tout perdre) : qu'importe le résultat, il te révèle la planque de Trape.",
   "Rends-toi en [-23,34], entre dans la maison et monte à l'étage. Trape dit avoir l'argent dû à Oto, avec intérêts.",
   "Choisis tes réponses : accepter la nuit torride et l'éliminer valide l'étape et te donne le Cœur de Trape ; accepter les kamas, la nuit torride et l'éliminer valide l'étape et te téléporte dans une chambre avec son squelette ; accepter les kamas, la nuit torride et la laisser en vie valide l'étape sans rien de plus ; accepter la nuit torride et la laisser en vie oblige à rapporter 50 Bronze, 50 Malt et 50 Sauge à Oto Mustam.",
   "Tu obtiens le Chèque de Trape.",
   "Retourne voir Oto Mustam en [-25,33] et raconte-lui ce qui s'est passé : Trape était une complice et c'était un test. Il t'interdit désormais de l'approcher.",
   "Oto, jaloux de la renommée de la chef des Kanigs, te demande de la remettre à sa place.",
   "Rends-toi en [-5,-54], dans les Dents de Pierre, et vaincs Kanigroula dans son donjon (la PDA ne fonctionne pas).",
   "Retourne voir Oto Mustam en [-25,33].",
   "Cette quête débloque : [L'épée maudite](/dofus/quetes/lepee-maudite)."
  ]
 },
 "lepee-maudite": {
  "level": "Niveau recommandé : 171",
  "prerequisites": [
   "Quête : Légitime défense"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 836 396 XP",
  "plan": "Fabriquer un réceptacle (1 Viande Maigre, 7 Morue, 7 Or, 6 Bois de Bambou Sombre), récupérer de la corruptite dans la mine en [-2,4] et la faire traiter ; aucun combat.",
  "important": "Le réceptacle se fabrique avec le métier de bûcheron (niveau 1 suffisant). Prépare les ressources avant de partir pour la mine.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il t'explique que l'équipement distribué aux gardes sera inutile contre Bonta et qu'il convoite une lame maudite.",
   "Descends dans les sous-sols de la tour et va voir Domen en [-22,33].",
   "Domen te prévient qu'Oto te confiera des missions de plus en plus dures et que les 3 Ordres de Brâkmar sont en conflit. Il te demande de l'aider à affaiblir l'épée maudite d'Oto.",
   "Retourne voir Oto en [-25,33] : tu dois d'abord trouver la corruptite, le matériau qui servira à forger la lame.",
   "Renseigne-toi auprès de Milone Corichel en [-29,34] : la pierre se désagrège à l'air et exige un réceptacle spécial pour être transportée.",
   "Va voir le mineur Ralgout en [-1,10] et interroge-le sur la corruptite. Elle est gardée par les mineurs sombres dans des coffres au fond des mines. Il te donne aussi la recette du réceptacle.",
   "Fabrique le réceptacle avec le métier de bûcheron (niveau 1) : 1 Viande Maigre, 7 Morue, 7 Or et 6 Bois de Bambou Sombre.",
   "Rends-toi dans la mine en [-2,4], suis le chemin jusqu'au coffre et clique dessus pour obtenir la corruptite.",
   "Rapporte la corruptite à Domen en [-22,33] : il la traite pour réduire ses effets néfastes.",
   "Donne la corruptite traitée à Oto Mustam en [-25,33].",
   "Cette quête débloque : [Allez, ce fer](/dofus/quetes/allez-ce-fer)."
  ]
 },
 "allez-ce-fer": {
  "level": "Niveau recommandé : 172",
  "prerequisites": [
   "Quête : [L'épée maudite](/dofus/quetes/lepee-maudite)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "5 691 699 XP",
  "plan": "Combat solo contre Tequelest, combat en groupe contre l'esprit de lave ; 70 Maïs, 5 000 kamas, 10 Fer, recette du Knout et du Talisman du Mauvais Œil, aide d'un Adepte des Douleurs ou plus.",
  "important": "Il faut les 10 Fer sur soi et l'aide d'un ami de rang Adepte des Douleurs ou supérieur pour le rituel. Le combat contre l'esprit de lave est nettement plus facile en groupe.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il faut du fer maudit pour la lame, et tu dois rapporter un esprit de lave à Mulic.",
   "Va voir Divad Dleifrepok en [-22,33], au second étage de la tour, à gauche. Parle-lui du fer maudit : il exige du fer, un Adepte des Douleurs ou de grade supérieur, un Talisman du Mauvais Œil et l'aide de ZolTAN.",
   "Va voir ZolTAN en [-26,36], devant la banque, et donne-lui 5 000 kamas pour qu'il accepte de t'aider.",
   "Rends-toi au temple Osamodas en [8,2] et demande à Zeurg la recette du Talisman. Donne-lui 70 Maïs.",
   "Zeurg pose une nouvelle condition : lui procurer un nouveau Knout.",
   "Va voir le forgeron de Brâkmar, Mulic, en [-28,33], et demande-lui comment fabriquer un Knout.",
   "Rassemble les ressources de la recette : 1 Patte de Soryo Givrefoux, 1 Cuir de Maho Givrefoux, 5 Dents de Trezz, 5 Rutiles et 5 Planches à Pain.",
   "Actionne le levier pour entrer dans la forge spéciale de Mulic. Fabrique les composants seul ou avec de l'aide ; chaque craft demande un Sculpteur, un Forgeron et un Bricoleur de niveau 172 minimum.",
   "Trois crafts successifs : 5 Planches à Pain avec 1 Tailladeuse de Manche équipée ; 1 Patte de Soryo Givrefoux et 5 Rutiles avec 1 Marteau de Forgeur de Grattoir équipé ; 1 Cuir de Maho Givrefoux et 5 Dents de Trezz avec 1 Tailladeuse de Manche équipée.",
   "Assemble 1 Pointes de Knout, 1 Manche de Knout et 1 Lanières de knout pour obtenir le Knout Artisanal.",
   "Ramène le Knout Artisanal à Zeurg en [8,2] et redemande-lui la recette du Talisman.",
   "Va à l'atelier des bijoutiers et fabrique un Talisman du Mauvais Œil (bijoutier niveau 1 suffisant) avec 10 Ficelles en lin, 1 Cornée de Kami Givrefoux et 5 Pattes de Corbac.",
   "Montre le talisman à Divad Dleifrepok en [-22,33] (second étage, pièce de gauche). Il t'explique qu'un sort devra maudire le fer et qu'il faut trouver qui te maudira.",
   "Rends-toi au cimetière de Bonta en [-19,-59] et insulte Tequelest pour la combattre. Combat solo : elle invoque un Prespic Bedonnant (retire 2 PA) et un Dragonnet ventripotent (désenvoûte), et sa Griffe Spectrale frappe à environ 150 en feu.",
   "Après la victoire, tu obtiens la malédiction de Tequelest. Retourne voir Divad en [-22,33] : il imprègne le talisman et te demande de le rejoindre dans les sous-sols.",
   "Prends 10 Fer et un ami Adepte des Douleurs ou de rang supérieur. Descends en bas de la tour et emprunte le passage dérobé derrière la bibliothèque.",
   "Place l'Adepte des Douleurs sur l'une des deux premières cases et toi sur la case colorée en bleu. Parle à Divad pour lancer le rituel : tu obtiens le Fer maudit dans ton inventaire de quête.",
   "Va capturer un esprit de lave en [-20,22] : entre dans la grotte et franchis les trois premières maps.",
   "Parle à Raaga des esprits de lave : il t'en montre trois au loin. Le combat peut se faire en groupe et la quête avance pour tous les participants. Éruption frappe en zone à environ 150 en feu et 100 en terre et boost la puissance du lanceur ; Flamme incendiaire inflige du feu (environ 150) et retire 2 PM.",
   "Tu obtiens un Esprit de Lave en personnage suiveur.",
   "Va voir Mulic à l'atelier des Forgerons en [-28,33] et donne-lui le Fer maudit et l'Esprit de Lave.",
   "Retourne voir Oto Mustam en [-25,33] et annonce-lui que la livraison est faite.",
   "Cette quête débloque : [Poignée d'amour](/dofus/quetes/poignee-damour)."
  ]
 },
 "poignee-damour": {
  "level": "Niveau recommandé : 173",
  "prerequisites": [
   "Quête : [Allez, ce fer](/dofus/quetes/allez-ce-fer)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 855 395 XP",
  "plan": "1 combat en groupe contre le Charme Sombre Ensorcelé ; 3 Potions d'Étincelle (5 Métaria rouge, 1 Fiole à élément, 100 Pépite chacune), 1 Baguette Osseuse (1 Pyrute, 1 Substrat de Forêt vierge, 5 Malléole de Yomi Givrefoux).",
  "important": "Dans le combat, tous les monstres sont invulnérables : il faut les rendre vulnérables via les glyphes. Un Panda est conseillé, et tous les participants doivent cliquer sur la fontaine à l'entrée.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : les pages décrivant la fabrication du pommeau de l'épée ont été arrachées. Il faut rencontrer Maha Shoja.",
   "Prends le passage vers le temple Huppermage en [-4,-2], utilise la plate-forme et rends-toi en [38,-20]. Parle à Maha de la forge de l'épée : le bois requis est du charme sombre, très rare.",
   "Va voir le bûcheron Agride dans son atelier en [4,8]. Il pense que ce bois n'existe plus et t'oriente vers Oli Venders.",
   "Rends-toi à Astrub en [2,-16] et interroge Oli Venders sur le Charme Sombre. Il nie tout, mais il en sait manifestement plus : il faut le faire parler.",
   "Prépare 3 Potions d'Étincelle : chacune demande 5 Métaria rouge, 1 Fiole à élément et 100 Pépite.",
   "Retourne en [2,-16] et place tes potions aux trois positions stratégiques indiquées. Menace Oli de brûler son atelier : il t'envoie vers le bosquet des Charmes Sombres et précise qu'il faut une baguette osseuse pour y entrer.",
   "Fais fabriquer 1 Baguette Osseuse par un sculpteur niveau 173 minimum avec 1 Pyrute, 1 Substrat de Forêt vierge et 5 Malléole de Yomi Givrefoux.",
   "Rends-toi en [1,16] avec plusieurs compagnons. Suis le chemin indiqué, puis clique sur la fontaine pour ouvrir un passage secret (chaque joueur ayant la quête doit cliquer dessus).",
   "Attaque le Charme Sombre Ensorcelé. Combat possible en groupe ; la quête avance pour tous les participants.",
   "Tous les monstres sont invulnérables et une ligne d'arbres à 0 PM en bas de la map est sans importance. D'abord, tue tous les Charmes Dénudés : place chacun sur l'une des 4 cases de la glyphe que le Charme Sombre Ensorcelé pose à chaque tour, ce qui le rend vulnérable 1 tour.",
   "À chaque mort d'un Charme Dénudé, une pousse de Charme Dénudé apparaît ; ignore-les tant qu'il reste des Charmes Dénudés. Ensuite, élimine les pousses (invulnérables, 0 PM) : chacune tuée fait disparaître un arbre de la ligne du bas.",
   "Pour rendre les pousses vulnérables, invoque des créatures au corps à corps du Charme Sombre Ensorcelé. Tous les 3 ou 4 tours, il tue une invocation et crée une pousse de Charme Sombre, qui dépose 4 glyphes à son corps à corps. Place une pousse de Charme Dénudé sur l'une de ces glyphes pour la tuer.",
   "Attention : quand une pousse de Charme Dénudé meurt, la pousse de Charme Sombre meurt aussi ; attends alors qu'il en invoque une autre. Le combat se termine quand toutes les pousses de Charme Dénudé sont mortes.",
   "Sorts du Charme Sombre : Ensorcellement Sombre (chaque PA utilisé fait perdre 2 PV neutre et 40 % d'érosion), Charmatraque (frappe à 200 en terre), Tornade Feuillue (retire 4 PO) et pose d'une glyphe à son corps à corps.",
   "Tu obtiens du bois de Charme sombre. Rapporte-le à Mulic Bere en [-28,33] : il refuse de forger la poignée et t'envoie vers les forgerons de Frigost.",
   "Va voir Annette en [-72,-40] et demande-lui de sculpter une poignée d'épée (et pas un autre objet étrange). Tu obtiens une Poignée d'épée en Charme Sombre.",
   "Montre la poignée à Grassimore en [-24,39]. Il te fait croire à un échec, puis te la rend imprégnée de magie.",
   "Retourne voir Mulic Bere en [-28,33] et donne-lui la poignée.",
   "Cette quête débloque : [Le Marteau des Chus](/dofus/quetes/le-marteau-des-chus)."
  ]
 },
 "le-marteau-des-chus": {
  "level": "Niveau recommandé : 174",
  "prerequisites": [
   "Quête : [Poignée d'amour](/dofus/quetes/poignee-damour)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "5 730 070 XP",
  "plan": "2 combats en groupe (gardes de Bonta, puis esprit de lumière à 4 maximum) ; 1 Teinture Magique Sombre, 1 Écorce d'Abrakne Sombre, 1 Racine d'Abraknyde Vénérable, 1 Racine d'Abraknyde Sombre ; aide d'un Adepte des Douleurs et d'un Chasseur d'Âmes (ou plus).",
  "important": "L'exorcisme exige un Adepte des Douleurs ou plus et un Chasseur d'Âmes ou plus. Si ton personnage appartient à l'un de ces deux ordres, un seul ami suffit.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut que tu trouves le marteau des Chus pour réaliser son épée.",
   "Va voir Grassimore en [-24,39] : il connaît les Chus mais ne se souvient pas des détails et te demande de repasser plus tard.",
   "Interroge Mulic Bere en [-28,33] : il ne connaît que les Shushus, ce qui ne t'aide pas.",
   "Interroge Norb en [3,29], puis Hanniboul Smisse en [-1,2] : aucun des deux ne t'apprend quoi que ce soit.",
   "Va voir Graham Finame en [6,0] : les Chus étaient liés aux Falistos et excellaient en forge d'armes maléfiques, jusqu'à leur bannissement sous terre.",
   "Interroge Otho Laringo en [-2,-3] : il n'a rien à t'apprendre.",
   "Retourne voir Grassimore en [-24,39] : les Iops ont chassé les Falistos vers l'an 500 et Rish Claymore ou Kaffra Kyper peuvent t'en dire plus.",
   "Interroge Rish Claymore au temple Iop en [1,3] sur le Marteau des Chus : un marteau a été offert à Bonta et son forgeron l'utilise parfois.",
   "Rends-toi à l'atelier des Forgerons de Bonta en [-30,-56] et vole le Marteau de Lumière à Kosuke. Un combat contre des gardes se lance : Virevoltaïque frappe à 200 en agilité et pousse, Laminagité frappe à 180 en terre au corps à corps.",
   "Après la victoire, prends le Marteau de Lumière.",
   "Va voir Kaffra Kyper au premier étage de la tour, à droite, en [-22,33] : le marteau est inutilisable tel quel et doit être exorcisé pour en chasser l'esprit de lumière.",
   "Fais fabriquer une Teinture Magique Ténébreuse par un alchimiste niveau 174 minimum : 1 Teinture Magique Sombre, 1 Écorce d'Abrakne Sombre, 1 Racine d'Abraknyde Vénérable, 1 Racine d'Abraknyde Sombre et 1 Os à Moil (donné ou vendu par Kaffra Kyper).",
   "Retourne voir Kaffra avec la teinture : il te demande de te préparer à l'exorcisme.",
   "Descends au sous-sol de la tour, emprunte le passage dérobé derrière la bibliothèque et clique sur la bibliothèque pour faire apparaître un ascenseur vers une salle secrète.",
   "Amène un Adepte des Douleurs ou plus et un Chasseur d'Âmes ou plus (si tu appartiens à l'un de ces ordres, un seul ami suffit). Parle à Kaffra pour lancer l'exorcisme et combats l'esprit de lumière.",
   "Combat jusqu'à 4 joueurs. Épée de l'Esprit frappe à 140 en terre, retire 3 PO et environ 390 PV en croix de 4 cases. Lueur Vengeresse met -400 de puissance à la cible si l'esprit a tous ses PV, et frappe environ 200 en terre en zone autour du porteur de l'état. Épée du Jugement Flamboyant frappe en agilité (environ 160) et en feu (environ 120, vol de vie). Lumière Spirituelle donne 10 % de PV en bouclier.",
   "Après la victoire, Kaffra te remet le Marteau des Chus dans ton inventaire de quête.",
   "Apporte le marteau à Oto Mustam en [-25,33] (ou à Domen, cela ne change rien pour la suite) et donne-le lui.",
   "Cette quête débloque : [L'épée, ça sent mauvais](/dofus/quetes/lepee-ca-sent-mauvais)."
  ]
 },
 "lepee-ca-sent-mauvais": {
  "level": "Niveau recommandé : 175",
  "prerequisites": [
   "Quête : [Le Marteau des Chus](/dofus/quetes/le-marteau-des-chus)",
   "Quête : Ne pas vendre la mèche avant de l'avoir tuée"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 874 768 XP",
  "plan": "Tuer 3 Hordémons dans le Xélorium ; fabriquer une lotion avec 5 Potion de Courant d'Air, 35 Morue, 2 Laine de Maho Givrefoux, 10 Poudre de Perlinpainpain, 10 Poudre Temporelle, 35 Belladone et 3 Potion de Vieillesse ; l'aide de deux personnes ; aucun combat obligatoire hors Hordémons.",
  "important": "Ne porte aucune Blague de Soufre sur toi pendant la fabrication de la lotion. Il faut venir avec deux amis à l'atelier d'Astrub.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : pour forger la lame, il faut du sang de démon mélangé à de l'eau, à récupérer sur les Hordémons du Xélorium.",
   "Va dans le Xélorium et tue au moins 3 Hordémons dans la zone du Jour présent : ils laissent automatiquement 3 Eaux Putrides.",
   "Donne les eaux putrides à Mulic Bere dans son atelier en [-28,33] : il te demande d'aller chercher les responsables des trois ordres et le forgemage Sotsiah Peh.",
   "Rends-toi au sous-sol de la tour des ordres en [-22,33] : Ledrob accepte de venir à la forge. Au premier étage, Kaffra accepte aussi. Au dernier étage, Divad Dleifrepok va réfléchir.",
   "Sors de la tour et parle à Sotsiah Peh : il accepte de t'aider si tu lui rapportes une lotion d'Aérol.",
   "Va voir Phite Pouque en [2,-19] : la sadida n'a plus aucun flacon de lotion.",
   "Va voir l'alchimiste Mage Ax en [3,-21] et accompagne-le dans sa chansonnette. Il n'a plus de lotion, mais te donne la recette pour la créer.",
   "Rassemble : 5 Potion de Courant d'Air, 35 Morue, 2 Laine de Maho Givrefoux, 10 Poudre de Perlinpainpain, 10 Poudre Temporelle, 35 Belladone et 3 potion de Vieillesse. Ne porte aucune Blague de Soufre.",
   "Rends-toi en [3,-21] avec deux amis. Descends au sous-sol de l'HdV et place-toi devant le passage dérobé pour ouvrir un passage secret.",
   "Utilise l'atelier : une personne devant le chaudron, une autre devant le poêle, puis clique sur le seau d'eau pour fabriquer la lotion.",
   "Rapporte la lotion à Sotsiah Peh devant la tour des ordres en [-22,33] : il accepte de t'aider.",
   "Va à l'atelier de Mulic Bere en [-28,33], ouvre le passage secret et entre dans la forge spéciale.",
   "Demande à Mulic où en est la création de l'épée maléfique : il forge l'épée et tu obtiens une Épée Incomplète dans ton inventaire de quête.",
   "Cette quête débloque : [Plus, plus de puissance !](/dofus/quetes/plus-plus-de-puissance)."
  ]
 },
 "plus-plus-de-puissance": {
  "level": "Niveau recommandé : 176",
  "prerequisites": [
   "Quête : [L'épée, ça sent mauvais](/dofus/quetes/lepee-ca-sent-mauvais)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "5 769 193 XP",
  "plan": "5 combats en solo (dont 4 évitables) ; 5 000 kamas (3 000 pour l'encens, 2 000 pour la clef) ; un Forgemage niveau 176 ou plus (toi ou un ami).",
  "important": "Cliquer sur « Abandonner lâchement » permet d'éviter les 4 derniers combats, mais la récompense de fin de quête sera plus faible. Chaque personne qui descend dans l'atelier de forgemagie a besoin d'une clef.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut imprégner son épée de puissance magique. Descends au sous-sol.",
   "Explique à Lagren Doowile ce qu'Oto souhaite : il faut vaincre des cauchemars du Roi Grimaçant, chacun donnant un peu plus de puissance à l'épée. Tous les combats se font seul.",
   "Premier combat : Wapinou, sans sort particulier, qui ne semble jamais frapper.",
   "Deuxième combat : Einniw le Nosruo. Embrochement frappe à 3 en neutre et pousse (environ 30) ; Éventration frappe à 450 en neutre au corps à corps. Le dialogue propose « Abandonner lâchement » pour éviter tous les combats suivants.",
   "Troisième combat : Non-Non. Crachouille retire 2 PM (esquivable) ; Sournoiserie Finaude frappe à 200 dans un élément aléatoire et retire 100 Agilité/Force/Intelligence/Chance pendant 4 tours ; Poison Sauvage fait perdre 1 PV feu par PA utilisé.",
   "Quatrième combat : Le Schproutmf. Mot de Rallonge-combat rend 3 % de PV pendant 3 tours ; Mot Effrayant pousse d'1 case ; Mot Vampirisant frappe à environ 180 en chance (vol de vie).",
   "Cinquième combat : Takétik. Invisibilité masquée le rend invisible 2 tours et lui rend 10 % de PV ; Casse-noisettes frappe à environ 380 en neutre et 230 en terre ; il invoque un Écureuil Fourbe qui retire 4 PA (esquivable).",
   "Après les cauchemars, tu obtiens une Lame Incomplète Imprégnée de cinquième cercle. Remonte voir Oto : il craint que l'essence des monstres se dissipe et t'offre du Sang de Likrone.",
   "Reparle à Oto, qui t'envoie voir Divad pour empêcher l'énergie de l'épée de se dissiper.",
   "Va au second étage de la tour en [-22,33] et expose le problème à Divad Dleifrepok : il te vend contre 3 000 kamas de l'encens cauchemardesque pour figer l'énergie. Il faut aussi un atelier spécial et l'aide d'un forgemage.",
   "Descends au pied de la tour et demande l'accès à l'atelier de forgemagie à Sotsiah. Il te donne sa clef contre 2 000 kamas ; elle se détruit après usage. Si un ami forgemage t'aide, rachète une seconde clef à Sotsiah.",
   "Rends-toi en [-22,36] avec un forgemage niveau 176 ou plus et clique sur l'échelle pour descendre dans l'atelier. Si ton ami reçoit la clef par échange, il doit changer de map avant de descendre. Une fois sorti, il faut racheter une clef pour rentrer.",
   "Place le forgemage niveau 176 minimum (toi-même éventuellement) sur la dalle et demande à Sotsiah comment terminer l'épée d'Oto : l'épée maléfique est créée.",
   "Retourne voir Oto Mustam à la milice en [-25,33] et donne-lui l'épée.",
   "Cette quête débloque : [Des recherches sur la corne](/dofus/quetes/des-recherches-sur-la-corne)."
  ]
 },
 "des-recherches-sur-la-corne": {
  "level": "Niveau recommandé : 177",
  "prerequisites": [
   "Quête : [Plus, plus de puissance !](/dofus/quetes/plus-plus-de-puissance)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "5 789 039 XP",
  "plan": "1 combat en groupe contre les contrebandiers ; 10 kamas, 10 Huile de Sésame et 1 Potion d'Étincelle.",
  "important": "L'entrée de la planque est un passage secret situé en [-29,33], sur une case derrière l'atelier des cordonniers. Prépare l'huile et la potion avant de retourner brûler l'entrepôt.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il veut des informations sur la corne récupérée par Bonta.",
   "Va voir l'espion Finche Aticus en [-33,-56] : Bonta a déjà testé la corne, qui a détruit un pan de muraille et étourdi les personnes proches.",
   "Retourne voir Oto en [-25,33] : il s'inquiète peu, car il a maintenant son épée qu'il veut tester.",
   "Va voir Domen au sous-sol de la tour en [-22,33] : des contrebandiers fournissent Bonta en minerai rare. Il te demande de trouver leur cache, de les éliminer, de voler le minerai et d'incendier la cachette.",
   "Rends-toi à la Taverne Atolmond en [-27,33] et parle à Louc Starkillah. Avance-lui plusieurs fois 2 kamas pour qu'il se rince le gosier.",
   "Une fois Louc éméché, demande-lui s'il s'y connaît en minerais précieux : ses amis exploitent une mine et cachent leur butin dans une planque près d'un cimetière.",
   "Va en [-29,33] pour trouver le passage secret, sur une case derrière l'atelier des cordonniers.",
   "Parle à Olos Nah pour attaquer les contrebandiers. Le combat peut se faire en groupe. Leurs sorts : coups en terre d'environ 200 à 500 (Impact Sournois pousse), Désenvoûtement, vol de vie à environ 250 en neutre, et deux sorts de soin (environ 170 en zone et 200 sur une cible).",
   "À la fin du combat, tu obtiens la clef des contrebandiers. Entre dans la planque et clique sur la caisse pour obtenir une Caisse de minerai précieux.",
   "Ramène le minerai à Kazzy Duno en [-29,35] : il te demande d'incendier l'entrepôt clandestin. Prépare 10 Huile de Sésame et 1 Potion d'Étincelle.",
   "Retourne à l'entrepôt en [-29,33] (même passage secret) et clique sur le tonneau pour mettre le feu.",
   "Retourne voir Domen au sous-sol de la tour en [-22,33] : il te félicite et annonce une autre mission prochainement.",
   "Cette quête débloque : [Maître chanteur](/dofus/quetes/maitre-chanteur)."
  ]
 },
 "maitre-chanteur": {
  "level": "Niveau recommandé : 178",
  "prerequisites": [
   "Quête : [Des recherches sur la corne](/dofus/quetes/des-recherches-sur-la-corne)"
  ],
  "launch": "Domen — Brâkmar, La Marmite [-22,33]",
  "reward": "2 904 538 XP",
  "plan": "Aucun combat ; ressources : 35 Bois de Kaliptus, 35 Bois de Bambou Sombre, 5 Ebonite, 5 Rutile, 5 Estouffade de Morue, 1 Pagne de Trantroa, 1 Laine de Maho Givrefoux, 10 Poison cinglant ; l'aide d'un Sram ou d'un Espion Sombre (ou plus).",
  "important": "Il faut un Sram ou une personne ayant le titre Espion Sombre ou plus pour ouvrir l'accès à la caisse de poison. Les salles des réserves sont truffées de trous : évite les cases rouges.",
  "steps": [
   "Parle à Domen : les disciples de l'ordre du Cœur Saignant et de l'ordre de l'Esprit Malsain nuisent à Brâkmar, et il veut les monter l'un contre l'autre. Ta mission : réunir un bon stock d'armes, voler une caisse de poison, puis tout déposer dans un repaire dont il te donne la clef.",
   "Va voir Norb en [3,29] : il refuse de t'aider, car il se souvient de toi.",
   "Va voir Hanniboul Smisse en [-1,2] : il refuse d'aider des Brâkmariens.",
   "Va voir Graham Finame en [6,0] : il forgera des épées gratuitement si tu lui procures un slip pour la fête du Captain Chafer.",
   "Va voir Otho Laringo en [-2,-3] : il forgera des épées contre des matières premières.",
   "Apporte à Otho 35 Bois de Kaliptus, 35 Bois de Bambou Sombre, 5 Ebonite, 5 Rutile et 5 Estouffade de Morue : il se met à confectionner les épées.",
   "Va voir Deudoiné à Astrub en [7,-16] : il refuse, car il croule sous les commandes.",
   "Va voir le tailleur d'Astrub en [7,-15] et demande un slip pour le forgeron à Alit. Il accepte contre 1 Pagne de Trantroa et 1 Laine de Maho Givrefoux : tu obtiens un Slip en laine de Maho Givrefoux.",
   "Ramène le slip à Graham en [6,0] : il accepte de fabriquer ses épées.",
   "Rends-toi aux réserves de Brâkmar en [-23,39], entre dans la maison et descends au sous-sol, avec un Sram ou un Espion Sombre (ou plus).",
   "Place le Sram ou l'espion sur la case S en haut (évite les cases rouges, ce sont des trous). Clique ensuite sur la chaîne (toujours en évitant les trous) : la grille s'ouvre. Clique sur le tonneau pour obtenir une Caisse de poison.",
   "Prends 10 Poison cinglant et rends-toi en [-25,37] : entre dans la maison et clique sur le coffre pour y déposer les poisons.",
   "Récupère ta commande chez Otho en [-2,-3], puis chez Graham en [6,0] : chacun te remet une caisse d'épées.",
   "Retourne dans le repaire en [-25,37] et dépose les caisses d'épées en cliquant sur les sacs au sol.",
   "Retourne voir Domen dans les sous-sols de la tour en [-22,33] : il faut maintenant répandre des rumeurs pour dresser les ordres les uns contre les autres.",
   "Va à la taverne de la Misère en [-21,39] et mens à Malicia, qui répandra la rumeur dans sa taverne.",
   "Va à la Taverne de Djaul en [-25,37] : Jiaye ne compte pas se laisser faire en apprenant la rumeur.",
   "Retourne voir Domen en [-22,33] et annonce-lui que la rumeur se répand dans tout Brâkmar.",
   "Cette quête débloque : [Comploteur malgré lui](/dofus/quetes/comploteur-malgre-lui)."
  ]
 },
 "comploteur-malgre-lui": {
  "level": "Niveau recommandé : 179",
  "prerequisites": [
   "Quête : [Maître chanteur](/dofus/quetes/maitre-chanteur)"
  ],
  "launch": "Domen — Brâkmar, La Marmite [-22,33]",
  "reward": "2 914 651 XP",
  "plan": "1 combat en groupe contre l'Abominable Sept des mers ; farmer 2 Roupies de Champ à Gnons sur les monstres du même nom, ramasser 2 Amaryllis, avoir 5 000 kamas pour Hélas de Ciwillekh.",
  "important": "Otomaï te donne 8 passes pour l'îlot Estitch : tu peux en donner à des amis pour le combat. En cas de défaite, tu peux racheter un passe à Nikos.",
  "steps": [
   "Parle à Domen : les contrebandiers que tu as éliminés étaient à la solde d'Oto. Il garde le silence si tu l'aides encore, en lui rapportant 2 Roupies de Champ à Gnons et 2 Amaryllis.",
   "Récupère 2 Roupies de Champ à Gnons sur les monstres du même nom.",
   "Rends-toi dans le Canyon sauvage en [-14,10] et clique sur la fleur pour obtenir 2 Amaryllis.",
   "Apporte les ressources à Domen dans le sous-sol de la tour en [-22,33] : il te demande de les donner à un moine nommé Burno, qui fabriquera une chartreuse.",
   "Descends dans les égouts de Brâkmar en [-21,36]. Burno te demande de t'allonger contre le mur si tu es mourant ; annonce-lui que tu viens de la part de Domen.",
   "Donne les ingrédients à Burno : il te demande de détruire la copie d'une recette élaborée de leur élixir de longue vie.",
   "Va à l'atelier des alchimistes de Bonta en [-29,-54] et demande à Merlan où sont passés les vestiges des décombres sous l'atelier. Il te donne les documents qui traînent dans sa cave.",
   "Retourne dans les égouts de Brâkmar en [-21,36] et donne les caisses de la distillerie à Burno.",
   "Burno veut une touffe de poils de l'Abominable Sept des mers, créature créée par Otomaï. Va voir Otomaï en [-55,15] et interroge-le : c'est l'une de ses réussites de recherche sur la vie, transportée sur un îlot arctique.",
   "Otomaï te donne 8 passes pour l'îlot Estitch.",
   "Rends-toi devant l'embarcation de Nikos Monote en [-36,-10] et parle-lui : il te transporte contre un passe. Tu peux en donner à des amis, et en racheter un à Nikos si tu perds le combat.",
   "Sur l'îlot, suis le chemin indiqué et attaque la bête poilue. Combat possible en groupe.",
   "Ses sorts : de nombreux coups en terre (environ 150 à 300, parfois en vol de vie), des retraits de PA/PM (dont un retrait de 20 PA/10 PM au corps à corps), Digestion mouvementée qui soigne 750 PV pour les dommages neutres et terre subis, Fessée à environ 700 en neutre, et Vent du Nord à environ 250 en chance ou agilité en zone.",
   "Tu obtiens une Touffe de poils de l'Abominable Sept des Mers. Retourne dans les égouts en [-21,36] et donne-la à Burno : tu obtiens une Potion de Folle Rage.",
   "Retourne voir Domen en [-22,33] : il te demande de faire boire la potion à Kaffra Kyper.",
   "Monte au premier étage de la tour des ordres et donne la potion à Kaffra en lui disant que c'est du jus d'hémoglobine. Retourne annoncer à Domen, aux sous-sols, que Kaffra l'a bue.",
   "Pour Divad, il faut dissimuler la potion dans ses commandes. Rends-toi au Village côtier en [-47,16] et interroge Hélas de Ciwillekh sur les marchandises livrées à Divad.",
   "Demande le contenu exact des caisses et leur usage : Hélas accepte de glisser quelques cocktails Moritov dans les caisses contre 5 000 kamas.",
   "Rends-toi en [-44,21] et clique sur les caisses du ponton pour y glisser la potion et les cocktails.",
   "Retourne voir Domen à Brâkmar en [-22,33] (sous-sols de la tour) : il n'a plus besoin de toi et te renvoie auprès d'Oto.",
   "Cette quête débloque : [Le roi Estitch](/dofus/quetes/le-roi-estitch)."
  ]
 },
 "le-roi-estitch": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Comploteur malgré lui](/dofus/quetes/comploteur-malgre-lui)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "5 849 726 XP",
  "plan": "2 combats : contre le Trooll Sidimote (en groupe), puis contre Rob Mirbelec (4 joueurs maximum) ; fabriquer un Masque à Zag (1 Caleçon Brun, 2 Volve de Fongeur, 2 Pyrute, 20 Cuir de Bouftou Noir, 20 Fibre de Chanvre).",
  "important": "Pour le second combat, prévois 3 amis (4 joueurs maximum) et leurs passes : tous doivent cliquer sur le trèfle à 3 feuilles pour ouvrir la grille. Le labyrinthe des Troolls est peuplé de monstres agressifs à 3 cases de distance.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : lui et l'épée sont mal compatibles et il veut qu'un alchimiste y remédie.",
   "Rends-toi sur l'île d'Otomaï en [-49,9] et franchis les maps indiquées. Explique le problème à Hélène Meyer : elle accepte de t'aider contre des échantillons de sang de Troolls Sidimotes.",
   "Va en [-32,40] et parle à Pu Shan, qui veille sur les enclos et vérifie que ceux qui passent portent un masque à Zag à cause de l'air irrespirable.",
   "Va voir Zag Edratoum en [24,-27] et demande-lui un masque : il ne te confie que les ressources de fabrication. Tu obtiens la recette du Masque à Zag.",
   "Fais fabriquer le masque par un tailleur niveau 180 minimum : 2 Pyrute, 2 Volve de Fongeur, 20 Cuir de Bouftou Noir, 20 Fibre de Chanvre et 1 Caleçon Brun. Le masque est échangeable, tu peux l'acheter en HdV.",
   "Retourne en [-32,40] avec le masque et parle à Pu Shan pour entrer dans le labyrinthe derrière lui (au besoin, place-toi sur la case derrière lui).",
   "Suis le chemin indiqué en évitant les groupes de monstres qui agressent à 3 cases de distance (sauf si ton niveau est suffisant).",
   "Parle au Trooll Sidimote pour l'affronter : tu es téléporté sur une autre map et lances le combat. Combat possible en groupe. Ses sorts : Vindication Troollesque (+1 PM/+1 PA pendant 6 tours par coup reçu), Coup Troollesque (250 en neutre, retire 1 PM) et Absorption Troollesque (200 PV rendus par coup reçu).",
   "Tu obtiens un échantillon de sang de Trooll Sidimote. Parle à l'Affreux Trooll Sidimote pour négocier ton départ.",
   "Ramène l'échantillon à Hélène Meyer en [-49,9] : Nileza avait fait des recherches sur ton problème, et il faut retrouver son ancien laboratoire.",
   "Va voir Grassimore à la bibliothèque en [-24,39] : il te demande de retrouver les recherches de Nileza et te donne 4 passes pour l'îlot Estitch.",
   "Va voir Nikos Monote en [-36,-10] et demande à être transporté de nouveau sur l'îlot. Donne des passes à 3 amis (le combat suivant se fait à 4 maximum) et donne ton passe pour partir.",
   "Sur l'îlot, descends de 2 maps et clique sur les tonneaux et sacs pour trouver une fiole de l'îlot Estitch. La créature qu'elle contient te demande de la conduire à son maître.",
   "Suis le chemin indiqué, puis clique sur le trèfle à 3 feuilles pour ouvrir la grille (tous les personnages ayant la quête doivent cliquer dessus).",
   "Parle à Rob Mirbelec : l'aide de Grassimore sera inutile, car il mettrait des décennies à régler le problème. Rob propose de t'aider avec le pouvoir de son Dofus primordial.",
   "Un combat se lance, à 4 joueurs maximum. Rituel de Transmutation met l'état Mort en sursis (mort dans 2 tours) sur un personnage proche ; il se transfère en volant des PV au porteur. Entrave Chimique fait perdre 20 PV feu par PM utilisé. Périmètre de Sécurité frappe à 140 en feu en zone et vole 2 PM. Formule Instable frappe à 200 en feu et retire parfois 4 PA.",
   "Après le combat, reparle à Rob pour savoir si le rituel a fonctionné : il te remet l'Épée Maléfique Imprégnée, à condition que tu ne parles jamais de sa présence sur l'îlot.",
   "Ramène l'épée à Oto Mustam en [-25,33] : il te remercie et te conseille d'aller voir ton maître d'ordre.",
   "Cette quête débloque : [Le trou d'Uk](/dofus/quetes/le-trou-duk) · [Apprentissage : Champion du Chaos](/dofus/quetes/apprentissage-champion-du-chaos) · [Apprentissage : Maître des Sévices](/dofus/quetes/apprentissage-maitre-des-sevices) · [Apprentissage : Psychopathe](/dofus/quetes/apprentissage-psychopathe)."
  ]
 },
 "le-trou-duk": {
  "level": "Niveau recommandé : 181",
  "prerequisites": [
   "Quête : [Le roi Estitch](/dofus/quetes/le-roi-estitch)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "2 935 170 XP",
  "plan": "1 combat en solo (2 Investigateurs Bontariens) ; recruter 3 personnages avec des réponses de dialogue qui varient selon la classe ; vaincre 3 monstres (Craqueleur, Macien, Noeul) et obtenir 1 Thalle de Champmane.",
  "important": "Les réponses de dialogue avec le Sacri Zo dépendent de ta classe et de ton sexe. Les âmes de monstres s'obtiennent en vainquant chaque monstre dans sa zone.",
  "steps": [
   "Parle à Oto Mustam en [-25,33] : il t'a livré comme marchandise à une personne très haut placée. Rends-toi dans la tour de Gisgoul et trouve le passage secret menant à ton nouveau maître.",
   "Va à Gisgoul en [-16,17] et suis le chemin indiqué. Devant l'autel, parle au Bontarien et attaque-le : combat contre deux Investigateurs Bontariens (Flèche Harcelante à 130 en agilité, Flèche Destructrice à 350 en terre avec -60 de dommages, Flèche Cinglante à 130 en terre qui retire 4 PM).",
   "Après le combat, clique sur la dalle en forme de tête de mort et traverse la salle jusqu'à Uk'Not'Allag.",
   "Uk te demande de l'aider : trouve-lui d'abord des serviteurs, puis livre une lettre à Aspic. Tu obtiens une Potion de Gisoul (usage unique) pour revenir à la tour, et une enveloppe pour Aspic Farnswotte.",
   "Rends-toi à la milice de Brâkmar en [-25,33] : Oto te conseille de chercher des volontaires parmi tes camarades.",
   "Va au port de Brâkmar en [-23,39] : Nager t'explique qu'aucun démon n'accepte volontairement de travailler là-bas, sauf si son maître d'ordre l'y force.",
   "Descends au sous-sol de la tour en [-22,33] : Ledrob te donne la liste de trois personnes à enrôler.",
   "Recrute le Sacri Zo en [-22,33] (salle de droite au rez-de-chaussée). Réponse 1 : « 35 heures ». Réponse 2 selon ta classe : « Au milieu des cris d'agonie » (Xelor, Panda, Sram, Enu, Zobal, Steamer, Osa, Eliotrope, Ouginak, Huppermage, Sadi) ou « Dans un bureau coupé du monde » (Iop, Eni, Feca, Sacri, Crâ, Eca). Réponse 3 selon ton sexe : « Oui, plein de trucs faisant bling bling » (masculin) ou « Oui, moi et plein de trucs faisant bling bling » (féminin). Réponse 4 : « 140% ». Tu obtiens le Contrat du Sacri Zo.",
   "Recrute Kapi Taigne en [-25,33], au sous-sol de la milice. Réponses : affirmer qu'il n'y a pas de problème ; en proposer moins ; moins d'un siècle. Tu obtiens le Contrat de Kapi Taigne.",
   "Propose à Grassimore en [-24,39] de rejoindre Uk : il accepte sans broncher et tu obtiens son contrat.",
   "Entre dans la mine en [-23,21] et suis le chemin jusqu'à la foreuse. Donne l'enveloppe à Aspic Farnswotte : il te demande les âmes de trois monstres.",
   "Vaincs chacun des trois monstres dans sa zone pour obtenir un Cobaye en personnage suiveur : 1 Craqueleur (Montagne des craqueleurs), 1 Macien (Laboratoire de Brumen Tinctorias), 1 Noeul (Cryptes du cimetière d'Amakna).",
   "Donne les âmes à Aspic : il a besoin d'un thalle de Champmane pour l'expérience sur le Noeul.",
   "Dans la caverne des Fungus, tue un Champmane pour obtenir automatiquement le Thalle.",
   "Retourne dans la mine (entrée en [-23,21]) et donne le Thalle de Champmane à Aspic.",
   "Retourne voir Uk'Not'Allag en [-16,17] et annonce-lui ta réussite.",
   "Cette quête débloque : [Gaspiller l'énergie ensemble](/dofus/quetes/gaspiller-lenergie-ensemble)."
  ]
 },
 "gaspiller-lenergie-ensemble": {
  "level": "Niveau recommandé : 182",
  "prerequisites": [
   "Quête : [Le trou d'Uk](/dofus/quetes/le-trou-duk)"
  ],
  "launch": "Uk'Not'Allag — Gisgoul [-16,17]",
  "reward": "2 945 574 XP",
  "plan": "1 combat en solo contre Fée Récyde Desyros ; 1 Potion de Guérisseur (1 Pétale de Gloutoblop, 1 Langue d'Épouvanteur, 1 Aile du Tofu Maléfique, 1 Oreille de Foufayteur, 1 Poils du Milimulou).",
  "important": "Parle à Saketsu en [5,-20] avant d'aller chercher Hydale. Tu ne dois avoir aucune quête d'ordre en cours pour livrer Hydale à Ledrob et parler à Kaffra.",
  "steps": [
   "Uk veut emmagasiner de l'énergie mystique : interroge Grassimore. La tour, dédiée au culte de Rushu, a besoin d'énergie : il faut un générateur et l'organisation des Modeleurs pour rénover la tour et la rendre conductrice. Les Modeleurs refusent de travailler pour Brâkmar.",
   "Rends-toi à la Confrérie des Modeleurs en [-18,-33], entre dans la cabane et passe par la porte de gauche. Parle de la Tour de Gisgoul à Willy Butthar : il refuse catégoriquement, même sous la menace.",
   "Parle à l'autre modeleur, Blok Znarf : il est prêt à construire malgré les conflits et à prendre la tête de la confrérie. Il propose d'enlever les femmes de Willy pour l'affaiblir, avec l'aide de miliciens.",
   "Va voir Oto Mustam en [-25,33] et demande-lui des miliciens.",
   "Retourne en [-18,-33] et demande à Blok si toutes les femmes de Willy sont là. Entre dans la cabane et annonce à Tatie Danioule qu'elles sont en état d'arrestation.",
   "Va dans la pièce adjacente et menace Willy : menace-le de libérer ses femmes s'il refuse le chantier.",
   "Retourne voir Grassimore en [-16,17] : Ledrob veut participer au projet mais il lui faut des âmes innocentes.",
   "Va à Astrub. En [5,-20], propose à Kay Vine de rejoindre Brâkmar contre un équipement de bonne qualité : il accepte d'aller voir Ledrob.",
   "En [3,-15], propose à Fée Récyde Desyros de t'accompagner à Brâkmar : elle refuse, voulant rejoindre Bonta. Combat solo contre elle et un mercenaire d'Astrub (Attaque Naturelle vole 30 intelligence, Flèche reculante frappe à 200 en agilité et pousse, Flèche ultra-absorbante vole environ 180 PV). Tu obtiens la Feca en personnage suiveur.",
   "En [5,-20], entre dans l'atelier des chasseurs et demande à Saketsu où se trouve Hydale : il est parti dans le champ du repos.",
   "Ramène la Feca à Ledrob dans le sous-sol de la tour en [-22,33], à gauche.",
   "Retourne chercher Hydale dans le champ du repos en [-2,-13] (il faut avoir parlé à Saketsu). Il est mort en voulant débarrasser la zone des ouassingues. Donne-lui une Potion de Guérisseur : 1 Pétale de Gloutoblop, 1 Langue d'Épouvanteur, 1 Aile du Tofu Maléfique, 1 Oreille de Foufayteur et 1 Poils du Milimulou.",
   "Embarque Hydale pour Brâkmar (personnage suiveur) et livre-le à Ledrob en [-22,33], sous-sol à gauche (sans quête d'ordre en cours).",
   "Ledrob t'apprend que Kay Vine est arrivé, ignorant ce qui l'attend. Va voir Kaffra Kyper au premier étage de la tour : il t'explique comment obtenir l'objet que veut Grassimore (sans quête d'ordre en cours).",
   "Va à Gisgoul en [-17,18], entre dans la maison en ruine et ouvre le coffre : tu obtiens un Œuf de Magie noire.",
   "Donne l'œuf à Grassimore en [-16,17], puis rapporte tout le travail effectué à Uk.",
   "Cette quête débloque : [Gemme les joyaux](/dofus/quetes/gemme-les-joyaux)."
  ]
 },
 "gemme-les-joyaux": {
  "level": "Niveau recommandé : 183",
  "prerequisites": [
   "Quête : [Gaspiller l'énergie ensemble](/dofus/quetes/gaspiller-lenergie-ensemble)"
  ],
  "launch": "Uk'Not'Allag — Gisgoul [-16,17]",
  "reward": "2 956 076 XP",
  "plan": "1 combat en groupe contre des Cybworks ; 1 Baguette Rikiki, 14 Dolomite, 14 Bois d'Orme, 14 Mandragore.",
  "important": "Équipe la Baguette Rikiki pour récupérer la Bille, la Gemme et le Plan du château. Si la quête L'accusé de la réception est en cours, elle peut bloquer le dialogue de la Sénéchale : termine-la d'abord.",
  "steps": [
   "Parle à Uk'Not'Allag en [-16,17] : un de ses anciens larbins, Qu'Tan, se cache dans un temple maudit des Terres Désacrées et convoite le pacte de non-agression entre Rushu et les dieux. Retrouve-le et prends le pacte avant lui.",
   "Va voir l'historien Henri Tohis en [1,-2] : entre dans l'auberge, traverse la première pièce et interroge-le sur le temple maudit. Pour ouvrir le temple, il faut la magie de cinq œufs fossilisés d'Araknas. Tati possède l'une de ces pierres, et un milicien de Bonta lui a déjà posé les mêmes questions.",
   "Va voir Linda Malibou en [2,-1] : entre dans la taverne, va sur la gauche et interroge la serveuse sur les affiches de Tati. Un milicien de Bonta les a arrachées. Tati cherche le Château des Minipouffs ; la confrérie des Modeleurs aurait hérité de leur savoir-faire.",
   "Va voir Blok Znarf en [-18,-33], renseigne-toi sur les Minipouffs, puis demande-lui de fabriquer un faux château de Minipouffs.",
   "Apporte-lui 14 Dolomite, 14 Bois d'Orme et 14 Mandragore. Il lui faudra encore des objets miniatures et un plan de château.",
   "À Astrub en [4,-19], entre dans la tour, équipe ta Baguette Rikiki et clique sur le petit trou dans la pièce pour récupérer la Bille Rikiki.",
   "En [6,-15], entre dans l'atelier des Bijoutiers, monte à l'étage, équipe la baguette et clique sur le petit trou du mur pour obtenir la Gemme Rikiki.",
   "Rends-toi au Château d'Amakna en [4,-6] et traverse les salles tout droit jusqu'à la Sénéchale : Allister a fait créer des plans pour le château de sa fille, gardés en lieu sûr.",
   "Va dans la salle de gauche, équipe la baguette et prends le trou dans le mur : tu récupères le Plan du château de princesse.",
   "Ramène les objets et le plan à Blok Znarf en [-18,-33] : il crée une maquette du Château des Minipouffs.",
   "Rends-toi au temple du Collectionneur en [4,12] et montre le château à Karine : un milicien de Bonta a tenté de lui vendre une copie, mais le tien paraît réaliste.",
   "Parle à son père Tati : il accepte l'échange et t'explique qu'il tient la pierre de Lars Tord, chasseur de trésors. Il te donne la Pierre Sacrée d'Araknas et t'indique que Lars se trouve dans le village dévasté de Gisgoul.",
   "À Gisgoul en [-15,19], interroge Ramoga sur le chasseur de trésors : Lars a été enlevé par des Cybworks. Ramoga te donne la clef de leur repaire et te demande de le secourir.",
   "Rends-toi au repaire des Cybworks en [-14,16] et ouvre la grille. Propose ton aide à Lars en échange de l'emplacement des Pierres Sacrées d'Araknas, et insiste s'il hésite.",
   "Aide Lars à récupérer son gant magique : traverse la salle et combats les Cybworks pendant qu'il le récupère. Combat possible en groupe, plus simple qu'il n'y paraît.",
   "Ils infligent de gros dégâts (jusqu'à 600 à 1 100 en critique), retirent des PA/PO/PM, soignent leurs alliés et se sacrifient en zone avec Don de Soi. Tu obtiens un Boulon défectueux de Cybwork.",
   "Va à la taverne en [2,-1], entre et va sur la droite : Lars te confie les documents sur les Pierres Sacrées d'Araknas.",
   "Retourne voir Uk'Not'Allag en [-16,17] et donne-lui les documents. Il te demande de garder la pierre en lieu sûr.",
   "Cette quête débloque : [L'arakne de Leng](/dofus/quetes/larakne-de-leng)."
  ]
 },
 "larakne-de-leng": {
  "level": "Niveau recommandé : 184",
  "prerequisites": [
   "Quête : [Gemme les joyaux](/dofus/quetes/gemme-les-joyaux)"
  ],
  "launch": "Uk'Not'Allag — Gisgoul, le village dévasté [-16,17]",
  "reward": "2 966 677 XP",
  "plan": "1 combat solo contre la tombe, puis 2 combats tactiques solo transformé en arakne ; 5 000 kamas, 1 Blague de Soufre, 1 Agathe, 1 Pyrute, 15 Mandragore (clef du caveau) ; Élixir d'Arakne (1 Grande fiole, 1 Patte d'Arakne, 1 Glande d'Arak-haï, 1 Eau potable) en cas de défaite.",
  "important": "Si tu perds un combat, il faut refaire une clef ou un Élixir d'Arakne pour retenter. Les deux combats d'arakne se gagnent avec des tactiques précises que tu peux reproduire à l'identique.",
  "steps": [
   "Demande à Uk en [-16,17] s'il a fini de lire les documents : il te demande de trouver une autre pierre sacrée, localisable grâce à un diamant détenu par un certain Lao.",
   "Va voir le capitaine Grog en [22,22] et parle-lui de Lao : Lao ne peut plus revenir en Sufokia sans risquer l'arrestation et se cache en Srambad.",
   "Rends-toi à Srambad, à la taverne en [5,2], et parle du diamant de Wilscot à Lao : il le donne contre les cendres du prince Djamal Brecht.",
   "Va voir Jean-Sol Patre à l'étage de la bibliothèque en [-24,39] et interroge-le sur les cendres : le prince a été assassiné par l'ancien roi de Bonta et ses cendres sont dans son caveau, au cimetière des torturés.",
   "Stefo Saire t'offre la recette de la clef du caveau contre 5 000 kamas : tu obtiens la recette de la clef du caveau du Prince Djamal Brecht.",
   "Achète une Blague de Soufre à Frigost en [-77,-45], puis fais fabriquer la clef par un bricoleur niveau 184 minimum : 1 Blague de Soufre, 1 Agathe, 1 Pyrute, 15 Mandragore. Si tu perds le combat suivant, il faudra fabriquer une autre clef.",
   "Rends-toi au cimetière des Torturés en [-13,39], entre dans le caveau et parle à la tombe pour la combattre en solo.",
   "La tombe invoque quatre Stèles aux coins de la salle ; stèles et tombe sont invulnérables. Pour lever l'invulnérabilité, termine ton tour au corps à corps de chaque stèle, puis de la tombe. Les stèles lancent À Tombe Ouverte (250 si tu es à leur corps à corps), Caveau (invoque 4 Stèles) et Caveau Piégé.",
   "Après le combat, passe dans la salle adjacente et clique sur le squelette : tu obtiens la recette de l'élixir d'Arakne et une potion déjà prête pour la suite. Si tu perds les combats suivants, refabrique un Élixir d'Arakne chez un alchimiste niveau 184 minimum : 1 Grande fiole, 1 Patte d'Arakne, 1 Glande d'Arak-haï, 1 Eau potable.",
   "Avant de partir, reclique sur le tas de terre pour obtenir l'Urne du Prince Djamal Brecht.",
   "Retourne à la taverne de Srambad en [5,2] et donne l'urne à Lao : il te remet le diamant et te propose de trinquer. Tu tombes dans les pommes.",
   "Parle à Dylan, qui partage ta cellule : tu as été capturé par Leng, qui apparaît et annonce ton sacrifice car tu comptais lui voler sa pierre.",
   "Utilise la potion pour te transformer en arakne et te faufiler par le petit trou de la grotte. Tu auras trois sorts : Morsure d'Arakne (mêlée ; soigne tous les PV en mangeant un œuf), Invocation d'Œuf d'Arakne (œuf de 6 PV sur une case adjacente) et Petite Course (+2 PM, état intaclable, relance de 4). Si tu perds, reviens en [-5,-15] avec 1 Élixir d'Arakne et parle à Homme de Leng.",
   "Premier combat (solo) : arakne de 13 PV, 3 PA et 2 PM face à une horde de monstres. Il faut atteindre la case bleue. Les placements sont fixes. Bébé Dardalaine (2 PM, 4 PV) : Petits Dards, jusqu'à 3 PO, retire 1 PM. Bébé Gargantûl (3 PM, 6 PV) : Petite Mastication, 3 en mêlée. Bébé Arapex (2 PM, 5 PV) : Petite Estocade, poison de 2 PV sur 3 tours en ligne.",
   "Tactique 1 : T1 avance de 2 cases à droite et invoque un œuf devant toi. T2 boost PM, 4 cases à droite. T3 2 cases en diagonale. T4 2 cases à droite. T5 1 case à droite. T6 boost PM, 4 cases vers le haut. T7 œuf derrière toi, 2 cases vers le haut. T8 et T9 2 cases en diagonale à gauche chacun. T10 boost PM et finis sur le glyphe bleu.",
   "Tactique 2 : T1 boost PM, 4 cases. T2 2 cases en diagonale et œuf au-dessus de toi. T3 2 cases en diagonale. T4 2 cases à droite (l'Arapex se rapproche). T5 boost PM, monte de 4 cases dans le coin. T6 reste en place et frappe l'Arapex en mêlée. T7 frappe l'Arapex jusqu'à sa mort, puis 2 cases en diagonale. T8 avance de 2 cases et pose un œuf à gauche. T9 mange l'œuf, puis avance d'1 case seulement (un monstre à gauche te tacle). T10 boost PM, 4 cases jusqu'à devant la case bleue. T11 1 case sur la case bleue. L'IA des monstres peut faire échouer cette tactique, notamment au tour 7 si un Gargantûl est collé à l'Arapex.",
   "Deuxième combat (solo) : mêmes sorts. Franchis la horde pour atteindre l'une des cases bleues en haut de la map. Les deux glyphes marron te rendent invulnérable tant que tu y restes. Les glyphes violets autour des monstres te tuent instantanément, sauf si tu as lancé Petite Course. Les potions invoquées créent un glyphe blanc qui ne fait que de légers dégâts. Les placements sont fixes.",
   "Tactique : T1 avance de 2 cases et pose un œuf devant toi. T2 2 cases en diagonale à gauche. T3 encore 2 cases en diagonale à gauche, sur la case d'invulnérabilité ; élimine la potion à droite si besoin. T4 élimine la potion à droite si présente, puis 2 cases en diagonale à gauche. T5 boost PM et avance de 4 cases tout droit. Ensuite, monte tranquillement : les Leng ne peuvent plus te rattraper.",
   "Après le combat, récupère la pierre sacrée d'Araknas et ramène-la à Uk en [-16,17].",
   "Cette quête débloque : [Marqué d'une pierre blanche](/dofus/quetes/marque-dune-pierre-blanche)."
  ]
 },
 "marque-dune-pierre-blanche": {
  "level": "Niveau recommandé : 185",
  "prerequisites": [
   "Quête : [L'arakne de Leng](/dofus/quetes/larakne-de-leng)"
  ],
  "launch": "Uk'Not'Allag — Gisgoul, le village dévasté [-16,17]",
  "reward": "5 954 753 XP",
  "plan": "2 combats en solo (Sylvie, Rammola) et le donjon Antre du Korriandre ; Dissolvant Phosphorescent : 1 Fleur de Korriandre, 3 Volve de Fongeur, 2 Lamelle de Mérulette, 35 Mandragore, 10 Dolomite, 2 Pépite, 1 Blague de Soufre.",
  "important": "Il faut terminer le donjon du Korriandre pour obtenir la Fleur de Korriandre, puis un alchimiste niveau 185 minimum pour fabriquer le dissolvant.",
  "steps": [
   "Demande à Uk en [-16,17] comment récupérer les pierres restantes : des miliciens ont récupéré deux pierres, et le milicien chargé de la dernière a disparu. Tu dois la retrouver ; des indices se trouvent dans la bibliothèque de Frigost.",
   "Va à la Bourgade en [-79,-42], monte à l'étage et interroge Hyppolite Tairmy sur les pierres sacrées : une pierre magique est gardée au cœur de la forêt pétrifiée, et ton collègue est passé chez l'alchimiste pour créer du dissolvant.",
   "Va voir Eric Azaraille en [-81,-44] et parle-lui du dissolvant et du milicien : celui-ci voulait dissoudre les toiles du Korriandre et est ensuite allé à la taverne du paradis frigostien. Tu obtiens la recette du dissolvant.",
   "Rends-toi en [-77,-38] et interroge Slimane : le milicien cherchait un guide, mais personne n'osait s'y rendre. Des Seugs, assassins se faisant passer pour des guides, rôdent dans la zone.",
   "Va devant l'entrée du Korriandre en [-73,-69] : une créature d'apparence sadida t'attaque (combat solo). Bykureeas retire 4 à la durée des effets du monstre et le rend invisible 2 tours ; Shumseeas t'inflige -100 PM, -4 PA, -6 PO, -250 de puissance et frappe à 350 en neutre ; Lughas inflige des dégâts de terre sur 2 tours et frappe deux fois à environ 200.",
   "Parle à Sylvie pour entrer dans le donjon du Korriandre. Bats le Korriandre dans son donjon pour obtenir une Fleur de Korriandre.",
   "Sors du donjon et fais fabriquer le Dissolvant Phosphorescent par un alchimiste niveau 185 minimum : 1 Fleur de Korriandre, 3 Volve de Fongeur, 2 Lamelle de Mérulette, 35 Mandragore, 10 Dolomite, 2 Pépite, 1 Blague de Soufre.",
   "Retourne devant l'entrée du Korriandre avec le dissolvant et demande à Sylvie de retourner au fond de l'antre. Clique sur les toiles phosphorescentes.",
   "Rammola t'attaque pour protéger la pierre : combat en solo. Sang de Kalima (4 PV eau puis 4 PV air perdus par PA utilisé pendant 1 tour) et Invocation de Dardalaine.",
   "Après le combat, récupère la pierre sacrée d'Araknas sur son socle et rapporte-la à Uk en [-16,17].",
   "Cette quête débloque : [L'essor de Qu'Tan](/dofus/quetes/lessor-de-qutan)."
  ]
 },
 "lessor-de-qutan": {
  "level": "Niveau recommandé : 186",
  "prerequisites": [
   "Marqué d'une pierre blanche"
  ],
  "launch": "Uk — Gisgoul [-16,17]",
  "reward": "2 988 174 XP",
  "plan": "1 combat de chasse au trésor (araknes à diviser, groupe conseillé), puis un mini-donjon de 3 salles contre Qu'Tan (équipe de 8 conseillée) ; clef du temple facultative à fabriquer.",
  "important": "Dans le combat d'araknes, tout doit être éliminé avant le tour 9, sinon la Saltimbank est invoquée de nouveau. Contre Qu'Tan, les monstres partagent leurs dommages : privilégie les dégâts de zone.",
  "steps": [
   "Parle à Uk de la suite des opérations : il veut récupérer le pacte, que Qu'Tan l'ait ou non.",
   "Va à la Malle aux trésors en [-25,-36] et interroge Tatine sur le temple maudit.",
   "Montre les 5 pierres à Tatine pour obtenir une copie du mode d'emploi des pierres.",
   "Demande la copie à Vigotte : le mode d'emploi est le butin d'une chasse au trésor. Tu reçois une carte d'Araknas.",
   "Utilise la table de planification pour lancer la chasse, puis rends-toi à destination : un combat démarre (groupe conseillé).",
   "Combat : l'Oeuf d'Arakne Géante est invulnérable et invoque une Saltimbank de 19 000 PV. À chaque mort, elle se divise en deux araknes aux PV réduits de moitié (9 500, puis 4 750, puis 2 375 PV ; les dernières ne se divisent plus). Quand tout est mort, l'œuf meurt à son tour. Le type d'arakne n'est pas connu avant le lancement (Saltimbank, Trégénairoptik, Néfilante ou Sirdarakne).",
   "Tue toutes les araknes avant le début du tour 9, sinon l'œuf invoque de nouveau la Saltimbank et il faut tout recommencer.",
   "Récupère le Coffre d'Araknas : il contient le Mode d'emploi (à utiliser par double-clic) et la recette de la clef du temple maudit.",
   "Facultatif : fabrique la clef (10 Tanches, 1 Viande gâtée, 10 Millets, 10 Mandragores, 10 Dolomites, 10 Bois d'orme). Sans clef, tu peux entrer, mais les compagnons d'un autre niveau de quête en ont besoin.",
   "Va à l'entrée du temple en [-10,22] et ouvre-la avec le levier (les joueurs sans la quête ne peuvent pas l'actionner : fais-le pour eux).",
   "Une Bontarienne te menace de t'empêcher de prendre le pacte. Demande à la disciple d'Arakna de te laisser entrer : elle accepte grâce aux pierres, sinon il faut la clef.",
   "Traverse le mini-donjon : première salle, puis seconde salle, avec leurs monstres (sorts de dégâts de zone, boosts, poisons, bouclier).",
   "Salle du boss : Qu'Tan est invulnérable et tous les monstres partagent les dommages. Un monstre tué est ressuscité une seule fois par Qu'Tan avec tous ses PV et +200 de puissance ; tue d'abord un diablotin pour que ce soit lui seul qui soit réinvoqué.",
   "Frappe Qu'Tan avec tes personnages à plus de 3 PO de lui, sinon ils subissent un malus de puissance. Il fait perdre des PM dès qu'il est entamé.",
   "Retire l'invulnérabilité de Qu'Tan grâce aux diablotins : avec Beurlaik, pousse-le au contact d'un personnage (état Sync 1 tour) qui se place en mêlée avec Qu'Tan, puis frappe ce personnage au corps à corps ; Beurlaik tue tout dans 3 PO s'il meurt ou après 4 tours.",
   "Avec Tain, tue le diablotin au corps à corps de Qu'Tan (le tueur doit aussi être à son contact) ; il ne peut pas être porté.",
   "Avec Tamarre, le personnage qui reçoit son buff doit être au contact de Qu'Tan, de sorte que Qu'Tan commence et finisse son tour à son contact et que lui commence son tour au contact de Qu'Tan.",
   "Une fois le combat gagné, parle à Qu'Tan pour obtenir le pacte de non-agression.",
   "Retourne voir Uk en [-16,17] et montre-lui le pacte. Il s'étonne de la présence de Bontariens dans le temple.",
   "Cette quête débloque : [L'habit ne fait pas le moine](/dofus/quetes/lhabit-ne-fait-pas-le-moine)."
  ]
 },
 "lhabit-ne-fait-pas-le-moine": {
  "level": "Niveau recommandé : 187",
  "prerequisites": [
   "Quête : [L'essor de Qu'Tan](/dofus/quetes/lessor-de-qutan)"
  ],
  "launch": "Uk'Not'Allag — Gisgoul, le village dévasté [-16,17]",
  "reward": "2 999 071 XP",
  "plan": "Enquête sans combat sur l'origine d'un livre, avec de nombreux allers-retours entre Frigost, Brâkmar, Astrub et Amakna.",
  "important": "Le pacte rapporté à Uk était un faux : toute la chaîne de PNJ finit par révéler une supercherie montée par Hanniboul Smisse.",
  "steps": [
   "Parle à Uk'Not'Allag : le pacte était un faux. Il te demande de voler le livre du bibliothécaire de Frigost et de l'apporter à Divad.",
   "Va à la Bourgade en [-79,-42] et demande à Hyppolite le livre sur la Pierre Sacrée d'Araknas, puis prends-le.",
   "Rapporte-le à Brâkmar en [-22,33] : monte au second étage, va à gauche et donne-le à Divad Dleifrepok. Il doute de son origine : il sent comme les ouvrages de la maison de Marp.",
   "Va à Astrub en [7,-19] et montre le livre à Oz. Il l'a vendu à un sram et t'envoie vers le gobelin à l'extérieur, qui l'a imprimé.",
   "Descends au rez-de-chaussée et montre le livre à Prim (Forêt Pétrifiée) : un certain Henri Tohis l'a payé pour imprimer ses manuscrits.",
   "Montre le livre à Henri Tohis en [1,-2] : il l'a fait imprimer pour le vendre aux aventuriers curieux des pierres sacrées d'Araknas.",
   "Retourne voir Uk en [-16,17] et rapporte-lui ces infos. Il pense qu'Henri ment et t'envoie interroger Lars Tord.",
   "Va voir Lars en [2,-1] et parle-lui de la copie des documents : il a vendu d'autres copies et peut rembourser Linda.",
   "Annonce-le à Linda dans la pièce opposée. Elle t'explique que Lars vit toujours ainsi et que beaucoup d'aventuriers cherchent des objets pour le collectionneur.",
   "Va voir Karine en [4,12] : le collectionneur est absent.",
   "Va sur la route de la roche en [-18,-33] : Blok doit fabriquer de faux châteaux des minipoufs pour le collectionneur.",
   "Retourne voir Linda en [2,-1] et demande à rencontrer Tati le collectionneur : il cherche l'Assimilateur Temporel depuis longtemps.",
   "Va à la Malle aux trésors en [-25,-36] et interroge Tatine sur l'Assimilateur Temporel : personne ne l'a trouvé, c'est un objet qui remonte le temps.",
   "Interroge aussi Vigotte : elle laisse échapper qu'il existe plusieurs chasses au trésor liées à celle que tu as gagnée, et te conseille Hanniboul Smisse.",
   "Va voir Hanniboul Smisse en [-1,2] et parle-lui de son accord avec la Malle aux Trésors.",
   "Smisse t'observait depuis longtemps : toute ta quête n'était qu'une supercherie pour relancer son commerce. Il ignore où est le vrai pacte.",
   "Retourne voir Uk en [-16,17] et annonce que l'Agence Touriste t'a trompé : Uk entre dans une grande colère.",
   "Cette quête débloque : [Les clefs du malheur](/dofus/quetes/les-clefs-du-malheur)."
  ]
 },
 "les-clefs-du-malheur": {
  "level": "Niveau recommandé : 188",
  "prerequisites": [
   "Quête : [L'habit ne fait pas le moine](/dofus/quetes/lhabit-ne-fait-pas-le-moine)"
  ],
  "launch": "Uk — Gisgoul, le village dévasté [-16,17]",
  "reward": "3 010 069 XP ; La Grosse Évasion",
  "plan": "Aucun combat. Lire le livre L'invasion d'Uk'Not'Allag, fabriquer une Soupe Populaire d'Astrub (Eau Potable, 7 Mandragores, 1 Viande gâtée, 5 Oignons, 5 Haricots, 5 Mesures de sel, 1 Bière d'Astrub à 40 kamas) avec un chasseur niveau 188 minimum.",
  "important": "Pour voir Fallanster, il faut avoir terminé la quête Ça sent le gaz. La soupe doit être fabriquée par un chasseur niveau 188 minimum.",
  "steps": [
   "Parle de vengeance avec Uk : Fallanster détiendrait les clefs nécessaires à sa libération.",
   "Lis le livre « L'invasion d'Uk'Not'Allag » (récompense de la quête L'histoire en mouvement).",
   "Parle à Grassimore de l'inaction des deux cités pendant l'invasion : il te conseille d'interroger Fallanster.",
   "Va à Astrub en [4,-19] et demande une audience avec Fallanster à la conseillère, qui accepte. Monte à l'étage.",
   "Parle à Fallanster des entraves d'Uk'Not'Allag : il possède une partie des clefs, cachées dans un lieu secret et protégé.",
   "Redescends et reparle à la conseillère Archie : elle ne quitte jamais son poste et se fait livrer ses repas.",
   "Va voir Tek Abir en [6,-18] et demande-lui la recette d'un plat pour Archie et une bière pour 40 kamas. Tu obtiens la recette de la Soupe Populaire d'Astrub.",
   "Fais fabriquer la soupe par un chasseur niveau 188 minimum : Eau Potable, 7 Mandragores, 1 Viande gâtée, 5 Oignons, 5 Haricots, 5 Mesures de sel et 1 Bière d'Astrub.",
   "Apporte la soupe à Archie en [4,-19] : elle la refuse, car elle la juge peu hygiénique.",
   "Donne la soupe au mercenaire Badufron en [5,-19] : Fallanster n'a révélé à personne où sont les clefs.",
   "Retourne voir Grassimore en [-16,17] et parle-lui des entraves : il propose de les briser plutôt que de les ouvrir.",
   "Va voir Hel Munster en [-5,-13] : l'idée d'un outil brisant les entraves l'intéresse, mais il refuse car cela lui coûterait trop cher.",
   "Rends-toi à la Baie de Cania en [-36,-10], embarque pour l'îlot Estitch (ticket auprès du PNJ du bateau), puis va en [-47,-69].",
   "Ouvre la grille et expose le problème des entraves à Rob Mirbelec : il refuse d'aider à libérer un démon.",
   "Retourne voir Uk en [-16,17] : il est mécontent de ne pas encore être libre.",
   "Cette quête débloque : [Chaud devant !](/dofus/quetes/chaud-devant)."
  ]
 },
 "chaud-devant": {
  "level": "Niveau recommandé : 189",
  "prerequisites": [
   "Quête : [Les clefs du malheur](/dofus/quetes/les-clefs-du-malheur)"
  ],
  "launch": "Uk — Gisgoul [-16,17]",
  "reward": "3 021 167 XP",
  "plan": "2 combats (Affreudite, puis Rafnif, ce dernier réalisable en groupe). À réunir : Masque à Zag, Corde d'Escalade, Rossignol, Rubis, Œil de Fleuro, Pince de Lucrane et Venin d'Éperfide (ou 150 000 kamas).",
  "important": "Contre Rafnif, les dommages sont fortement réduits et il ne peut pas être frappé directement : utilise l'érosion ou le boost de l'Esprit en Fusion.",
  "steps": [
   "Parle à Uk des entraves : une vieille connaissance détient la solution et l'attend dans la salle adjacente.",
   "Va dans la salle d'à côté et parle à Djaul : il te demande de pénétrer dans un lieu protégé par magie.",
   "Retourne dans la salle précédente et explique à Grassimore ce que Djaul attend de lui. Il faut un talisman absorbant le froid magique, donc la chaleur du cœur d'un volcan, à prendre dans les sous-sols des landes avec une Corde d'escalade et un Masque à Zag, plus un rubis magique pour le capturer.",
   "Va voir Sotsiah Peh devant la tour en [-22,33] : il demande des ressources (1 Rubis et 1 Œil de Fleuro) et un service.",
   "Va à l'hôtel de vente des équipements en [-28,35] et bats Affreudite, comme le veut Sotsiah.",
   "Retourne voir Sotsiah Peh devant la tour des ordres en [-22,33] avec 1 Rubis et 1 Œil de Fleuro : il enchante le rubis. Tu obtiens un Rubis Magique.",
   "Va voir Raaga en [-20,22] : le cœur du volcan se trouve en descendant par le trou de la salle.",
   "Pour descendre, il faut 1 Corde d'escalade et 1 Masque à Zag (n'importe qui les possédant peut descendre). Corde d'escalade (bricoleur niveau 1) : 30 Chanvre, 5 Fil de Soie, 1 Fil de Néfileuse. Masque à Zag (tailleur niveau 180 minimum) : 1 Caleçon Brun, 2 Volves de Fongeur, 2 Pyrutes, 20 Cuirs de Bouftou Noir, 20 Fibres de Chanvre.",
   "Parle à Rafnif et combats-le (groupe possible). Les monstres ont beaucoup de PV et Rafnif réduit tous les dommages.",
   "Après le combat, tu obtiens une Feuille de Tilleul. Parle à l'Esprit en Fusion pour absorber sa chaleur avec le Rubis Magique.",
   "Retourne voir Grassimore en [-16,17] et donne-lui le cœur du volcan. Il t'envoie demander conseil au Sacrieur Zo pour cambrioler la forge.",
   "Parle du cambriolage à Zo : il te dit d'aller voir Fouké et de lui dire « Bling bling » comme mot de passe.",
   "Va voir Fouké en [-25,37] et dis-lui le mot de passe : il te faut du matériel de cambrioleur et un rossignol.",
   "Obtiens les Outils de Cambriolage : soit chez Jacques Recel en [-22,40] pour 150 000 kamas, soit à Srambad (portail à trouver), place marchande en [7,4], chez Lako Nith, contre 1 Pince de Lucrane et 1 Venin d'Éperfide.",
   "Fabrique ou achète aussi 1 Rossignol : 3 Poils d'Arakne Malade, 2 Champignons, 3 Cuirs de Bouftou, 1 Dent Pointue, 1 Crochet rouillé.",
   "Montre tous ces outils à Djaul en [-16,17] : il raconte pourquoi il n'a pas agi lors de l'invasion d'Uk en Amakna. Remercie-le pour son histoire.",
   "Cette quête débloque : [La vengeance est un plat qui se mange froid](/dofus/quetes/la-vengeance-est-un-plat-qui-se-mange-froid)."
  ]
 },
 "la-vengeance-est-un-plat-qui-se-mange-froid": {
  "level": "Niveau recommandé : 190",
  "prerequisites": [
   "Quête : [Chaud devant !](/dofus/quetes/chaud-devant)"
  ],
  "launch": "Uk — Gisgoul [-16,17]",
  "reward": "6 064 732 XP",
  "plan": "Donjon de la mine de Sakaï (vaincre Grolloum), 3 Matériels de gobelins des glaces, 1 Fragment de pépite de Sakaï, 1 Rossignol, 1 combat en solo contre deux vigiles, et combat contre un Perkü à obtenir en suiveur.",
  "important": "Ne quitte pas le donjon de Sakaï juste après Grolloum : plonge d'abord le talisman dans les flammes. Le combat contre les vigiles se fait seul.",
  "steps": [
   "Parle à Uk : Djaul est parti mais a laissé des instructions à Grassimore. Demande-lui ce que Djaul a demandé.",
   "Le talisman doit être plongé dans les flammes froides de Sakaï ; il faut aussi voler des objets aux gobelins des glaces pour leur faire porter le chapeau.",
   "Va à Sakaï en [-52,-45] et vaincs Grolloum dans son donjon, sans quitter le donjon directement après.",
   "Plonge le talisman dans les flammes de Sakaï.",
   "Récupère 3 Matériels de gobelins des glaces en [-50,-45], [-51,-44] et [-52,-41].",
   "Procure-toi 1 Fragment de pépite de Sakaï, prévois 1 Rossignol, et ramène le tout à Djaul en [-16,17]. Montre-lui les objets.",
   "Djaul te demande de voler le marteau d'Ereziah dans son laboratoire, en faisant croire à un coup des gobelins, puis de demander à Hell Munster comment s'en servir.",
   "Après la téléportation, le Démolisseur Brâkmarien réclame un Perkü : sors et combats un Perkü pour l'obtenir en personnage suiveur.",
   "Reviens, parle au Démolisseur Brâkmarien et donne-lui l'âme de Perkü pour qu'il fasse exploser la caverne après ton travail.",
   "Entre dans l'atelier (avec 1 Rossignol) et clique sur le robot (avec 1 Fragment de pépite de Sakaï).",
   "Combat en solo contre deux vigiles. Tu obtiens une Plume de Dodox Vigile ; reparle ensuite au Dodox Vigile pour l'achever.",
   "Prends le marteau dans la salle (si le clic ne marche pas, sors puis rentre de nouveau) : le Marteau d'Ereziah arrive dans l'inventaire de quête.",
   "Rapporte-le à Hel Munster en [-5,-13] et demande-lui de t'apprendre à t'en servir : il vérifie ton niveau d'alchimie et de forgemagie, puis te juge prêt.",
   "Retourne voir Djaul en [-16,17] et montre-lui le marteau : il pense que les Bontariens accuseront Ereziah.",
   "Va dans la salle adjacente, équipe le marteau en corps à corps et parle à Uk. Frappe ses chaînes pour le libérer.",
   "Uk veut mettre Amakna à feu et à sang, mais doit d'abord faire un régime.",
   "Cette quête débloque : [Mélodie en sous-sol](/dofus/quetes/melodie-en-sous-sol)."
  ]
 },
 "melodie-en-sous-sol": {
  "level": "Niveau recommandé : 191",
  "prerequisites": [
   "Quête : [La vengeance est un plat qui se mange froid](/dofus/quetes/la-vengeance-est-un-plat-qui-se-mange-froid)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 043 666 XP",
  "plan": "Enquête sans combat dans Brâkmar autour du vol d'une relique de l'Aurore Pourpre ; 100 kamas pour une bière.",
  "important": "Prévois 100 kamas pour acheter la bière fraîche à Bruli Ounim. Les étages de la milice demandent de bien suivre les indications (porte à gauche des escaliers).",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam : une relique de l'Aurore Pourpre a été volée.",
   "Va voir Guy Hoi en [-25,39] : le molosse qui gardait la relique a été endormi.",
   "Retourne en [-25,33], monte au second étage et entre par la porte à gauche des escaliers pour parler à Aitor Ture. Pour torturer les suspects, il veut une bière fraîche.",
   "Achète la bière à Bruli Ounim à la taverne du Chabrulé en [-28,38], pour 100 kamas.",
   "Donne la bière à Aitor Ture : l'un des dresseurs d'animaux a avoué à quelqu'un comment calmer un molosse.",
   "Va voir Pascal Obistro à la taverne de la Misère en [-21,39] : un roublard l'a embauché pour séduire le dresseur.",
   "Fais ton rapport à Oto Mustam en [-25,33].",
   "Va voir Hercule Poivrot à la taverne de Djaul en [-25,37] : il enquêtera sur une éventuelle vente au marché noir.",
   "Retourne à la milice, descends au sous-sol des cuisines et va à gauche. Parle à Wayem Cihé : il a embauché des saisonniers pour remplacer les esclaves malades sur le chantier proche de la relique.",
   "Va voir Kro Burk à la taverne du Bworkball en [-23,34] : les esclaves ont bu avec des étrangers avant de tomber malades.",
   "Va voir Charlotte Esdakeuille à l'Hôtel des métiers en [-24,38] : elle te donne les noms des trois remplaçants.",
   "Retourne voir Hercule Poivrot en [-25,37] : aucune relique volée n'est passée par le marché noir.",
   "Fais un rapport à Oto Mustam en [-25,33] : il te demande de trouver le chef de chantier pour le torturer.",
   "Règle d'abord le problème entre Oto et Bruli Ounim à la taverne du Chabrulé en [-28,38].",
   "Va chercher Wayem Cihé devant sa maison en [-29,37], puis retourne à la milice en [-25,33] parler à Oto Mustam du problème de Bruli.",
   "Rejoins Aitor Ture au second étage : il t'apprend ce que Wayem a avoué sous la torture. Parmi les trois remplaçants, tu as déjà entendu parler des trois.",
   "Va voir Rekojel en [-29,36], qui aurait un lien de parenté avec l'ecaflip : donne le signalement de l'Ecaflip et demande s'ils sont parents. Il n'y a pas de lien, mais il t'oriente vers Kazzy Duno.",
   "Va voir Kazzy Duno en [-29,35] et pose-lui des questions sur l'Ecaflip : celui-ci a une grosse dette envers lui, et Kazzy a envoyé des hommes la lui rappeler.",
   "Rejoins les hommes de Kazzy Duno en [-23,36] : ils ont vu l'Ecaflip avec un Roublard et une Feca, qui ne sont sortis du chantier que tard dans la nuit.",
   "Fais ton rapport à Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Un monde en pets](/dofus/quetes/un-monde-en-pets)."
  ]
 },
 "un-monde-en-pets": {
  "level": "Niveau recommandé : 192",
  "prerequisites": [
   "Quête : [Mélodie en sous-sol](/dofus/quetes/melodie-en-sous-sol)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 043 665 XP",
  "plan": "2 combats réalisables en groupe : un contre Profaigri et ses rats dans les égouts, un contre des disciples de Trukipu sur Moon. Filature jusqu'à Moon via Astrub, le lac de Cania et Madrestam.",
  "important": "Pour ne faire le combat de Moon qu'une fois en multicompte, valide l'objectif avec le dialogue « Attendre les hypothétiques renforts », puis lance le combat avec un seul personnage.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam : les agents d'entretien des égouts sont agressés et la puanteur s'installe.",
   "Descends dans les égouts par l'entrée en [-25,34] et parle à Profaigri, qui s'enfuit avec ses acolytes.",
   "Poursuis les rats jusqu'en [-23,34], puis en [-23,35], puis en [-23,36] ; parle à Profaigri et choisis « Se défendre ».",
   "Combat contre le groupe de rats (groupe possible). Tu obtiens Skav en personnage suiveur.",
   "Conduis Skav en prison en [-25,33] (troisième étage).",
   "Redescends au second étage, passe la porte à gauche des escaliers et parle à Aitor Ture : il te conseille de consulter un herboriste sur la plante puante prise aux rats.",
   "Va à Astrub en [0,-19] et parle à Erty Trapchet : ta plante a poussé en serre.",
   "Retourne voir Aitor Ture en [-25,33] : il a trouvé le prochain lieu de rendez-vous des rats, mais ils l'ont sans doute changé.",
   "Sur la même map, parle à Jamal Vin, espion de Brâkmar : les rats font des transactions avec des étrangers.",
   "Va en [-25,32] et parle à Amédée Jexion pour le prendre en filature quand il sort de la cité.",
   "Tu es téléporté au Lac de Cania devant un laboratoire. Clique sur le rocher dans le coin en haut à droite de la map, puis utilise la pierre ramassée pour entrer dans le laboratoire.",
   "Dans le laboratoire, clique sur le sac de graines.",
   "Rapporte le sac de graines de Trukipu à Verumacha, au port de Madrestam en [8,-4] : il pense à de la marchandise de contrebande.",
   "Va voir Squale Lerouge en [9,-4] : d'autres personnes ont essayé de se débarrasser de sacs semblables.",
   "Parle à Oumou Skaille, qui vient d'apparaître : elle te propose de t'associer à elle.",
   "Rejoins Oumou Skaille en [11,2] pour découvrir le lieu de l'échange des contrebandiers.",
   "Vous êtes téléportés sur Moon en [30,5] : reparle-lui. Pour trouver les traces des marins, va en [29,8] et clique sur la pastèque.",
   "Huguette Rhon apparaît pour te sermonner d'avoir mangé son fruit. Passe par où elle est venue en cliquant sur la sorte de totem en bois.",
   "Parle au chef Adagra Fiste : la divinité Trukipu veut étendre son influence hors de Moon.",
   "Oumou Skaille apparaît : parle-lui et choisis « Défendre votre peau contre des disciples enragés ». Combat contre plusieurs monstres (groupe possible).",
   "Après le combat, reparle à Adagra Fiste, qui proteste, puis à Oumou Skaille sur la même map : elle agissait pour le Méryde de la zizanie.",
   "Fais ton rapport à Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Mieux vaut guérir que mourir](/dofus/quetes/mieux-vaut-guerir-que-mourir)."
  ]
 },
 "mieux-vaut-guerir-que-mourir": {
  "level": "Niveau recommandé : 193",
  "prerequisites": [
   "Quête : [Un monde en pets](/dofus/quetes/un-monde-en-pets)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 043 665 XP",
  "plan": "1 combat contre des Krobes altérés (groupe possible). À rapporter : 5 Œils de Verminocule, 5 Antennes de Bacterrib, 3 Perce-Neige, 3 Écumes de mer et 1 Sel de Baleine.",
  "important": "Dans le combat, les monstres sont invulnérables : chacun doit subir trois fois de suite une condition précise, et la Malamibe doit mourir avant son 3e tour de jeu sinon elle élimine toute l'équipe.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam : des miliciens sont tombés malades au roc des salbatroces.",
   "Va voir la scientifique Ninae Charpe en [-84,-60] et explique le début d'épidémie en donnant les notes et les échantillons.",
   "Rapporte-lui 5 Œils de Verminocule et 5 Antennes de Bacterrib, puis choisis « Donner les prélèvements de Krobes ».",
   "Prévois 3 Perce-Neige et 3 Écumes de mer, puis rends visite à deux personnes.",
   "Va voir Benn Zin en [1,31], explique-lui le problème de Ninae Charpe et donne-lui 3 Perce-Neige.",
   "Va voir Roukerol de Nerouz en [7,25], demande-lui un de ses oscillateurs et donne-lui 3 Écumes de mer pour réparer ses appareils : il t'en prête un.",
   "Ramène la potion et l'oscillateur à Ninae Charpe en [-84,-60].",
   "Trouve les Krobes altérés par le feu noir en [-82,-59]. Parle à l'un d'eux et attaque-les pour prélever des cellules souches (groupe possible).",
   "Combat : une Malamibe est invoquée et absorbe tous les dégâts subis par les monstres ; elle réduit les dommages reçus de 50 %. Tue-la avant son 3e tour de jeu, sinon elle élimine toute l'équipe.",
   "Les monstres sont invulnérables : il faut une même action pendant 3 tours consécutifs pour chacun. Bacterrib : aucun adversaire à 5 PO ou moins pendant 3 tours au début de son tour.",
   "Pataugerme : le frapper dans les 4 éléments (terre, feu, eau, air) à chaque tour pendant 3 tours consécutifs.",
   "Virustine : ne pas lui retirer de PM ni la déplacer pendant 3 tours consécutifs (téléportation, porter/jeter, poussée, etc., y compris par ses alliés). Elle perd 1 PM par dommage de poussée subi : bloquée contre un mur, elle tombe à 0 PM. Si elle est déplacée ou subit un retrait de PM, elle récupère tous ses PM perdus.",
   "Stratégie : traite d'abord les Virustines et les Bacterribs (Virustines à 0 PM par poussée, Bacterribs gardées à distance), puis les Pataugermes ; si possible, applique tout dès le tour 1 pour finir au tour 3.",
   "Après le combat, retourne voir Ninae Charpe et donne-lui les cellules souches, puis 1 Sel de Baleine.",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Le crépuscule des morts-vivants](/dofus/quetes/le-crepuscule-des-morts-vivants)."
  ]
 },
 "le-crepuscule-des-morts-vivants": {
  "level": "Niveau recommandé : 194",
  "prerequisites": [
   "Quête : [Mieux vaut guérir que mourir](/dofus/quetes/mieux-vaut-guerir-que-mourir)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 078 177 XP",
  "plan": "2 combats réalisables en groupe : 7 chafers (6 monstres de 4 700 à 6 000 PV et 1 monstre de 13 000 PV), puis un combat à 4 vagues contre l'Individu Encapuchonné.",
  "important": "Dans le combat à vagues, l'Individu Encapuchonné est invulnérable : il suffit d'éliminer tous les monstres de chaque vague pour que le combat se termine.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam.",
   "Va voir le Garde du Haras en [-18,39] pour discuter de la situation au cimetière.",
   "Va en [-17,35], puis en [-11,35], puis en [-10,34] et clique sur l'entrée du bâtiment en ruine.",
   "Parle à Janal Vin et choisis d'affronter les Chafers pour le délivrer. Combat contre 7 chafers (groupe possible). Astuce multicompte : valide l'objectif avec « Partir chercher des renforts », puis lance le combat avec un seul personnage.",
   "Après le combat, reparle à Janal Vin.",
   "Va en [-10,38], puis en [-12,38], puis en [-12,41]. Parle à l'Individu Encapuchonné et choisis « Se défendre ».",
   "Combat à vagues (groupe possible). Astuce multicompte : valide l'objectif avec « Hurler en espérant une aide providentielle », puis lance le combat avec un seul personnage.",
   "Vague 1 : l'Individu Encapuchonné et 6 monstres. Vague 2 (dans 2 tours) : 5 monstres. Vague 3 (dans 3 tours) : 4 monstres. Vague 4 (dans 3 tours) : 3 monstres.",
   "L'Individu Encapuchonné est invulnérable pendant tout le combat : élimine tous les monstres de chaque vague pour terminer le combat sans le frapper.",
   "Après le combat, reparle à l'Individu Encapuchonné.",
   "Va à la bibliothèque de Brâkmar en [-24,39] et clique sur le livre ouvert posé sur la table, à droite du tapis central.",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Le faux-cul](/dofus/quetes/le-faux-cul)."
  ]
 },
 "le-faux-cul": {
  "level": "Niveau recommandé : 195",
  "prerequisites": [
   "Quête : [Le crépuscule des morts-vivants](/dofus/quetes/le-crepuscule-des-morts-vivants)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 089 888 XP",
  "plan": "1 combat en solo contre Lacanne Asilla (95 % de résistances), 5 000 kamas, et un Breuvage d'Erazal à fabriquer (5 Trèfles à 5 Feuilles, 1 Bière Atlomond, 1 Mâchoire du Chafer Draugr).",
  "important": "Pour entrer dans la Cathédrale de Triste Âme, il faut avoir fait la quête Faire le mort. Le combat contre Lacanne Asilla se fait seul : il faut se faire frapper par Lacame Arilla pour réduire ses résistances.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam.",
   "Va voir Bowisse en [5,1] et parle-lui des problèmes du cimetière.",
   "Va voir Artok en [-29,33] (atelier des cordonniers de Brâkmar) et propose-lui 5 000 kamas.",
   "Va voir Aldir Atolmond en [-27,33], à la Taverne Atolmond de Brâkmar.",
   "Toujours dans la taverne en [-27,33], parle à Nestor Sionair.",
   "Va à la bibliothèque de Brâkmar en [-24,39] et parle à Jean-Sol Patre.",
   "Rends-toi dans les Landes de Sidimote en [-20,22], descends dans la caverne et parle à Raaga au fond.",
   "Va voir le Chasseur de goules en [-16,33] et interroge-le sur le passage d'Helster Dienicht.",
   "Va en [-14,35], entre dans la crypte et clique sur le crâne au fond de la salle.",
   "Combat contre Lacanne Asilla (95 % de résistances partout). Pour lui retirer 80 % de ses résistances : laisse Lacame Arilla te frapper, puis frappe-le une seule fois pour gagner l'état Imbibé de Sang (3 tours).",
   "Ensuite, ne le frappe plus et ne te fais plus frapper pendant 2 tours (éloigne-toi). Après les 3 tours, tu gagnes l'état Gorgé de Sang.",
   "Après le combat, reparle-lui.",
   "Va à la Cathédrale de Triste Âme en [-14,37] (accès après la quête Faire le mort).",
   "Transforme-toi en chafer avec le Breuvage d'Erazal (fabriqué par un alchimiste : 5 Trèfles à 5 Feuilles, 1 Bière Atlomond, 1 Mâchoire du Chafer Draugr).",
   "Passe la porte au fond de la pièce et lis le manuscrit posé au centre en cliquant dessus.",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Cryptomane](/dofus/quetes/cryptomane)."
  ]
 },
 "cryptomane": {
  "level": "Niveau recommandé : 196",
  "prerequisites": [
   "Quête : [Le faux-cul](/dofus/quetes/le-faux-cul)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 101 701 XP",
  "plan": "1 combat (4 joueurs maximum) contre des monstres ressuscitants, 2 000 kamas, 4 Artefacts Pandawushu (Roc, Eau, Feu, Vent) et 4 amis pour l'émote « Brandir son arme » (il faut être 5).",
  "important": "Dans le combat, chaque monstre tué est aussitôt ressuscité : il suffit d'éliminer chacun des 4 monstres au moins une fois. Le combat accepte 4 joueurs maximum.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam.",
   "Va voir Bowisse en [5,1] : raconte les découvertes faites depuis ta dernière visite et demande le déchiffrage du document codé.",
   "Va voir Aylettawa Lepay à Pandala en [21,-28]. Prévois 1 Artefact Pandawushu Vent, 1 Eau, 1 Feu et 1 Roc.",
   "Va au temple Huppermage en [38,-20] et donne les artefacts à Maha Shoja : explique que la déesse Pandawa t'a guidé jusqu'ici avec ces artefacts.",
   "Va dans les Lacs Enchantés en [-18,-5] et plonge la boule d'Eugaicha Ementaire en cliquant sur les herbes d'eau.",
   "Va en [-24,-26] (entrée de la grotte en [-22,-27]) et jette la boule en te plaçant sur la case marquée en vert.",
   "Pars ensuite à gauche, prends la tyrolienne et clique de nouveau sur la case marquée en vert.",
   "Va à la pyramide de Saharach (zone du donjon : il faut battre Tabasma ou se faire téléporter) et clique sur une flamme.",
   "Achète une bouteille de Bojawa à Camelotawa le Marchand en [20,-28] pour 2 000 kamas.",
   "Va sur l'île de Grobe en [35,-43] et clique sur le rocher pour disperser les cendres.",
   "Bois le Bojawa (objet de quête) et parle à Vouzettawa Lepay qui vient d'apparaître.",
   "Retourne voir Aylettawa Lepay en [21,-28], puis Bowisse en [5,1] pour lui montrer le jus sacré.",
   "Passe la porte et descends dans sa cave pour cueillir une fleur de Sutol, puis clique sur la fleur dans l'inventaire pour faire le mélange.",
   "Va au Village des Bworks en [-6,5], entre dans la mine et traverse les salles avec l'émote « Brandir son arme » (il faut être 5).",
   "Bois le jus de céréales altéré, puis clique sur le totem de Maimane au milieu de la pièce.",
   "Parle à Lézoh Surlapo, qui vient d'apparaître, et choisis « Se défendre ». Combat à 4 joueurs maximum.",
   "Combat : chaque monstre tué est instantanément ressuscité par le suivant à jouer. Il suffit d'éliminer au moins une fois chacun des 4 monstres pour terminer.",
   "Clique de nouveau sur le totem de Maimane.",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Sueurs froides](/dofus/quetes/sueurs-froides)."
  ]
 },
 "sueurs-froides": {
  "level": "Niveau recommandé : 197",
  "prerequisites": [
   "Quête : [Cryptomane](/dofus/quetes/cryptomane)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "6 227 238 XP",
  "plan": "Quête de dialogues à Frigost, avec le donjon Forgefroide de Missiz Frizz à terminer.",
  "important": "Il faut terminer le donjon de Missiz Frizz avant de pouvoir l'interroger sur les motivations d'Erazal.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam.",
   "Va voir Firmin Tassion en [-81,-41] (taverne de Lisa Kaya à Frigost).",
   "Va voir un agent de la compagnie Asfog et Fils en [-68,-34] et discute du transport d'Erazal.",
   "Parle à Karla Shnikoff en [-65,-76] (près du zaap de Frigost 3) du passage d'Erazal.",
   "Parle à Noo devant le donjon de Missiz Frizz en [-71,-88] du passage d'Erazal.",
   "Fais le donjon de Missiz Frizz. Une fois vaincue, parle-lui des motivations d'Erazal (« En savoir plus au sujet d'Erazal »).",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Sur la route d'Erazal](/dofus/quetes/sur-la-route-derazal)."
  ]
 },
 "sur-la-route-derazal": {
  "level": "Niveau recommandé : 198",
  "prerequisites": [
   "Quête : [Sueurs froides](/dofus/quetes/sueurs-froides)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 125 641 XP",
  "plan": "Aller à Srambad ; 500 kamas ; 1 combat contre un Terristocrate et un Machassin (groupe possible, victoire non nécessaire).",
  "important": "Il n'est pas nécessaire de gagner le combat contre le Terristocrate et le Machassin. Si tu n'as pas fait les quêtes de la zone de Srambad, l'information coûte 3 000 kamas au lieu de 500.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam.",
   "Va à Srambad et parle aux PNJ en [2,2] (le PNJ varie selon les personnages).",
   "Va voir Sévérient le Bourreau en [5,2] (taverne du Bourreau) et renseigne-toi sur l'archevêque Erazal.",
   "Va parler à Didier Cashs en [7,3] et demande-lui s'il a vu passer les disciples d'Erazal.",
   "Va voir Fenmorte en [8,4] et donne-lui 500 kamas (3 000 kamas si tu n'as pas fait les quêtes de la zone de Srambad).",
   "Va voir Mama Phia en [5,0].",
   "En quittant la map, un Terristocrate et un Machassin t'agressent. Il n'est pas nécessaire de gagner le combat (groupe possible).",
   "Après le combat, retourne voir Mama Phia en [5,0].",
   "Va aux catacombes de Srambad en [4,8] en descendant par la bouche d'égout.",
   "Clique sur la caisse de bombes pour ouvrir un passage, puis parle à Euph le Nécromant.",
   "Va en [6,6] et parle à Nicole Ombine.",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Lettre à Ilyz](/dofus/quetes/lettre-a-ilyz)."
  ]
 },
 "lettre-a-ilyz": {
  "level": "Niveau recommandé : 199",
  "prerequisites": [
   "Quête : [Sur la route d'Erazal](/dofus/quetes/sur-la-route-derazal)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "6 275 535 XP",
  "plan": "Quête de déplacements incluant le donjon Belvédère d'Ilyzaelle à terminer.",
  "important": "Il faut vaincre le boss du donjon Belvédère d'Ilyzaelle en [-73,-76] puis parler à Ilyzaelle à la fin.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam.",
   "Va voir Nikos Monote en [-36,-10] et achète un ticket pour l'îlot Estitch, puis rends-toi-y (« Demander un aller pour l'îlot Estitch »).",
   "Va voir Rob Mirbelec en [-47,-69] : clique sur la feuille à gauche pour ouvrir le passage.",
   "Retourne voir Oto Mustam en [-25,33].",
   "Va à la tour des ordres en [-22,33], monte tout en haut et parle à Brumaire.",
   "Fais le donjon Belvédère d'Ilyzaelle en [-73,-76] et vaincs le boss.",
   "À la fin du donjon, parle à Ilyzaelle et explique la mission confiée par Brumaire.",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [La danse macabre](/dofus/quetes/la-danse-macabre)."
  ]
 },
 "la-danse-macabre": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Lettre à Ilyz](/dofus/quetes/lettre-a-ilyz)"
  ],
  "launch": "Oto Mustam — Brâkmar, La Cuirasse [-25,33]",
  "reward": "3 150 000 XP ; Étendard Brâkmarien (Attitude)",
  "plan": "Aller à Srambad ; vaincre 10 monstres des Hauts Ténébreux ; 11 000 kamas ; 1 combat contre l'Archevêque Erazal (groupe de 8 conseillé, compagnons possibles).",
  "important": "Contre Erazal, tous les personnages doivent avoir l'état Béni quand il joue (placement en ligne), et tous les ennemis partagent leurs dommages : il faut les éliminer à peu près en même temps.",
  "steps": [
   "Dans la milice de Brâkmar en [-25,33], parle à Oto Mustam, puis pars pour Srambad.",
   "Parle à Vilppu Rhin juste à l'entrée de Srambad.",
   "Va voir Euph le Nécromant en [4,8] (dans les catacombes).",
   "Tue 10 monstres des Hauts Ténébreux (drop à 100 %) pour obtenir des Bourses de la Cour Sombre, puis rapporte-les à Euph en [4,8].",
   "Va au marché de Srambad : parle à Ellie Ksire en [8,4] (donne-lui 10 000 kamas) et à Fenmorte en [8,4] pour prendre le foulard à 1 000 kamas.",
   "Retourne dans les catacombes devant l'entrée d'Euph en [4,8] et clique sur les 3 bittes d'amarrage, puis reparle à Euph.",
   "Parle au crâne Séville, puis passe par le passage qui vient de s'ouvrir.",
   "Parle à Jimmy Mondis et passe dans la salle suivante (actionne le levier). Si tu perds le combat final, seule cette première salle sera remplie de pièges : une case avec un petit rond t'expulse de la dimension.",
   "Parle à Henri Guano, puis passe dans la salle suivante (actionne le levier).",
   "Parle au Djaulien Rageux, puis clique sur la croix dans le trou pour ouvrir le passage.",
   "Parle à l'Archevêque Erazal et combats-le (« Mettre un terme à ces bavardages et attaquer l'archevêque… »). Groupe possible ; un groupe de 8 est préférable, avec des compagnons si besoin (4 joueurs + 4 compagnons est faisable avec une bonne maîtrise).",
   "Protections d'Erazal : il est invulnérable, ne peut être ni poussé, ni attiré, ni porté par un Pandawa, mais peut être téléporté, échangé de place et passer par les portails Éliotrope. Tous les ennemis partagent leurs dommages : il faut les éliminer à peu près en même temps (le frapper blesse quand même les autres).",
   "OS d'Erazal : à partir du tour 2, à chaque début de tour il élimine les personnages sans l'état Béni. En finissant son tour, un personnage applique Béni aux alliés en ligne à 4 PO ou moins : place tout le monde en ligne (un Dofus des Veilleurs peut aider à soigner).",
   "Retirer l'invulnérabilité : un premier personnage finit son tour à 4 PO ou moins d'Erazal (état Exalté), un second fait de même (état Mélancolique). Si Erazal est Mélancolique au début de son tour, il perd l'invulnérabilité pendant 1 tour.",
   "Chaque tour, Pénitence place l'état Pénitent sur un personnage pendant 1 tour : les sorts d'Erazal et des monstres sont alors plus puissants sur lui, protège-le en priorité.",
   "Stratégie : bloque Erazal en l'entourant de personnages, en gardant les monstres à distance (retrait de PO et de PM, repousse). Il fuit mais avance pour utiliser Vol dans les plumes en mêlée : tiens-toi à 8 PO de lui (il a 7 PM), ou rapproche-le par échange de place (Déambulation de l'Enutrof, Méprise du Sram, Transposition du Sacrieur) ou par un portail Éliotrope.",
   "Reste à moins de 5 PO d'Erazal pour éviter Brûlures Obscures (gros dégâts feu et poison à tous ceux à plus de 4 PO, dès le tour 2, puis tous les 3 tours).",
   "Monstres : Cognebouclier est ignorable (dangereux seulement en mêlée) ; Déchiqueteur est le plus dangereux (sort Compassion jusqu'à 14 PO : retire-lui de la PO) ; Cendrenoire pose des poisons et retire de la PO en zone (PO modifiable, jusqu'à 12) ; Oculouche tape à distance, retire des statistiques, soigne et booste (priorité moindre).",
   "Un monstre tué est ressuscité une seule fois avec tous ses PV par Erazal (Rappel à la non-vie). Si Erazal meurt, le monstre ressuscité est éliminé aussi. Sans blocage possible, élimine tous les monstres avant de retirer l'invulnérabilité d'Erazal ; le monstre ressuscité devra alors être tué une seconde fois.",
   "Après le combat, reparle à Erazal et prends les documents sur la table.",
   "Retourne voir Oto Mustam en [-25,33] pour terminer la quête.",
   "Cette quête débloque : [Apprentissage : Héros de l'Apocalypse](/dofus/quetes/apprentissage-heros-de-lapocalypse) · [Apprentissage : Maître des Ombres](/dofus/quetes/apprentissage-maitre-des-ombres) · [Apprentissage : Gardien des Tortures](/dofus/quetes/apprentissage-gardien-des-tortures)."
  ]
 },
 "apprentissage-disciple-de-djaul": {
  "level": "Niveau recommandé : 60",
  "prerequisites": [
   "Quête : [Le testament du papa](/dofus/quetes/le-testament-du-papa)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Kaffra Kyper (Ordre du Cœur Saignant) — Brâkmar, La Marmite [-22,33], premier étage à droite de la tour des ordres",
  "reward": "Ornement",
  "plan": "Un cœur à arracher à Lache Welesa, puis une inspection du palais de Bonta : deux entretiens à mener, aucun objet à préparer.",
  "important": "Rejoindre l'ordre se fait en deux temps : il faut revenir voir Kaffra Kyper avec le cœur pour qu'il t'accepte. La quête suivante demande 40 quêtes d'alignement Brâkmarien.",
  "steps": [
   "Monte au premier étage de la tour des ordres, salle de droite, et parle à Kaffra Kyper pour rejoindre l'Ordre du Cœur Saignant.",
   "Va en [-23,34] trouver Lache Welesa et fais-le taire en lui arrachant le cœur : tu obtiens le Cœur de Lache Welesa.",
   "Retourne voir Kaffra Kyper en [-22,33], redemande à rejoindre l'ordre, puis remets-lui le cœur.",
   "Kaffra te charge d'inspecter les défenses du palais de Bonta : rends-toi en [-36,-60] et entre dans le palais.",
   "Interroge un Garde du Palais du hall d'entrée sur leur nombre : ils sont peu nombreux mais très bien équipés et entraînés.",
   "Traverse la première salle jusqu'à la salle du trône.",
   "Parle de la sécurité du roi avec Jed Reivrepel : les Huppermages assurent sa protection.",
   "Retourne en [-22,33] et fais ton rapport à Kaffra Kyper.",
   "Cette quête débloque : [Apprentissage : Surineur](/dofus/quetes/apprentissage-surineur)."
  ]
 },
 "apprentissage-surineur": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Quête : [Mulanthropie](/dofus/quetes/mulanthropie)",
   "Quête : [Apprentissage : Disciple de Djaul](/dofus/quetes/apprentissage-disciple-de-djaul)"
  ],
  "launch": "Kaffra Kyper — Brâkmar, La Marmite [-22,33], premier étage à droite de la tour des ordres",
  "reward": "Ornement ; 1 228 500 XP",
  "plan": "Trois premières salles du donjon Tanière du Meulou, 5 Poisons cinglants à fabriquer ou acheter, 20 Graines de scorbute à ramener.",
  "important": "Prépare 5 Poisons cinglants (alchimiste niveau 100 ou achat) et 20 Graines de scorbute avant de finir. La quête suivante demande 60 quêtes d'alignement Brâkmarien.",
  "steps": [
   "Parle à Kaffra Kyper en [-22,33] pour devenir Surineur : il veut réapprovisionner Brâkmar en vivres et t'envoie convaincre Raymond Santho, commerçant d'Astrub.",
   "Va voir Raymond Santho en [5,-21] et demande-lui de collaborer avec Brâkmar. Donne-lui 1000 kamas et ton aide : il veut que tu empoisonnes le puits de son concurrent Mawy Ingalsse.",
   "Pour cela, il faut la complicité d'Emia Elliesol, qui exige de récupérer le butin laissé dans la 3e salle du donjon des Canidés.",
   "Rends-toi au donjon Tanière du Meulou en [-23,0] et passe les 3 premières salles. Dans la 3e, clique sur le petit coffre pour obtenir le Butin de Capri Zoniaire.",
   "Fabrique (alchimiste niveau 100) ou achète 5 Poisons cinglants. Recette d'un poison : 1 Bocal, 8 Edelweiss, 4 Feuilles de Fourbasse.",
   "Va au puits des champs d'Astrub en [7,-24] et clique sur le seau à côté pour y verser le poison.",
   "Entre dans l'étable et parle à Emia Elliesol de la proposition de Raymond Santho. Donne-lui le Butin de Capri Zoniaire pour détourner les soupçons de Santho.",
   "Retourne voir Raymond Santho en [5,-21] : il accepte de collaborer avec Brâkmar.",
   "Reviens voir Kaffra Kyper en [-22,33] et annonce-lui la réussite : il réclame 20 Graines de scorbute.",
   "Ramène 20 Graines de scorbute (achat en HDV ou drop sur les monstres du même nom, environ 30 à 34 % de base, dans les landes de Sidimote).",
   "Remets les 20 graines à Kaffra Kyper : il te nomme Surineur.",
   "Cette quête débloque : [Apprentissage : Chevalier du Désespoir](/dofus/quetes/apprentissage-chevalier-du-desespoir)."
  ]
 },
 "apprentissage-chevalier-du-desespoir": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [Le trésor de La Descemer](/dofus/quetes/le-tresor-de-la-descemer)",
   "Quête : [Apprentissage : Surineur](/dofus/quetes/apprentissage-surineur)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Kaffra Kyper — Brâkmar, La Marmite [-22,33], premier étage à droite de la tour des ordres",
  "reward": "Ornement et Titre ; 5 174 164 XP",
  "plan": "1 Pain Trépide par personnage, un mini-donjon de 3 combats (mine en [-1,-4]) à faire en groupe de quelques joueurs, difficile seul.",
  "important": "Chaque participant doit avoir son Pain Trépide pour entrer dans le mini-donjon. Seul le personnage ayant la quête peut ouvrir la grille d'accès.",
  "steps": [
   "Parle à Kaffra Kyper en [-22,33] pour devenir Chevalier du Désespoir : tu dois récupérer des statuettes dans une vieille mine abandonnée.",
   "Prépare 1 Pain Trépide par personnage venant avec toi. Recette (paysan niveau 140 ou plus) : 6 Malt, 12 Chanvre, 1 Huile de Sésame, 2 Edelweiss, 1 Pandapiler (acheté à Hintikou en [20,-29]), 1 Levure de Boulanger, 1 Viande Sanguinolente, 8 Pommes de Terre.",
   "Rends-toi en [-1,-4] avec quelques compagnons ayant eux aussi un Pain Trépide.",
   "Entre dans la mine à côté du temple Enutrof et place le personnage qui a la quête sur la dalle pour ouvrir la grille.",
   "Parle à Nibor Dépitré et donne-lui un Pain Trépide pour accéder au mini-donjon.",
   "Premier combat (possible à plusieurs) : les ennemis boostent leurs dommages, réduisent les dommages reçus, retirent des PA/PM et renvoient certains sorts.",
   "Deuxième combat (possible à plusieurs) : ennemis qui se boostent en dommages et frappent fort (environ 250 à 300).",
   "Actionne le levier pour ouvrir la salle du boss derrière le chariot.",
   "Combat du boss (possible à plusieurs) : il frappe jusqu'à 340, se boost en dommages et retire 2 PA en zone. Une fois vaincu, tu obtiens la clef du coffre.",
   "Ouvre le coffre pour récupérer la Poudre d'ongles incarnés.",
   "Retourne voir Kaffra Kyper en [-22,33] : il te nomme Chevalier du Désespoir malgré l'information erronée de son confrère.",
   "Cette quête débloque : [Apprentissage : Champion du Chaos](/dofus/quetes/apprentissage-champion-du-chaos)."
  ]
 },
 "apprentissage-champion-du-chaos": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Le roi Estitch](/dofus/quetes/le-roi-estitch)",
   "Quête : [Apprentissage : Chevalier du Désespoir](/dofus/quetes/apprentissage-chevalier-du-desespoir)"
  ],
  "launch": "Kaffra Kyper — Brâkmar, La Marmite [-22,33], premier étage à droite de la tour des ordres",
  "reward": "5 849 726 XP",
  "plan": "1 combat en solo, 2 Sang du Kido à obtenir, une Weischelcreme Torte à fabriquer (paysan niveau 180), le donjon du Temple du Grand Ougah à vaincre en groupe d'au moins 4.",
  "important": "Le gâteau fond une heure après sa fabrication : fabrique-le seulement quand tu peux le rapporter à Kaffra Kyper. Il faut au moins 4 joueurs pour franchir l'une des salles du donjon de l'Ougah.",
  "steps": [
   "Parle à Kaffra Kyper en [-22,33] pour devenir Champion du Chaos : des Bontariens rôdent pour voler la statuette de Sumens, protège-la.",
   "Depuis la map, va vers le haut et parle à la Statuette de Sumens cachée derrière un pilier en haut de la map.",
   "Combat en solo contre l'assassin bontarien : il frappe au corps à corps en terre (250) et en air (350), retire des PM, devient invisible et retire des PA/PO, et fait passer le tour des personnages proches avec Pleurnichage.",
   "Retourne voir Kaffra Kyper avec le badge d'assassin : il te donne 3000 kamas et veut un gâteau original pour sa mère.",
   "Va à l'atelier des paysans d'Amakna en [3,0] et parle à Kelog Korflex pour obtenir la recette de la Weischelcreme Torte.",
   "Récupère 2 Sang du Kido (drop de base 100 % sur les Kidos des Plaines herbeuses, uniquement quand l'étape est en cours).",
   "Fabrique la Weischelcreme Torte avec un paysan niveau 180 ou plus : 14 Millet, 1 Huile de Noix, 14 Mandragore, 2 Sang du Kido, 5 Bouts de Blop Griotte, 3 Cerises, 4 Gelées à la Fraise.",
   "Rapporte le gâteau et la recette à Kaffra Kyper en [-22,33] dans l'heure qui suit : il demande ensuite un cadeau chic.",
   "Va voir Milone Corichel en [-29,34] et réponds en hochant la tête : il veut des éclats de roche lunaire de la caverne des Fungus.",
   "Rends-toi en [-9,29] et vaincs l'Ougah dans le donjon du Temple du Grand Ougah.",
   "Avant de sortir du donjon, clique sur la roche à gauche de la statue de l'Ougah pour obtenir un Éclat de Roche lunaire.",
   "Donne l'éclat à Milone Corichel en [-29,34] : il fabrique le cadeau.",
   "Remets le cadeau à Kaffra Kyper en [-22,33] : tu deviens Champion du Chaos.",
   "Cette quête débloque : [Apprentissage : Héros de l'Apocalypse](/dofus/quetes/apprentissage-heros-de-lapocalypse)."
  ]
 },
 "apprentissage-heros-de-lapocalypse": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Apprentissage : Champion du Chaos](/dofus/quetes/apprentissage-champion-du-chaos)",
   "Quête : [La danse macabre](/dofus/quetes/la-danse-macabre)"
  ],
  "launch": "Kaffra Kyper — Brâkmar, La Marmite [-22,33], premier étage à droite de la tour des ordres",
  "reward": "6 300 000 XP",
  "plan": "Assécher trois puits de pouvoir : donjon Aquadôme de Merkator, 4 combats en solo, 1 combat de groupe (jusqu'à 8), un membre de chaque ordre pour ouvrir les grilles, 1 Accélérateur de propulsion.",
  "important": "Il faut un personnage de chaque ordre (Bontarien ou Brâkmarien) ayant atteint cette étape ou terminé la quête pour ouvrir les grilles ; chaque combat doit être fait même si la grille est déjà ouverte. L'ordre des puits est libre.",
  "steps": [
   "Parle à Kaffra Kyper en [-22,33] pour devenir Héros de l'Apocalypse.",
   "Monte tout en haut de la tour, dans la salle des protecteurs, pour recevoir ta mission : détruire trois puits de pouvoir avant les Bontariens.",
   "Puits englouti : fais le donjon Aquadôme de Merkator, puis interroge le boss pour qu'il t'aide à localiser le puits.",
   "Va dans les Abysses de Sufokia en [20,29] : entre dans la salle puis emprunte la faille à gauche.",
   "Réunis un personnage de chaque ordre. Lance le combat solo contre 2 chafers (Pipirate et Pérate) : chaque ordre le fait une fois, puis activez le levier en même temps pour ouvrir la grille. Le Pipirate pose des boucliers sur lui et son allié, le Pérate se boost en puissance, retire des PM et frappe fort en feu.",
   "Une fois la grille ouverte, passe et parle à Bwalatas pour assécher le puits.",
   "Puits du cimetière des Héros : va en [-21,-60] et entre dans la crypte.",
   "Il faut un personnage de chaque ordre, chacun dans une des trois tombes. Combat solo dans la tombe : tu affrontes Denisova, Toumaï, Orrorrin et Lucy, qui frappent en air, eau et terre et posent des malus.",
   "Après le combat, les trois ordres activent le levier de leur salle presque simultanément pour ouvrir la grille.",
   "Remonte, passe et parle au Captain Chafer pour te défendre et briser l'enchantement : combat solo.",
   "Dans ce combat, si tu le frappes à distance il devient invulnérable à distance (et inversement au corps à corps) : alterne corps à corps et distance dans un même tour, ou ne frappe qu'une fois par tour à distance. Il frappe fort en feu et terre et invoque 4 chafers invisibles.",
   "Reparle au Captain Chafer pour assécher le puits.",
   "Puits du cimetière des Torturés : va en [-14,35] et entre par la porte de la crypte.",
   "Là aussi, un personnage de chaque ordre est nécessaire, chacun dans une tombe. Combat solo contre Ivolash : il se boost en puissance, frappe fort en air et en terre, retire 6 PA et réduit la durée des effets.",
   "Les trois ordres activent ensuite leur levier presque simultanément pour ouvrir la grille, puis remontent et empruntent le passage.",
   "Prévois une grosse équipe (environ 8) et parle au Seigneur Seisde en choisissant « Passer à l'attaque » ; ceux qui ne lancent pas le combat répondent « Partir chercher des renforts » pour que la quête avance chez tous.",
   "Combat contre 7 monstres : Seigneur Seisde, Comte Ess, Konkass, Tête d'Os, Ossendre, Krémasse et Ribfou. Soigner tes alliés soigne aussi un peu les monstres.",
   "Reparle au Seigneur Seisde : le puits est asséché.",
   "Une fois les trois puits asséchés, retourne en [-22,33] annoncer ta réussite dans la salle des protecteurs.",
   "Retourne voir Kaffra Kyper en [-22,33] pour lui annoncer la réussite de ta mission."
  ]
 },
 "apprentissage-disciple-de-brumaire": {
  "level": "Niveau recommandé : 60",
  "prerequisites": [
   "Quête : [Le testament du papa](/dofus/quetes/le-testament-du-papa)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Ledrob Terceséc (Ordre de l'Œil Putride) — Brâkmar, La Marmite [-22,33], sous-sol à gauche de la tour des ordres",
  "reward": "Ornement",
  "plan": "Récupérer des documents à la taverne Atolmond, puis inspecter la sécurité du palais de Bonta : aucun combat ni objet à préparer.",
  "important": "Il faut redemander à Ledrob Terceséc de rejoindre l'ordre avant de lui remettre les documents. La quête suivante demande 40 quêtes d'alignement Brâkmarien.",
  "steps": [
   "Depuis l'entrée de la tour, va à gauche, entre dans la salle du haut, descends au sous-sol et entre dans la salle de gauche : parle à Ledrob Terceséc pour rejoindre l'Ordre de l'Œil Putride.",
   "Rends-toi à la taverne Atolmond en [-27,33].",
   "Dis à Paul Hitik que Ledrob Terceséc t'envoie chercher des documents confidentiels : tu obtiens les Documents de Paul Hitik.",
   "Retourne voir Ledrob Terceséc en [-22,33], redemande à rejoindre son ordre, puis remets-lui les documents. Il te charge de trouver une faille dans la sécurité du palais de Bonta.",
   "Va au palais de Bonta en [-36,-60] et entre.",
   "Demande à un Garde du Palais du hall d'entrée s'ils sont nombreux : ils sont peu nombreux mais très bien équipés et entraînés.",
   "Traverse la première salle jusqu'à la salle du trône.",
   "Parle de la sécurité du roi avec Jed Reivrepel : les Huppermages le protègent.",
   "Retourne au sous-sol de la tour en [-22,33] et fais ton rapport à Ledrob Terceséc.",
   "Cette quête débloque : [Apprentissage : Espion Sombre](/dofus/quetes/apprentissage-espion-sombre)."
  ]
 },
 "apprentissage-espion-sombre": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Quête : [Mulanthropie](/dofus/quetes/mulanthropie)",
   "Quête : [Apprentissage : Disciple de Brumaire](/dofus/quetes/apprentissage-disciple-de-brumaire)"
  ],
  "launch": "Ledrob Terceséc — Brâkmar, La Marmite [-22,33], sous-sol à gauche de la tour des ordres",
  "reward": "Ornement ; 1 228 500 XP",
  "plan": "Offrande au temple Enutrof (50 Or, Saucisson de Farle, Huile de Koode, noix et graines), Grande pierre d'âme parfaite et ingrédients de rituel, aide d'un Osamodas (Capture d'âmes) et d'un alchimiste niveau 100+ (personnages niveau 60 minimum).",
  "important": "Le rituel exige un Osamodas avec le sort Capture d'âmes et un alchimiste de niveau supérieur à 100 dans son métier, chacun de niveau 60 minimum, placés sur les deux premières dalles.",
  "steps": [
   "Parle à Ledrob Terceséc en [-22,33] pour devenir Espion Sombre : il veut deux statuettes avant les Bontariens, en commençant par graisser la patte au maître de classe Enutrof.",
   "Réunis : 50 Or, 1 Saucisson de Farle (objet de quête, drop de base 25 % sur les Cochons de Farle du Territoire des Porcos), 1 Huile de Koode, 5 Noix de Cajou, 5 Noix de Pécan, 5 Graines de la Discorde.",
   "Apporte le tout au temple Enutrof en [-1,-4] et renseigne-toi auprès de Setag sur les statuettes de Sumens : son ami Terra Cogita sait où elles sont, et sa sœur défunte en connaîtrait la position.",
   "Retourne voir Ledrob Terceséc en [-22,33] : il t'envoie voir Divad Dleifrepok, qui t'apprendra à capturer une âme.",
   "Va voir Divad Dleifrepok au dernier étage de la tour des ordres. Il aidera à amadouer l'âme avec des objets spéciaux.",
   "Fabrique ou achète 1 Grande pierre d'âme parfaite : 1 Potion minérale, 3 Galets cramoisis, 1 Artefact Pandawushu Eau, 1 Artefact Pandawushu Vent, 1 Artefact Pandawushu Feu, 1 Artefact Pandawushu Roc, 1 Fragment de Pierre Pointue, 1 Artefact Pandawushu Bois.",
   "Va sur l'île d'Otomaï et drop 1 Cocktail Moritov sur les Palmifleurs Morito (environ 40 % de base).",
   "Rapporte les deux ingrédients à Divad Dleifrepok en [-22,33] : il t'annonce que le rituel est possible.",
   "Descends tout en bas de la tour et passe par le passage secret derrière l'étagère.",
   "Un Osamodas avec Capture d'âmes et un alchimiste niveau 100+ (personnages niveau 60 minimum) se placent sur les deux premières dalles. Place-toi sur la dalle de droite : tu obtiens une Pierre d'âme adoucie.",
   "Utilise la Pierre d'âme adoucie sur la tombe de Terra Tibya en [3,-2] : clique sur la dalle au niveau du pont pour obtenir une Pierre d'âme de Terra Tibya.",
   "Remets la pierre d'âme à Ledrob Terceséc au sous-sol de la tour en [-22,33] : il te proclame Espion Sombre.",
   "Cette quête débloque : [Apprentissage : Chasseur d'Âmes](/dofus/quetes/apprentissage-chasseur-dames)."
  ]
 },
 "apprentissage-chasseur-dames": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [Le trésor de La Descemer](/dofus/quetes/le-tresor-de-la-descemer)",
   "Quête : [Apprentissage : Espion Sombre](/dofus/quetes/apprentissage-espion-sombre)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Ledrob Terceséc — Brâkmar, La Marmite [-22,33], sous-sol à gauche de la tour des ordres",
  "reward": "Ornement et Titre ; 5 174 164 XP",
  "plan": "10 Œufs de Dragoeuf Calcaire, 12 Bois d'Ébène, 4 compagnons brâkmariens sur les dalles, 1 combat conseillé en groupe contre Lucius Drago.",
  "important": "Il faut 4 compagnons brâkmariens aux quatre coins du socle de la statue pour le rituel. Le combat contre Lucius Drago est fortement conseillé en groupe.",
  "steps": [
   "Parle à Ledrob Terceséc au sous-sol pour devenir Chasseur d'Âmes : l'âme de Lucius Drago hante Brâkmar, il faut la renvoyer dans une autre dimension avec une Faux enchantée.",
   "Tu reçois une Faux de bonne qualité à transformer. Va voir Sotsiah Peh au pied de la tour de Brâkmar : il demande un vieil os de dragoeuf à apporter à Rigal Main Crochue.",
   "Prends 10 Œufs de Dragoeuf Calcaire et va en [-3,24] : échange-les contre 1 Vieil Os de Dragoeuf avec l'éleveur de Dragoeuf.",
   "Apporte l'os à Rigal Main Crochue en [-4,0], au temple Sram : il le prépare car il doit un service à Ledrob. Tu obtiens un Vieil Os Enchanté.",
   "Retourne au pied de la tour en [-22,33] : Sotsiah Peh réclame d'autres ressources, 12 Bois d'Ébène.",
   "Rapporte les 12 Bois d'Ébène à Sotsiah Peh : tu reçois un Sac d'accessoires et la Faux Enchantée, et il te prévient qu'il faut 4 compagnons brâkmariens.",
   "Rends-toi en [-14,38] avec 4 compagnons brâkmariens.",
   "Place tes 4 amis aux 4 coins du socle de la statue, puis clique sur les ossements pour faire apparaître Lucius Drago.",
   "Combat (possible à plusieurs, conseillé) contre Lucius Drago : il pose des glyphes, met en pesanteur, retire des PM et frappe de 120 à 400 selon les sorts, dont certains en zone.",
   "À la fin du combat, tu obtiens un Crâne de Lucius Drago.",
   "Rapporte le crâne à Ledrob Terceséc au sous-sol de la tour en [-22,33] : il te donne le titre de Chasseur d'Âmes.",
   "Cette quête débloque : [Apprentissage : Psychopathe](/dofus/quetes/apprentissage-psychopathe)."
  ]
 },
 "apprentissage-psychopathe": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Le roi Estitch](/dofus/quetes/le-roi-estitch)",
   "Quête : [Apprentissage : Chasseur d'Âmes](/dofus/quetes/apprentissage-chasseur-dames)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Ledrob Terceséc — Brâkmar, La Marmite [-22,33], sous-sol à gauche de la tour des ordres",
  "reward": "Ornement et Titre ; 5 849 726 XP",
  "plan": "Donjon Fungus (Temple du Grand Ougah), 1 combat possible en groupe, puis Huile Invisible à fabriquer : 6 Os Invisible du Chafer Invisible, 2 Tissu Invisible, 14 Millet, 7 Tanches et 2 Belladones de Brouture.",
  "important": "Les Belladones de Brouture se droppent automatiquement sur les monstres du même nom dans la Jungle obscure. L'invisibilité de la statuette ne fonctionne que si elle reste parfaitement immobile.",
  "steps": [
   "Parle à Ledrob Terceséc en [-22,33] : il te demande de récupérer une statuette de Sumens.",
   "Rends-toi au donjon Fungus en [-9,29] et réalise-le.",
   "Avant de sortir, clique au pied du pilier le plus bas de la map pour trouver un « Petit mot bontarien ».",
   "Va à la Tour de Bonta en [-34,-58] : entre par l'entrée supérieure, monte les escaliers et va dans la salle de gauche.",
   "Parle à la Statuette de Sumens, dans le coin supérieur, pour affronter les gardes et la voler (combat possible à plusieurs). Tu obtiens la Statuette de Sumens.",
   "Rapporte la statuette à Ledrob Terceséc au sous-sol en [-22,33] : il veut la rendre invisible à la divination.",
   "Va voir Amine au temple Xélor en [3,1] : un vieux Xélor fou pourrait t'aider.",
   "Rends-toi dans la Forêt Sombre en [-13,-14] et parle à Breit Gnil, caché en haut à gauche de la map derrière des arbres. Il t'aidera si tu lui ramènes une Huile Invisible : tu obtiens sa recette.",
   "Rassemble les ingrédients : 6 Os Invisible du Chafer Invisible, 2 Tissu Invisible, 14 Millet, 7 Tanches, 2 Belladones de Brouture (objet de quête, drop sur les Belladones de Brouture de la Jungle obscure). Certains éléments sont des objets de quête.",
   "Va à l'atelier des alchimistes en [1,16], donne les ingrédients à Uba Tessé et demande-lui de fabriquer l'Huile Invisible.",
   "Retourne voir Breit Gnil en [-13,-14] : il rend la statuette invisible.",
   "Va à la Tour de Gisgoul en [-16,17], franchis quelques salles jusqu'à l'autel et clique dessus pour y déposer la statuette.",
   "Retourne au sous-sol de la tour de Brâkmar en [-22,33] et annonce à Ledrob que la statuette est en sécurité : tu obtiens le titre Psychopathe.",
   "Cette quête débloque : [Apprentissage : Maître des Ombres](/dofus/quetes/apprentissage-maitre-des-ombres)."
  ]
 },
 "apprentissage-maitre-des-ombres": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [Apprentissage : Psychopathe](/dofus/quetes/apprentissage-psychopathe)",
   "Quête : [La danse macabre](/dofus/quetes/la-danse-macabre)"
  ],
  "launch": "Ledrob Terceséc — Brâkmar, La Marmite [-22,33], sous-sol à gauche de la tour des ordres",
  "reward": "6 300 000 XP",
  "plan": "Assécher trois puits de pouvoir : donjon Aquadôme de Merkator, 4 combats en solo, 1 combat de groupe (jusqu'à 8), un membre de chaque ordre pour ouvrir les grilles, 1 Accélérateur de propulsion.",
  "important": "Il faut un personnage de chaque ordre (Bontarien ou Brâkmarien) ayant atteint cette étape ou terminé la quête pour ouvrir les grilles ; chaque combat doit être fait même si la grille est déjà ouverte. L'ordre des puits est libre.",
  "steps": [
   "Parle à Ledrob Terceséc en [-22,33] pour devenir Maître des Ombres.",
   "Va voir Brumaire dans la salle des protecteurs, tout en haut de la tour : ta mission est de détruire trois puits de pouvoir avant les Bontariens.",
   "Puits englouti : fais le donjon Aquadôme de Merkator, puis interroge le boss pour qu'il t'aide à localiser le puits.",
   "Va dans les Abysses de Sufokia en [20,29] : entre dans la salle puis monte les escaliers.",
   "Réunis un personnage de chaque ordre. Lance le combat solo contre 7 chafers : il suffit de tuer Édouard Bas pour gagner. Chaque ordre le fait une fois, puis activez le levier en même temps pour ouvrir la grille.",
   "Une fois la grille ouverte, passe et parle à Bwalatas pour assécher le puits.",
   "Puits du cimetière des Héros : va en [-21,-60] et entre dans la crypte.",
   "Il faut un personnage de chaque ordre, chacun dans une des trois tombes. Combat solo contre des boules : parle à l'une d'elles pour le lancer.",
   "Les boules sont invulnérables et invoquent des tourelles et harponneuses ; la map contient aussi des pièges. Pour tuer une boule, termine ton tour à son corps à corps.",
   "Après le combat, les trois ordres activent le levier de leur salle presque simultanément pour ouvrir la grille.",
   "Remonte, passe et parle au Captain Chafer pour te défendre et briser l'enchantement : combat solo.",
   "Dans ce combat, si tu le frappes à distance il devient invulnérable à distance (et inversement au corps à corps) : alterne corps à corps et distance dans un même tour, ou ne frappe qu'une fois par tour à distance. Il frappe fort en feu et terre et invoque 4 chafers invisibles.",
   "Reparle au Captain Chafer pour assécher le puits.",
   "Puits du cimetière des Torturés : va en [-14,35] et entre par la porte de la crypte.",
   "Un personnage de chaque ordre est nécessaire, chacun dans une tombe. Combat solo contre Llerk (parle-lui pour lancer le combat) : privilégie la distance et cache-toi derrière les obstacles. Il se boost en puissance et frappe jusqu'à 750.",
   "Les trois ordres activent ensuite leur levier presque simultanément pour ouvrir la grille, puis remontent et empruntent le passage.",
   "Prévois une grosse équipe (environ 8) et parle au Seigneur Seisde en choisissant « Passer à l'attaque » ; ceux qui ne lancent pas le combat répondent « Partir chercher des renforts » pour que la quête avance chez tous.",
   "Combat contre 7 monstres : Seigneur Seisde, Comte Ess, Konkass, Tête d'Os, Ossendre, Krémasse et Ribfou. Soigner tes alliés soigne aussi un peu les monstres.",
   "Reparle au Seigneur Seisde : le puits est asséché.",
   "Une fois les trois puits asséchés, retourne voir Brumaire en [-22,33] pour annoncer ta réussite.",
   "Retourne voir Ledrob Terceséc au sous-sol en [-22,33] pour lui annoncer la réussite de ta mission."
  ]
 },
 "apprentissage-disciple-dhecate": {
  "level": "Niveau recommandé : 60",
  "prerequisites": [
   "Quête : [Le testament du papa](/dofus/quetes/le-testament-du-papa)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Divad Dleifrepok (Ordre de l'Esprit Malsain) — Brâkmar, La Marmite [-22,33], second étage à gauche de la tour des ordres",
  "reward": "Ornement",
  "plan": "Récupérer une Serpette en Or à la taverne de la misère, puis inspecter la sécurité du palais de Bonta : aucun combat ni objet à préparer.",
  "important": "Il faut redemander à Divad Dleifrepok de rejoindre l'ordre avant de lui remettre la Serpette. La quête suivante demande 40 quêtes d'alignement Brâkmarien.",
  "steps": [
   "Monte deux fois les escaliers depuis l'entrée de la tour, va à gauche et parle à Divad Dleifrepok pour rejoindre l'Ordre de l'Esprit Malsain.",
   "Rends-toi à la taverne de la misère en [-21,39].",
   "Demande à Avoranfist la Serpette que Divad Dleifrepok lui a commandée : tu obtiens une Serpette en Or camouflée en familier.",
   "Ramène la Serpette à Divad Dleifrepok en [-22,33], redemande à rejoindre son ordre, puis remets-la-lui. Il veut que tu inspectes le palais de Bonta et sa sécurité.",
   "Va au palais de Bonta en [-36,-60] et entre.",
   "Demande à un Garde du Palais du hall d'entrée s'ils sont nombreux : ils sont peu nombreux mais très bien équipés et entraînés.",
   "Traverse la première salle jusqu'à la salle du trône.",
   "Parle de la sécurité du roi avec Jed Reivrepel : les Huppermages le protègent.",
   "Retourne au second étage de la tour en [-22,33] et fais ton rapport à Divad Dleifrepok.",
   "Cette quête débloque : [Apprentissage : Apprenti Sombre](/dofus/quetes/apprentissage-apprenti-sombre)."
  ]
 },
 "apprentissage-apprenti-sombre": {
  "level": "Niveau recommandé : 100",
  "prerequisites": [
   "Quête : [Mulanthropie](/dofus/quetes/mulanthropie)",
   "Quête : [Apprentissage : Disciple d'Hécate](/dofus/quetes/apprentissage-disciple-dhecate)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Divad Dleifrepok — Brâkmar, La Marmite [-22,33], second étage à gauche de la tour des ordres",
  "reward": "Ornement ; 1 228 500 XP",
  "plan": "Ingrédients pour une potion de résurrection forcée : 1 Potion de Guérisseur, 5 Poudres de Perlinpainpain, 1 Amulette de Lear et divers ingrédients de monstres.",
  "important": "L'Amulette de Lear est un objet de quête qui se drop sur les Gloutovores (environ 12 % de base) dans la Jungle Interdite de Moon.",
  "steps": [
   "Parle à Divad Dleifrepok en [-22,33] pour devenir Apprenti Sombre : il a capturé une âme et doit lui redonner son corps pour l'interroger.",
   "Fais des recherches sur la malédiction d'Erazal à la bibliothèque de Brâkmar en [-24,39] : clique sur le livre posé sur l'étagère à gauche de Jean-Sol Patre.",
   "Rassemble : 1 Potion de Guérisseur (craft ou HDV), 5 Poudres de Perlinpainpain (drop par sachets ou HDV), 1 Amulette de Lear (objet de quête), 2 Fleurs de Gloutoblop, 2 Langues d'Épouvanteur, 2 Ailes de Tofu Maléfique, 2 Oreilles de Foufayteur, 2 Poils de Milimulou.",
   "Retourne voir Divad en [-22,33] pour préparer avec lui la potion : tu obtiens une Potion de Résurrection Forcée.",
   "Va voir l'âme de Terra Tibya en [-25,33] et monte à l'étage supérieur, au niveau de la prison.",
   "Effectue le rituel pour tenter de ressusciter Terra Tibya.",
   "Retourne voir Divad en [-22,33] et annonce-lui la résurrection de Terra Tibya : tu intègres les Apprentis Sombres.",
   "Cette quête débloque : [Apprentissage : Adepte des Douleurs](/dofus/quetes/apprentissage-adepte-des-douleurs)."
  ]
 },
 "apprentissage-adepte-des-douleurs": {
  "level": "Niveau recommandé : 140",
  "prerequisites": [
   "Quête : [Le trésor de La Descemer](/dofus/quetes/le-tresor-de-la-descemer)",
   "Quête : [Apprentissage : Apprenti Sombre](/dofus/quetes/apprentissage-apprenti-sombre)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Divad Dleifrepok — Brâkmar, La Marmite [-22,33], second étage à gauche de la tour des ordres",
  "reward": "Ornement et Titre ; 5 174 164 XP",
  "plan": "Donjon Fabrique de foux d'artifice (Founoroshi), 1 Corde d'escalade, et l'aide de 5 personnes dont 3 avec une corde d'escalade.",
  "important": "Les personnages qui t'accompagnent doivent occuper en même temps les 2 dalles extérieures et les 3 dalles intérieures pour ouvrir la grille. Descendre dans la grotte exige une Corde d'escalade.",
  "steps": [
   "Parle à Divad Dleifrepok pour devenir Adepte des Douleurs : il t'envoie interroger Terra Tibya sur les statuettes.",
   "Va au dernier étage de la Milice en [-25,33] et parle à Terra Tibya : elle ne dit rien sur les statuettes.",
   "Retourne voir Divad Dleifrepok en [-22,33] : il te donne une Canne à Firefoux Ensorcelée pour récupérer une langue hiyeu, à tremper ensuite dans un puits enchanté.",
   "Vaincs le Founoroshi dans le donjon Fabrique de foux d'artifice en [14,-32] pour obtenir une Langue Hiyeu (objet de quête).",
   "Prépare une Corde d'escalade pour toi et pour 3 de tes 5 accompagnants (HDV ou craft de mineur niveau 1 ou plus) : 30 Chanvre, 5 Fils de Soie, 1 Fil de Néfileuse.",
   "Rends-toi aux Lacs enchantés en [-15,-5] avec 5 amis (alignés ou neutres).",
   "Place les compagnons sur les 2 dalles extérieures et sur les 3 dalles intérieures en même temps pour ouvrir la grille, puis place-toi sur la dalle devant le rocher.",
   "Retourne tout en haut de la Milice en [-25,33], reparle à Terra Tibya et fais-lui avaler la langue hiyeu pour qu'elle révèle l'emplacement des statuettes.",
   "Retourne au second étage de la tour en [-22,33] et donne l'emplacement des statuettes à Divad.",
   "Cette quête débloque : [Apprentissage : Maître des Sévices](/dofus/quetes/apprentissage-maitre-des-sevices)."
  ]
 },
 "apprentissage-maitre-des-sevices": {
  "level": "Niveau recommandé : 180",
  "prerequisites": [
   "Quête : [Le roi Estitch](/dofus/quetes/le-roi-estitch)",
   "Quête : [Apprentissage : Adepte des Douleurs](/dofus/quetes/apprentissage-adepte-des-douleurs)",
   "Ne pas appartenir à un autre ordre"
  ],
  "launch": "Divad Dleifrepok — Brâkmar, La Marmite [-22,33], second étage à gauche de la tour des ordres",
  "reward": "Ornement et Titre ; 6 300 000 XP",
  "plan": "Objets à détruire devant Terra Tibya (Cuivre, Silicate, Or, Pyrute, Pelle Sécutrice, 2 Anneaux Fortifiants), donjon Fungus, 5 amis et 3 Cordes d'escalade.",
  "important": "Il faut 4 Cordes d'escalade en tout (toi et 3 amis) et 5 amis. Si tu as dépassé la quête d'alignement 81 (Le trou d'Uk), Grassimore se trouve en [-16,17] aux côtés d'Uk au lieu de la bibliothèque.",
  "steps": [
   "Parle à Divad Dleifrepok au dernier étage de la tour : le premier emplacement des statuettes donné par Terra Tibya était faux, il faut la faire avouer.",
   "Va voir Terra Tibya dans la prison en [-25,33] : elle ne prend pas tes menaces au sérieux.",
   "Rends-toi à Srambad en [8,4] et parle à Gi Jaws, spécialiste de la torture : pour faire parler une Enutrof, casse des objets précieux devant elle.",
   "Procure-toi : 1 Cuivre, 1 Silicate, 1 Or, 1 Pyrute, 1 Pelle Sécutrice, 2 Anneaux Fortifiants.",
   "Pelle Sécutrice (forgeron niveau 60 ou plus) : 6 Carapaces Rouges, 8 Reliques Familiales, 1 Sacrum magistral, 2 Magnésites.",
   "Anneau Fortifiant, à fabriquer en 2 exemplaires (bijoutier niveau 10 ou plus) : 3 Os de Chafer, 3 Bois de Frêne chacun.",
   "Retourne parler à Terra Tibya en [-25,33] : détruis devant elle le cuivre, puis le silicate, puis l'or, la pyrute et le premier anneau.",
   "Détruis ensuite le second anneau, puis la Pelle Sécutrice : elle révèle qu'une statuette est cachée dans le donjon Fungus.",
   "Retourne voir Divad Dleifrepok en [-22,33] pour lui faire ton compte rendu : il te donne une Potion de remouflage améliorée, à compléter avec de l'eau enchantée.",
   "Prépare les Cordes d'escalade (HDV ou mineur niveau 1 ou plus) : 30 Chanvre, 5 Fils de Soie, 1 Fil de Néfileuse chacune.",
   "Rends-toi en [-15,-5] avec 5 amis : toi et 3 d'entre eux avez une Corde d'escalade. Place les 2 amis sans corde sur les 2 dalles extérieures.",
   "Descends dans le sous-sol avec toi et les 3 autres amis, placez-vous sur les dalles. Une fois les grilles ouvertes, prends le passage de gauche.",
   "Dans la salle suivante, place-toi sur la dalle pour obtenir l'eau enchantée.",
   "Va au donjon Fungus en [-9,29] et réalise-le.",
   "Avant de quitter le donjon, parle à la Statuette de Sumens en haut de la map.",
   "Retourne voir Divad en [-22,33] et donne-lui la statuette : il demande d'en créer une copie.",
   "Va voir Grassimore à la bibliothèque en [-24,39] et demande-lui de copier la statuette. Regarde son tour de magie et donne ton avis ; il faut parfois répéter le dialogue pour que la quête avance. Tu obtiens une Fausse Statuette de Sumens.",
   "Retourne au second étage de la tour en [-22,33] et donne l'original et la copie à Divad : tu obtiens le titre Maître des Sévices.",
   "Cette quête débloque : [Apprentissage : Gardien des Tortures](/dofus/quetes/apprentissage-gardien-des-tortures)."
  ]
 },
 "apprentissage-gardien-des-tortures": {
  "level": "Niveau recommandé : 200",
  "prerequisites": [
   "Quête : [La danse macabre](/dofus/quetes/la-danse-macabre)"
  ],
  "launch": "Divad Dleifrepok — Brâkmar, La Marmite [-22,33], second étage à gauche de la tour des ordres",
  "reward": "6 300 000 XP",
  "plan": "Assécher trois puits de pouvoir : donjon Aquadôme de Merkator, 4 combats en solo, 1 combat de groupe (jusqu'à 8), un membre de chaque ordre pour ouvrir les grilles, 1 Accélérateur de propulsion.",
  "important": "Il faut un personnage de chaque ordre (Bontarien ou Brâkmarien) ayant atteint cette étape ou terminé la quête pour ouvrir les grilles ; chaque combat doit être fait même si la grille est déjà ouverte. L'ordre des puits est libre.",
  "steps": [
   "Parle à Divad Dleifrepok en [-22,33] pour devenir Gardien des Tortures.",
   "Monte tout en haut de la tour, dans la salle des protecteurs : ta mission est de détruire trois puits de pouvoir avant les Bontariens.",
   "Puits englouti : fais le donjon Aquadôme de Merkator, puis interroge le boss pour qu'il t'aide à localiser le puits.",
   "Va dans les Abysses de Sufokia en [20,29] : entre dans la salle puis descends les escaliers.",
   "Réunis un personnage de chaque ordre. Combat solo : tu affrontes 2 Pêcheurs Canondorf et 2 Pêcheurs Ricanif, accompagné de Palégère. Ils sont invulnérables et seule Palégère peut les frapper : protège-la de leurs attaques jusqu'à ce qu'elle les ait éliminés.",
   "Conseils : équipe un Dofus des Veilleurs pour soigner Palégère, et boost-la (puissance, PA) pour qu'elle frappe plus fort et plus souvent.",
   "Chaque ordre fait son combat une fois, puis activez le levier en même temps pour ouvrir la grille. Une fois ouverte, passe et parle à Bwalatas pour assécher le puits.",
   "Puits du cimetière des Héros : va en [-21,-60] et entre dans la crypte.",
   "Il faut un personnage de chaque ordre, chacun dans une des trois tombes. Combat solo contre 4 monstres et 4 flammes purificatrices : chaque flamme invoque un chafer, soit 8 chafers et 4 flammes (les flammes n'attaquent pas).",
   "Tous sont invulnérables. Pour rendre un monstre vulnérable, termine ton tour au corps à corps avec chacune des 4 flammes purificatrices : tu es soigné de 20 % de tes PV max à chaque fois, et chaque flamme crée un glyphe rouge de rayon 3 qui augmente de 600 % les dommages reçus par les monstres dedans (et réduit tes dommages subis de 20 %).",
   "Après le combat, les trois ordres activent le levier de leur salle presque simultanément pour ouvrir la grille.",
   "Remonte, passe et parle au Captain Chafer pour te défendre et briser l'enchantement : combat solo.",
   "Dans ce combat, si tu le frappes à distance il devient invulnérable à distance (et inversement au corps à corps) : alterne corps à corps et distance dans un même tour, ou ne frappe qu'une fois par tour à distance. Il frappe fort en feu et terre et invoque 4 chafers invisibles.",
   "Reparle au Captain Chafer pour assécher le puits.",
   "Puits du cimetière des Torturés : va en [-14,35] et entre par la porte de la crypte.",
   "Un personnage de chaque ordre est nécessaire, chacun dans une tombe. Combat solo contre Tsugrumo, qui a 100 % de résistances partout : termine ton tour en ligne avec lui pour lui retirer 10 % de résistance (cumulable).",
   "Si tu ne termines pas ton tour en ligne, il garde ses résistances et devient invulnérable 1 tour. Il frappe fort en feu et en air : prévois plus de résistances dans ces éléments.",
   "Les trois ordres activent ensuite leur levier presque simultanément pour ouvrir la grille, puis remontent et empruntent le passage.",
   "Prévois une grosse équipe (environ 8) et parle au Seigneur Seisde en choisissant « Passer à l'attaque » ; ceux qui ne lancent pas le combat répondent « Partir chercher des renforts » pour que la quête avance chez tous.",
   "Combat contre 7 monstres : Seigneur Seisde, Comte Ess, Konkass, Tête d'Os, Ossendre, Krémasse et Ribfou. Soigner tes alliés soigne aussi un peu les monstres.",
   "Reparle au Seigneur Seisde : le puits est asséché.",
   "Une fois les trois puits asséchés, retourne en [-22,33] annoncer ta réussite dans la salle des protecteurs.",
   "Retourne voir Divad Dleifrepok en [-22,33] pour lui annoncer la réussite de ta mission."
  ]
 }
};
