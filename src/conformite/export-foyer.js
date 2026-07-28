// EXG-037 — l'export des données d'un foyer est réservé aux agents habilités du
// service instructeur.
//
// État : le rôle est contrôlé, le service d'affectation ne l'est pas. Un agent
// habilité d'un autre service exporte donc aujourd'hui les données d'un foyer
// qu'il n'instruit pas.
'use strict';

const ROLES_HABILITES = ['instructeur', 'responsable-de-service'];

function peutExporter(agent) {
  // RESTE À FAIRE — vérifier aussi que l'agent est affecté au service
  // instructeur du foyer.
  return ROLES_HABILITES.includes(agent.role);
}

function exporterFoyer(agent, foyer) {
  if (!peutExporter(agent)) {
    return { autorise: false, motif: 'role-non-habilite', donnees: null };
  }
  return {
    autorise: true,
    motif: null,
    donnees: {
      foyerId: foyer.id,
      membres: foyer.membres,
      demandes: foyer.demandes,
    },
  };
}

module.exports = { peutExporter, exporterFoyer };
