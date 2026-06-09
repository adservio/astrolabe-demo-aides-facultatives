// EXG-011 — consultation de l'historique complet des demandes d'un foyer.
'use strict';

function historiqueFoyer(demandes, foyerId) {
  return demandes
    .filter((d) => d.demandeur.foyerId === foyerId)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .map((d) => ({
      id: d.id,
      date: d.date,
      nature: d.nature,
      montantSollicite: d.montantSollicite,
      montantAttribue: d.decision ? d.decision.montantAttribue : null,
      sens: d.decision ? d.decision.sens : 'en-instruction',
    }));
}

module.exports = { historiqueFoyer };
