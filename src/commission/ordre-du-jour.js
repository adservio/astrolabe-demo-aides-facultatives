// EXG-026 — les demandes orientées en commission sont regroupées dans un ordre
// du jour daté.
//
// État : le regroupement est fait, la date de séance ne l'est pas. Il n'existe
// aucun calendrier des séances dans le dépôt : l'ordre du jour produit ici
// n'est rattaché à aucune séance et deux appels rendent le même document.
'use strict';

const { orienter } = require('./orientation');

function ordreDuJour(demandes) {
  const aStatuer = demandes
    .map((demande) => orienter(demande))
    .filter((demande) => demande.instance === 'commission');
  return {
    // RESTE À FAIRE — dateSeance à lire dans le calendrier des séances.
    dateSeance: null,
    points: aStatuer.map((demande, rang) => ({
      rang: rang + 1,
      demandeId: demande.id,
      demandeur: demande.demandeur,
      montantSollicite: demande.montantSollicite,
    })),
  };
}

module.exports = { ordreDuJour };
