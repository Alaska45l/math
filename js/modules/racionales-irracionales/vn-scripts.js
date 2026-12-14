/**
 * @file js/modules/racionales-irracionales/vn-scripts.js
 * 12 handcrafted Visual Novel scripts (6 main + 6 -base) for Unit 07
 * (Funciones Racionales e Irracionales), plus DIAGNOSE_REACTIONS and STREAK_REACTIONS.
 * Rioplatense voseo, max 1-2 short math expressions per balloon, zero raw LaTeX,
 * zero bureaucratic booklet citations, zero Unicode emojis, eureka <= 2.
 */

const balloon = (pose, tag, content, highlightSelector = null) => {
  const b = {
    pose,
    tag,
    speaker: 'Alaska',
    html: content,
    text: content,
  };
  if (highlightSelector) b.highlightSelector = highlightSelector;
  return b;
};

export const VN_SCRIPTS = {
  /* ========================================================================
   * SECCIÓN 1 · EXPRESIONES RACIONALES, SIMPLIFICACIÓN Y M(x)
   * ======================================================================== */
  sec1: [
    balloon(
      'base',
      'Fracciones con polinomios',
      'Una expresión racional P(x)/Q(x) funciona igual que una fracción numérica, pero con polinomios y una regla de oro: el divisor Q(x) jamás puede valer 0.'
    ),
    balloon(
      'lentes-brillo',
      'La aduana del dominio',
      'En [(x + 7)(x − 2)]/(x + 7), antes de cancelar anotá que x = −7 está prohibido. La regla corta es x − 2, pero solo donde existía el cociente original.',
      '[data-widget="inspector-dominio"]'
    ),
    balloon(
      'unamused',
      'Aduana de factores',
      'Si ves (x + 3)/x, ni se te ocurra tachar la x de arriba con la de abajo. Solo se cancelan factores que multiplican a todo el numerador y a todo el denominador, nunca sumandos.'
    ),
    balloon(
      'explicando',
      'El mínimo común múltiplo M(x)',
      'Para sumar fracciones con distinto denominador, factorizalos primero y armá M(x) tomando cada factor primo con su mayor exponente. Así no inflás el grado multiplicando al azar.'
    ),
    balloon(
      'complice',
      'Cuidado al dividir fracciones',
      'Antes de dividir P/Q por R/S, verificá que Q y S no valgan cero y que R/S tampoco valga cero. Solo entonces podés invertir el divisor.'
    ),
  ],

  'sec1-base': [
    balloon(
      'empatia',
      'De los números a las letras',
      'Si las fracciones con x te intimidan, pensá primero en 6/9 = 2/3. Simplificar es exactamente dividir arriba y abajo por el mismo bloque multiplicativo.'
    ),
    balloon(
      'explicando',
      '¿Cuándo puedo tachar?',
      'En (2 · 5)/(2 · 7) podés cancelar el 2 porque multiplica a todo. En (2 + 5)/2 no podés tachar el 2 porque está sumando. Con polinomios rige exactamente la misma ley.'
    ),
    balloon(
      'pensativa',
      'Factorizar antes de mirar',
      'Si buscás reducir un cociente, factorizar suele revelar qué divide a todo el numerador y a todo el denominador. Antes fijá dónde existe la expresión original.'
    ),
    balloon(
      'evaluando',
      'La etiqueta que no se borra',
      'Cancelar un factor no borra la etiqueta del dominio original. Por ejemplo, cancelar (x + 7) nunca permite reincorporar x = −7.'
    ),
    balloon(
      'feliz',
      'Probalo con la sonda',
      'Mové la sonda x₀ en el inspector de dominio y mirá cómo la compuerta se cierra justo en los valores que anulan el denominador original.'
    ),
  ],

  /* ========================================================================
   * SECCIÓN 2 · ECUACIONES E INECUACIONES RACIONALES
   * ======================================================================== */
  sec2: [
    balloon(
      'explicando',
      'Limpiar el denominador',
      'Para resolver una ecuación racional, primero declarás qué valores prohíbe cada denominador. Después llevás todo a un mismo M(x) e igualás a cero el numerador resultante.'
    ),
    balloon(
      'panico',
      'La trampa de multiplicar por cero',
      'Multiplicar por M(x) es reversible en el dominio original porque allí M(x) no es cero. Si el despeje da x = −4 pero había un denominador x + 4, esa candidata queda afuera.'
    ),
    balloon(
      'sospecha',
      'Multiplicar requiere conocer el signo',
      'Si multiplicás por una expresión que cambia de signo, separá los casos: con factor positivo conservás el sentido y con factor negativo lo invertís. Si es un denominador, donde vale cero la expresión original no existe.'
    ),
    balloon(
      'explicando',
      'Llevar todo a cero y estudiar signos',
      'En (x − 8)/(x + 4) > 0, marcá −4 y 8. Hay signo positivo fuera del intervalo entre esos valores y negativo dentro; −4 no existe y el cero en 8 no satisface >.'
    ),
    balloon(
      'lentes-brillo',
      'El dominio pone el primer límite',
      'Aunque la inecuación diga ≤ o ≥, los ceros del denominador original no entran. Aun si al simplificar se cancela el factor, la entrada sigue excluida.'
    ),
  ],

  'sec2-base': [
    balloon(
      'empatia',
      'Un paso previo que salva parciales',
      'Antes de despejar cualquier ecuación con x abajo, anotá en un rincón «x ≠ ...». Ese segundo de orden evita aceptar respuestas imposibles al final.'
    ),
    balloon(
      'explicando',
      'Una fracción es cero solo arriba',
      'Para que N(x)/D(x) = 0, alcanza y sobra con que N(x) = 0 mientras D(x) ≠ 0. Si los dos dan cero a la vez, la división sigue prohibida.'
    ),
    balloon(
      'pensativa',
      '¿Qué pasa si se descarta la única raíz?',
      'Puede pasar perfectamente que el numerador dé una sola raíz y esa raíz coincida con un valor prohibido. En ese caso el conjunto solución es vacío: S = ∅.'
    ),
    balloon(
      'evaluando',
      'Signo de un cociente',
      'Entre ceros del numerador y exclusiones del denominador, un cociente de polinomios no puede cambiar de signo. En cada tramo alcanza con probar una entrada para fijar el signo.'
    ),
    balloon(
      'complice',
      'Corchete o paréntesis',
      'Con ≤ o ≥ entran los ceros que pertenecen al dominio. Si un valor anula también el denominador original, no entra. A veces un cero permitido es un punto aislado de la solución.'
    ),
  ],

  /* ========================================================================
   * SECCIÓN 3 · DOMINIO, CEROS, AGUJEROS VS. ASÍNTOTAS VERTICALES
   * ======================================================================== */
  sec3: [
    balloon(
      'sospecha',
      'No todo cero abajo es asíntota',
      'En [(x + 4)(2x − 1)]/(x + 4) y en (x + 4)/(x + 4)<sup>3</sup>, los dos cocientes excluyen −4. En el segundo queda abajo un cuadrado: al acercarnos a −4, la altura sube sin cota de ambos lados.',
      '[data-widget="agujero-asintota"]'
    ),
    balloon(
      'explicando',
      'Duelo de multiplicidades',
      'Si el denominador se anula en a y el numerador contiene al menos tantas copias del factor (x − a), el factor desaparece del denominador reducido. La altura se acerca a un valor finito pero a sigue excluido.'
    ),
    balloon(
      'lentes-brillo',
      '¿Dónde queda el agujero?',
      'El primer cociente de la comparación queda como 2x − 1 para x ≠ −4. Su altura se acerca a −9, pero la entrada −4 no existe: queda un agujero en (−4; −9).'
    ),
    balloon(
      'evaluando',
      'Cuando gana el denominador',
      'Si mult<sub>P</sub>(a) < mult<sub>Q</sub>(a), sobra al menos un factor (x − a) abajo después de simplificar. Al acercarte a x = a, el cociente explota hacia +∞ o −∞ formando una asíntota vertical.'
    ),
    balloon(
      'eureka',
      'Agujero sobre el eje X no es raíz',
      'El cociente [(x + 4)<sup>2</sup>(x − 7)]/(x + 4) coincide con (x + 4)(x − 7) fuera de −4. Solo 7 es un cero de la función: la otra entrada no existe, aunque el agujero quede sobre el eje X.'
    ),
  ],

  'sec3-base': [
    balloon(
      'empatia',
      'Dos formas de romperse en x = a',
      'Que una función no exista en x = a significa que ahí falta un punto de la curva. Puede faltar apenas un puntito pinchado o partirse en dos ramas que se disparan.'
    ),
    balloon(
      'explicando',
      'La sonda da pistas, no demuestra',
      'Acercá la sonda varias veces por izquierda y por derecha. El patrón te permite conjeturar un hueco o un polo; dos valores cercanos, por muy grandes que sean, no prueban ninguno de los dos.'
    ),
    balloon(
      'pensativa',
      '¿Cuándo dos funciones son iguales?',
      'Con codominio común, dos funciones son iguales si tienen el mismo dominio y dan el mismo valor en cada entrada. (x<sup>2</sup> − 25)/(x + 5) y x − 5 coinciden para x ≠ −5, pero la segunda sí acepta −5.'
    ),
    balloon(
      'base',
      'Ceros reales de f',
      'Una raíz de la función es un x dentro del dominio donde f(x) = 0. Primero revisá que el candidato no esté en la lista de exclusiones del denominador.'
    ),
    balloon(
      'feliz',
      'Jugá con las multiplicidades',
      'Mové los deslizadores de mult<sub>P</sub> y mult<sub>Q</sub> en el pizarrón y observá cómo el gráfico pasa instantáneamente de muro asintótico a hueco abierto.'
    ),
  ],

  /* ========================================================================
   * SECCIÓN 4 · ASÍNTOTAS HORIZONTALES Y ESTUDIO COMPLETO
   * ======================================================================== */
  sec4: [
    balloon(
      'base',
      'Mirar los grados al infinito',
      'Dividir arriba y abajo por la mayor potencia del denominador hace visibles los términos que tienden a cero. Los grados te dicen qué queda y si el cociente se aproxima a una altura fija.'
    ),
    balloon(
      'explicando',
      'Los tres casos por grado',
      'Para polinomios no nulos P y Q: si gana el grado de abajo, el cociente tiende a 0; si empatan, tiende a la razón de sus coeficientes principales. Si gana el de arriba, no hay asíntota horizontal.'
    ),
    balloon(
      'lentes-brillo',
      'Denominador desordenado',
      'En (−3x<sup>2</sup> + 7)/(9 + 2x<sup>2</sup>), el primer número de abajo no es el coeficiente principal. Dividí por x<sup>2</sup>: cuando |x| crece, el cociente se acerca a −3/2.',
      '[data-widget="explorador-asintotas"]'
    ),
    balloon(
      'evaluando',
      'La imagen y los huecos',
      'En L + C/(x − p), con C distinto de 0, la salida nunca es L. No es una regla para toda asíntota horizontal. Un agujero tampoco elimina una altura si otra entrada sí la alcanza.'
    ),
    balloon(
      'complice',
      'Alcance del programa de ingreso',
      'Cuando gr(P) > gr(Q) confirmamos que no existe asíntota horizontal. La recta oblicua que aparece cuando gr(P) = gr(Q) + 1 figura solo como ampliación didáctica opcional.'
    ),
  ],

  'sec4-base': [
    balloon(
      'empatia',
      'Vertical vs. Horizontal sin confusiones',
      'Una recta vertical corta al eje X en un número fijo, por eso se escribe x = a. Una recta horizontal corta al eje Y a una altura fija, por eso se escribe y = b.'
    ),
    balloon(
      'explicando',
      '¿Por qué gana el grado mayor?',
      'Compará x<sup>2</sup> frente a x cuando x = 1000: arriba o abajo, la potencia más grande deja chiquita a la otra y empuja el cociente a 0 o a infinito.'
    ),
    balloon(
      'pensativa',
      'Cuando empatan en grado',
      'Si arriba tenés 4x y abajo 2x − 2, para x muy grande el −2 casi no pesa y 4x/(2x) se estabiliza cerca de 4/2 = 2.'
    ),
    balloon(
      'evaluando',
      'Reconstruir desde un gráfico',
      'En la gráfica de una homográfica no constante, las asíntotas te dan una entrada excluida y la altura lejana. Para reconstruir la regla, además necesitás una altura en alguna entrada admitida.'
    ),
    balloon(
      'feliz',
      'Arrastrá el punto hacia los bordes',
      'Llevá la sonda de x hacia los extremos del explorador y comprobá cómo f(x) se pega a la recta amarilla de la asíntota horizontal.'
    ),
  ],

  /* ========================================================================
   * SECCIÓN 5 · FUNCIÓN IRRACIONAL, DOMINIO PAR VS. IMPAR Y ECUACIONES
   * ======================================================================== */
  sec5: [
    balloon(
      'base',
      'La paridad del índice manda',
      'Una raíz de índice impar admite radicandos negativos. Si el índice es par, el radicando existente debe ser no negativo. Si la raíz par es el denominador entero, el radicando debe ser positivo para no dividir por cero.'
    ),
    balloon(
      'sospecha',
      'Ojo con el signo menos en el radicando',
      'Para √(8 − 2x), pedí 8 − 2x ≥ 0. Dividí −2x ≥ −8 por −2 y se invierte el signo: x ≤ 4. El extremo entra porque √0 existe.'
    ),
    balloon(
      'colapso',
      'Prohibido distribuir raíces',
      'Jamás escribas √(x<sup>2</sup> + 9) = x + 3 ni (√x + 2)<sup>2</sup> = x + 4. La radicación y la potencia no se reparten sobre sumas ni restas.'
    ),
    balloon(
      'lentes-brillo',
      'El nacimiento de raíces extraviadas',
      'Al cuadrar √(x + 8) = 4 − x aparecen x = 1 y x = 8. En 1 ambos miembros dan 3; en 8 dan 4 y −4. Los cuadrados coinciden, pero la ecuación original solo se cumple en 1.',
      '[data-widget="ecuaciones-irracionales"]'
    ),
    balloon(
      'eureka',
      'Verificación obligatoria al final',
      'Después de aislar una raíz de índice par, el radicando debe existir y ser no negativo, y el otro miembro debe ser no negativo. Si obtuviste candidatos al cuadrar, cotejalos con la ecuación original.'
    ),
  ],

  'sec5-base': [
    balloon(
      'empatia',
      '¿Por qué √(−4) no vive en los reales?',
      'Porque ningún número real elevado al cuadrado da negativo: positivo por positivo da positivo, y negativo por negativo también. En cambio <sup>3</sup>√(−8) = −2 existe perfecto.'
    ),
    balloon(
      'explicando',
      'Desigualdades cuadráticas en el radicando',
      'Si el radicando es (3 − x)(x + 4), buscá dónde el producto no es negativo. La parábola abre hacia abajo y corta en −4 y 3: el dominio de la raíz es [−4; 3].'
    ),
    balloon(
      'pensativa',
      'La raíz cuadrada siempre devuelve ≥ 0',
      'El símbolo √ representa la raíz principal no negativa. Por eso √(x − 1) = −5 es imposible antes de hacer ninguna cuenta: una cantidad ≥ 0 nunca iguala a −5.'
    ),
    balloon(
      'evaluando',
      'La prueba del reemplazo',
      'Cuando encuentres candidatos después de elevar al cuadrado, metelos uno por uno en la ecuación original sin tocar. Si los dos lados coinciden, se queda; si no, afuera.'
    ),
    balloon(
      'feliz',
      'Mirá la rama fantasma en rosa',
      'En el pizarrón, la curva rosa muestra −√g(x). Una intersección con esa rama puede explicar una candidata extraviada; comprobá qué pasa con la raíz principal antes de descartarla.'
    ),
  ],

  /* ========================================================================
   * SECCIÓN 6 · GRÁFICAS RADICALES DESPLAZADAS Y FUNCIONES POR TRAMOS
   * ======================================================================== */
  sec6: [
    balloon(
      'explicando',
      'El punto de partida de la semirrecta curva',
      'Si a no es cero, la gráfica de k · √(ax + b) + c empieza en x = −b/a, a altura c. Si a = 0, el radicando es constante: la fórmula es constante si b ≥ 0 y no existe en ℝ si b < 0.'
    ),
    balloon(
      'pensativa',
      'El techo o el piso en la imagen',
      'Cuando a no es cero y usás todo el dominio natural, la raíz recorre [0; +∞). Si k es positivo, la imagen es [c; +∞); si es negativo, (−∞; c]. Con k = 0 solo queda c donde la raíz existe.'
    ),
    balloon(
      'evaluando',
      'Reflexión horizontal cuando a < 0',
      'En 1 + 3√(12 − 2x), el radicando se anula en 6 y el dominio se extiende a la izquierda. Ahí la altura inicial es 1; al movernos hacia valores de x cada vez menores, la altura sube sin cota.'
    ),
    balloon(
      'sospecha',
      'Funciones por tramos mixtas',
      'Si una regla devuelve −2 para x < 0 y otra devuelve 1 + x para 0 ≤ x ≤ 2, las salidas son {−2} y [1; 3]. Aunque no haya corte en el dominio, hay un salto entre las alturas que pueden salir.'
    ),
    balloon(
      'orgullosa',
      'Lectura integrada completa',
      'Con dominio, bordes cerrados o abiertos, ceros dentro de cada tramo e imagen real, ya podés estudiar funciones mixtas completas sin depender de tablas ciegas.'
    ),
  ],

  'sec6-base': [
    balloon(
      'empatia',
      'Media parábola acostada',
      'Si te cuesta imaginar √x, pensá en la mitad positiva de la parábola y = x<sup>2</sup> acostada sobre el costado derecho, saliendo desde (0; 0).'
    ),
    balloon(
      'explicando',
      'Cómo leer cada parámetro',
      'Lo que suma afuera (c) sube o baja toda la curva. El signo de k decide si apunta hacia arriba o se refleja hacia abajo. Lo de adentro decide desde qué x arranca y hacia qué lado corre.'
    ),
    balloon(
      'pensativa',
      '¿Siempre corta al eje X?',
      'No siempre. Si f(x) = 3 + √(x + 1), arranca en altura 3 y solo sube: jamás baja hasta y = 0, así que C<sub>0</sub> = ∅.'
    ),
    balloon(
      'evaluando',
      'Coser tramos sin superposiciones',
      'Si dos tramos incluyen la misma entrada, sus reglas deben dar el mismo valor allí. Con dos alturas distintas no habría función. Mirá por separado qué ocurre en la frontera de entrada y en la de salida.'
    ),
    balloon(
      'feliz',
      'Cambiá a Modo 2 en el pizarrón',
      'Probá los deslizadores de k, a, b y c o cargá los ejemplos por tramos para ver cómo se mueve el punto de partida y cambian los bordes de dominio e imagen.'
    ),
  ],
};

