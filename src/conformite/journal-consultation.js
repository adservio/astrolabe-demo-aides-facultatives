// EXG-036 — toute consultation d'un dossier est journalisée avec l'agent, la
// date et le motif de la consultation.
//
// État : l'agent et l'horodatage sont écrits, le motif ne l'est pas — l'écran
// de consultation ne le demande pas encore. Le journal ne distingue donc pas
// une consultation légitime d'une consultation de curiosité.
'use strict';

const journal = [];

function journaliserConsultation(agent, demandeId, horodatage) {
  const entree = {
    agent: agent.identifiant,
    demandeId,
    horodatage,
    // RESTE À FAIRE — motif obligatoire, à saisir à l'ouverture du dossier.
    motif: null,
  };
  journal.push(entree);
  return entree;
}

function entreesJournal() {
  return journal.slice();
}

module.exports = { journaliserConsultation, entreesJournal };
