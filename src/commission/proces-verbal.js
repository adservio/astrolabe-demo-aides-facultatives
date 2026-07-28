// EXG-028 — le procès-verbal de séance reprend, pour chaque demande, l'avis
// social et la décision prise.
//
// État : le procès-verbal reprend la décision seule. L'avis du travailleur
// social (EXG-005) n'y figure pas : la pièce qui fonde la décision est absente
// du document qui l'officialise.
'use strict';

function procesVerbal(seance) {
  return {
    dateSeance: seance.dateSeance,
    points: (seance.points || []).map((point) => ({
      demandeId: point.demandeId,
      // RESTE À FAIRE — reprendre le sens et la motivation de l'avis social,
      // une fois l'avis rattaché au point d'ordre du jour.
      decision: point.decision ? point.decision.sens : 'non-statue',
      montantAttribue: point.decision ? point.decision.montantAttribue : null,
    })),
  };
}

module.exports = { procesVerbal };
