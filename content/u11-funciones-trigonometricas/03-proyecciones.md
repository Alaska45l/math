# 3. Cómo un giro dibuja dos curvas

<!-- U11.05–U11.06 | trig_functions.six_functions_domains_graphs_and_bijectivity | #leer-una-oscilacion | UNMdP cap. 10, pp. 116–118. La oscilación transformada es ampliación. -->

**U11.05. Del círculo a la gráfica.** Dibujá un punto sobre una rueda de radio uno. Al lado, prepará ejes para registrar **cuánto giraste** en horizontal y **qué altura alcanzaste** en vertical. Al girar un cuarto de vuelta el punto del círculo es $(0;1)$, pero el punto de la gráfica del seno es $(\pi/2;1)$. La primera coordenada de la gráfica es un ángulo, no la coordenada horizontal del punto de la rueda.

Para el coseno, registrá en vertical la coordenada horizontal de la marca. Leé las dos curvas simultáneamente:

- De $0$ a $\pi/2$, el punto va de la derecha hacia arriba: el seno sube de $0$ a $1$ y el coseno baja de $1$ a $0$.
- De $\pi/2$ a $\pi$, viaja hacia la izquierda y abajo: seno de $1$ a $0$, coseno de $0$ a $-1$.
- De $\pi$ a $3\pi/2$, el seno baja de $0$ a $-1$ mientras el coseno sube de $-1$ a $0$.
- De $3\pi/2$ a $2\pi$, ambos crecen: seno hasta $0$, coseno hasta $1$.

No alcanza con unir cinco puntos por segmentos. En $\pi/4$ la altura es $\sqrt{2}/2$, no el $1/2$ que daría el segmento del primer cuarto. La trayectoria es continua: usamos el hecho geométrico de que al recorrer un arco sin saltos tampoco saltan sus proyecciones.

¿Por qué es **estricta** la subida del seno en la semicircunferencia derecha? Cada horizontal de altura $h$ entre $-1$ y $1$ la corta en un único punto: su otra coordenada es $\sqrt{1-h^2}$. En el recorrido continuo de abajo a arriba no podés regresar a una altura sin repetir ese punto. De paso probaste que se alcanzan todas esas alturas y ninguna otra. Para el coseno, usá rectas verticales en la semicircunferencia superior.

Así, ambas funciones tienen dominio $\mathbb R$ e imagen $[-1;1]$. El seno crece en $[-\pi/2;\pi/2]$ y decrece en $[\pi/2;3\pi/2]$; el coseno decrece en $[0;\pi]$ y crece en $[\pi;2\pi]$. Repetí esos intervalos sumando vueltas enteras. Los máximos $1$ ocurren arriba para el seno y a la derecha para el coseno; los mínimos $-1$, abajo y a la izquierda respectivamente.

El seno es positivo arriba, negativo abajo y se anula en $k\pi$; el coseno es positivo a la derecha, negativo a la izquierda y se anula en $\pi/2+k\pi$, con $k\in\mathbb Z$. Reflejar el giro respecto del eje horizontal conserva la componente horizontal y cambia la vertical: $\cos(-x)=\cos x$ y $\operatorname{sen}(-x)=-\operatorname{sen}x$. Un cuarto de vuelta positivo transforma $(u;v)$ en $(-v;u)$: allí ves por qué $\operatorname{sen}(x+\pi/2)=\cos x$.

**Completá el croquis.** Al empezar en $x=\pi$ y avanzar hasta $2\pi$, ¿en qué parte de ese recorrido es negativa la altura pero cada vez mayor? ¿Qué hace allí el coseno? Contrastá tu predicción en el sincronizador.

<details>
<summary>Contrastar el recorrido</summary>

La subida empieza en el mínimo de $3\pi/2$ y la altura sigue siendo negativa hasta antes de $2\pi$. En $[3\pi/2;2\pi)$ el coseno también crece, desde cero hacia uno. Ser negativa no impide que una función esté creciendo.
</details>

