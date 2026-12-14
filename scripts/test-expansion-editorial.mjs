import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHECKS_DATA as log } from '../js/modules/logaritmicas/index.js';
import { CHECKS_DATA as ratios } from '../js/modules/razones-trigonometricas/index.js';
import { CHECKS_DATA as trig } from '../js/modules/funciones-trigonometricas/index.js';
import {
  CHALLENGE_TYPES as logFamilies,
  generateLogChallenge,
  validateChallengeInput,
} from '../js/modules/logaritmicas/retos.js';
import {
  CHALLENGE_TYPES as ratioFamilies,
  generateTrigRatiosChallenge,
} from '../js/modules/razones-trigonometricas/retos.js';
import {
  CHALLENGE_TYPES as trigFamilies,
  generateTrigFunctionsChallenge,
} from '../js/modules/funciones-trigonometricas/retos.js';
import { validateTrigRatiosAttempt } from '../js/modules/razones-trigonometricas/logic.js';
import { validateTrigFunctionsAttempt } from '../js/modules/funciones-trigonometricas/logic.js';

const degrees = x => x * Math.PI / 180;
const questions = (module) => Object.values(module).flat();
const find = (module, id) => questions(module).find(q => q.id === id);

test('57 unchanged check IDs, no far or immediate delayed-recall labels; transfer only for the alternate area representation', () => {
  for (const [module, prefix, sections] of [[log, 'log', 6], [ratios, 'trigr', 6], [trig, 'trigf', 7]]) {
    const checks = questions(module);
    const expectedIds = Array.from({ length: sections }, (_, i) =>
      Array.from({ length: 3 }, (_, j) => `${prefix}-sec${i + 1}-q${j + 1}`),
    ).flat();
    assert.deepEqual(checks.map(q => q.id), expectedIds);
    assert.ok(checks.every(q => q.transferDistance === 'near' && q.stage !== 'retrieval'));
    assert.deepEqual(
      checks.filter(q => q.stage === 'transfer').map(q => q.id),
      module === ratios ? ['trigr-sec2-q3'] : [],
    );
  }
  assert.equal(find(log, 'log-sec3-q2').expected, '{28/27; 10}');
  assert.equal(find(trig, 'trigf-sec5-q3').expected, -1);
  assert.equal(find(log, 'log-sec5-q2').representation, 'symbolic');
  assert.equal(find(trig, 'trigf-sec3-q1').representation, 'symbolic');
  const unchangedGrader = find(ratios, 'trigr-sec6-q2');
  const x = Math.sqrt(426 ** 2 + 368 ** 2 - 2 * 426 * 368 * Math.cos(degrees(42)));
  assert.equal(x.toFixed(2), '289.65');
  assert.match(unchangedGrader.prompt, /42° entre sus direcciones de avance/);
  assert.match(unchangedGrader.solution, /289,65 m/);
  assert.equal(validateTrigRatiosAttempt({ ...unchangedGrader, input: '289,65' }).ok, true);
});

test('24 deterministic seeds for each of 26 local families still grade their accepted answers', () => {
  for (const [families, generate, validate] of [
    [logFamilies, generateLogChallenge, (q, input) => validateChallengeInput(q, input)],
    [ratioFamilies, generateTrigRatiosChallenge, (q, input) => validateTrigRatiosAttempt({ ...q, kind: q.inputKind, input })],
    [trigFamilies, generateTrigFunctionsChallenge, (q, input) => validateTrigFunctionsAttempt({ ...q, kind: q.inputKind, input })],
  ]) {
    for (const family of families) {
      for (let seed = 1; seed <= 24; seed++) {
        const q = generate(seed, family.id);
        assert.equal(q.stage, 'guided_practice', `${family.id} seed ${seed}`);
        assert.equal(q.transferDistance, 'near', `${family.id} seed ${seed}`);
        const answer = q.expected === 'no_existe' ? 'no existe'
          : Array.isArray(q.expected) ? `(${q.expected.join('; ')})` : String(q.expected);
        assert.equal(validate(q, answer).ok, true, `${family.id} seed ${seed}`);
      }
    }
  }
});

test('seeded numerical values match the conditions in the prompts', () => {
  const seen = { decayRates: new Set(), observations: new Set() };
  for (let seed = 1; seed <= 24; seed++) {
    const q = generateLogChallenge(seed, 'modelo_tiempo_y_escala_richter');
    const k = q.prompt.match(/e\^\(−([\d,]+)·t\)/)?.[1];
    if (k) {
      seen.decayRates.add(k);
      const expected = Math.log(2) / Number(k.replace(',', '.'));
      assert.equal(q.expected, Number(expected.toFixed(2)));
      for (const passage of [...q.hints.slice(1), ...q.solution, q.explanation]) {
        assert.ok(passage.includes(k));
      }
    }
    const r = generateTrigRatiosChallenge(seed, 'double_observation_height');
    const sameSide = r.badge.includes('Mismo Lado');
    seen.observations.add(sameSide);
    if (sameSide) {
      assert.match(r.prompt, /misma altura que el pie del árbol/);
      assert.match(r.prompt, /recta que une la primera posición con el pie/);
      const [beta, delta, alpha] = r.prompt.match(/(\d+)°.*retroceder (\d+) m.*pasa a ser de (\d+)°/).slice(1).map(Number);
      const expected = delta / (1 / Math.tan(degrees(alpha)) - 1 / Math.tan(degrees(beta)));
      assert.equal(r.expected, Number(expected.toFixed(2)));
    } else {
      assert.match(r.prompt, /a la misma cota/);
      assert.match(r.prompt, /está entre A y B/);
      const [alpha, beta, h] = r.prompt.match(/(\d+)° desde A y (\d+)° desde B.*desnivel hasta la cima es de (\d+) m/).slice(1).map(Number);
      const expected = h * (1 / Math.tan(degrees(alpha)) + 1 / Math.tan(degrees(beta)));
      assert.equal(r.expected, Number(expected.toFixed(2)));
    }
  }
  assert.deepEqual(seen.decayRates, new Set(['0,231', '0,3', '0,05']));
  assert.equal(seen.observations.size, 2);
});
