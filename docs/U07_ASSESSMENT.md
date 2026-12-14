# Unidad 07 · Evaluación y transferencia

## Qué cuenta cada ejercicio

Revisión del banco en [index.js](../js/modules/racionales-irracionales/index.js). No se modifican identificadores, tipos de respuesta, requisitos de corrección ni las claves de progreso. Los 18 chequeos están inmediatamente debajo de sus pizarrones; resolver sin abrir pistas allí puede mostrar ejecución independiente, pero no demuestra que hubo repaso demorado ni que el estudiante identificó la estrategia en una sección mezclada.

| Chequeo | Qué exige por sí solo | Qué no permite inferir |
| --- | --- | --- |
| ri-sec1-q1 | Ejecutar la reducción pedida; el dominio aparece en la solución | Que el estudiante detecte y conserve sin aviso las exclusiones |
| ri-sec1-q2 | Recuperar el dominio del mismo ejemplo, con la tarea explícita | Que se corrija el dominio sin una pregunta aparte |
| ri-sec1-q3 | Coordinar ambos denominadores y el cero del divisor en un cociente de fracciones | Que identifique esta estructura fuera del pizarrón de racionales |
| ri-sec2-q1 | Resolver y descartar la única candidata excluida | Que justifique una equivalencia general |
| ri-sec2-q2 | Hallar un denominador común y resolver la ecuación resultante | Que decida entre métodos ante una estructura nueva |
| ri-sec2-q3 | Resolver signos con un polo y un cero | Que pueda tratar independientemente multiplicidades pares, factores cancelados o parámetros |
| ri-sec3-q1 | Reconocer una comparación correcta entre agujero y polo | Que construya la explicación sin opciones |
| ri-sec3-q2 | Calcular la altura en un agujero ya identificado | Que distinga por su cuenta agujero, cero y polo |
| ri-sec3-q3 | Reconocer por qué dos funciones de dominios distintos no son iguales | Que construya una versión reducida que conserve el dominio |
| ri-sec4-q1 | Identificar el signo del coeficiente principal | Que deduzca el criterio de comportamiento al infinito |
| ri-sec4-q2 | Intersectar los ceros del numerador con el dominio original | Que lea el cero o el hueco directamente de una gráfica |
| ri-sec4-q3 | Invertir el cociente de coeficientes para hallar a | Que use las dos condiciones en un problema inverso: el valor de b es prescindible |
| ri-sec5-q1 | Traducir existencia de la raíz a una desigualdad y resolver el signo de una cuadrática | Que combine restricciones de más de una operación |
| ri-sec5-q2 | Reconocer por qué se exige radicando estrictamente positivo en un denominador | Que razone sobre un radical de índice impar o sobre una frontera distinta |
| ri-sec5-q3 | Resolver una ecuación que explícitamente advierte sobre raíces extraviadas | Que anticipe la condición de signo sin aviso |
| ri-sec6-q1 | Reconocer la imagen de una raíz reflejada y desplazada desde su fórmula | Que lea una gráfica o justifique por sí solo que no faltan valores intermedios |
| ri-sec6-q2 | Traducir “corte con el eje X” a un cero y calcularlo | Que reconstruya una gráfica a partir de sus restricciones |
| ri-sec6-q3 | Unir imágenes de dos tramos dados, estrategia que se practica en el pizarrón | Que formule un modelo por tramos o lo traslade a otra situación |

El campo `transferDistance` describe la novedad estructural respecto de la enseñanza, no la longitud del cálculo ni la presencia de un nombre científico. En la configuración actual se mantienen estos 18 ítems como práctica cercana; los de elección conservan su valor exploratorio. Cuando no hay gráfica dada, procesar una fórmula sobre un objeto gráfico sigue siendo un estímulo simbólico. El [motor de dominio](../js/core/learning/mastery.js) registra transferencia también si cambia la representación o si la etapa se llama `transfer`, y registra `retrieval` como repaso demorado: por eso una corrección de etiquetas debe revisar las tres dimensiones. No se reescribieron registros históricos ni se cambió el motor.

## Entrenador por semilla

| Familia | Variantes reales observadas | Límites actuales |
| --- | --- | --- |
| Simplificación | Reducir un cociente o conservar por separado sus exclusiones | Mismo patrón de factores lineales; no genera MCM ni pide las dos respuestas juntas |
| Ecuaciones e inecuaciones racionales | Una inecuación homográfica, una ecuación con candidata excluida, otra resumible a una lineal | No integra decisiones entre igualdad, signo y casos degenerados |
| Agujero frente a polo | Coordenadas de un agujero señalado o posición de una asíntota indicada | El encargo ya anticipa la clase de discontinuidad; no trabaja los dos lados ni reúne casos |
| Asíntotas horizontales | Tres relaciones de grados, incluida la de grados iguales con el denominador desordenado | El orden de términos no es un cambio de estructura para la transferencia |
| Radicales: dominio y ecuaciones | Signo de un radicando cuadrático o cuadrar y verificar con ambos miembros lineales antes del cuadrado | Solo raíces cuadradas. Los casos con dos candidatas válidas no deben descartarse por plantilla |
| Radicales desplazados | Dominio o imagen de una raíz cuadrada con transformaciones afines | No genera problemas por tramos ni ceros, a pesar de cómo se llamaba el selector |

