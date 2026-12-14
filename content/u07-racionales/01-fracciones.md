# 1. Simplificar sin cambiar el problema

**Objetivos: U07.01–U07.04.**

Una planilla usa un cociente que querés acortar conservando exactamente las entradas que admite. Antes de decidir cómo, factorizá $x^2-25$ y buscá el dominio de $1/(x-5)$.

<details>
<summary>Comprobá tu respuesta</summary>

Después de intentarlo, comprobá que $(x-5)(x+5)$ da el mismo polinomio y que la única entrada excluida es 5.

</details>

## ¿Qué conserva una simplificación?

La expresión $\frac{x^2-9}{x-3}$ permite calcular un cociente para cada real salvo $3$. El denominador $x-3$ no es el polinomio cero, pero **su valor en $3$ sí es cero**. Esa distinción importa: exigimos que el denominador no sea el polinomio cero para que la fórmula tenga sentido, y después miramos en qué puntos concretos se puede evaluar.

Al factorizar, aparece $(x-3)(x+3)$. Para todo $x\ne3$, el factor $x-3$ es distinto de cero y podemos dividir numerador y denominador por él. Así obtenemos

$$ \frac{x^2-9}{x-3}=x+3 \qquad \text{para }x\ne3. $$

No dividimos por cero «y después lo arreglamos»: el razonamiento nunca incluyó $3$. La fórmula $x+3$ con su dominio natural $\mathbb R$ define otra función. Restringida a $\mathbb R\setminus\{3\}$, define la misma función que el cociente original. Fijado el mismo codominio (acá, el conjunto de los reales), dos funciones son iguales cuando tienen el mismo dominio y coinciden en cada entrada; compartir valores en las entradas comunes no alcanza.

**Contraejemplo al atajo visual.** En $(x+2)/(x+5)$ no se cancelan las $x$: son sumandos, no factores de todo el numerador y de todo el denominador. En $x=1$, el cociente vale $1/2$, no $2/5$.

**Predicción en el inspector de dominio.** Antes de probar una fórmula que permita cancelar, anotá qué puntos faltan y qué dará la fórmula reducida en uno de ellos. En el punto excluido no se compara un valor del original con el reducido: se compara la ausencia de valor con el valor que tendría una extensión.

## Por qué el denominador común usa máximos

Para sumar $1/[(x-1)^2(x+2)]$ y $1/[(x-1)(x+2)^3]$, un denominador común debe ser divisible por ambos denominadores. Necesita al menos dos copias de $x-1$ por el primero y al menos tres de $x+2$ por el segundo. Tomar exactamente esas cantidades basta: contiene todos los factores requeridos por cada uno. En general, se toman los factores irreducibles de la unión y **la mayor multiplicidad por factor**. Una multiplicidad menor dejaría algún denominador sin dividirlo; una mayor no es necesaria. Elegir el múltiplo mónico fija la libertad de multiplicar por constantes no nulas. Un irreducible real como $x^2+1$ sigue contando para la divisibilidad aunque no excluya ningún real.

En el ejemplo, $M=(x-1)^2(x+2)^3$. La primera fracción necesita dos copias más de $x+2$ y la segunda, una más de $x-1$:

$$ \frac{1}{(x-1)^2(x+2)}+\frac{1}{(x-1)(x+2)^3}
=\frac{(x+2)^2+(x-1)}{(x-1)^2(x+2)^3},\qquad x\ne1,-2. $$

Reescribir una fracción multiplicando sus dos partes por el factor faltante conserva su valor en el dominio compartido, donde ese factor es no nulo. Para sumar, restar o multiplicar dos expresiones, ambas tienen que existir. Para dividir, además el divisor debe ser distinto de cero:

$$ \frac{P}{Q}\div\frac{R}{S}=\frac{PS}{QR}
\qquad \text{solo donde } Q\ne0,\ S\ne0,\ R\ne0. $$

Por ejemplo, $\frac{x+1}{x-4}\div\frac{x}{x+2}$ queda $\frac{(x+1)(x+2)}{(x-4)x}$ con $x\ne -2,0,4$. Aunque desaparezca el denominador $x+2$ del divisor, la expresión inicial no existía en $-2$.

**Completá la decisión.** Para los denominadores $(x-1)(x+3)^2$ y $(x-1)^2(x+3)$ se eligió $(x-1)^2(x+3)^2$. ¿Por qué factor hay que multiplicar cada denominador? ¿Cuál dejaría de dividir al común si quitáramos una copia de $x+3$?

<details>
<summary>Ver razonamiento</summary>

