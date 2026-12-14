# 6. Rastrear entradas y salidas

**Objetivos: U07.13–U07.15.**

Un sensor pierde una entrada. ¿Perdió también la altura que esa entrada habría producido? Buscá qué entradas dan 4 en $x^2$.

<details>
<summary>Comprobá tu respuesta</summary>

Al retirar 2 se pierde una entrada del dominio, pero $-2$ sigue siendo una preimagen de 4 y mantiene esa altura en la imagen.

</details>

## Leé las transformaciones en el orden de las operaciones

Para $f(x)=5-2\sqrt{6-3x}$, la cadena es $x\longmapsto 6-3x\longmapsto\sqrt{6-3x}\longmapsto 5-2\sqrt{6-3x}$. El primer paso recorre $[0,\infty)$ cuando $x$ recorre $(-\infty,2]$. La raíz vuelve a recorrer $[0,\infty)$. Finalmente, multiplicar por $-2$ invierte el orden y sumar $5$ desplaza la salida: la imagen es $(-\infty,5]$. En $x=2$ se alcanza el máximo $5$. Corta al eje vertical en $(0,5-2\sqrt6)$ y su único cero es $x=-1/12$: allí el radicando vale $25/4$, como exige $\sqrt{6-3x}=5/2$.

Si la entrada permitida ya está restringida, no presupongas que el radicando recorre todo $[0,\infty)$. Por ejemplo, en $0\le x\le2$ la misma fórmula recorre solo $[5-2\sqrt6,5]$, que **no** contiene $0$. Si en $k\sqrt{ax+b}+c$ tomás $a=0$, la raíz puede dar un valor fijo ($b\ge0$) o no existir en ninguna entrada ($b<0$). Si $k=0$, la salida es $c$ donde la raíz existe; escribir una nueva función constante sobre todo $\mathbb R$ puede ampliar el dominio, no simplificar la función original.

Para $k\sqrt{ax+b}+c$ con $a\ne0$ y dominio máximo, el radicando recorre $[0,\infty)$. La imagen es $[c,\infty)$ si $k>0$ y $(-\infty,c]$ si $k<0$. Si $k=0$, el único valor es $c$ donde la raíz existe. Si $a=0$, la raíz es constante y el dominio es todo $\mathbb R$ si $b\ge0$, o vacío si $b<0$. Para hallar $Z(f)$, preguntá si 0 pertenece a la imagen y resolvé qué entradas permitidas llegan a esa altura.

## En una definición por tramos, cada regla tiene su propia puerta

Para esta función,

$$
h(x)=\begin{cases}
\sqrt{x+2} & x<2,\\
3-\sqrt{x-2} & 2\le x\le3,
\end{cases}
$$

en el primer tramo intersectamos $x<2$ con $x\ge-2$. Sobre $[-2,2)$ la imagen es $[0,2)$, pues la raíz crece y no usamos el extremo derecho. En el segundo tramo el dominio es $[2,3]$; la salida decrece de $3$ a $2$, de modo que la imagen es $[2,3]$. La unión de dominios es $[-2,3]$ y la de imágenes es $[0,3]$. La altura $2$ no llega desde el primer tramo, pero la alcanza el segundo en $x=3$. En la frontera $x=2$ hay un salto: la altura desde la izquierda se aproxima a $2$ y el segundo tramo comienza en $3$. El único cero es $x=-2$. La manera de hallarlos es resolver **en cada regla** y verificar sus entradas permitidas, no mezclar las dos expresiones en una ecuación.

**Completá la decisión.** Si $h$ conserva su primer tramo pero ahora solo se aplica la segunda regla para $2\le x<3$, ¿qué salida deja de alcanzarse y por qué?

<details>
<summary>Ver razonamiento</summary>

Solo cambia el extremo de un tramo. En el segundo tramo la imagen pasa a ser $(2,3]$, porque $x=3$ era la única entrada que llegaba a $2$. En el primero la imagen sigue siendo $[0,2)$. La altura $2$ falta; $3$ sigue alcanzándose en $x=2$.

</details>

**Probá por tu cuenta.** Un laboratorio publica la regla siguiente para su ventana operativa. ¿Qué entradas admite y qué salidas puede producir? Indicá para qué entradas la salida es positiva, negativa o cero, y qué ocurre junto a la frontera.

