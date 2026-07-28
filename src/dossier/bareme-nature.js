// EXG-021 — le montant sollicité est contrôlé contre le barème annuel de la
// nature d'aide demandée.
//
// État : le barème 2026 est écrit en dur. La table des barèmes votés chaque
// année par le conseil d'administration n'est pas lue : une demande reçue en
// 2027 sera contrôlée avec les montants de 2026.
'use strict';

const BAREME_2026_EUROS = {
  'secours-urgence': 300,
  'aide-alimentaire': 450,
  'maintien-energie': 600,
  'frais-obseques': 1200,
};

function plafondNature(nature, anneeReception) {
  // RESTE À FAIRE — anneeReception est ignorée faute de table des barèmes.
  return BAREME_2026_EUROS[nature] !== undefined
    ? BAREME_2026_EUROS[nature]
    : null;
}

function controlerMontant(demande) {
  const plafond = plafondNature(demande.nature, demande.anneeReception);
  if (plafond === null) return { conforme: true, plafond: null };
  return { conforme: demande.montantSollicite <= plafond, plafond };
}

module.exports = { controlerMontant, plafondNature, BAREME_2026_EUROS };
