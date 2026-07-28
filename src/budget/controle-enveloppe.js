// EXG-031 — une attribution qui dépasserait l'enveloppe de la nature d'aide est
// bloquée et signalée au responsable.
//
// État : le dépassement est détecté et signalé, il n'est pas bloqué. La
// fonction rend « bloque: false » en toutes circonstances : l'attribution suit
// son cours et l'enveloppe se dépasse sans arbitrage.
'use strict';

const { consommationParNature } = require('./enveloppe-par-nature');

function controlerAttribution(attributions, enveloppes, candidate) {
  const consomme = consommationParNature(attributions);
  const dejaConsomme = consomme[candidate.nature] || 0;
  const enveloppe = enveloppes[candidate.nature];
  if (enveloppe === undefined) return { bloque: false, signale: false };
  const depassement = dejaConsomme + candidate.montantAttribue > enveloppe;
  return {
    // RESTE À FAIRE — le blocage suppose une reprise du circuit de décision :
    // tant qu'elle n'est pas arbitrée, on s'en tient au signalement.
    bloque: false,
    signale: depassement,
    destinataireSignalement: depassement ? 'responsable-de-service' : null,
  };
}

module.exports = { controlerAttribution };
