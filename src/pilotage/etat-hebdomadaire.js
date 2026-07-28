// EXG-033 — le service produit un état hebdomadaire des demandes en attente de
// pièces.
//
// État : la liste est produite, le découpage hebdomadaire ne l'est pas. Toutes
// les demandes en attente sortent d'un bloc, sans borne de semaine ni
// comparaison avec la semaine précédente.
'use strict';

function demandesEnAttente(demandes) {
  return demandes
    .filter((demande) => demande.statut === 'en-attente-de-pieces')
    .map((demande) => ({
      id: demande.id,
      demandeur: demande.demandeur,
      nature: demande.nature,
      dateMiseEnAttente: demande.dateMiseEnAttente,
    }));
}

// RESTE À FAIRE — regroupement par semaine ISO, puis entrées, sorties et stock
// par rapport à la semaine précédente.
function etatHebdomadaire(demandes) {
  return { semaine: null, lignes: demandesEnAttente(demandes) };
}

module.exports = { demandesEnAttente, etatHebdomadaire };