Al primero le falta $x-1$ y al segundo le falta $x+3$. Si quitamos una copia de $x+3$ del común, el primero deja de dividirlo, porque exige dos.

</details>

**Decidí sin pistas.** Para $(x-2)^2(x^2+1)$ y $(x-2)(x^2+1)^2$, dos personas proponen respectivamente $(x-2)^3(x^2+1)^2$ y $(x-2)^2(x^2+1)$. ¿Sirve alguna propuesta como mínimo común múltiplo mónico? Si no, proponé uno, justificá su mínimo y compará este cálculo con el de las exclusiones reales.

<details>
<summary>Ver razonamiento</summary>

La primera propuesta es divisible por ambos denominadores, pero tiene una copia de $x-2$ innecesaria; la segunda tiene una sola copia de $x^2+1$ y no es divisible por el segundo. El mínimo mónico es $(x-2)^2(x^2+1)^2$: bajar cualquiera de los exponentes impediría la divisibilidad por uno de los originales. $x^2+1$ cuenta en el cálculo polinómico, pero no excluye ningún real porque $x^2+1\ge1$. La única exclusión real es $2$.

</details>

## Simplificar operaciones anidadas

En una expresión con paréntesis decidí primero qué denominadores existen y qué fracción actúa de divisor. Después trabajá de adentro hacia afuera.

**Modelo completo.** En $\left(\frac1{x-1}+\frac1{x+1}\right)\div\frac{x}{x-1}-\frac1{x+1}$ se excluyen $-1$ y $1$ por los denominadores y $0$ porque anula el divisor. La suma queda $2x/((x-1)(x+1))$. Multiplicar por $(x-1)/x$ deja $2/(x+1)$. Al restar $1/(x+1)$ queda $1/(x+1)$, con las tres exclusiones originales.

**Parte resuelta.** Para $\left(\frac1{x-2}-\frac1{x+2}\right)\div\frac{x}{x-2}+\frac1{x+2}$ ya están anotadas las exclusiones $-2,0,2$. Obtené el numerador de la resta y completá la simplificación.

<details>
<summary>Ver corrección</summary>

La resta da $4/((x-2)(x+2))$. Al dividir queda $4/(x(x+2))$ y al sumar resulta $(x+4)/(x(x+2))$, con $x\notin\{-2,0,2\}$.

</details>

**Sin pasos dados.** Simplificá $\left(\frac1x+\frac1{x-3}\right)\div\frac2{x-3}-\frac12$. Escribí las entradas prohibidas y señalá qué paso usa que el divisor sea distinto de cero.

<details>
<summary>Ver corrección y criterios</summary>

La suma da $(2x-3)/(x(x-3))$. El divisor existe y es distinto de cero si $x\ne3$, así que se puede multiplicar por $(x-3)/2$. Al restar queda $(x-3)/(2x)$, con $x\ne0,3$. Verificá que conservaste $3$ entre las exclusiones y que justificaste la inversión de la fracción completa.

</details>

## De un modelo a una decisión propia

En el primer cociente, $(x^2-9)/(x-3)$, la fórmula reducida es $x+3$ y el punto excluido es $3$. La decisión no fue «tachar el factor parecido», sino **identificar dónde es legal dividir por él**.

**Completá la decisión.** En $\frac{x^2-4x+4}{x^2-4}$, ya está hecha la factorización $\frac{(x-2)^2}{(x-2)(x+2)}$. ¿Qué afirmación completa podés hacer sobre su comparación con $\frac{x-2}{x+2}$?

<details>
<summary>Ver razonamiento</summary>

Se obtiene la segunda fórmula para $x\ne-2,2$. Coinciden para esas entradas, pero con dominios naturales no son la misma función: la segunda sí tiene valor en $2$, donde vale $0$. $2$ no es un cero de la función original; de hecho, no pertenece a su dominio.

</details>

**Decidí sin pistas.** Un compañero dice: «La expresión $\frac{x}{x-5}\div\frac{x}{x-1}$ es una forma larga de aquella función que a cada real distinto de $5$ le asigna $\frac{x-1}{x-5}$». ¿Es correcta su afirmación? Justificá tu respuesta sin probar una lista de entradas.

<details>
<summary>Ver razonamiento</summary>

No. Ambas fracciones deben existir ($x\ne5,1$) y la segunda no puede ser cero ($x\ne0$). En ese conjunto la fórmula reducida es $(x-1)/(x-5)$, pero la función que propone el compañero incluye $0$ y $1$ en su dominio. Dar la regla de salida no basta para identificar la función.

</details>
