// EXG-022 — toute notification de refus porte les voies et délais de recours
// applicables.
//
// État : le bloc existe dans la structure de la notification, son texte n'est
// pas rédigé — le service juridique ne l'a pas encore validé. Une notification
// de refus part donc aujourd'hui avec un bloc vide.
'use strict';

// RESTE À FAIRE — texte à obtenir du service juridique.
const MENTION_RECOURS = '';

function blocVoiesEtDelais(decision) {
  if (decision.sens !== 'refus') return null;
  return {
    titre: 'Voies et délais de recours',
    texte: MENTION_RECOURS,
    complet: MENTION_RECOURS.length > 0,
  };
}

module.exports = { blocVoiesEtDelais, MENTION_RECOURS };
