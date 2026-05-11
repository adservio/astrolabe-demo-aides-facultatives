// EXG-001 — enregistrement d'une demande d'aide facultative.
'use strict';

const NATURES = ['secours-urgence', 'aide-alimentaire', 'maintien-energie', 'frais-obseques'];

function enregistrerDemande({ demandeur, nature, montantSollicite, urgence = false }) {
  if (!demandeur || !demandeur.identite) {
    throw new Error('Identité du demandeur obligatoire.');
  }
  if (!NATURES.includes(nature)) {
    throw new Error(`Nature d'aide inconnue : ${nature}`);
  }
  if (!Number.isFinite(montantSollicite) || montantSollicite <= 0) {
    throw new Error('Montant sollicité invalide.');
  }
  return {
    id: `dem-${demandeur.identite.numero}-${nature}`,
    demandeur,
    nature,
    montantSollicite,
    urgence,
    statut: 'enregistree',
  };
}

module.exports = { enregistrerDemande, NATURES };
