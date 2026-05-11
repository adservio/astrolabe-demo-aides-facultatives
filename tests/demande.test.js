const test = require('node:test');
const assert = require('node:assert');
const { enregistrerDemande } = require('../src/dossier/demande');

test('EXG-001 — une demande valide est enregistrée', () => {
  const d = enregistrerDemande({
    demandeur: { identite: { numero: '4471' }, foyerId: 'foy-12' },
    nature: 'aide-alimentaire',
    montantSollicite: 180,
  });
  assert.strictEqual(d.statut, 'enregistree');
  assert.strictEqual(d.montantSollicite, 180);
});

test('EXG-001 — une nature inconnue est refusée', () => {
  assert.throws(() =>
    enregistrerDemande({
      demandeur: { identite: { numero: '4471' } },
      nature: 'aide-inconnue',
      montantSollicite: 100,
    }),
  );
});
