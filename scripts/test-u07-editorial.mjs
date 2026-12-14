import assert from 'node:assert/strict';
import test from 'node:test';
import { CHECKS_DATA } from '../js/modules/racionales-irracionales/index.js';
import {
  CHALLENGE_TYPES,
  generateRiChallenge,
} from '../js/modules/racionales-irracionales/retos.js';
import { validateRiAttempt } from '../js/modules/racionales-irracionales/logic.js';

test('la Unidad 07 conserva los 18 chequeos y no cuenta el pizarrón como transferencia o repaso demorado', () => {
  assert.equal(Object.keys(CHECKS_DATA).length, 6);

  for (const [section, questions] of Object.entries(CHECKS_DATA)) {
    const n = section.replace('sec-', '');
    assert.deepEqual(questions.map(({ id }) => id), [1, 2, 3].map((i) => `ri-sec${n}-q${i}`));
    for (const question of questions) {
      assert.equal(question.transferDistance, 'near', question.id);
      assert.ok(['exploration', 'guided_practice'].includes(question.stage), question.id);
      assert.notEqual(question.representation, 'graphical', question.id);
    }
  }

  const simplify = CHECKS_DATA['sec-1'][0];
  assert.equal(simplify.requireSameDomain, false);
  assert.equal(simplify.requireSimplified, true);
  assert.equal(CHECKS_DATA['sec-1'][1].expected, 'R - {-3; 0}');
});

test('las seis familias generativas separan la práctica de la evidencia de transferencia', () => {
  for (const { id } of CHALLENGE_TYPES) {
    for (let seed = 0; seed < 64; seed += 1) {
      const exercise = generateRiChallenge(seed, id);
      assert.equal(exercise.transferDistance, 'near', `${id} / seed ${seed}`);
      assert.equal(exercise.stage, 'guided_practice', `${id} / seed ${seed}`);
      assert.equal(exercise.representation, 'symbolic', `${id} / seed ${seed}`);
      assert.equal(validateRiAttempt({
        kind: exercise.inputKind,
        input: String(exercise.expected),
        expected: exercise.expected,
        requireSameDomain: exercise.requireSameDomain ?? true,
        requireSimplified: exercise.requireSimplified ?? false,
        diagContext: exercise.diagContext,
      }).ok, true, exercise.prompt);
    }
  }
});

test('cada ecuación generada tiene pistas, diagnóstico y solución coherentes con la matemática', () => {
  // Casos comprobados directamente en la ecuación original, no derivados del solver.
  const expectedByEquation = {
    '√(x + 6) = x': { candidates: [-2, 3], solutions: [3], discarded: [-2] },
    '√(x − 3) = x − 3': { candidates: [3, 4], solutions: [3, 4], discarded: [] },
    '√(x + 5) = x − 1': { candidates: [-1, 4], solutions: [4], discarded: [-1] },
    '√(x + 4) = x − 2': { candidates: [0, 5], solutions: [5], discarded: [0] },
    '√(x + 7) = x + 1': { candidates: [-3, 2], solutions: [2], discarded: [-3] },
  };

  const seen = new Set();
  for (let seed = 0; seed < 64; seed += 1) {
    const exercise = generateRiChallenge(seed, 'irrational_domain_and_equations');
    if (exercise.inputKind !== 'solution_set') continue;
    const equation = exercise.prompt.split(': ')[1];
    const expected = expectedByEquation[equation];
    assert.ok(expected, equation);
    seen.add(equation);
    const set = `{${expected.solutions.join('; ')}}`;
    assert.equal(exercise.expected, set, equation);
    assert.deepEqual(exercise.diagContext.extraneousRoots, expected.discarded, equation);
    assert.ok(exercise.hints[1].replaceAll('−', '-').endsWith(`${expected.candidates.join('; ')}.`), equation);
    for (const solution of expected.solutions) {
      assert.ok(exercise.explanation.includes(`x = ${solution} verifica:`), equation);
    }
    for (const discarded of expected.discarded) {
      assert.ok(exercise.explanation.replaceAll('−', '-').includes(`x = ${discarded} es solución extraviada:`), equation);
    }
  }
  assert.equal(seen.size, Object.keys(expectedByEquation).length);
});
