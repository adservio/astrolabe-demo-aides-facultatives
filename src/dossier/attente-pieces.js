// EXG-019 — une demande incomplète est mise en attente de pièces, puis relancée
// automatiquement quinze jours après la mise en attente.
//
// État : la mise en attente est écrite, la relance ne l'est pas. Aucune tâche
// planifiée n'existe dans le dépôt et la fonction de relance n'est appelée par
// personne : un dossier mis en attente y reste indéfiniment.
'use strict';

const { dossierComplet } = require('./pieces-obligatoires');

const DELAI_RELANCE_JOURS = 15;

function mettreEnAttente(demande) {
  if (dossierComplet(demande)) return demande;
  return {
    ...demande,
    statut: 'en-attente-de-pieces',
    dateMiseEnAttente: demande.dateReception,
  };
}

// RESTE À FAIRE — ni planificateur, ni trace d'envoi, ni compteur de relances,
// ni classement sans suite à 30 jours (cas limite de la spécification).
function relancerADnPlusQuinze() {
  throw new Error('Relance automatique non implémentée (EXG-019).');
}

module.exports = { mettreEnAttente, relancerADnPlusQuinze, DELAI_RELANCE_JOURS };
