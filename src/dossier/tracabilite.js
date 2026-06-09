// EXG-013 — traçabilité des modifications d'une demande après enregistrement.
'use strict';

function tracerModification(journal, { demandeId, auteur, champ, avant, apres, horodatage }) {
  if (!auteur) throw new Error('Auteur de la modification obligatoire.');
  if (!horodatage) throw new Error('Horodatage obligatoire.');
  journal.push({ demandeId, auteur, champ, avant, apres, horodatage });
  return journal;
}

module.exports = { tracerModification };
