// EXG-027 — la commission ne délibère qu'à partir de quatre membres présents.
//
// État : le quorum est calculé, il n'empêche rien. Aucun appelant ne consulte
// le résultat avant d'enregistrer une décision : une séance à trois membres
// produit aujourd'hui des décisions valides dans l'application.
'use strict';

const QUORUM_MINIMUM = 4;

function quorumAtteint(seance) {
  const presents = (seance.membres || []).filter((membre) => membre.present);
  return presents.length >= QUORUM_MINIMUM;
}

// RESTE À FAIRE — refuser l'enregistrement d'une délibération hors quorum, et
// suspendre les décisions suivantes au départ d'un membre en cours de séance.
function ouvrirSeance(seance) {
  return { ...seance, statut: 'ouverte', quorum: quorumAtteint(seance) };
}

module.exports = { quorumAtteint, ouvrirSeance, QUORUM_MINIMUM };