export const SCRIPTS = VN_SCRIPTS;

export const DIAGNOSE_REACTIONS = Object.freeze({
  lost_excluded_domain_on_cancel: {
    pose: 'lentes-brillo',
    tag: 'Dominio fantasma',
    text: 'Simplificaste bien los factores, pero dejaste caer la restricción del denominador original. Anotá el valor excluido siempre.',
  },
  cancelled_terms_instead_of_factors: {
    pose: 'unamused',
    tag: 'Aduana de factores',
    text: 'No se pueden tachar sumandos sueltos con + o −. Factorizá primero y simplificá solo factores que multipliquen a todo.',
  },
  wrong_lcm_product_instead_of_lcm: {
    pose: 'pensativa',
    tag: 'Mínimo común múltiplo',
    text: 'Para armar M(x), factorizá cada denominador y elegí cada factor primo con su mayor exponente, escalando arriba por lo que falta.',
  },
  accepted_excluded_root_in_equation: {
    pose: 'panico',
    tag: 'División por cero',
    text: '¡Cuidado! Ese valor anula un denominador original: no puede entrar en el conjunto solución y en inecuaciones lleva paréntesis abierto.',
  },
  hole_vs_va_multiplicity_confusion: {
    pose: 'sospecha',
    tag: 'Agujero vs. Asíntota',
    text: 'Compará mult_P(a) con mult_Q(a): si arriba hay al menos tantas copias como abajo es agujero; si sobran copias abajo es asíntota vertical.',
  },
  inverted_ha_degree_or_coeff_ratio: {
    pose: 'evaluando',
    tag: 'Asíntota horizontal',
    text: 'Revisá el orden de los términos líderes y recordá que la A.H. compara grados: y = a_n/b_m si empatan, y = 0 si gana abajo, o no tiene si gana arriba.',
  },
  even_vs_odd_radical_domain_confusion: {
    pose: 'sospecha',
    tag: 'Paridad del índice',
    text: 'Para un índice par, el radicando tiene que existir y ser no negativo. Para uno impar puede ser negativo. Si hay división, el denominador entero además tiene que ser distinto de cero.',
  },
  accepted_extraneous_squaring_root: {
    pose: 'lentes-brillo',
    tag: 'Solución extraviada',
    text: 'Elevar al cuadrado agregó una raíz fantasma que da miembro derecho negativo. Verificá siempre en la ecuación original.',
  },
  distributed_radical_over_sum: {
    pose: 'colapso',
    tag: 'No distributividad',
    text: 'Ni la raíz ni el cuadrado se reparten sobre sumas o restas: √(x² + 9) ≠ x + 3.',
  },
  wrong_radical_image_or_piecewise_bound: {
    pose: 'pensativa',
    tag: 'Imagen y bordes',
    text: 'Que √g(x) nunca sea negativa da una cota; no garantiza que todas las alturas de ese lado se alcancen. Revisá qué entradas admite cada tramo y qué alturas devuelve.',
  },
  domain_mismatch: {
    pose: 'lentes-brillo',
    tag: 'Dominio incompleto',
    text: 'La expresión simplificada coincide algebraicamente, pero cambiaste su dominio al olvidar los valores prohibidos originales.',
  },
  unsimplified_rational: {
    pose: 'evaluando',
    tag: 'Falta simplificar',
    text: 'Tu fracción es equivalente, pero todavía quedan factores comunes entre numerador y denominador que podés cancelar.',
  },
  equivalent_form: {
    pose: 'evaluando',
    tag: 'Forma equivalente',
    text: 'La expresión es equivalente, pero revisá la forma simplificada pedida.',
  },
});

export const STREAK_REACTIONS = Object.freeze({
  2: {
    pose: 'feliz',
    tag: 'Racha ×2',
    text: 'Dos seguidas sin abrir pistas. Antes del próximo, probá justificar por qué una entrada queda afuera.',
  },
  4: {
    pose: 'orgullosa',
    tag: 'Racha ×4',
    text: 'Cuatro al hilo sin abrir pistas. Cambiá de familia y fijate qué decisiones se mantienen.',
  },
  6: {
    pose: 'eureka',
    tag: 'Racha ×6',
    text: 'Seis seguidas sin abrir pistas. Para ir más allá del entrenador, probá un problema donde no se anuncie qué método usar.',
  },
});
