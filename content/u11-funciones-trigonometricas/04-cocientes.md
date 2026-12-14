# 4. Reconstruir cuatro gráficas sin cuatro tablas

<!-- U11.07–U11.09 | trig_functions.six_functions_domains_graphs_and_bijectivity | #estudio-de-cocientes | UNMdP cap. 10, pp. 118–120. -->

**U11.07. Primero, los lugares que no se pueden usar.** Escribí $s=\operatorname{sen}x$ y $c=\cos x$. Los puntos del círculo tienen $s^2+c^2=1$, así que cuando una coordenada se anula la otra vale $1$ o $-1$. No hay un factor nulo común para cancelar.

- Tangente $s/c$ y secante $1/c$: excluí $\pi/2+k\pi$. En $k\pi$ la tangente vale cero y la secante vale $1$ o $-1$.
- Cotangente $c/s$ y cosecante $1/s$: excluí $k\pi$. En $\pi/2+k\pi$ la cotangente se anula y la cosecante vale $1$ o $-1$.

Acá y en lo que sigue $k$ es entero. Ningún recíproco de un real no nulo vale cero: $Z(\sec)=Z(\operatorname{cosec})=\varnothing$. Las dos pendientes son positivas en I y III y negativas en II y IV. El signo de la secante sigue al coseno, el de la cosecante al seno. Como el seno es impar y el coseno par, al reemplazar $x$ por $-x$ cambian de signo ambas pendientes y la cosecante, pero no la secante.

**¿Agujero o asíntota?** Al aproximarte a $\pi/2$ por la izquierda, $c$ es positivo y se acerca a cero; por la derecha es negativo y se acerca a cero. En ambos lados $s$ se acerca a $1$. Por eso tangente y secante crecen sin cota positiva a la izquierda y toman valores negativos de módulo arbitrariamente grande a la derecha. La vertical $x=\pi/2$ es asíntota de ambas. No hay altura definida justo en el polo.

En cada exclusión, el denominador cambia de signo y el numerador se mantiene lejos de cero. Para ver por qué no hay cota, cuando el módulo del numerador supera $1/2$ y el del denominador está entre $0$ y $1/(2M)$ en sentido estricto, el módulo del cociente supera $M$, por grande que elijas $M>0$.

**Completá en otro eje.** Cerca de $x=\pi$, el coseno sigue siendo negativo. ¿Qué signos toma el seno a izquierda y derecha? Reconstruí los dos comportamientos laterales de cotangente y cosecante.

<details>
<summary>Seguir el signo desde el círculo</summary>

El seno llega a cero desde valores positivos por la izquierda y desde negativos por la derecha. La cotangente va a $-\infty$ por izquierda y a $+\infty$ por derecha. La cosecante hace lo inverso. El símbolo infinito describe la falta de cota, no un valor que la función alcanza.
</details>

**U11.08. Imagen y forma de las ramas.** Los límites laterales sugieren que una pendiente puede tomar cualquier valor. Probalo sin confiar en el dibujo: dado cualquier real $t$, el rayo por $(1;t)$ tiene tangente $t$ y el que pasa por $(t;1)$ tiene cotangente $t$. Las dos imágenes son $\mathbb R$.

En $(-\pi/2;\pi/2)$ cada rayo corta una sola vez la vertical de abscisa $1$. A medida que el rayo gira en sentido positivo, la intersección sube estrictamente: dos alturas distintas en esa recta determinan rayos distintos y la mayor queda más arriba en el barrido. Así crece la tangente. En $(0;\pi)$, la intersección con la horizontal de altura $1$ se mueve de derecha a izquierda: la cotangente decrece estrictamente. Estas ramas se repiten cada media vuelta y no tienen extremos. No compares dos ramas a través de una asíntota como si fueran un solo intervalo.

Para ambas recíprocas, $0<|s|\leq1$ o $0<|c|\leq1$ según corresponda. Por eso la imagen queda en $(-\infty;-1]\cup[1;+\infty)$. También se obtiene **todo** ese conjunto: si $|y|\geq1$, el número $1/y$ es una coordenada posible y no nula. Buscá en el círculo un punto con esa coordenada.

