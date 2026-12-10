// Catalogue vidéo de l'espace 0-3 ans.
// Pour remplacer une vidéo YouTube par un fichier hébergé : retirer `youtubeId`
// et ajouter `fileSrc` + `fileKind: "video" | "audio"` sur l'élément.
// La vidéo WE-7Plq3YCg est volontairement exclue (lien indisponible).

export const CHILD_VIDEO_RUBRIQUES = [
  {
    id: "comptines",
    label: "Comptines",
    emoji: "🎵",
    description: "Des comptines animées à regarder et à chanter ensemble.",
    accent: "#C2410C",
  },
  {
    id: "chansons",
    label: "Chansons",
    emoji: "🎤",
    description: "Des chansons joyeuses pour bouger, sourire et chanter.",
    accent: "#0F766E",
  },
  {
    id: "berceuses",
    label: "Berceuses",
    emoji: "🌙",
    description: "Des musiques calmes pour s'apaiser et s'endormir.",
    accent: "#7C3AED",
  },
];

export const CHILD_VIDEOS = {
  comptines: [
    { id: "W2aV6J0d21k", youtubeId: "W2aV6J0d21k", title: `Aïe Aïe Kidooy ! Apprends les Parties du Corps !`, duration: "2 min 03 s" },
    { id: "D5BcEqeZxHw", youtubeId: "D5BcEqeZxHw", title: `Aïe, j'ai un Bobo !`, duration: "2 min 01 s" },
    { id: "uXIANBJrtFs", youtubeId: "uXIANBJrtFs", title: `Aïe Aïe Kidooy ! Maman Avait Raison`, duration: "2 min 23 s" },
    { id: "pOqP9iteaOE", youtubeId: "pOqP9iteaOE", title: `Bébé saute dans la Piscine`, duration: "6 min 01 s" },
    { id: "URLwm7XSPHc", youtubeId: "URLwm7XSPHc", title: `Bébé Kidooy partage sa peluche`, duration: "3 min 12 s" },
    { id: "RW9PiFlXdQ4", youtubeId: "RW9PiFlXdQ4", title: `Aïe Aïe, un moustique a piqué bébé Kidooy`, duration: "2 min 05 s" },
    { id: "9jV_SUxpow0", youtubeId: "9jV_SUxpow0", title: `La chanson de la plage !`, duration: "3 min 48 s" },
    { id: "FlvlAamffIQ", youtubeId: "FlvlAamffIQ", title: `Kidooy a un Nouvel Ami "Bingo"`, duration: "5 min 43 s" },
    { id: "0iDvalxHu3Q", youtubeId: "0iDvalxHu3Q", title: `Papa Dino, Où Es-Tu ? ("La Famille Doigts")`, duration: "2 min 10 s" },
    { id: "FHPZIeoHi04", youtubeId: "FHPZIeoHi04", title: `La Chanson Du Matin ( Brosse Tes Dents ) & autres`, duration: "30 min 38 s" },
    { id: "S9XqBSz49dw", youtubeId: "S9XqBSz49dw", title: `Vive les Vacances d’Été !`, duration: "1 min 57 s" },
    { id: "l3nn6ttLqDk", youtubeId: "l3nn6ttLqDk", title: `Je Suis Un Grand Garçon`, duration: "1 min 46 s" },
    { id: "9cJpAOypf4o", youtubeId: "9cJpAOypf4o", title: `Bonjour Printemps`, duration: "1 min 31 s" },
    { id: "sv6rhlAIfXQ", youtubeId: "sv6rhlAIfXQ", title: `Chanson ABC | Le Train de l’Alphabet`, duration: "2 min 43 s" },
    { id: "xUj_7PHpwYA", youtubeId: "xUj_7PHpwYA", title: `Apprendre les Couleurs : Œufs Surprises et Voitures !`, duration: "2 min 25 s" },
    { id: "-pv9_RfET_g", youtubeId: "-pv9_RfET_g", title: `Johny Johny Oui Papa | Bébé Découvre une Piscine à Balles !`, duration: "2 min 05 s" },
  ],
  chansons: [
    { id: "_IEw9F-V8_U", youtubeId: "_IEw9F-V8_U", title: `Le Petit Train "Tchou Tchou"`, duration: "2 min 37 s" },
    { id: "rtXuBw1vv40", youtubeId: "rtXuBw1vv40", title: `Aïe Aïe Bébé Kidooy est tombé de la Trottinette`, duration: "2 min 01 s" },
    { id: "pIE0ORTJAK0", youtubeId: "pIE0ORTJAK0", title: `Non, Non, Partage tes Jouets !`, duration: "8 min 52 s" },
    { id: "mdAo2WWQtPU", youtubeId: "mdAo2WWQtPU", title: `Le Petit Poussin Piou Piou`, duration: "10 min 15 s" },
    { id: "rSxwdfiTY9s", youtubeId: "rSxwdfiTY9s", title: `La Chanson des Œufs Surprises`, duration: "2 min 24 s" },
  ],
  berceuses: [
    { id: "pRrxOsNL_aE", youtubeId: "pRrxOsNL_aE", title: `Berceuse pour Bébé 3 - Musique Relaxante pour Bébé Dormir`, duration: "2 h 29 min 43 s" },
    { id: "JaSSx4HR7bk", youtubeId: "JaSSx4HR7bk", title: `Bonne Nuit Bébé`, duration: "2 min 22 s" },
    { id: "tszzqrE-Yp8", youtubeId: "tszzqrE-Yp8", title: `Douces Berceuses pour S’endormir`, duration: "8 min 06 s" },
    { id: "RR0HCrtUMYE", youtubeId: "RR0HCrtUMYE", title: `Bonne Nuit Dans L'Océan`, duration: "2 min 36 s" },
    { id: "VmL22uEvrFM", youtubeId: "VmL22uEvrFM", title: `Dors Petit Astronaute | Compilation Berceuses`, duration: "11 min 17 s" },
    { id: "zXhwfnFpuC0", youtubeId: "zXhwfnFpuC0", title: `Bonne Nuit Chez Les Dinosaures`, duration: "2 min 37 s" },
  ],
};

export function getChildVideoRubrique(id) {
  return CHILD_VIDEO_RUBRIQUES.find((rubrique) => rubrique.id === id) || CHILD_VIDEO_RUBRIQUES[0];
}