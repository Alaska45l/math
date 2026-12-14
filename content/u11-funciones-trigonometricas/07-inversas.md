# De una lectura al ángulo

<!-- U11.14 | trig_functions.six_functions_domains_graphs_and_bijectivity | U11.15 | trig_functions.periodic_equations_and_domain_checks | #inversa-principal | UNMdP cap. 10, biyectividad. Inversas principales como puente. -->

## Elegir un tramo que identifique cada lectura

Si una pantalla indica altura $1/2$ en la rueda unitaria, dibujá los rayos posibles en una vuelta. Recuperá lo que observaste al resolver ecuaciones: hay un punto a cada lado del eje vertical. En cambio, al recorrer solo el semicírculo derecho de abajo hacia arriba, cada altura se alcanza exactamente una vez. Esa restricción logra **inyectividad**. Para tener además **suryectividad**, el conjunto de llegada debe coincidir con todas las alturas alcanzadas. Juntas, las dos condiciones dicen que la función es biyectiva y tiene inversa.

Estas tres elecciones no son arbitrarias: cada tramo recorre su imagen una vez y sin volver atrás.

- Seno: $[-\pi/2;\pi/2]$ hacia $[-1;1]$, estrictamente creciente.
- Coseno: $[0;\pi]$ hacia $[-1;1]$, estrictamente decreciente.
- Tangente: $(-\pi/2;\pi/2)$ hacia $\mathbb R$, estrictamente creciente. No cierres los extremos: allí faltan pendientes finitas.

Para cotangente sirve $(0;\pi)$ hacia $\mathbb R$, con orden decreciente. Para la secante, quitá $\pi/2$ de $[0;\pi]$ y tomá como llegada $(-\infty;-1]\cup[1;+\infty)$. ¿Cómo puede ser biyectiva con un corte? El coseno recorre cada valor de $[-1;1]$ una sola vez; quitaste solo el cero y tomar recíprocos de valores distintos no nulos da valores distintos. Cada salida $y$ permitida proviene del único punto donde el coseno vale $1/y$. No hace falta que la gráfica sea creciente de un lado al otro del corte.

**Completá para la cosecante.** Elegí un dominio que permita recuperar un único ángulo para cualquier valor que pueda tomar la cosecante. Explicá por qué alcanza tanto $-1$ como $1$ y qué punto no puede pertenecer al dominio.

<details>
<summary>Ver una restricción posible</summary>

Tomá $[-\pi/2;0)\cup(0;\pi/2]$ y codominio $(-\infty;-1]\cup[1;+\infty)$. El seno recorre una sola vez cada valor no nulo entre $-1$ y $1$, incluidos ambos extremos; el cero se excluye para poder invertir la fracción. Cada $y$ de la llegada exige el único seno $1/y$.
</details>

**Un visor de dirección.** La pantalla de un instrumento entrega solo el coseno y se garantiza que el giro está en $[-\pi/2;\pi/2]$. ¿Permite calibrar un ángulo único? Si no, proponé dos reparaciones distintas, una que mantenga todo el intervalo y otra que solo permita modificarlo.

<details>
<summary>Evaluar dos diseños posibles</summary>

No: los giros opuestos de igual magnitud tienen el mismo coseno. Podés registrar además si el giro fue negativo o no; con eso elegís la rama y en cero no hay duda. Otra opción es admitir solo $[0;\pi/2]$, donde los valores del coseno van de $1$ a $0$ sin repetirse. La función restringida es biyectiva hacia $[0;1]$, no hacia $[-1;1]$.
</details>

## Interpretar la tecla inversa

Llamamos $\operatorname{arcsen}$, $\arccos$ y $\operatorname{arctg}$ a las inversas de las tres primeras restricciones. Un recíproco, en cambio, toma un valor y calcula uno dividido por él. La cosecante no devuelve un ángulo.

Para $u\in[-1;1]$ siempre vale $\operatorname{sen}(\operatorname{arcsen}u)=u$. Al invertir el orden, $\operatorname{arcsen}(\operatorname{sen}x)=x$ solo si $x$ ya pertenece a la rama elegida. Por ejemplo, para $x=7\pi/6$ la altura es $-1/2$ y el ángulo de la rama es $-\pi/6$. Ni siquiera es congruente con el original: coincide la altura, no el rayo.

Si $\alpha=\operatorname{arcsen}u$, el punto reflejado en el eje vertical tiene el mismo seno y corresponde a $\pi-\alpha$. Todas las soluciones reales son $C_\alpha\cup C_{\pi-\alpha}$; para $u=1$ o $u=-1$ las dos clases coinciden. Para $\beta=\arccos u$ la simetría es respecto del eje horizontal: tomá $C_\beta\cup C_{-\beta}$, quitando repeticiones. Para tangente igual a un real $t$, el punto opuesto mantiene la pendiente: $x=\operatorname{arctg}t+k\pi$. Esa familia reúne dos clases de giro completo.

**¿Qué afirmación se sostiene?** Una pantalla devuelve $-\pi/4$ para la dirección de una recta de pendiente $-1$. Un segundo operador afirma que la dirección es $3\pi/4$. ¿Se contradicen? Enumerá todas las entradas del intervalo $[-\pi;2\pi)$ compatibles con el dato, y explicá cuál devolvería la tecla inversa.

<details>
<summary>Solución y criterios de autocorrección</summary>

Ambos ángulos describen la misma pendiente y rayos opuestos. La tangente está definida en los dos. De $-\pi/4+k\pi$ quedan $-\pi/4$, $3\pi/4$ y $7\pi/4$ en el intervalo pedido. La tecla elige únicamente $-\pi/4$, porque es el único en $(-\pi/2;\pi/2)$. Comprobá que hayas explicado por qué media vuelta conserva la pendiente, filtrado por el intervalo pedido y distinguido esa lista de la salida de la tecla.
</details>
