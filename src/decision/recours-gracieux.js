// EXG-023 — le demandeur forme un recours gracieux dans les deux mois suivant
// la notification de la décision.
//
// État : le recours est enregistré, le délai n'est pas contrôlé. Un recours
// déposé six mois après la notification ressort aujourd'hui « recevable ».
'use strict';

const DELAI_RECOURS_MOIS = 2;

function enregistrerRecours(decision, recours) {
  // RESTE À FAIRE — comparer recours.dateDepot à decision.dateReceptionNotification
  // et marquer « irrecevable, hors délai » au-delà de DELAI_RECOURS_MOIS.
  return {
    decisionId: decision.id,
    dateDepot: recours.dateDepot,
    motif: recours.motif,
    recevabilite: 'recevable',
    statut: 'a-instruire',
  };
}

module.exports = { enregistrerRecours, DELAI_RECOURS_MOIS };
