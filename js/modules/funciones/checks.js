/**
 * @file js/modules/funciones/checks.js
 * Chequeos graduados (10 ejercicios, 2 por competencia en las 4 pestañas) para Funciones.
 */

import { h, mount, chalkIcon } from '../../core/dom.js';
import { fmt, INF, iv, formatSet } from '../../core/math-format.js';
import { react } from '../../core/vn.js';
import { playSuccess, playError } from '../../core/sound.js';
import { parseIntervalSet, parseNumberToken } from '../circuitos/logic.js';
import {
  equivalentFnAnswer,
  diagnoseFunction,
  parseLinearExpr,
} from './logic.js';
import { recordFnAttempt } from './learning-adapter.js';
import { FUNCTIONS_DIAGNOSTIC_TAXONOMY } from './competencies-map.js';

export const PROGRESS_KEY = 'funciones:progreso:v1';

export function getProgress() {
  try {
    if (typeof localStorage === 'undefined' || !localStorage.getItem) return {};
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveProgress(key, mode = 'independent') {
  if (!key || typeof key !== 'string') return getProgress();
  const state = getProgress();
  const prev = state[key];
  state[key] = prev === 'assisted' || mode === 'assisted' ? 'assisted' : 'independent';
  try {
    if (typeof localStorage !== 'undefined' && localStorage.setItem) {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
    }
  } catch {}
  return state;
}

export const CHECKS_DATA = Object.freeze([
  // Tab 1: panel-scanner (3 checks)
  {
    id: 'fn-check-1',
    sectionId: 'panel-scanner',
    competencyId: 'functions.concept_and_uniqueness',
    prerequisiteIds: [],
    family: 'function_uniqueness',
    representation: 'graphical',
    difficulty: 1,
    stage: 'guided_practice',
    transferDistance: 'near',
    diagnosticIds: ['vertical_line_two_outputs_ignored'],
    type: 'choice',
    prompt: 'Para la relación x = 4 − y², se declara como dominio x ≤ 4. ¿Cada entrada tiene exactamente una salida?',
    options: [
      'No: para x = 3 hay dos salidas distintas, y = −1 e y = 1',
      'Sí: para x = 4 hay una única salida, y = 0',
      'Sí: todos los x del dominio declarado tienen al menos una salida',
    ],
    expected: 0,
    trapMap: {
      1: 'vertical_line_two_outputs_ignored',
      2: 'vertical_line_two_outputs_ignored',
    },
    hints: [
      'Que una entrada tenga salida garantiza existencia. Revisá también unicidad para cada entrada.',
      'Sustituí x = 3 en la ecuación y despejá y².',
      'Cada signo de y que satisface y² = 1 da un punto diferente de la misma vertical.',
    ],
    solution: [
      'Con x = 3, la ecuación 3 = 4 − y² equivale a y² = 1.',
      'Encontramos dos valores, y = 1 e y = −1, para la misma entrada.',
      'La relación falla la condición de unicidad en el dominio declarado.',
    ],
  },
  {
    id: 'fn-check-2',
    sectionId: 'panel-scanner',
    competencyId: 'functions.concept_and_uniqueness',
    prerequisiteIds: [],
    family: 'function_uniqueness',
    representation: 'graphical',
    difficulty: 2,
    stage: 'transfer',
    transferDistance: 'near',
    diagnosticIds: ['vertical_line_two_outputs_ignored'],
    type: 'choice',
    prompt: 'En f(x) = |x| − 1, dos entradas distintas (x = −2 y x = 2) tienen la misma salida y = 1. ¿Eso impide que sea función?',
    options: [
      'No lo impide: es función porque cada x tiene una única salida (solo falla la inyectividad)',
      'Sí lo impide: una función nunca puede repetir valores de y',
      'Solo deja de ser función si se repite el vértice',
    ],
    expected: 0,
    trapMap: {
      1: 'vertical_line_two_outputs_ignored',
      2: 'vertical_line_two_outputs_ignored',
    },
    hints: [
      'Distinguí unicidad (prueba vertical) de inyectividad (prueba horizontal).',
      'La definición de función prohíbe que una misma entrada x dé dos salidas, no que dos x distintas compartan una salida.',
      'Verificá cuántas veces corta una recta vertical a la gráfica en V de |x| − 1.',
    ],
    solution: [
      'Cada recta vertical corta exactamente una vez a la gráfica de f(x) = |x| − 1.',
      'Que f(−2) = f(2) = 1 significa únicamente que f no es inyectiva, no que deje de ser función.',
      'Es función de dominio ℝ e imagen [−1; +∞).',
    ],
  },
  {
    id: 'fn-check-3',
    sectionId: 'panel-scanner',
    competencyId: 'functions.domain_image_and_sign_sets',
    prerequisiteIds: ['functions.concept_and_uniqueness'],
    family: 'domain_image_and_signs',
    representation: 'symbolic',
    difficulty: 2,
    stage: 'guided_practice',
    transferDistance: 'near',
    diagnosticIds: ['closed_bracket_on_excluded_point_or_extremum', 'read_y_axis_instead_of_x_for_sets'],
    type: 'interval',
    prompt: 'Escribí el dominio Dom(f) de f(x) = 2/(x + 3) − 4 (por ejemplo R - {a} o como unión de intervalos).',
    placeholder: 'Ej: R - {a}',
    expectedSet: [iv(-INF, -3, false, false), iv(-3, INF, false, false)],
    trapIncludedAsymptote: true,
    hints: [
      'Buscá la expresión que aparece como divisor.',
      'Igualá x + 3 a cero para hallar el único valor real excluido.',
      'Escribí el conjunto de reales sin ese valor puntual.',
    ],
    solution: [
      'Para poder dividir hace falta que x + 3 ≠ 0, es decir, x ≠ −3.',
      'Todos los otros reales están permitidos.',
      'Dom(f) = ℝ − {−3} = (−∞; −3) ∪ (−3; +∞).',
    ],
  },

  // Tab 2: panel-radiografia (3 checks)
  {
    id: 'fn-check-4',
    sectionId: 'panel-radiografia',
    competencyId: 'functions.domain_image_and_sign_sets',
    prerequisiteIds: ['functions.concept_and_uniqueness'],
    family: 'domain_image_and_signs',
    representation: 'graphical',
    difficulty: 2,
    stage: 'guided_practice',
    transferDistance: 'near',
    diagnosticIds: ['closed_bracket_on_excluded_point_or_extremum', 'read_y_axis_instead_of_x_for_sets'],
    type: 'interval',
    prompt: 'Un estudio usa la curva de la Radiografía solo entre x = −2 y x = 3, con ambos bordes incluidos. Escribí el conjunto de positividad en ese dominio restringido.',
    placeholder: 'Ej: [a; b) U (c; d]',
    expectedSet: [iv(0, 3, false, true)],
    trapClosedExtremumSet: [iv(0, 3, true, true)],
    hints: [
      'Marcá primero el segmento del eje X donde está permitido leer la gráfica.',
      'Dentro de ese dominio, la altura pasa de negativa a positiva en x = 0.',
      'Excluí el cero e incluí el borde 3 si la altura de la curva allí es positiva.',
    ],
    solution: [
      'El nuevo dominio es [−2; 3]. La rama por encima del eje X dentro del dominio empieza después de 0.',
      'El 0 da altura cero. En el borde incluido x = 3, la altura todavía es positiva.',
      'La intersección del conjunto original de positividad con el dominio restringido es (0; 3].',
    ],
  },
  {
    id: 'fn-check-5',
    sectionId: 'panel-radiografia',
    competencyId: 'functions.monotonicity_extrema_and_continuity',
    prerequisiteIds: ['functions.domain_image_and_sign_sets'],
    family: 'monotonicity_and_extrema',
    representation: 'graphical',
    difficulty: 2,
    stage: 'guided_practice',
    transferDistance: 'near',
    diagnosticIds: ['read_y_axis_instead_of_x_for_sets', 'closed_bracket_on_excluded_point_or_extremum'],
    type: 'interval',
    prompt: 'Mirá la Radiografía. Si conservás solo las entradas de [−1; 1] y cambiás el signo de cada altura para obtener g(x) = −f(x), ¿en qué intervalo es estrictamente decreciente g? Incluí los límites cuando el intervalo pertenezca al dominio de g.',
    placeholder: 'Ej: [a; b]',
    expectedSet: [iv(-1, 1, true, true)],
    hints: [
      'Primero ubicá el tramo [−1; 1] en el eje X y leé la monotonía de f en ese tramo.',
      'Multiplicar alturas por −1 invierte las comparaciones entre ellas.',
      'Los extremos −1 y 1 pertenecen al dominio nuevo y también cumplen la comparación estricta con las entradas interiores.',
    ],
    solution: [
      'Si −1 ≤ u < v ≤ 1, la curva f está en su tramo creciente, así que f(u) < f(v).',
      'Multiplicar por −1 da g(u) > g(v), de modo que g es estrictamente decreciente.',
      'La comparación vale también para los bordes incluidos: el intervalo pedido es [−1; 1].',
    ],
  },
  {
    id: 'fn-check-6',
    sectionId: 'panel-radiografia',
    competencyId: 'functions.monotonicity_extrema_and_continuity',
    prerequisiteIds: ['functions.domain_image_and_sign_sets'],
    family: 'monotonicity_and_extrema',
    representation: 'graphical',
    difficulty: 2,
    stage: 'retrieval',
    transferDistance: 'near',
    diagnosticIds: ['confused_negative_with_decreasing', 'read_y_axis_instead_of_x_for_sets'],
    type: 'choice',
    prompt: 'Un registro continuo y afín va del punto (1; 8) al punto (4; 2). En el intervalo (1; 4), ¿qué signo tienen sus alturas y cómo cambian?',
    options: [
      'Las alturas son positivas y decrecen',
      'Las alturas son positivas y crecen',
      'Las alturas son negativas porque decrecen',
    ],
    expected: 0,
    trapMap: {
      1: 'confused_negative_with_decreasing',
      2: 'confused_negative_with_decreasing',
    },
    hints: [
      'Las alturas de un segmento se mantienen entre las alturas de sus extremos.',
      'Avanzá de x = 1 a x = 4 y compará el orden de sus alturas.',
      'Ubicación relativa al eje X y dirección del movimiento son dos preguntas distintas.',
    ],
    solution: [
      'Todas las alturas del segmento están entre 2 y 8, de modo que son positivas.',
      'La altura baja de 8 a 2 a medida que x crece de 1 a 4.',
      'En (1; 4) las alturas son positivas y estrictamente decrecientes.',
    ],
  },

  // Tab 3: panel-secante (2 checks)
  {
    id: 'fn-check-7',
    sectionId: 'panel-secante',
    competencyId: 'functions.average_rate_of_change',
    prerequisiteIds: ['functions.domain_image_and_sign_sets'],
    family: 'average_rate_of_change',
    representation: 'tabular',
    difficulty: 2,
    stage: 'guided_practice',
    transferDistance: 'near',
    diagnosticIds: ['inverted_tcp_ratio_dx_over_dy'],
    type: 'number',
    prompt: 'Una cámara de enfriamiento registra 24 °C a las 3 h y 16 °C a las 5 h. ¿Cuál es la tasa de cambio promedio en ese intervalo, en °C/h?',
    placeholder: 'Ej: número en °C/h',
    expected: -4,
    trapInvertedTcp: -0.25,
    hints: [
      'La tasa es la variación de la salida dividida por la variación de la entrada.',
      'Ordená ambos incrementos como valor final menos valor inicial.',
      'Dividí ΔT por Δt y conservá el signo del numerador.',
    ],
    solution: [
      'ΔT = 16 − 24 = −8 °C.',
      'Δt = 5 − 3 = 2 h.',
      'La tasa es −8 °C / 2 h = −4 °C/h: la temperatura bajó en promedio 4 °C por hora.',
    ],
  },
  {
    id: 'fn-check-8',
    sectionId: 'panel-secante',
    competencyId: 'functions.average_rate_of_change',
    prerequisiteIds: ['functions.domain_image_and_sign_sets'],
    family: 'average_rate_of_change',
    representation: 'conceptual',
    difficulty: 2,
    stage: 'transfer',
    transferDistance: 'far',
    diagnosticIds: ['inverted_tcp_ratio_dx_over_dy'],
    type: 'choice',
    prompt: '¿Qué diferencia matemática hay entre Δy = 0 (con Δx ≠ 0) y Δx = 0 al calcular la TCP?',
    options: [
      'Con Δy = 0 la TCP vale 0 (secante horizontal); con Δx = 0 no está definida por división por cero',
      'Ambos casos dan TCP = 0 porque no hubo cambio neto',
      'Con Δy = 0 no existe TCP, mientras que con Δx = 0 vale Δx / Δy',
    ],
    expected: 0,
    trapMap: {
      1: 'inverted_tcp_ratio_dx_over_dy',
      2: 'inverted_tcp_ratio_dx_over_dy',
    },
    hints: [
      'Mirá el numerador y el denominador de la fórmula TCP = Δy / Δx.',
      'Cero dividido un número distinto de cero existe y da 0; dividir por cero en el denominador es imposible en ℝ.',
      'Distinguí el caso de dos instantes con la misma altura (tasa cero) del caso de dos instantes idénticos.',
    ],
    solution: [
      'Si Δy = 0 y Δx ≠ 0, entonces TCP = 0 / Δx = 0 (por ejemplo, cuando una pelota sube y vuelve a la misma altura).',
      'Si Δx = 0 (x₁ = x₂), el denominador es 0 y la fracción Δy / 0 no está definida.',
      'Por eso hacen falta dos instantes distintos para medir una tasa promedio.',
    ],
  },

  // Tab 4: panel-inversa (2 checks)
  {
    id: 'fn-check-9',
    sectionId: 'panel-inversa',
    competencyId: 'functions.bijectivity_and_inverse',
    prerequisiteIds: ['functions.monotonicity_extrema_and_continuity'],
    family: 'bijectivity_and_inverse',
    representation: 'symbolic',
    difficulty: 2,
    stage: 'guided_practice',
    transferDistance: 'near',
    diagnosticIds: ['inverted_inverse_operations_wrong_order'],
    type: 'linear_expr',
    prompt: 'Para f(x) = 4x + 3, escribí la fórmula de su función inversa f⁻¹(x).',
    placeholder: 'Ej: (x + a)/b',
    expectedM: 0.25,
    expectedB: -0.75,
    hints: [
      'Partí de y = 4x + 3 y despejá x conservando la igualdad.',
      'Primero deshacé la suma, restando 3 a ambos miembros.',
      'Después dividí por 4 y renombrá la variable independiente como x.',
    ],
    solution: [
      'Restar 3 da y − 3 = 4x.',
      'Dividir por 4 deja x = (y − 3)/4.',
      'Entonces f⁻¹(x) = (x − 3)/4. Como f(1) = 7, comprobá que f⁻¹(7) = 1.',
    ],
  },
  {
    id: 'fn-check-10',
    sectionId: 'panel-inversa',
    competencyId: 'functions.bijectivity_and_inverse',
    prerequisiteIds: ['functions.monotonicity_extrema_and_continuity'],
    family: 'bijectivity_and_inverse',
    representation: 'graphical',
    difficulty: 3,
    stage: 'transfer',
    transferDistance: 'far',
    diagnosticIds: ['inverted_inverse_operations_wrong_order', 'vertical_line_two_outputs_ignored'],
    type: 'choice',
    prompt: '¿Por qué una función lineal constante f(x) = b (pendiente m = 0) no posee función inversa en ℝ?',
    options: [
      'Porque no es inyectiva (todas las x colapsan en b) y su reflejo x = b falla la prueba de la recta vertical',
      'Porque su gráfica no corta al eje X',
      'Porque al invertirla da f⁻¹(x) = x − b',
    ],
    expected: 0,
    trapMap: {
      1: 'inverted_inverse_operations_wrong_order',
      2: 'inverted_inverse_operations_wrong_order',
    },
    hints: [
      'Preguntate si dada la salida y = b podés recuperar de manera única qué entrada x la generó.',
      'En el espejo y = x, la recta horizontal y = b se refleja en una recta vertical x = b.',
      'Conectá la falta de inyectividad de f con la pérdida de unicidad en la relación reflejada.',
    ],
    solution: [
      'Si m = 0, infinitos valores de x producen exactamente la misma salida b: f no es inyectiva.',
      'Al reflejar y = b respecto de y = x se obtiene la recta vertical x = b, donde una sola entrada tiene infinitas salidas.',
      'Además, despejar x requeriría dividir por m = 0, lo cual es imposible en ℝ.',
    ],
  },
]);

export function createCheckBlock(host, checks, sectionId, { onAttempt, onComplete } = {}) {
  if (!host) return null;

  const listEl = h('div', { class: 'fn-checks-list' });
  const cards = checks.map((q, idx) => {
    const storageKey = `${sectionId}:${idx}`;
    let hintStep = 0;
    let solutionRevealed = false;
    let recordedCorrect = false;
    let selectedChoice = null;

    let controlNode;
    let inputEl = null;
    let choiceBtns = [];
    const preview = h('p', { class: 'pr-check__preview fn-check__preview', 'aria-live': 'polite' }, 'Interpretado como: —');

    if (q.type === 'choice') {
      choiceBtns = q.options.map((opt, optIdx) => {
        const btn = h('button', { type: 'button', class: 'chip chip--ghost', 'aria-pressed': 'false' }, opt);
        btn.addEventListener('click', () => {
          selectedChoice = optIdx;
          choiceBtns.forEach((b, j) => {
            b.classList.toggle('is-active', j === optIdx);
            b.classList.toggle('chip--ghost', j !== optIdx);
            b.setAttribute('aria-pressed', String(j === optIdx));
          });
          preview.textContent = `Interpretado como: ${opt}`;
        });
        return btn;
      });
      controlNode = h('div', { class: 'fn-choice-group', role: 'group', 'aria-label': `Opciones del chequeo ${idx + 1}` }, ...choiceBtns);
    } else {
      inputEl = h('input', {
        type: 'text',
        inputmode: q.type === 'number' ? 'decimal' : 'text',
        class: 'fn-check__input',
        placeholder: q.placeholder || 'Ingresá tu respuesta...',
        autocomplete: 'off',
        'aria-label': `Respuesta del chequeo ${idx + 1}: ${q.prompt}`,
      });
      inputEl.addEventListener('input', () => {
        const raw = inputEl.value.trim();
        if (!raw) {
          preview.textContent = 'Interpretado como: —';
          return;
        }
        if (q.type === 'number') {
          const n = parseNumberToken(raw.replace(',', '.'));
          preview.textContent = Number.isFinite(n)
            ? `Interpretado como: ${fmt(n, 4)}`
            : `Interpretado como: ${raw} (formato inválido)`;
        } else if (q.type === 'linear_expr') {
          const lin = parseLinearExpr(raw);
          preview.textContent = lin
            ? `Interpretado como: ${fmt(lin.m, 3)}·x ${lin.b >= 0 ? '+' : '−'} ${fmt(Math.abs(lin.b), 3)}`
            : `Interpretado como: ${raw} (expresión incompleta)`;
        } else {
          const parsed = parseIntervalSet(raw);
          preview.textContent = parsed.ok
            ? `Interpretado como: ${formatSet(parsed.intervals)}`
            : `Interpretado como: ${raw} (formato incompleto)`;
        }
      });
      controlNode = inputEl;
    }

    const feedback = h('p', { class: 'pr-check__feedback fn-check__feedback', 'aria-live': 'polite' });
    const hintBox = h('p', { class: 'pr-check__hint fn-check__hint', hidden: true });
    const solutionBox = h('div', { class: 'pr-check__solution fn-check__solution', hidden: true });
    const statusBadge = h('span', { class: 'fn-check__mode-badge', hidden: true });

    const btnReview = h('button', { type: 'button', class: 'btn fn-btn-review' }, chalkIcon('check'), ' Revisar');
    const btnHint = h('button', { type: 'button', class: 'btn btn--ghost fn-btn-hint' }, chalkIcon('hint'), ' Pista (1/3)');
    const btnShow = h('button', { type: 'button', class: 'btn btn--ghost fn-btn-show' }, chalkIcon('book'), ' Ver solución');

    const card = h(
      'article',
      { class: 'fn-check__card', 'data-check-id': q.id },
      h(
        'header',
        { class: 'fn-check__header' },
        h('span', { class: 'fn-check__num' }, `Chequeo ${idx + 1}`),
        statusBadge,
      ),
      h('p', { class: 'pr-check__prompt fn-check__prompt' }, q.prompt),
      h('div', { class: 'fn-check__control' }, controlNode),
      preview,
      h('div', { class: 'pr-check__actions fn-check__actions' }, btnReview, btnHint, btnShow),
      feedback,
      hintBox,
      solutionBox,
    );

    const setModeBadge = (mode) => {
      statusBadge.hidden = false;
      statusBadge.classList.remove('is-independent', 'is-assisted');
      if (mode === 'independent') {
        statusBadge.classList.add('is-independent');
        statusBadge.textContent = 'Resuelto de forma independiente';
      } else {
        statusBadge.classList.add('is-assisted');
        statusBadge.textContent = 'Resuelto con apoyo (asistido)';
      }
      card.classList.add('is-resolved');
    };

    const existing = getProgress()[storageKey];
    if (existing === 'independent' || existing === 'assisted') {
      setModeBadge(existing);
    }

    btnHint.addEventListener('click', () => {
      hintStep = Math.min(hintStep + 1, 3);
      hintBox.hidden = false;
      hintBox.textContent = `Pista ${hintStep}/3: ${q.hints[hintStep - 1]}`;
      mount(btnHint, chalkIcon('hint'), ` Pista (${hintStep}/3)`);
    });

    btnShow.addEventListener('click', () => {
      const firstReveal = !solutionRevealed;
      solutionRevealed = true;
      solutionBox.hidden = false;
      mount(
        solutionBox,
        h('strong', null, 'Resolución paso a paso'),
        h('ol', null, ...q.solution.map((step) => h('li', null, step))),
      );
      if (inputEl) inputEl.disabled = true;
      choiceBtns.forEach((b) => { b.disabled = true; });
      btnReview.disabled = true;
      saveProgress(storageKey, 'assisted');
      setModeBadge('assisted');
      feedback.textContent = 'Solución revelada (intento asistido — no suma racha independiente).';
      feedback.className = 'pr-check__feedback fn-check__feedback';

      if (firstReveal && !recordedCorrect) {
        recordedCorrect = true;
        const res = recordFnAttempt({
          exerciseId: q.id,
          competencyId: q.competencyId,
          correct: true,
          mode: 'assisted',
          hintsUsed: hintStep,
          solutionRevealed: true,
          representation: q.representation,
          stage: q.stage,
          transferDistance: q.transferDistance,
        });
        onAttempt?.(res);
      }
    });

    btnReview.addEventListener('click', () => {
      const rawVal = q.type === 'choice' ? (selectedChoice === null ? '' : String(selectedChoice)) : inputEl.value.trim();
      if (rawVal === '') {
        feedback.textContent = q.type === 'choice' ? 'Elegí una opción antes de revisar.' : 'Ingresá una respuesta antes de revisar.';
        feedback.className = 'pr-check__feedback fn-check__feedback is-error';
        return;
      }

      const isCorrect = equivalentFnAnswer(rawVal, q);
      const isIndependent = hintStep === 0 && !solutionRevealed;
      const prevSaved = getProgress()[storageKey];

      if (isCorrect) {
        const finalMode = prevSaved === 'assisted' || !isIndependent ? 'assisted' : 'independent';
        saveProgress(storageKey, finalMode);
        setModeBadge(finalMode);
        feedback.textContent =
          finalMode === 'independent'
            ? 'Correcto (resuelto de forma independiente).'
            : 'Correcto (resuelto con apoyo asistido).';
        feedback.className = 'pr-check__feedback fn-check__feedback is-correct';
        try {
          playSuccess();
        } catch {}

        if (!recordedCorrect) {
          recordedCorrect = true;
          const res = recordFnAttempt({
            exerciseId: q.id,
            competencyId: q.competencyId,
            correct: true,
            mode: finalMode,
            hintsUsed: hintStep,
            solutionRevealed,
            representation: q.representation,
            stage: q.stage,
            transferDistance: q.transferDistance,
          });
          onAttempt?.(res);
        }

        if (checks.every((_, i) => Boolean(getProgress()[`${sectionId}:${i}`]))) {
          onComplete?.(sectionId);
        }
      } else {
        const diag = diagnoseFunction(rawVal, { spec: q });
        const tax = diag ? FUNCTIONS_DIAGNOSTIC_TAXONOMY[diag.id] : null;
        feedback.textContent = diag
          ? diag.message
          : 'Todavía no coincide. Revisá la lectura sobre el eje X, los extremos o el despeje.';
        feedback.className = 'pr-check__feedback fn-check__feedback is-error';
        try {
          playError(1);
        } catch {}
        if (diag && tax) {
          try {
            react({ pose: tax.pose, tag: 'Diagnóstico', html: diag.message });
          } catch {}
        }
        const res = recordFnAttempt({
          exerciseId: q.id,
          competencyId: q.competencyId,
          correct: false,
          mode: isIndependent ? 'independent' : 'assisted',
          hintsUsed: hintStep,
          solutionRevealed,
          diagnosticId: diag?.id || null,
          representation: q.representation,
          stage: q.stage,
          transferDistance: q.transferDistance,
        });
        onAttempt?.(res);
      }
    });

    return card;
  });

  mount(listEl, ...cards);
  mount(host, listEl);
  return listEl;
}
