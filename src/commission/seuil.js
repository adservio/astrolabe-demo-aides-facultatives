// Orientation vers la commission (travail en cours, cf. PR ouverte).
// ATTENTION : le seuil est ici exclusif, alors que la spécification le veut
// INCLUSIF du côté de la délégation (cas limite EXG-003). Écart non traité.
'use strict';

const SEUIL_DELEGATION = 400;

function orienter(demande) {
  return demande.montantSollicite > SEUIL_DELEGATION ? 'commission' : 'delegation';
}

module.exports = { orienter, SEUIL_DELEGATION };
