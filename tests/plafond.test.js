const test = require('node:test');
const assert = require('node:assert');

// EXG-010 — plafond annuel de 1 500 € par foyer.
// Le module n'existe pas encore : le test échoue, et l'intégration continue
// avec lui. Il est conservé volontairement — le supprimer masquerait l'écart.
test('EXG-010 — le cumul annuel par foyer est plafonné à 1 500 €', () => {
  const { ecreterAuPlafond } = require('../src/commission/plafond');
  assert.strictEqual(ecreterAuPlafond({ cumulAnnuel: 1400, montantAttribue: 300 }), 100);
});
