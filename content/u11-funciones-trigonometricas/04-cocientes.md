# Reconstruir cuatro gráficas a partir del círculo

<!-- U11.07–U11.09 | trig_functions.six_functions_domains_graphs_and_bijectivity | #estudio-de-cocientes | UNMdP cap. 10, pp. 118–120. -->

## Tangente: seguir el cruce con una vertical

Dibujá una recta por el origen que pase por $(2;3)$. ¿A qué altura corta la vertical de abscisa $1$? En la recta se conserva la pendiente: reducir a la mitad el avance horizontal reduce a la mitad la altura. El cruce es $(1;3/2)$.

Hacé lo mismo con el punto unitario $(c;s)$, donde $c=\cos x$ y $s=\operatorname{sen}x$. Para $c\ne0$ la recta que pasa por el origen y ese punto corta a la vertical en $(1;s/c)$. Su altura es $\operatorname{tg}x=s/c$. Si el punto está a la izquierda, prolongá el rayo en la dirección opuesta: la recta es la misma y también su pendiente.

Dibujá tres cruces sucesivos entre $-\pi/2$ y $\pi/2$: debajo del eje, sobre él y encima. En ese intervalo cada rayo del semiplano derecho determina una altura distinta y el giro antihorario ordena los cruces de abajo a arriba. La tangente crece estrictamente en esa **rama**, el tramo de gráfica entre dos exclusiones consecutivas. Además, dada cualquier altura real $t$, la dirección hacia $(1;t)$ tiene tangente $t$. Esto prueba que su imagen es $\mathbb R$.

**¿Qué pasa al acercarse a la vertical?** En $\pi/2$ la recta es paralela a la vertical de abscisa $1$ y el cociente no existe. Justo antes, el seno está cerca de $1$ y el coseno es positivo y muy pequeño: la altura es positiva y arbitrariamente grande. Justo después, el seno sigue positivo y el coseno cambia de signo: el cruce queda muy abajo. La gráfica tiene una **asíntota vertical** en esa entrada. Por ejemplo, para superar en módulo cualquier altura $M>0$, basta acercarse tanto que $|s|>1/2$ y $0<|c|<1/(2M)$.

**Con apoyo.** La dirección $(1;-2)$ da tangente $-2$. Ubicá otra dirección en una vuelta que también la dé y explicá qué sucede con la tangente en $\pi$.

<details>
<summary>Revisar el signo y el cero</summary>

La dirección opuesta $(-1;2)$ da el mismo cociente. En $\pi$, el punto unitario es $(-1;0)$ y la tangente vale cero. Recorrer todas las direcciones da $Z(\operatorname{tg})=Z(\operatorname{sen})$ y dominio $\mathbb R\setminus Z(\cos)$.
</details>

La media vuelta conserva el cociente y el dominio. Como desde $0$ el siguiente cero está en $\pi$, ningún período positivo menor puede funcionar. Las ramas se repiten cada $\pi$ y cada una crece sin máximos ni mínimos.

## Cotangente: elegir una horizontal

