// EXG-005 — avis motivé du travailleur social, préalable à toute décision.
'use strict';

const SENS = ['favorable', 'defavorable'];

function rendreAvis(demande, { sens, motivation, auteur }) {
  if (!SENS.includes(sens)) throw new Error(`Sens d'avis inconnu : ${sens}`);
  if (!motivation || motivation.trim().length === 0) {
    throw new Error('Un avis doit être motivé.');
  }
  return { ...demande, avis: { sens, motivation, auteur }, statut: 'avis-rendu' };
}

module.exports = { rendreAvis, SENS };
