// EXG-032 — le solde de l'enveloppe est recalculé après toute annulation
// d'aide.
//
// État : l'annulation est écrite sur la demande, le solde n'est pas repris. Le
// montant annulé reste compté comme consommé : l'enveloppe se ferme plus tôt
// qu'elle ne le devrait, au détriment des demandes suivantes.
'use strict';

function annuler(demande, motif) {
  return {
    ...demande,
    decision: {
      ...demande.decision,
      sens: 'annulation',
      motifAnnulation: motif,
    },
    statut: 'annulee',
  };
}

// RESTE À FAIRE — recalcul du solde non implémenté : la consommation additionne
// encore les montants des demandes annulées, et l'imputation d'une annulation
// sur l'exercice d'origine n'est pas traitée.
function recalculerSolde() {
  throw new Error('Recalcul du solde après annulation non implémenté (EXG-032).');
}

module.exports = { annuler, recalculerSolde };
