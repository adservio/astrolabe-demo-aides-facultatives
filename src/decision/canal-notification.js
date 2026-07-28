// EXG-025 — la notification est adressée par courriel quand le demandeur en a
// déclaré un, par courrier sinon.
//
// État : seule la voie courriel est écrite. Le repli courrier — génération du
// document et dépôt au service courrier — n'est pas implémenté : un demandeur
// sans adresse électronique n'est pas notifié du tout.
'use strict';

function choisirCanal(demandeur) {
  return demandeur.courriel ? 'courriel' : 'courrier';
}

function notifier(demandeur, decision) {
  const canal = choisirCanal(demandeur);
  if (canal === 'courriel') {
    return {
      canal,
      destinataire: demandeur.courriel,
      envoye: true,
      decisionId: decision.id,
    };
  }
  // RESTE À FAIRE — voie courrier non implémentée ; le retour en erreur du
  // serveur de messagerie ne fait pas non plus basculer sur le courrier.
  return { canal, destinataire: null, envoye: false, decisionId: decision.id };
}

module.exports = { choisirCanal, notifier };
