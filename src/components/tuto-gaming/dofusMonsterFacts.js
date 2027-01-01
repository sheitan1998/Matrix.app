// Faits, lore et astuces par monstre (clé = id DofusDB). Seules des informations vérifiables y figurent :
// toute fiche absente de ce fichier retombe sur les conseils génériques déduits des statistiques.

export const MONSTER_FACTS = {
  // Exemple de structure : { lore: '', behavior: '', tips: [], invulnerabilities: [], links: [] }
};

const RESISTANCE_LABELS = { neutral: "Neutre", earth: "Terre", fire: "Feu", water: "Eau", air: "Air" };

/** Astuces déduites des statistiques du monstre : jamais de donnée inventée. */
export function deriveMonsterTips(monster) {
  const grade = monster?.grades?.[monster.grades.length - 1];
  if (!grade) return [];
  const tips = [];
  const entries = Object.entries(grade.resistances || {});
  if (entries.length) {
    const weakest = entries.reduce((best, entry) => (entry[1] < best[1] ? entry : best));
    const strongest = entries.reduce((best, entry) => (entry[1] > best[1] ? entry : best));
    if (weakest[1] !== strongest[1]) {
      tips.push(`Élément le plus efficace : ${RESISTANCE_LABELS[weakest[0]]} (${weakest[1]} % de résistance).`);
      tips.push(`Élément le plus résistant : ${RESISTANCE_LABELS[strongest[0]]} (${strongest[1]} % de résistance).`);
    }
    if (entries.every(([, value]) => value >= 100)) tips.push("Résistances égales ou supérieures à 100 % : privilégiez les dommages fixes, les poisons ou les invocations.");
  }
  if (grade.apDodge >= 50 || grade.mpDodge >= 50) tips.push("Esquive PA/PM élevée : prévoyez des retraits fiables ou une équipe capable d'encaisser les PA/PM perdus.");
  if (grade.mp === 0) tips.push("Ce monstre ne se déplace pas : un placement à distance limite les dégâts reçus.");
  if (monster.isBoss) tips.push("Boss : préparez le combat en équipe (soins, protections) et vérifiez les invulnérabilités propres au combat.");
  if (monster.isMiniBoss) tips.push("Archimonstre : son combat est plus coriace que celui du monstre de base.");
  return tips;
}

export const monsterFactsFor = (id) => MONSTER_FACTS[id] || null;