$$
s(t)=\begin{cases}
\sqrt{1-t}-1 & -3\le t<1,\\
2-\sqrt{t-1} & 1\le t\le5.
\end{cases}
$$

<details>
<summary>Ver razonamiento</summary>

El primer tramo tiene dominio $[-3,1)$, imagen $(-1,1]$ y cero en $t=0$. La salida tiende a $-1$ por la izquierda. El segundo tiene dominio $[1,5]$, imagen $[0,2]$ y cero en $t=5$. Su valor en la frontera es $s(1)=2$ y desde la derecha la salida tiende a $2$. El dominio total es $[-3,5]$, la imagen total es $(-1,2]$ y hay un salto en $t=1$. Como cada tramo decrece, la salida es positiva antes de su cero: en $[-3,0)\cup[1,5)$. Es negativa en $(0,1)$, después del cero del primer tramo. Sus ceros son $0$ y $5$.

</details>

## Integrador: dos instrumentos, una misma entrada deshabilitada

Un banco de prueba acepta entradas entre $-2$ y $2$, inclusive. El instrumento A reporta $\frac{(t+1)t^2}{t+1}$, siempre que la expresión exista; el B reporta $\sqrt{t+2}$, pero su protocolo también deshabilita $t=-1$. Una técnica afirma que «como los dos pierden la misma entrada, ambos dejan de poder reportar exactamente $1$». Escribí una decisión para cada instrumento, reconstruí el rango total que puede reportar y decí qué cambiaría si en ambos casos el banco se limitara a $-2\le t\le0$.

<details>
<summary>Ver razonamiento</summary>

A reporta $t^2$ en $[-2,2]\setminus\{-1\}$: aún obtiene $1$ en $t=1$. La mitad no negativa del dominio ya alcanza toda la imagen $[0,4]$, así que no falta ninguna altura. B tiene el mismo dominio permitido, pero la raíz es estrictamente creciente y $t=-1$ es la única entrada que daría $1$. Su imagen es $[0,1)\cup(1,2]$.

Con la ventana $[-2,0]$, A pierde su única entrada restante que daba $1$, de modo que su imagen es $[0,1)\cup(1,4]$. B conserva la exclusión y su imagen se achica a $[0,1)\cup(1,\sqrt2]$. El efecto de quitar una entrada depende de cuántas preimágenes admisibles tenga esa salida, no solo de si hay una interrupción visible en la gráfica.

</details>

## Modelado sin fórmula: la distancia que ve un sensor

Un carrito se mueve en una guía recta desde la marca $-3$ m hasta la marca $3$ m. Una baliza está a $4$ m de la guía, sobre la perpendicular por la marca $0$. La pantalla reporta la distancia en línea recta entre el carrito y la baliza. La marca $-2$ m está deshabilitada, pero el programa afirma que no perdió ningún valor posible en pantalla. ¿Tiene razón? En un segundo ensayo también se deshabilita la marca $0$. ¿Qué cambia en los valores posibles? Justificá la decisión para **todas** las lecturas, no solo para las de las marcas deshabilitadas. Como control de tu modelo, explicá por qué medir la distancia en línea recta no equivale a sumar los metros recorridos por la guía y luego por la perpendicular.

<details>
<summary>Ver razonamiento</summary>

Si $t$ es la posición marcada, la pierna del triángulo paralela a la guía mide $|t|$ y la otra $4$. Pitágoras da distancia al cuadrado $t^2+16$. Sumar $|t|+4$ mediría un recorrido quebrado sobre los dos catetos, no la distancia en línea recta; en $t=3$, por ejemplo, la suma da $7$ y la hipotenusa mide $5$. La distancia no es negativa, de modo que el modelo para la pantalla es $d(t)=\sqrt{t^2+16}$. En el segmento $[0,3]$, $t^2$ recorre $[0,9]$, así que la distancia recorre $[4,5]$. Ese segmento está disponible en el primer ensayo y ya realiza todas las lecturas: la de $-2$ coincide con la de $2$. En el segundo ensayo, $t=0$ era la única preimagen de $4$, porque $t^2=0$ implica $t=0$. $t\in(0,3]$ sigue disponible y produce todo $(4,5]$. La única lectura nueva que se pierde es $4$ m.

</details>
