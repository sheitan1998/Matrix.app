// Données des succès d'alignement et d'ordres (relevées sur les fiches de succès individuelles).
// Les succès de tranches sont communs aux alignements Brâkmar et Bonta ; les succès d'ordres sont communs
// aux deux alignements et aux six ordres. Chaque succès d'ordre correspond au rang N de l'ordre choisi.
export const TRANCHES = [
  { title: 'Garde à vous', from: 1, to: 10, xp: '251 846', kamas: '13 090' },
  { title: 'Chef oui chef', from: 11, to: 20, xp: '604 281', kamas: '28 680' },
  { title: 'Adjugé glandu', from: 21, to: 30, xp: '1 178 611', kamas: '51 870' },
  { title: 'Major de promotion canapé', from: 31, to: 40, xp: '2 028 000', kamas: '83 860' },
  { title: 'Aspirateur', from: 41, to: 50, xp: '3 236 436', kamas: '125 850' },
  { title: 'Lieutenant Colon', from: 51, to: 60, xp: '4 311 804', kamas: '179 040' },
  { title: 'Ohé, ohé, capitaine abandonné', from: 61, to: 70, xp: '4 564 056', kamas: '244 630' },
  { title: 'Commande et ment', from: 71, to: 80, xp: '4 874 772', kamas: '323 820' },
  { title: 'Colonel Chachabert', from: 81, to: 90, xp: '5 053 944', kamas: '378 860' },
  { title: "Travail d'intérêt général", from: 91, to: 100, xp: '5 250 000', kamas: '439 800' },
];

// rank : rang de l'ordre ; alignmentLevel : niveau d'alignement minimal ; kind : titres ou ornements.
export const ORDER_SUCCESSES = [
  { title: 'À vos Ordres !', rank: 1, kind: 'titres', alignmentLevel: 20, xp: '151 070', kamas: '2 390' },
  { title: "Mot d'Ordre", rank: 1, kind: 'ornements', alignmentLevel: 20, xp: '151 070', kamas: '2 390', ornament: 'honorable' },
  { title: "Jusqu'à nouvel Ordre", rank: 2, kind: 'titres', alignmentLevel: 40, xp: '507 000', kamas: '5 990' },
  { title: 'Ordre du jour', rank: 2, kind: 'ornements', alignmentLevel: 40, xp: '507 000', kamas: '5 990', ornament: 'respectable' },
  { title: "Maintien de l'Ordre", rank: 3, kind: 'titres', alignmentLevel: 60, xp: '1 067 684', kamas: '11 190' },
  { title: 'Mettre en Ordre', rank: 3, kind: 'ornements', alignmentLevel: 60, xp: '1 067 684', kamas: '11 190', ornament: 'imposant' },
  { title: 'Tout est en Ordre', rank: 4, kind: 'titres', alignmentLevel: 80, xp: '1 218 693', kamas: '17 990' },
  { title: "Dans l'Ordre des choses", rank: 4, kind: 'ornements', alignmentLevel: 80, xp: '1 218 693', kamas: '17 990', ornament: 'vénérable' },
  { title: 'Vos désirs sont des Ordres', rank: 5, kind: 'titres', alignmentLevel: 100, xp: '1 312 500', kamas: '21 990' },
  { title: 'Vos désirs font désordre', rank: 5, kind: 'ornements', alignmentLevel: 100, xp: '1 312 500', kamas: '21 990', ornament: 'glorieux' },
];

export const ORNAMENT_GIVERS = { bonta: 'Roi Beldarion [-36,-60]', brakmar: 'Oto Mustam [-25,33]' };
