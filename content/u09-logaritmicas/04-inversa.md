# 4. Deshacer una transformación sin inventar entradas

**Objetivos U09.07 y U09.08.** Reconstruir una entrada desde su lectura, recortar la inversa cuando se restringe el dominio y justificar la reflexión gráfica.

## Qué lecturas se pueden deshacer

Un sensor convierte la entrada $t$ en la lectura $f(t)=3-2^t$. Si $t$ puede ser cualquier real, ¿podría marcar $3$? ¿Podría marcar $1$?

**Recuperación.** Probá $t=0$ y $t=1$. Luego dibujá dos flechas que vayan de sus entradas a sus lecturas. La imagen es el conjunto de lecturas que realmente salen. El codominio es el conjunto de llegadas que declaramos para la función. Para dar vuelta todas las flechas de un codominio, cada lectura declarada debe tener exactamente una entrada, su preimagen. Recuperá esa idea en [Funciones](../../funciones.html#estudio) si dudás de cuál de los dos conjuntos cambia al restringir las entradas.

<details>
<summary>Comprobá cuáles lecturas aparecen</summary>

$f(0)=2$ y $f(1)=1$. La lectura $3$ exigiría $2^t=0$, que es imposible. Si declaramos como codominio todo $\mathbb R$, faltan lecturas, entre ellas $3$.

</details>

La potencia recorre exactamente las alturas positivas. Restarla de $3$ produce todas las lecturas menores que $3$. Como $f$ decrece estrictamente, cada lectura de ese intervalo tiene una sola preimagen. Declaramos como codominio $(-\infty;3)$, que es la imagen de $f$. Con ese codominio, $f$ es biyectiva y podemos invertirla.

Para deshacer la lectura $s=3-2^t$ aislamos $2^t=3-s$. Por eso

$$ f^{-1}(s)=\log_2(3-s),\qquad s<3. $$

En una dirección, $f(f^{-1}(s))=3-2^{\log_2(3-s)}=s$ para $s<3$. En la otra, $f^{-1}(f(t))=\log_2(2^t)=t$ para todo real. La notación $f^{-1}$ no significa $1/f$: queremos recuperar la entrada, no dividir por la lectura.

Cuando $t=0$, obtenemos $2$. En el gráfico de la inversa, el par $(0;2)$ se convierte en $(2;0)$. El intercambio de coordenadas es precisamente la reflexión respecto de la diagonal $y=x$. Cuando $t$ se aleja hacia los negativos, $s$ se acerca a $3$ por debajo y nunca llega. En el espejo es la entrada $s$ la que se acerca a $3$ por la izquierda mientras la salida desciende sin cota. La horizontal $y=3$ se convierte así en la vertical $x=3$.

<!-- Fórmula anotada -->

En el espejo, elegí una curva exponencial y anticipá a qué coordenadas va uno de sus puntos al reflejarlo. Después mové el selector de entrada y compará ambos pares de coordenadas y las rectas a las que se acercan las curvas.

<!-- Espejo -->

**Completá.** Si el mismo sensor solo funciona para $t\ge 0$, ¿se conserva la fórmula inversa? ¿La nueva curva conserva aquella asíntota?

<details>
<summary>Compará el recorrido físico con el matemático</summary>

Ahora $2^t\ge1$, de modo que $s\le2$. Sigue sirviendo $\log_2(3-s)$, pero solo en $(-\infty;2]$, con imagen $[0;+\infty)$. Ni siquiera podemos acercarnos a $s=3$ con entradas admisibles; no hay allí asíntota vertical de la inversa restringida.

</details>

## Reconstruí el camino a partir de las huellas

Dos curvas se presentan como una función y su inversa. La primera es $g(t)=1+3^{t-2}$ para $1\le t\le4$. La segunda aparece dibujada como $h(s)=2+\log_3(s-1)$ para **todo** $s>1$. ¿Cómo ajustarías el dibujo y los conjuntos para que la afirmación sea exacta? Indicá los extremos que tienen que encontrarse en el espejo y justificá que no falte ningún punto intermedio.

<details>
<summary>Ver una resolución completa</summary>

La potencia aumenta continuamente y recorre desde $1/3$ hasta $9$. Luego $g$ tiene imagen $[4/3;10]$. Elegimos esa imagen como codominio y usamos $h$ solo en ese intervalo, con codominio $[1;4]$. El espejo lleva $(1;4/3)$ y $(4;10)$ a $(4/3;1)$ y $(10;4)$. La continuidad impide huecos y el crecimiento estricto impide duplicaciones. En esos conjuntos, $h(g(t))=2+\log_3(3^{t-2})=t$ y $g(h(s))=1+3^{\log_3(s-1)}=s$. El trazo que sobraba incluía, por ejemplo, $(28;5)$: una entrada $5$ nunca fue admitida por $g$.

</details>

**Cambiá la pregunta.** Sobre un dominio real completo, ¿determinan el punto $(0;6)$ y la asíntota horizontal $y=5$ una única curva de la forma $5+b^t$ con $b>1$? ¿Qué comparten todas sus inversas y qué observación adicional las distinguiría?

<details>
<summary>Contrastar la justificación</summary>

No: tanto $b=2$ como $b=7$ funcionan porque $b^0=1$ y $b^t$ se acerca a cero hacia la izquierda. Las inversas $\log_b(s-5)$ pasan por $(6;0)$, tienen asíntota vertical $s=5$ y dominio $(5;+\infty)$. La lectura original en $t=1$ es $5+b$ y fija la base; equivalentemente, en el dibujo inverso buscá la entrada cuya salida es $1$.

</details>

Al invertir, intercambiamos las coordenadas de cada punto y usamos como entradas solo las lecturas posibles. Ahora vamos a reconstruir qué forma toma una logarítmica cuando su argumento modifica las entradas.
