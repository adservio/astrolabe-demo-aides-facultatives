const test = require('node:test');
const assert = require('node:assert');
const { tracerModification } = require('../src/dossier/tracabilite');

test('EXG-013 — une modification sans auteur est refusée', () => {
  assert.throws(() => tracerModification([], { demandeId: 'dem-1', champ: 'montant', horodatage: '2026-06-01' }));
});

test('EXG-013 — la modification est journalisée', () => {
  const j = tracerModification([], {
    demandeId: 'dem-1', auteur: 'agent-07', champ: 'montantSollicite',
    avant: 180, apres: 220, horodatage: '2026-06-01T10:00:00Z',
  });
  assert.strictEqual(j.length, 1);
  assert.strictEqual(j[0].auteur, 'agent-07');
});
