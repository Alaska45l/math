# Estándar de contenido de Alaska Math Lab

Vigente para teoría, ejemplos y evaluaciones nuevos o reescritos. [INSTRUCTIONAL_ARCHITECTURE.md](INSTRUCTIONAL_ARCHITECTURE.md) explica cómo se estudia en el sitio; este documento define cómo se acepta un cambio. [LEARNING_ARCHITECTURE.md](LEARNING_ARCHITECTURE.md) rige los contratos del motor. El [cuadernillo de ingreso de Exactas UNMDP](https://exactas.mdp.edu.ar/estudiantes/ingresantes/) delimita alcance y nivel, no la profundidad de la enseñanza. Distinguí lo exigido de las ampliaciones; usá explicaciones y problemas originales, atribuibles cuando corresponda. No diagnostiques errores de fórmulas a partir de sola transcripción.

## Qué cuenta como evidencia

| Nivel | Qué permite afirmar | Evidencia mínima |
| --- | --- | --- |
| Competencia registrada | El motor tiene un identificador para agrupar prácticas. | Registro canónico. No acredita enseñanza. |
| Objetivo instruccional | Se sabe exactamente qué debe poder hacer y justificar el estudiante. | Verbo observable, objeto, condiciones, prerrequisitos y producto esperado. |
| Enseñado | La página pone a disposición los conocimientos para intentar el objetivo. | Definición o construcción, razonamiento y ejemplo con anclas verificables. |
| Practicado | Hay oportunidades de actuar, comprobar errores y reducir las ayudas. | Consignas y soluciones independientes del resultado del motor. |
| Evaluado | Una evidencia concreta se recoge tras un intento y permite afirmar solo lo que la tarea mide. | Ítem, respuesta o criterio y modalidad de ayuda. Si se evalúa solo el resultado, no afirmar que se evaluó la justificación. |
| Demostrado empíricamente | Estudiantes reales muestran aprendizaje, retención o transferencia. | Protocolo, datos, alcance, comparación y limitaciones. No lo prueban una suite, una etiqueta de dominio ni un agente que simula a un principiante. |

La trazabilidad editorial mínima tiene: identificador de objetivo ajeno a persistencia, competencia canónica, prerrequisitos, alcance curricular o ampliación, anclas de enseñanza y práctica, evidencia de evaluación (o «pendiente») y revisión. Creá tantos objetivos como sean necesarios para separar decisiones que merezcan enseñanza propia; no subdividas una única acción en etiquetas sin valor.

## Autoría y actividades

- Partí del problema que hace falta resolver. Recuperá solo lo necesario de los prerrequisitos y después precisá el objeto, la notación, el dominio o las hipótesis.
- Mostrá por qué funciona el paso decisivo. Separá equivalencia, implicación, observación e intuición; no uses un resultado posterior como premisa sin introducirlo. Incluí una frontera, excepción o contraejemplo cuando deshaga una generalización probable. Si una demostración excede el curso, delimitá qué se justifica aquí y qué se acepta como puente.
- Traducí entre representaciones si aclara el razonamiento. Por ejemplo, una exclusión del dominio es un hecho sobre la expresión original; el punto abierto muestra dónde se aproxima la curva, no una imagen que exista. Un simulador puede contrastar una predicción, pero su observación no reemplaza una deducción. Las hipótesis y explicaciones indispensables quedan visibles fuera de la Visual Novel.
- Mostrá un ejemplo resuelto con decisiones explícitas, quitá apoyos y pedí un problema distinto sin nombrar el procedimiento si elegirlo es el objetivo. Mostrá la solución después del intento con `details` accesible. No reutilices la respuesta del chequeo o del desafío en el ejemplo, una advertencia, un selector, una pista o el marcador de formato.
- Distinguí reconocimiento, ejecución con método indicado, selección de estrategia, justificación, integración, transferencia y generalización. No son niveles de dificultad aritmética. En una tarea cercana puede haber razonamiento valioso; para etiquetar transferencia lejana, documentá qué cambió con respecto a la enseñanza, qué debe reconstruirse y por qué no lo anuncian la consigna, su forma ni los ejemplos adyacentes. Una historia nueva con el modelo ya dado o cambiar solo coeficientes no alcanza. La autoexplicación escrita sin revisión humana queda como práctica; no conceder progreso por abrirla.

## Prosa matemática y continuidad de la lección

- Abrí con una pregunta que el lector pueda intentar con lo que ya sabe. Recuperá el prerrequisito con una cuenta, predicción o contraste breve y brindá una forma de comprobarlo. Enlazá la lección previa cuando permita reparar una laguna concreta.
- Presentá un símbolo con su significado y con la decisión para la que sirve. Usá `Z(f)` para el conjunto de entradas del dominio en que `f` vale cero. Reservá `C_α` y sus variantes con subíndice para las clases de congruencia angular y explicitá el módulo de la congruencia. Usá `x₀` para una raíz individual.
- Hacé visible el paso de lo particular a lo general. Compará ejemplos que aíslen decisiones diferentes, intercalá una pausa donde el lector deba anticipar algo y explicá qué permite probar la deducción posterior. Definiciones y resúmenes deben aparecer donde se necesitan. Colocá las tablas de consulta después de la construcción de sus propiedades.
- Ubicá la figura o la simulación junto al paso que la necesita. Indicá qué mirar, qué comparar y cómo comprobarlo. Una persona que no use el control debe poder seguir el argumento con el texto o una tabla equivalente.
- Retirá las ayudas sobre una misma decisión. En el caso resuelto mostrá por qué se toman las decisiones. En el siguiente dejá un tramo a cargo del lector, después quitá la indicación del método y finalmente mezclá estructuras cuando elegirlo sea el objetivo. Escribí la solución argumentada y los criterios de autocorrección aparte de la consigna.
- Cerrá con una reconstrucción, una condición límite o un uso nuevo que dependa de lo aprendido. Leé la página publicada desde su primera entrada y desde sus anclas de reparación. Editá los bloques antiguos y los manuscritos como un único relato, con ejemplos que sirvan a la misma explicación.

## Separación entre manuscrito y publicación

Probá Markdown con notación matemática para el manuscrito y los ejercicios; integrá la versión aprobada en el HTML existente. Conservá equivalencia entre ambos y registrá lo que cambió por integración. No introduzcas una segunda fuente de ejecución, un compilador ni nuevas dependencias para el piloto. Asigná responsable por archivo. Conservar `#estudio`, anclas de reparación, chequeos, tablero, guiones, teclado y estado local.

## Rúbrica editorial provisional

Puntuá cada objetivo por separado. Escala común: **0** ausente, **1** enunciado superficial, **2** desarrollo parcial, **3** suficiencia sólida, **4** logra además el criterio de la última columna. Una dimensión no aplicable se excluye solo con una razón concreta; normalizá por la suma de pesos aplicables. La nota sobre 100 es `100 × Σ(peso × puntuación/4) / Σ(pesos aplicables)`.

| Dimensión | Peso | 3: mínimo sólido | 4: evidencia adicional |
| --- | ---: | --- | --- |
| Construcción conceptual | 15 | La necesidad y el objeto se comprenden desde los prerrequisitos. | Permite anticipar una propiedad en un caso distinto y explicar la idea sin el ejemplo inicial. |
| Rigor e hipótesis | 15 | Notación, dominio, condiciones y resultados correctos. | Contrasta hipótesis y fronteras con ejemplos, contraejemplos o casos degenerados decisivos. |
| Deducciones y justificaciones | 15 | El paso decisivo se sostiene desde lo enseñado o se delimita el supuesto. | Permite reconstruir el argumento o comprobar cuándo se rompe. |
| Progresión y andamiaje | 15 | Caso resuelto, apoyos pertinentes y retiro coherente. | Cambia los apoyos para que la nueva decisión sea del estudiante, sin saltos ni redundancias. |
| Autonomía y transferencia | 15 | Hay una decisión autónoma verificable; la etiqueta refleja la demanda real. | Una tarea nueva exige reconstrucción, elección o traducción auténtica y tiene una corrección argumentada. |
| Representaciones e intuición | 10 | La representación elegida explica el concepto, sin contradicciones. | Se conecta de ida y vuelta con otra representación cuando esa traducción agrega valor. |
| Continuidad y claridad editorial | 10 | El recorrido publicado desarrolla cada idea al necesitarla y vuelve visibles las transiciones, hipótesis y decisiones. | El estudiante puede anticipar el próximo paso y reconstruir la relación con lo anterior en palabras propias. |
| Coherencia curricular | 5 | Alineación con la fuente, competencia y prerrequisitos ubicables. | La secuencia justifica los puentes y separa con precisión el alcance de cada ampliación. |

**Aceptación:** al menos 85/100 por objetivo aplicable, ninguna dimensión aplicable debajo de 3/4 y ningún error matemático grave. Los revisores documentan evidencia localizable, puntuación, observaciones pendientes y correcciones. La revisión matemática comprueba hipótesis, casos límite, deducciones y soluciones, y la pedagógica intenta resolver una tarea usando solo los prerrequisitos declarados y el texto. Ninguna se sustituye por la autoevaluación del autor. Si el resultado no alcanza el umbral, corregí y volvé a verificar lo afectado; no ocultes una brecha promediando objetivos.

Una calificación de 4 exige citar la evidencia adicional de la última columna y una prueba de lectura, resolución o contraejemplo pertinente. La corrección de los cálculos y un ejemplo resuelto pueden justificar suficiencia, aunque el orden de la explicación o el intento autónomo resulten parciales. La revisión pedagógica registra desde qué enlace entró, qué conocimiento tuvo que reconstruir sin ayuda, dónde encontró saltos o respuestas expuestas y qué consigna intentó antes de abrir la solución. Después de una corrección sustancial, volvé a recorrer la sección afectada. Usá «pendiente de revisión» para todo objetivo que aún carezca de evidencia independiente.

Las pruebas técnicas son una puerta adicional: comprobar anclas, matemáticas renderizadas, soluciones, integridad de progreso e interacción en el punto de entrada del estudiante. Un objetivo editorialmente aprobado no equivale a un resultado de aprendizaje observado en estudiantes.