Si ahora medís el avance horizontal por cada unidad de altura, cortá con la horizontal de altura $1$. En el semiplano superior, el rayo de $(c;s)$ corta allí en $(c/s;1)$. Para el inferior, usá su prolongación opuesta. El valor medido es $\operatorname{cotg}x=c/s$. Podés contrastar los dos cruces en la [circunferencia del segundo pizarrón](#coordenadas-normalizadas).

**Reconstrucción con menos apoyo.** En el tramo $(0;\pi)$, dibujá la horizontal y hacé girar un rayo del primer al segundo cuadrante. ¿En qué sentido se mueve el cruce? ¿Qué direcciones quedan excluidas? Construí una dirección para un valor real cualquiera $t$ y usá un cero para decidir cuándo vuelve a empezar la gráfica.

<details>
<summary>Reconstruir la gráfica de la cotangente</summary>

El cruce va de derecha a izquierda, así que la rama decrece estrictamente sin extremos. La dirección de $(t;1)$ da cualquier valor $t$. Las entradas horizontales quedan fuera: el dominio es $\mathbb R\setminus Z(\operatorname{sen})$. En $\pi/2+k\pi$ el valor es cero, por lo que $Z(\operatorname{cotg})=Z(\cos)$. Media vuelta conserva dominio y cociente, y los ceros consecutivos distan $\pi$: el período fundamental es $\pi$.
</details>

**Chequeo del mecanismo.** Cerca de $x=\pi$, la abscisa se mantiene negativa. ¿Qué le pasa al signo de la cotangente a cada lado? ¿Qué ocurre exactamente en $x=\pi$?

<details>
<summary>Comparar los dos lados</summary>

El seno es positivo a la izquierda y negativo a la derecha, acercándose a cero en ambos casos. El cociente se hace arbitrariamente negativo a la izquierda y arbitrariamente positivo a la derecha. En $x=\pi$ la cotangente no está definida; la tangente sí existe allí y vale cero.
</details>

## Secante y cosecante: mirar el efecto del recíproco

Tomá la inversa **multiplicativa** de una proyección, es decir, dividí uno por su valor. Con el coseno obtenés $\sec x=1/c$ y con el seno, $\operatorname{cosec}x=1/s$. Cada recíproco conserva el signo de su denominador. Por ejemplo, pasar de $c=-1/2$ a $c=-1$ hace pasar la secante de $-2$ a $-1$: la secante sube mientras el coseno baja.

Podés justificar la inversión del orden en un mismo lado de cero: si $a<b$ tienen igual signo, $1/a-1/b=(b-a)/(ab)>0$. Esto permite reconstruir cualquier rama usando los tramos de subida y bajada de la proyección, siempre cortando donde esta se anula. Por ejemplo, en $(0;\pi/2]$ el seno crece hasta $1$, así que la cosecante baja hasta $1$; en $[\pi/2;\pi)$ el seno decrece hacia cero y la cosecante sube sin cota.

Si el módulo de la proyección está entre cero y uno y es distinto de cero, su recíproco tiene módulo al menos uno. ¿Aparecen todos esos valores? Para cualquier $y$ con $|y|\geq1$, buscá en el círculo la coordenada $1/y$. Existe y es no nula. Entonces la imagen de ambas recíprocas es $(-\infty;-1]\cup[1;+\infty)$ y ninguna tiene ceros. El valor $1$ es un mínimo local donde el denominador vale $1$ y $-1$ es un máximo local donde vale $-1$. Cerca de un cero de la proyección hay valores arbitrariamente grandes de ambos signos, así que no hay extremos absolutos.

**Comprobación con una frontera.** En $x=\pi$, la secante existe y vale $-1$. ¿Cómo se comporta la cosecante en las cercanías de ese ángulo? ¿Puede ser $1/2$ en alguna otra entrada?

<details>
<summary>Verificar la deducción desde el denominador</summary>

El seno se acerca a cero por valores positivos antes de $\pi$ y negativos después. La cosecante se hace arbitrariamente positiva antes y negativa después; no existe en $\pi$. Para que valiera $1/2$, el seno tendría que valer $2$, fuera de su imagen.
</details>

Media vuelta conserva las exclusiones pero cambia el signo de cada recíproco. Una vuelta completa sí conserva todas sus salidas. Para descartar **todos** los períodos positivos menores que $2\pi$, mirá dónde vale $1$: en la secante sucede cuando el coseno vale $1$ y en la cosecante cuando el seno vale $1$. En ambos casos se necesita una vuelta completa para repetir esa salida.

## Contrastar las seis funciones

Las exclusiones dependen del denominador; de ahí que una pendiente y un recíproco puedan compartir dominio y aun así tener imágenes y períodos distintos. Para deducir la paridad, reemplazá $x$ por $-x$: $c$ se conserva y $s$ cambia de signo. Tangente, cotangente y cosecante también cambian de signo; secante lo conserva. En los ejes, volvé al denominador para decidir si la salida existe.

**Dos curvas sin etiqueta.** A y B son dos de las seis funciones. Ambas faltan en $3\pi/2$. Al acercarte por la izquierda, A toma valores positivos sin cota y B negativos sin cota. Identificá ambas. Después deducí qué sucede por derecha, si alguna alcanza $1/3$ y si media vuelta conserva cada gráfica.

<details>
<summary>Solución y criterios de autocorrección</summary>

En $3\pi/2$ se anula el coseno: las candidatas son tangente y secante. A la izquierda, seno y coseno son negativos, así que A es la tangente y B la secante. A la derecha el coseno es positivo y el seno sigue negativo, de modo que A se hace arbitrariamente negativa y B, positiva. Solo A admite $1/3$, por ejemplo en la dirección de $(3;1)$. Media vuelta conserva A y cambia el signo de B. Revisá que hayas usado cada pista: denominador para reducir candidatos, signos a los dos lados, una dirección o una imposibilidad para la imagen y una regla de traslación válida en todo el dominio.
</details>

**Cierre escrito.** Alguien afirma que dos gráficas con exactamente las mismas asíntotas verticales tienen el mismo período fundamental y la misma imagen. Buscá otro par, distinto de A y B, que permita evaluar la afirmación. Distinguí las dos curvas a partir de un dato observable, sin mirar la tabla.

<details>
<summary>Solución y criterios de autocorrección</summary>

Cotangente y cosecante comparten las verticales $x=k\pi$, pero la primera tiene período $\pi$ e imagen real completa, mientras la segunda tiene período $2\pi$ y solo admite módulos mayores o iguales a uno. Para distinguirlas, podés buscar el cero en $\pi/2$: solo lo tiene la cotangente. Tu refutación tiene que justificar las asíntotas comunes, exhibir una diferencia de período o de imagen y dar un criterio que sirva para reconocer cada curva.
</details>
