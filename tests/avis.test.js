const test = require('node:test');
const assert = require('node:assert');
const { rendreAvis } = require('../src/commission/avis');

test('EXG-005 — un avis sans motivation est refusé', () => {
  assert.throws(() => rendreAvis({}, { sens: 'favorable', motivation: '  ', auteur: 'ts-01' }));
});

test('EXG-005 — un avis motivé est enregistré', () => {
  const d = rendreAvis({}, { sens: 'defavorable', motivation: 'Ressources supérieures au barème.', auteur: 'ts-01' });
  assert.strictEqual(d.statut, 'avis-rendu');
});