En [retos.js](../js/modules/racionales-irracionales/retos.js) la ecuación generada para las semillas 2 y 4 en la familia de dominio y ecuaciones radicales ya aceptaba correctamente `{3; 4}`, pero la pista y la explicación daban `2` y `6`. Los candidatos, descartes y verificaciones se derivan ahora de la misma ecuación usada para corregir. Como contraste, si t = x − 3, resolver √t = t en t ≥ 0 equivale a t = t² y ambas raíces, 0 y 1, verifican.

## Problemas originales de práctica autónoma y generalización

Conviene ofrecer un espacio para resolver antes de mostrar la devolución. Una respuesta final no certifica por sí sola las decisiones descritas en la columna anterior.

### U07-P1 · ¿Funcionan igual dos planillas? (práctica cercana autónoma)

La planilla A usa (x² − x − 6)/(x² − 4) y la B usa (x − 3)/(x − 2). ¿Se puede sustituir A por B sin cambiar los resultados o errores que recibe una persona al ingresar un número real? Si no, entregá una regla breve que imite exactamente a A.

**Devolución.** A excluye −2 y 2; B excluye solo 2. En −2, B da 5/4 mientras que A no da ningún número. El numerador de A es (x − 3)(x + 2) y el denominador es (x − 2)(x + 2). La regla breve es (x − 3)/(x − 2) para x ∈ ℝ ∖ {−2, 2}. Una justificación completa debe anticipar las dos exclusiones sin una segunda pregunta y exhibir un caso que distingue las funciones.

### U07-P2 · ¿Siempre queda exactamente una? (generalización)

Una calculadora resuelve √(x + a) = x pasando a x² − x − a = 0. Un compañero asegura que, al revisar esa respuesta, siempre queda exactamente una solución real. Clasificá los valores reales de a según haya cero, una o dos soluciones.

**Devolución.** Para cada candidata de la cuadrática, x + a = x², así que √(x + a) = |x|. Verifica si y solo si x ≥ 0. Si a < −1/4 no hay candidatas reales. En a = −1/4 hay una raíz doble positiva, x = 1/2. Cuando −1/4 < a < 0, el producto −a es positivo y la suma 1 es positiva: las dos raíces son positivas. En a = 0 verifican 0 y 1. Si a > 0 hay una positiva y una negativa. Así hay dos soluciones para −1/4 < a ≤ 0 y una para a = −1/4 o a > 0. Se requiere justificar por qué el dominio del radical y el signo del segundo miembro no se pueden reemplazar por la sola existencia de raíces reales de la cuadrática.

### U07-P3 · Construir dos cocientes (transferencia estructural propuesta)

Construí dos funciones racionales distintas, definidas excepto en −1 y 2. Ambas deben tener un agujero en (−1; 4), tender a 3 en los dos extremos y, al acercarse a 2, ir a +∞ por la izquierda y a −∞ por la derecha. Justificá cada condición.

**Devolución.** Para m = 1 y m = 3, usá el cociente de (x + 1)[3(x − 2)^m − 3^m] sobre (x + 1)(x − 2)^m. Las exclusiones vienen del denominador original. Fuera de ellas, la fórmula se reduce a 3 − 3^m/(x − 2)^m, que se aproxima a 4 cerca de −1 porque m es impar. Cerca de 2, el término restado tiene signo negativo a izquierda y positivo a derecha, con magnitud sin cota; lejos de 2, tiende a cero. Son distintas, por ejemplo en x = 4. También hay otras construcciones válidas: no alcanza un verificador que espere una única fórmula.

### U07-P4 · Un valor que falta entre los extremos (integración cercana)

Una salida usa 1/x cuando x ≤ −1 y √x − 1 cuando 1 < x ≤ 4. ¿Qué valores recibe realmente? ¿Hay algún valor entre el menor y el mayor que nunca recibe?

**Devolución.** La primera rama da [−1; 0): dado y en ese intervalo, x = 1/y cumple x ≤ −1. La segunda da (0; 1]: dado y allí, x = (y + 1)² cumple 1 < x ≤ 4. −1 y 1 se alcanzan; 0 no lo alcanza ninguna rama. Son dos intervalos, no todo [−1; 1]. El nombre de la sección no debería regalar la estrategia cuando se use como medición de selección autónoma.

## Seguimiento

Los ejemplos de la novela visual y los casos del explorador de asíntotas y del laboratorio radical ya no reproducen los chequeos señalados. Las tarjetas guiadas de trampas del entrenador todavía comentan algunos de los mismos ejemplos, y la familia de ecuaciones radicales conserva sus semillas originales. Los chequeos siguen siendo práctica cercana; estos cambios no convierten sus respuestas en evidencia de desempeño autónomo en una situación nueva.

- Usar en futuras pruebas de transferencia tareas mezcladas con método no anunciado y pedir justificación, no solo el número o la opción final.
- Pendientes fuera del piloto: en U09, `log-sec3-q2` entrega la sustitución y no acredita elección autónoma; en U11, `trigf-sec5-q3` pide reducción y aritmética con valores notables. También hay etiquetas `far` en el [clasificador racional común](../js/core/learning/transfer-classifiers/rational.js) para cálculos cercanos a sus ejemplos. No se modificaron esos bancos.
- Los ejercicios propuestos ofrecen evidencia editorial, no evidencia de aprendizaje. Una futura prueba con estudiantes debe separar ayuda usada, justificación, retención demorada y transferencia a una estructura nueva.
- Prueba focalizada: `node --test scripts/test-u07-editorial.mjs`.