En cada intervalo donde una coordenada conserva el signo, pasar al recíproco invierte el orden: si $a<b$ son del mismo signo, $1/a-1/b=(b-a)/(ab)>0$. Cortá en los polos y también en los extremos de la proyección:

- En una vuelta, la secante crece de $0$ a $\pi$ y decrece de $\pi$ a $2\pi$, **por separado** en los trozos que dejan los polos $\pi/2$ y $3\pi/2$. Los números de estos intervalos son entradas, no alturas.
- La cosecante decrece donde crece el seno y crece donde decrece, siempre cortando en los ceros del denominador. Por ejemplo, en $(0;\pi/2]$ baja hasta $1$ y en $[\pi/2;\pi)$ vuelve a subir sin cota.

Comprobá el orden en una rama negativa: de $2\pi/3$ a $\pi$, el coseno baja de $-1/2$ a $-1$; la secante sube de $-2$ a $-1$. Sobre el polo no podés comparar del mismo modo: el producto de los denominadores ya no sería positivo al elegir puntos de signos opuestos.

Cada una tiene mínimos locales de valor $1$ donde su denominador alcanza $1$, y máximos locales de valor $-1$ donde alcanza $-1$. No hay extremos absolutos porque hay ramas sin cota de ambos signos.

**U11.09. ¿Cuánto hay que trasladar la gráfica?** Media vuelta envía $(c;s)$ a $(-c;-s)$. Los cocientes no cambian, y sus exclusiones también se trasladan sobre sí mismas. Para tangente, el primer cero después de $0$ es $\pi$; para cotangente, el siguiente después de $\pi/2$ es $3\pi/2$. En cada caso $\pi$ funciona y un período menor colocaría un cero donde no lo hay.

Secante y cosecante cambian de signo tras media vuelta. Eso descarta $\pi$, pero **no descarta por sí solo cualquier otro período menor que una vuelta**. Ambas se repiten tras $2\pi$. La secante vale $1$ justo donde el coseno es $1$; la cosecante vale $1$ justo donde el seno es $1$. Esas posiciones reaparecen solo cada $2\pi$: esa es la prueba de minimalidad.

**Dos curvas sin etiqueta.** A y B son dos de las seis funciones. Ambas faltan en $3\pi/2$; justo a su izquierda A toma valores positivos sin cota y B negativos sin cota. ¿Cuáles son? Deducí qué sucede a su derecha, si alguna alcanza $1/3$ y si coinciden al trasladarlas una media vuelta sobre sí mismas.

<details>
<summary>Reconstruir las dos curvas</summary>

El polo selecciona tangente y secante. A la izquierda del polo el seno y el coseno son negativos: A es la tangente y B la secante. A la derecha, el coseno se vuelve positivo y el seno sigue negativo; A va a $-\infty$ y B a $+\infty$ al aproximarse desde ese lado. Solo A admite $1/3$, por ejemplo en la dirección de $(3;1)$. Al trasladarlas $\pi$, A coincide consigo misma, B cambia de signo.
</details>

**Diseñá un contraejemplo.** Alguien afirma que si dos gráficas tienen exactamente las mismas asíntotas verticales, deben tener igual período fundamental y la misma imagen. Buscá un par distinto de A y B que decida la cuestión. Explicá además cómo reconocer cada miembro cerca de cero sin consultar una tabla.

<details>
<summary>Una refutación completa</summary>

Cotangente y cosecante comparten las verticales $x=k\pi$. La primera tiene período fundamental $\pi$ e imagen real completa; la segunda, período $2\pi$ y no admite valores de módulo menor que uno. Cerca de cero y a la derecha ambas son grandes y positivas, por lo que solo el signo no las distingue. Allí el seno es positivo y el coseno es menor que uno: $0<\operatorname{cotg}x<\operatorname{cosec}x$. Si solo hay una curva, buscá su cero en $\pi/2$: únicamente lo tiene la cotangente.
</details>