**Sin el croquis inicial.** En la vuelta $[2\pi;4\pi)$, marcá el intervalo más amplio donde el coseno sea negativo y estrictamente creciente. ¿Incluís el punto de partida de la subida?

<details>
<summary>Contrastar los extremos</summary>

El mínimo se alcanza en $3\pi$. A partir de ese punto, la proyección horizontal aumenta y sigue a la izquierda del origen hasta llegar a $7\pi/2$, donde vale cero. El intervalo es $[3\pi;7\pi/2)$: incluimos el mínimo porque su valor es menor que todos los siguientes en el tramo, pero no el cero porque pedimos valores negativos.
</details>

**U11.06. Volver a un valor no es repetir la gráfica.** Un número positivo $T$ es período de una función de dominio $D$ cuando trasladar todo $D$ en $T$ lo deja idéntico y $f(x+T)=f(x)$ para **todo** $x\in D$. El menor período positivo, si lo hay, es el fundamental.

Una vuelta completa sirve para ambas proyecciones. Para demostrar que no hay una traslación positiva menor, seguí una marca inconfundible: el coseno vale $1$ solo en el extremo derecho, que desde $0$ no reaparece hasta $2\pi$. El máximo del seno solo ocurre arriba y también tarda una vuelta en reaparecer. Ningún período puede trasladar un máximo a un punto que no lo sea.

**Dos canales.** Un aparato muestra solo la distancia vertical al eje horizontal, sin decir si la marca está arriba o abajo. Otro indica la altura con signo. Encuentran la misma lectura nula cada media vuelta. ¿Conviene guardar la misma porción de gráfica para reconstruir cada señal solo mediante traslaciones, sin reflejar ni invertir signos? Justificá que tu elección no desperdicia datos.

<details>
<summary>Ver qué conserva cada medición</summary>

La primera señal es $|\operatorname{sen}x|$. Media vuelta cambia el signo de la altura pero conserva su valor absoluto. Desde el cero en $0$ no hay otro cero hasta $\pi$, así que no hay período positivo menor. Para la altura con signo, media vuelta intercambia máximos y mínimos: hace falta una vuelta entera.
</details>

## Ampliación: una rueda observada en el tiempo

Si el centro de una rueda está a $5$ m del piso, el radio es $2$ m y la marca arranca arriba, su altura para un giro $x$ es $5+2\cos x$. Si completa una vuelta uniforme cada $8$ s, el giro por segundo es $2\pi/8$ radianes y la altura es $5+2\cos(\pi t/4)$ metros. El período temporal no es una longitud ni un ángulo.

En general, en $A\operatorname{sen}(Bt-C)+D$ con $A\ne0$ y $B\ne0$, la línea media es $D$, la amplitud es $|A|$ y el período es $2\pi/|B|$: el argumento debe avanzar o retroceder una vuelta. Escribir $B(t-C/B)$ muestra el desplazamiento $C/B$ respecto de la misma onda sin $C$. Si $A=0$ o $B=0$ la señal es constante y cualquier desplazamiento positivo funciona; no hay uno mínimo.

**Reconstruí una señal.** Una boya con movimiento sinusoidal tiene alturas extremas de $1$ y $7$ metros. Está en un mínimo a los $2$ segundos y en el siguiente a los $14$. Una colega propone que a los $5$ segundos ya llegó al máximo. ¿Qué registro esperarías y por qué?

<details>
<summary>Comparar el modelo con el pronóstico</summary>

La línea media es $4$ y la amplitud $3$. El período es $12$ segundos. Un modelo es $h(t)=4-3\cos(\pi(t-2)/6)$, pues a los $2$ segundos el coseno vale uno y la altura es mínima. A los $5$ pasaron tres segundos, un cuarto de ciclo: la altura es $4$ metros y está subiendo. El máximo ocurre a los $8$.
</details>
