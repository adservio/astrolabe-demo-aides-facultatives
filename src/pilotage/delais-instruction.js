// EXG-034 — le délai moyen d'instruction est calculé par nature d'aide, sur les
// demandes closes.
//
// État : seule la moyenne globale est calculée. La ventilation par nature rend
// un objet vide, et une demande close sans décision compte pour un délai nul —
// ce qui fait passer un abandon pour une instruction rapide.
'use strict';

function joursEntre(debut, fin) {
  const ecart = Date.parse(fin) - Date.parse(debut);
  return Number.isFinite(ecart) ? Math.round(ecart / 86400000) : 0;
}

function delaiMoyenGlobal(demandes) {
  const closes = demandes.filter((demande) => demande.statut === 'close');
  if (closes.length === 0) return null;
  const total = closes.reduce(
    (somme, demande) =>
      somme + joursEntre(demande.dateReception, demande.dateDecision),
    0,
  );
  return Math.round(total / closes.length);
}

// RESTE À FAIRE — même calcul, ventilé par nature d'aide, et exclusion des
// demandes closes sans décision.
function delaiMoyenParNature() {
  return {};
}

module.exports = { delaiMoyenGlobal, delaiMoyenParNature, joursEntre };
