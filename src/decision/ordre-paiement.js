// EXG-024 — une décision favorable produit un ordre de paiement transmis au
// logiciel financier.
//
// État : l'ordre est construit, il n'est pas transmis. Le connecteur vers le
// logiciel financier n'existe pas dans ce dépôt ; la fonction de transmission
// rend un accusé fabriqué localement, qui ne prouve aucun envoi.
'use strict';

function construireOrdrePaiement(decision) {
  if (decision.sens !== 'attribution') return null;
  return {
    reference: 'OP-' + decision.id,
    beneficiaire: decision.demandeur,
    montant: decision.montantAttribue,
    nature: decision.nature,
    dateDecision: decision.date,
  };
}

// RESTE À FAIRE — aucun appel au logiciel financier : ni file d'attente, ni
// rejeu, ni suivi du mandatement.
function transmettre(ordre) {
  return { ordre, transmis: false, accuse: null };
}

module.exports = { construireOrdrePaiement, transmettre };
