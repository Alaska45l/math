# Cómo un giro dibuja dos curvas

<!-- U11.05–U11.06 | trig_functions.six_functions_domains_graphs_and_bijectivity | #leer-una-oscilacion | UNMdP cap. 10, pp. 116–118. La oscilación transformada es ampliación. -->

## Del círculo al registro

Querés registrar la altura de una marca en el borde de una rueda de radio uno. Si la marca parte a la derecha y gira un cuarto de vuelta, ¿qué número anotarías como entrada y qué número como salida? Dibujá dos pares de ejes: uno para la rueda y otro para el registro.

En el círculo, la marca está en $(0;1)$. En el registro, la entrada es el ángulo girado y la salida es la altura: el punto es $(\pi/2;1)$. Así se construye la gráfica del seno. Para la del coseno, conservá el ángulo como entrada y anotá como salida la coordenada horizontal de la marca.

**Probá antes de mirar.** En el primer cuarto de vuelta, el seno pasa de $0$ a $1$. Si unieras esos datos por un segmento, a mitad del tramo leerías $1/2$. ¿Qué altura predice el triángulo rectángulo de catetos iguales para $x=\pi/4$?

<details>
<summary>Cotejar el punto intermedio</summary>

Los dos catetos tienen la misma longitud y la hipotenusa mide uno, de modo que la altura es $\sqrt{2}/2$. La proyección se mueve sin saltos, pero su variación por unidad de ángulo cambia a lo largo del arco. En el sincronizador podés seguir el arco y el punto de la gráfica al mismo tiempo.
</details>

## Leer el signo y los ceros

Dibujá el recorrido de la marca durante una vuelta. Para saber el signo del seno basta preguntar si está arriba o abajo del eje horizontal. Para el coseno, preguntá si está a la derecha o a la izquierda del eje vertical.

El conjunto de ceros $Z(f)$ reúne las entradas donde $f$ toma el valor cero. Para el seno, la marca cruza el eje horizontal en $0$ y $\pi$ y vuelve a hacerlo al sumar vueltas. Entonces $Z(\operatorname{sen})=\{k\pi:k\in\mathbb Z\}$. Para el coseno, los cruces con el eje vertical dan $Z(\cos)=\{\pi/2+k\pi:k\in\mathbb Z\}$.

**Comprobación breve.** Al recorrer de $\pi/2$ a $\pi$, ¿qué proyección es positiva en el interior? ¿Cuál se anula al llegar?

<details>
<summary>Comprobar con el segundo cuadrante</summary>

La marca está a la izquierda y arriba. El seno es positivo en el interior y al llegar a $\pi$ se anula. Allí el coseno vale $-1$.
</details>

## Decidir dónde sube o baja

El signo dice de qué lado del eje está la marca. Para saber si la altura crece, buscá hacia dónde se mueve. En la semicircunferencia derecha, desde $-\pi/2$ hasta $\pi/2$, sube de $-1$ a $1$. Cada horizontal de altura $h$ entre esos extremos corta esa mitad en un único punto, de abscisa $\sqrt{1-h^2}$. Como el barrido es continuo y no repite el punto, tampoco vuelve a una altura anterior. Esto explica por qué el seno es **estrictamente creciente** en ese tramo.

Seguí con la mitad izquierda: la marca baja desde $1$ hasta $-1$ entre $\pi/2$ y $3\pi/2$. Para el coseno, usá rectas verticales y mirá el barrido horizontal. Disminuye entre $0$ y $\pi$ y aumenta entre $\pi$ y $2\pi$. Las salidas extremas se leen en los cuatro puntos sobre los ejes. Para ambas funciones el dominio es $\mathbb R$ y la imagen es $[-1;1]$: todo ángulo ubica un punto, y cada altura o abscisa de ese intervalo aparece en el círculo.

**Una sola entrada por salida.** Si querés recuperar un ángulo a partir del coseno, en $[0;\pi]$ cada valor de $[-1;1]$ aparece exactamente una vez. Dentro de ese intervalo las lecturas identifican el giro: la función es biyectiva hacia $[-1;1]$. Más adelante vas a usar la misma idea para construir las inversas.

**Con apoyo.** Entre $3\pi/2$ y $2\pi$ la marca sale del mínimo y va hacia la derecha. Escribí el mayor intervalo de ese tramo donde la altura es negativa y estrictamente creciente. Justificá qué extremos incluís.

<details>
<summary>Revisar el intervalo</summary>

Es $[3\pi/2;2\pi)$. La altura del mínimo es negativa y estrictamente menor que las alturas posteriores del tramo. En $2\pi$ vale cero. En el mismo intervalo el coseno también crece, desde cero hacia uno.
</details>

**Sin el croquis.** En $[2\pi;4\pi)$, determiná el mayor intervalo donde el coseno es negativo y estrictamente creciente. Escribí qué hace la marca y justificá los extremos antes de abrir la solución.

<details>
<summary>Solución y criterios de autocorrección</summary>

El intervalo es $[3\pi;7\pi/2)$. El giro $3\pi$ deja la marca en el mínimo horizontal y desde allí la proyección aumenta. La salida sigue siendo negativa hasta $7\pi/2$, donde es cero. Tu argumento debe ubicar la vuelta pedida, identificar un tramo creciente y justificar por separado cada extremo.
</details>

## Usar una simetría para predecir otra lectura

