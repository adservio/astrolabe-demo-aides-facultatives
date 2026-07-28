// EXG-029 — un membre de commission ne prend pas part à la décision concernant
// un proche.
//
// État : le lien est signalé, le vote n'est pas empêché. Le membre signalé
// reste compté parmi les votants et le déport n'est pas inscrit au
// procès-verbal.
'use strict';

function membresEnConflit(seance, demande) {
  return (seance.membres || []).filter((membre) =>
    (membre.liensDeclares || []).includes(demande.demandeur.foyerId),
  );
}

function signalerConflits(seance, demande) {
  const enConflit = membresEnConflit(seance, demande);
  // RESTE À FAIRE — retirer ces membres des votants et tracer le déport au PV,
  // y compris quand aucun lien n'est finalement retenu.
  return {
    demandeId: demande.id,
    signales: enConflit.map((membre) => membre.id),
    votantsRetires: [],
  };
}

module.exports = { membresEnConflit, signalerConflits };
