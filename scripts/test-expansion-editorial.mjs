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

import { createBossSession, getCurrentPhase, revealPhaseSolution, selectBossEncounter, submitPhaseAnswer } from '../js/core/learning/boss-engine.js';
import { createLearningEvent } from '../js/core/learning/events.js';
import { createProgressStore, MemoryStorage } from '../js/core/learning/progress-store.js';
import { generateTransferChallenge, getRegisteredModelClassifiers, mulberry32, recordTransferAttempt } from '../js/core/learning/transfer.js';
import { INTEGRADOR_1_CONFIG } from '../js/modules/jefes/integrador-1.js';
import { SIMULACRO_GLOBAL_CONFIG } from '../js/modules/jefes/simulacro-global.js';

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


test('las variantes de las ocho familias de modelos del clasificador se etiquetan como práctica intercalada', () => {
  const classifiers = getRegisteredModelClassifiers();
  assert.equal(classifiers.length, 8);
  for (const classifier of classifiers) {
    const challenges = classifier.generateChallenges(mulberry32(23), 23, 0);
    assert.ok(challenges.length > 0);
    for (const challenge of challenges) {
      assert.equal(challenge.stage, 'interleaving', challenge.id);
      assert.equal(challenge.transferDistance, 'near', challenge.id);
    }
  }
});

test('la práctica del clasificador conserva los metadatos sin reescribir el progreso anterior', () => {
  const storage = new MemoryStorage();
  let store = createProgressStore({ storage });
  const families = [
    'rational_vs_polynomial_domain',
    'radical_domain_and_symmetry',
    'logarithmic_exponential_inverse',
    'trigonometric_periodic_discrimination',
  ];

  const tasks = families.map(family => generateTransferChallenge({ family, allowUnseen: true, seed: 23, store }));
  for (const task of tasks) {
    assert.equal(task.transferDistance, 'near', task.family);
    assert.equal(task.stage, 'interleaving', task.family);
  }

  const { competencyIds } = tasks[0];
  const competencyId = competencyIds[0];
  recordTransferAttempt({
    store, competencyIds, exerciseId: 'historial-lejano', correct: true,
    stage: 'transfer', transferDistance: 'far',
  });
  const original = store.exportState().events[0];
  store = createProgressStore({ storage });
  const practiced = recordTransferAttempt({
    store,
    competencyIds,
    exerciseId: tasks[0].id,
    correct: true,
    representation: 'tabular',
    stage: tasks[0].stage,
    transferDistance: tasks[0].transferDistance,
  });
  assert.equal(practiced.transferDistance, 'near');
  const unlabeled = recordTransferAttempt({ store, competencyIds, exerciseId: 'sin-etiquetas', correct: true });
  assert.equal(unlabeled.transferDistance, 'near');
  assert.equal(unlabeled.stage, 'interleaving');
  store.recordLearningEvent(createLearningEvent({
    type: 'answer_submitted',
    moduleId: 'racionales-irracionales',
    exerciseId: 'traduccion-cercana',
    competencyIds,
    correct: true,
    representation: 'verbal',
    stage: 'transfer',
    transferDistance: 'near',
  }));
  assert.deepEqual(store.exportState().events[0], original);
  const entry = store.getCompetencyState(competencyId);
  assert.equal(entry.transferSuccessCount, 1);
  assert.ok(entry.representationsCovered.includes('verbal'));
  assert.ok(entry.representationsCovered.includes('tabular'));
});

test('los integradores guardan práctica cercana tanto al enviar como al revelar', () => {
  for (const [config, phaseCount] of [[INTEGRADOR_1_CONFIG, 20], [SIMULACRO_GLOBAL_CONFIG, 25]]) {
    const phases = config.encounters.flatMap(encounter => encounter.phases);
    assert.equal(phases.length, phaseCount);
    assert.ok(phases.every(phase => phase.transferDistance === 'near' && phase.stage !== 'transfer'));
    const storage = new MemoryStorage();
    const store = createProgressStore({ storage });
    const session = createBossSession(config, { storage, progressStore: store });
    const { phase } = getCurrentPhase(session);
    const correct = phase.options.find(option => option.correct).value;
    assert.equal(submitPhaseAnswer(session, correct).correct, true);
    selectBossEncounter(session, 0, 4);
    revealPhaseSolution(session);

    const [submitted, revealed] = store.exportState().events;
    assert.equal(submitted.type, 'answer_submitted');
    assert.equal(submitted.transferDistance, 'near');
    assert.equal(store.getCompetencyState(phase.competencyIds[0]).transferSuccessCount, 0);
    assert.equal(revealed.type, 'answer_submitted');
    assert.equal(revealed.solutionRevealed, true);
    assert.equal(revealed.transferDistance, 'near');
    assert.equal(revealed.assistance, 'solution_revealed');
    const restored = createBossSession(config, { storage, progressStore: store });
    assert.equal(getCurrentPhase(restored).phase.id, phases[4].id);
  }
});
