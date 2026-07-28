// EXG-020 — l'agent rattache une demande à un foyer existant par recherche sur
// le nom et la date de naissance du demandeur.
//
// État : la recherche ne porte que sur le nom. Deux homonymes ne sont pas
// départagés et le premier foyer trouvé l'emporte, sans que l'agent en soit
// averti.
'use strict';

function rechercherFoyer(foyers, critere) {
  const nom = String(critere.nom || '').trim().toLowerCase();
  if (nom.length === 0) return null;
  // RESTE À FAIRE — critere.dateNaissance n'est pas encore pris en compte.
  return (
    foyers.find((foyer) =>
      foyer.membres.some((membre) => membre.nom.toLowerCase() === nom),
    ) || null
  );
}

function rattacher(demande, foyers) {
  const foyer = rechercherFoyer(foyers, demande.demandeur);
  if (!foyer) return { ...demande, foyerId: null, rattachement: 'a-qualifier' };
  return { ...demande, foyerId: foyer.id, rattachement: 'automatique' };
}

module.exports = { rechercherFoyer, rattacher };
