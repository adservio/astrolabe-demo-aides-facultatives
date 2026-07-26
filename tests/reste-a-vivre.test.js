const test = require('node:test');
const assert = require('node:assert');
const { calculerResteAVivre } = require('../src/dossier/reste-a-vivre');

test('EXG-002 — reste à vivre nominal', () => {
  const r = calculerResteAVivre({
    ressources: [{ montant: 1200 }],
    charges: [{ montant: 700 }],
    unitesConsommation: 2,
  });
  assert.strictEqual(r, 250);
});

test('EXG-002 — un reste à vivre négatif est conservé tel quel', () => {
  const r = calculerResteAVivre({
    ressources: [{ montant: 600 }],
    charges: [{ montant: 900 }],
    unitesConsommation: 1.5,
  });
  assert.ok(r < 0, 'la valeur négative ne doit pas être ramenée à zéro');
});
