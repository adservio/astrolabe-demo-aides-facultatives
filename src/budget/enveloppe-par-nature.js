// EXG-030 — l'enveloppe annuelle est suivie par nature d'aide, et non seulement
// en montant global.
//
// État : le total global est juste, la ventilation ne l'est qu'à moitié. Deux
// natures sur quatre n'ont pas de ligne budgétaire dans le référentiel : elles
// tombent dans « autres », où elles ne sont plus suivies.
'use strict';

const NATURES_SUIVIES = ['secours-urgence', 'aide-alimentaire'];

function consommationParNature(attributions) {
  const parNature = { autres: 0 };
  for (const attribution of attributions) {
    if (NATURES_SUIVIES.includes(attribution.nature)) {
      parNature[attribution.nature] =
        (parNature[attribution.nature] || 0) + attribution.montantAttribue;
    } else {
      // RESTE À FAIRE — maintien-energie et frais-obseques ne sont pas suivis
      // séparément, faute de ligne budgétaire dédiée.
      parNature.autres += attribution.montantAttribue;
    }
  }
  return parNature;
}

function consommationGlobale(attributions) {
  return attributions.reduce(
    (total, attribution) => total + attribution.montantAttribue,
    0,
  );
}

module.exports = { consommationParNature, consommationGlobale, NATURES_SUIVIES };
