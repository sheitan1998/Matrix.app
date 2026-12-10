import { BookOpen, Calculator, FlaskConical, Globe2, Languages } from "lucide-react";

export const AGE_GROUPS = [
  { id: "3-5", label: "3–5 ans", stage: "Maternelle" },
  { id: "6-8", label: "6–8 ans", stage: "Primaire" },
  { id: "9-11", label: "9–11 ans", stage: "Primaire" },
  { id: "12-14", label: "12–14 ans", stage: "Collège" },
];

export const SUBJECTS = [
  { id: "maths", label: "Mathématiques", icon: Calculator, color: "#f59e0b", textColor: "#b45309" },
  { id: "francais", label: "Français", icon: BookOpen, color: "#a855f7", textColor: "#7e22ce" },
  { id: "sciences", label: "Sciences", icon: FlaskConical, color: "#22c55e", textColor: "#15803d" },
  { id: "histoire", label: "Histoire-Géographie", icon: Globe2, color: "#3b82f6", textColor: "#1d4ed8" },
  { id: "anglais", label: "Anglais", icon: Languages, color: "#ec4899", textColor: "#be185d" },
];

export const CURRICULUM = {
  maths: {
    "3-5": {
      title: "Compter de 1 à 10",
      description: "Découvrir les nombres en comptant des objets du quotidien.",
      activities: [
        "Compte 5 cuillères puis 8 chaussettes.",
        "Cherche les chiffres 1, 2 et 3 dans la maison.",
        "Dessine 4 ballons et colorie-les.",
      ],
    },
    "6-8": {
      title: "Additions et soustractions",
      description: "Calculer avec des objets, puis sans les doigts.",
      activities: [
        "Calcule 7 + 5 avec des objets.",
        "Invente une petite addition avec des fruits.",
        "Trouve combien il manque pour arriver à 10.",
      ],
    },
    "9-11": {
      title: "Tables et fractions",
      description: "Mémoriser les tables et partager des quantités.",
      activities: [
        "Récite la table de 7 en rythme.",
        "Partage une pizza en 8 parts et mange 3/8.",
        "Mesure 3 objets et additionne les centimètres.",
      ],
    },
    "12-14": {
      title: "Proportions et équations",
      description: "Utiliser les mathématiques dans des situations concrètes.",
      activities: [
        "Double une recette pour 8 personnes.",
        "Résous 3x + 5 = 20.",
        "Calcule 15 % de 80 €.",
      ],
    },
  },
  francais: {
    "3-5": {
      title: "Les lettres et les sons",
      description: "Jouer avec les lettres, les rimes et les histoires.",
      activities: [
        "Chante l'alphabet en tapant dans les mains.",
        "Trouve 3 objets qui commencent par le son [m].",
        "Raconte une histoire avec une image.",
      ],
    },
    "6-8": {
      title: "Lire et écrire des phrases",
      description: "Construire des phrases simples et les lire à voix haute.",
      activities: [
        "Lis à voix haute une phrase de ton livre.",
        "Écris une phrase avec un sujet, un verbe et un point.",
        "Décris ton animal préféré en 3 phrases.",
      ],
    },
    "9-11": {
      title: "Grammaire et rédaction",
      description: "Repérer les verbes et écrire un petit récit.",
      activities: [
        "Souligne le verbe et le sujet dans 3 phrases.",
        "Écris un mini-récit de 5 lignes.",
        "Trouve 5 mots de la même famille que « mer ».",
      ],
    },
    "12-14": {
      title: "Argumenter et analyser",
      description: "Défendre une idée et comprendre un texte.",
      activities: [
        "Lis un article et résume l'idée principale.",
        "Écris 5 lignes pour défendre ton film préféré.",
        "Repère les rimes dans un poème.",
      ],
    },
  },
  sciences: {
    "3-5": {
      title: "Le vivant et la matière",
      description: "Observer la nature et faire de petites découvertes.",
      activities: [
        "Observe une plante et dessine ses parties.",
        "Trie 5 animaux : poils, plumes ou écailles.",
        "Teste ce qui flotte et ce qui coule.",
      ],
    },
    "6-8": {
      title: "Le corps et la nature",
      description: "Découvrir les sens, l'eau et les plantes.",
      activities: [
        "Nomme les 5 sens et trouve un exemple pour chacun.",
        "Dessine le cycle de l'eau.",
        "Fais pousser une graine dans du coton.",
      ],
    },
    "9-11": {
      title: "Énergie et expériences",
      description: "Comprendre l'électricité, l'eau et le système solaire.",
      activities: [
        "Construis un circuit avec une pile et une ampoule.",
        "Observe l'eau sous ses 3 états.",
        "Classe les planètes de la plus proche à la plus éloignée.",
      ],
    },
    "12-14": {
      title: "Biologie et physique",
      description: "Explorer la cellule, la gravité et les réactions.",
      activities: [
        "Dessine une cellule et nomme 3 éléments.",
        "Explique pourquoi la Lune tourne autour de la Terre.",
        "Teste le pH de 3 liquides avec du chou rouge.",
      ],
    },
  },
  histoire: {
    "3-5": {
      title: "Le temps et l'espace",
      description: "Se repérer dans la journée et dans sa maison.",
      activities: [
        "Récite les jours de la semaine.",
        "Dessine ta maison et place ta chambre.",
        "Raconte ce que tu as fait hier.",
      ],
    },
    "6-8": {
      title: "La France et le temps",
      description: "Découvrir les régions, les châteaux et les cartes.",
      activities: [
        "Place 5 régions françaises sur une carte.",
        "Découvre un château fort et dessine-le.",
        "Trace le trajet de l'école à la maison.",
      ],
    },
    "9-11": {
      title: "Civilisations et paysages",
      description: "Voyager dans l'histoire et comparer les paysages.",
      activities: [
        "Cherche 3 inventions de l'Égypte ancienne.",
        "Compare un paysage de montagne et de bord de mer.",
        "Repère les fleuves de France sur une carte.",
      ],
    },
    "12-14": {
      title: "Histoire moderne et géopolitique",
      description: "Comprendre les grandes périodes et le monde actuel.",
      activities: [
        "Explique une invention de la Renaissance.",
        "Crée une frise avec 3 dates de la Seconde Guerre mondiale.",
        "Compare deux pays du monde et leur climat.",
      ],
    },
  },
  anglais: {
    "3-5": {
      title: "Les premiers mots",
      description: "Apprendre en chantant et en nommant les objets.",
      activities: [
        "Apprends les couleurs en anglais avec des objets.",
        "Chante « Hello, how are you ? ».",
        "Nomme 3 animaux en anglais.",
      ],
    },
    "6-8": {
      title: "Se présenter",
      description: "Dire son nom, son âge et parler de sa famille.",
      activities: [
        "Dis ton nom et ton âge en anglais.",
        "Apprends les nombres de 1 à 20.",
        "Présente ta famille en 3 phrases.",
      ],
    },
    "9-11": {
      title: "Vocabulaire et phrases",
      description: "Décrire son quotidien et tenir une conversation simple.",
      activities: [
        "Décris ta chambre en 5 phrases.",
        "Apprends 10 mots de la vie quotidienne.",
        "Joue une petite conversation au restaurant.",
      ],
    },
    "12-14": {
      title: "Comprendre et s'exprimer",
      description: "Lire, conjuguer et défendre une opinion.",
      activities: [
        "Lis un court article et note 3 mots nouveaux.",
        "Conjugue 5 verbes au passé simple.",
        "Prépare un débat de 2 minutes sur les réseaux sociaux.",
      ],
    },
  },
};