Pasar del giro $x$ al giro $-x$ refleja la marca en el eje horizontal. La coordenada horizontal se conserva y la vertical cambia de signo: $\cos(-x)=\cos x$ y $\operatorname{sen}(-x)=-\operatorname{sen}x$. Por eso llamamos **par** al coseno e **impar** al seno.

**Otro movimiento.** Si al punto $(u;v)$ le agregás un cuarto de vuelta positivo, queda $(-v;u)$. ¿Qué función del ángulo original recuperás al mirar ahora su altura?

<details>
<summary>Ver el efecto de un cuarto de vuelta</summary>

La nueva altura es la antigua abscisa, por eso $\operatorname{sen}(x+\pi/2)=\cos x$. Esta igualdad vale para cualquier giro inicial porque la rotación de un cuarto de vuelta actúa del mismo modo sobre todas las coordenadas.
</details>

## ¿Cuándo se repite toda la señal?

En $0$ y en $\pi$ el seno vale cero. Si grabaras solo media vuelta y la repitieras, en $3\pi/2$ reproducirías la altura de $\pi/2$. Probalo en el círculo: una altura es $-1$ y la otra es $1$. Encontrar dos lecturas iguales permite proponer una traslación; para refutarla alcanza encontrar una que cambie.

Si una función tiene dominio $D$, un número positivo $T$ es un **período** cuando $D+T=D$ y $f(x+T)=f(x)$ para todo $x\in D$. La primera condición pide que, al trasladar todas las entradas permitidas, el conjunto quede exactamente igual. La segunda pide conservar cada salida. Al menor período positivo, si existe, lo llamamos **período fundamental**.

Una vuelta completa devuelve la marca al mismo punto desde cualquier partida, de modo que $2\pi$ sirve para ambas proyecciones. Para justificar que es el menor, seguí una altura o abscisa que se reconoce sin ambigüedad: el seno vale $1$ solo con la marca arriba, y el coseno vale $1$ solo con la marca a la derecha. En cada caso, esa posición reaparece por primera vez al completar la vuelta. Si una señal constante tiene dominio $\mathbb R$, cualquier traslación positiva conserva todos sus datos. Dado cualquier período $T$, también sirve $T/2$: no tiene período fundamental.

**La misma media vuelta con otro dato.** Imaginá que el aparato guarda una pendiente para cada dirección donde la recta no es vertical. Al trasladar $\pi$, las dos coordenadas cambian de signo. ¿Qué sucede con su cociente y con las direcciones excluidas?

<details>
<summary>Anticipar por qué la tangente sí se repite</summary>

Donde existe, la pendiente conserva su valor: $(-v)/(-u)=v/u$. Las direcciones verticales vuelven a ser verticales, así que el dominio también se conserva. Por eso $\pi$ sí es período de la tangente. En el próximo pizarrón vas a justificar que es el menor.
</details>

**¿Cuánto guardarías?** Un aparato registra la distancia vertical al eje horizontal y otro la altura con signo. Ambos marcan cero cada media vuelta. Decidí cuánto debe grabar cada uno para reconstruir su señal solo mediante traslaciones. Mostrá por qué tu tramo alcanza y por qué uno menor falla.

<details>
<summary>Solución y criterios de autocorrección</summary>

La distancia es $|\operatorname{sen}x|$. Media vuelta cambia el signo de la altura pero conserva su módulo, de modo que $\pi$ funciona. Desde $0$ no hay otro cero antes de $\pi$ y un período tendría que llevar cero a cero. Para la altura con signo, los máximos obligan a esperar una vuelta completa. Comprobá que tu argumento verifica toda la señal y usa una marca que descarta cada período menor.
</details>

## Ampliación: una rueda observada en el tiempo

Una rueda de radio $2$ m tiene el centro a $5$ m del piso. La marca arranca arriba, así que su altura tras un giro $x$ es $5+2\cos x$. Si completa una vuelta uniforme cada $8$ s, cada segundo avanza $2\pi/8$ radianes y la altura es $5+2\cos(\pi t/4)$ metros.

En una señal $A\operatorname{sen}(Bt-C)+D$ con $A\ne0$ y $B\ne0$, trasladar el tiempo en $T$ cambia el argumento en $BT$. Para repetir la señal, ese cambio debe ser un múltiplo entero de $2\pi$: como el argumento recorre todos los reales, el criterio de período del seno sigue siendo válido. El menor $T>0$ es $2\pi/|B|$. La línea media es $D$, la amplitud es $|A|$ y escribir $B(t-C/B)$ hace visible el corrimiento $C/B$. Si $A=0$ o $B=0$, volvemos al caso constante.

**Reconstruí una señal.** Una boya tiene alturas extremas de $1$ y $7$ metros y un movimiento sinusoidal. Está en un mínimo a los $2$ segundos y en el siguiente a los $14$. Una colega propone que a los $5$ segundos ya llegó al máximo. ¿Qué registro esperarías y por qué?

<details>
<summary>Comparar el modelo con el pronóstico</summary>

La línea media es $4$, la amplitud $3$ y el período $12$ segundos. Un modelo es $h(t)=4-3\cos(\pi(t-2)/6)$, pues a los $2$ segundos el coseno vale uno y la altura es mínima. A los $5$ pasaron tres segundos, un cuarto de ciclo: la altura es $4$ metros y está subiendo. El máximo ocurre a los $8$. Revisá que tu modelo reproduzca ambos mínimos y mida el período en segundos.
</details>
