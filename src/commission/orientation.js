// EXG-003 — une demande dont le montant sollicité dépasse le seuil de délégation
// est orientée vers la commission.
//
// Livré sans test : le seuil de délégation est encore en discussion avec la
// direction, l'équipe a préféré ne pas figer de cas de test sur une valeur
// susceptible de changer.
'use strict';

// Seuil de délégation du directeur, en euros. Au-delà, la commission statue.
const SEUIL_DELEGATION_EUROS = 600;

function orienter(demande) {
  if (typeof demande.montantSollicite !== 'number') {
    throw new Error('Montant sollicité manquant : orientation impossible.');
  }
  const versCommission = demande.montantSollicite > SEUIL_DELEGATION_EUROS;
  return {
    ...demande,
    instance: versCommission ? 'commission' : 'delegation-directeur',
    statut: 'oriente',
  };
}

module.exports = { orienter, SEUIL_DELEGATION_EUROS };
