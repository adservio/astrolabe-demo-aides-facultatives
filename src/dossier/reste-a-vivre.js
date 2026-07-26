// EXG-002 — calcul du reste à vivre du foyer.
// Cas limite documenté : un reste à vivre négatif est conservé tel quel.
'use strict';

function calculerResteAVivre({ ressources, charges, unitesConsommation }) {
  if (!Number.isFinite(unitesConsommation) || unitesConsommation <= 0) {
    throw new Error("Nombre d'unités de consommation invalide.");
  }
  const totalRessources = ressources.reduce((s, r) => s + r.montant, 0);
  const totalCharges = charges.reduce((s, c) => s + c.montant, 0);
  // Volontairement NON borné à zéro : un reste à vivre négatif caractérise la
  // situation que l'aide doit corriger (cf. spécification, cas limite EXG-002).
  return (totalRessources - totalCharges) / unitesConsommation;
}

module.exports = { calculerResteAVivre };
