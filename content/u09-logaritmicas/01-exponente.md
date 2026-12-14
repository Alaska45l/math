# 1. ¿Cuántas veces hay que duplicar?

**Objetivos U09.01 y U09.02.** Justificar que una altura positiva corresponde a un único exponente y convertir entre formas sin confundir argumento y resultado.

## Cuando la tabla no da la respuesta

Una animación amplía una figura continuamente. Al cabo de cada segundo duplica su ancho, y a los $x$ segundos el factor de ampliación es $2^x$. ¿Cuándo alcanza exactamente diez veces el ancho inicial?

**Recuperación.** Calculá $2^3$, $2^4$ y $2^{-1}$. Imaginá ahora dos curvas que pasan por las dos primeras alturas: una las une sin saltos y la otra salta de una a la otra. ¿En cuál podés garantizar que aparece la altura $10$? ¿Qué condición asegura que aparezca una sola vez?

<details>
<summary>Comprobá las potencias y las dos condiciones</summary>

Las potencias dan $8$, $16$ y $1/2$. Una curva continua atraviesa las alturas intermedias. Una curva que salta puede omitirlas. Para asegurar que no vuelva a pasar por una altura, alcanza con que suba estrictamente en todo el intervalo. Podés recuperar ambas propiedades en [Exponenciales](../../exponenciales.html#sec-3).

</details>

Sabemos que el instante está entre $3$ y $4$. Para acotar más, probá $2^{3{,}5}=8\sqrt2$. Como $128>100$, sus cuadrados muestran que $8\sqrt2>10$. El instante está entre $3$ y $3{,}5$. Repetir el procedimiento da mejores aproximaciones.

La **existencia** se apoya en la continuidad de la exponencial: entre las alturas $8$ y $16$ atraviesa la altura $10$. La **unicidad** se apoya en su crecimiento estricto: si cambiamos de instante, cambia la altura. Llamamos $\log_2 10$ a ese exponente exacto. El decimal $3{,}322$ solo lo aproxima.

## Qué invierte el logaritmo

Elegí una base $a>0$ distinta de $1$. Si $a>1$, la exponencial $a^x$ se acerca a cero hacia la izquierda y supera cualquier altura al avanzar hacia la derecha. Como es continua, recorre todas las alturas positivas. Como es estrictamente creciente, cada altura aparece una sola vez. Si $0<a<1$, podemos escribir $a^x=(1/a)^{-x}$. Cambiar $x$ por $-x$ invierte el recorrido, y cada altura positiva vuelve a aparecer exactamente una vez.

Así definimos la operación inversa de la exponencial real completa. Dada una altura $u>0$, su logaritmo es la entrada $y$ que la produce.

$$ \log_a u=y\ \Longleftrightarrow\ a^y=u. $$

De ida y vuelta, $a^{\log_a u}=u$ para $u>0$ y $\log_a(a^y)=y$ para todo $y\in\mathbb R$. El argumento $u$ debe ser positivo. El exponente $y$ puede tener cualquier signo. Con base $1$ todas las entradas dan $1$. La base $0$ falla con exponentes negativos y una base negativa falla ya con el exponente $1/2$. Estas bases impiden construir una inversa de la exponencial real completa.

En este laboratorio, $\log$ sin base escrita significa $\log_{10}$ y $\ln$ significa $\log_e$. La base natural $e\approx2{,}71828$ ya apareció [al estudiar tasas continuas](../../exponenciales.html#sec-7). Volveremos a ella cuando necesitemos comparar modelos de tiempo.

<!-- Fórmula anotada -->

Antes de usar el explorador, predecí el signo del exponente para obtener la misma altura menor que $1$ con base $2$ y con base $1/2$. Después compará en la gráfica si la salida queda arriba o abajo del eje horizontal. Usá el punto $(1;0)$ como referencia.

<!-- Explorador -->

### Encontrar un exponente exacto

Escribí en cada caso la ecuación exponencial y usala para comprobar tu respuesta.

<!-- Práctica graduada -->

<!-- Nivel 1: Completo -->

Para hallar $\log_4(1/8)$ planteamos $4^y=1/8$. Podemos escribir $4=2^2$ y $1/8=2^{-3}$, luego $2^{2y}=2^{-3}$. La unicidad del exponente da $2y=-3$, así que $y=-3/2$. Se comprueba porque $4^{-3/2}=1/(\sqrt4)^3=1/8$.

<!-- Nivel 2: Paso faltante -->

Para $\log_{1/3}9$ partí de $(1/3)^y=3^2$. Escribí también la base izquierda como potencia de $3$ y determiná $y$.

<details>
<summary>Compará el paso que faltaba</summary>

Como $1/3=3^{-1}$, queda $3^{-y}=3^2$. Entonces $y=-2$. En efecto, $(1/3)^{-2}=9$.

</details>

<!-- Nivel 3: Práctica con menos ayuda -->

Calculá $\log_2(1/16)$ y justificá el signo antes de calcular. Comprobá tu respuesta en la forma exponencial.

<details>
<summary>Revisá el signo y la comprobación</summary>

Como la base supera $1$ y la altura está debajo de $1$, el exponente es negativo. Puesto que $16=2^4$, su recíproco es $2^{-4}$. Entonces $\log_2(1/16)=-4$.

</details>

<!-- Nivel 4: Práctica autónoma -->

Determiná si existe un resultado real único para $\log_{1/4}8$, $\log_7(-1)$ y $\log_1 1$. Defendé por escrito cada decisión.

<details>
<summary>Solución y criterios de autocorrección</summary>

$(1/4)^y=8$ equivale a $2^{-2y}=2^3$, por eso $y=-3/2$. La altura $-1$ queda fuera de la imagen de $7^y$. Todas las entradas de $1^y$ dan $1$, así que para esa altura falla la unicidad. Revisá que tu respuesta distinga los dos motivos de inadmisibilidad y que el exponente válido devuelva la altura original.

</details>

<!-- Fin de la práctica graduada -->

**Una curva por identificar.** Una pantalla afirma que $y=b^x$ pasa por $(-2;9)$ y $(1;1/3)$. ¿Puede ser una sola exponencial real? ¿Cuántas entradas dan altura $7$ y entre qué enteros queda esa entrada? ¿Y altura $0$?

<details>
<summary>Compará tu justificación con una posible solución</summary>

El segundo dato fija $b=1/3$, y el primero coincide porque $(1/3)^{-2}=9$. A $x=-1$ le corresponde $3$. Hay una única entrada $\log_{1/3}7$ entre $-2$ y $-1$: la continuidad da la existencia y el descenso estricto da la unicidad. La altura cero queda fuera de la imagen.

</details>

El inverso convierte una pregunta por una altura en una pregunta por el exponente. En el pizarrón siguiente vamos a usar esta correspondencia para deducir cómo se combinan los logaritmos.
