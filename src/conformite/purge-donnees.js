// EXG-035 — les données d'un demandeur sont purgées cinq ans après sa dernière
// décision.
//
// État : les dossiers échus sont sélectionnés, aucun n'est purgé. La
// suppression effective attend l'arbitrage sur les recours en cours : la
// fonction rend la liste des candidats et une liste de purges vide.
'use strict';

const DUREE_CONSERVATION_ANNEES = 5;

function dossiersEchus(demandes, anneeCourante) {
  return demandes.filter((demande) => {
    if (!demande.dateDecision) return false;
    const annee = Number(String(demande.dateDecision).slice(0, 4));
    return anneeCourante - annee >= DUREE_CONSERVATION_ANNEES;
  });
}

// RESTE À FAIRE — suppression effective, journal de purge, et exclusion des
// dossiers faisant l'objet d'un recours en cours.
function purger(demandes, anneeCourante) {
  return { candidats: dossiersEchus(demandes, anneeCourante), purges: [] };
}

module.exports = { dossiersEchus, purger, DUREE_CONSERVATION_ANNEES };
