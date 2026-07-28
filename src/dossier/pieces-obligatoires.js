// EXG-018 — le dossier de demande liste les pièces justificatives obligatoires
// selon la nature de l'aide sollicitée.
//
// État : livré pour l'aide alimentaire seule. Les trois autres natures
// (secours d'urgence, maintien énergie, frais d'obsèques) attendent la liste
// arrêtée par le service. La liste vide qu'elles renvoient rend le dossier
// « complet » sans qu'aucune pièce n'ait été contrôlée.
'use strict';

const PIECES_PAR_NATURE = {
  'aide-alimentaire': [
    'piece-identite',
    'justificatif-domicile',
    'ressources-3-derniers-mois',
    'composition-foyer',
  ],
  // RESTE À FAIRE — listes non arrêtées : secours-urgence, maintien-energie,
  // frais-obseques.
};

function piecesObligatoires(nature) {
  return PIECES_PAR_NATURE[nature] || [];
}

function dossierComplet(demande) {
  const attendues = piecesObligatoires(demande.nature);
  const fournies = demande.pieces || [];
  return attendues.every((piece) => fournies.includes(piece));
}

module.exports = { piecesObligatoires, dossierComplet, PIECES_PAR_NATURE };
