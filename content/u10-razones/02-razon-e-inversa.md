# 2. El vértice decide qué cociente usar

## De un dibujo a tres números

¿Cómo comparás una rampa que tiene indicadas la subida y la longitud inclinada con otra que indica la subida y el avance horizontal? Antes de elegir un cociente, decidí qué lado representa cada dato.

Dibujá un triángulo rectángulo en $A$, con $AB=9$ y $AC=12$. De Pitágoras, $BC=15$. Si los tres lados se duplican, calculá $12/15$ y $24/30$. ¿Por qué coincide la razón en ambos dibujos?

Mirá desde $B$: el cateto que no toca ese vértice es el **opuesto**, $AC$; el que sí lo toca es el **adyacente**, $AB$. La hipotenusa también toca el vértice, pero no es un cateto. Si girás el papel, estos nombres no cambian. Si pasás a mirar desde $C$, sí.

Para un ángulo agudo $\alpha$, llamá $o$ al opuesto, $d$ al adyacente y $h$ a la hipotenusa. Como al cambiar de escala dividís longitudes multiplicadas por el mismo factor, podés definir números que pertenecen al ángulo:

$$ \operatorname{sen}\alpha=\frac{o}{h},\qquad \cos\alpha=\frac{d}{h},\qquad \operatorname{tg}\alpha=\frac{o}{d}. $$

En nuestro dibujo $\operatorname{sen} B=4/5$, $\cos B=3/5$ y $\operatorname{tg} B=4/3$. Al mirar desde $C$, el antiguo opuesto se vuelve adyacente: $\cos C=4/5$. Ésa es la razón de que $\operatorname{sen}\alpha=\cos(90^\circ-\alpha)$. También se invierte la tangente. Dividir seno por coseno cancela la hipotenusa y devuelve la tangente; dividir Pitágoras por $h^2$ devuelve $\operatorname{sen}^2\alpha+\cos^2\alpha=1$.

En el simulador, conservá los lados y anticipá qué resultados se intercambian cuando cambiás de vértice y qué segmento sigue siendo la hipotenusa.

**Reconstruí los valores especiales.** Dos catetos iguales a 1 dan dos ángulos de $45^\circ$ e hipotenusa $\sqrt2$. Al trazar una altura en un equilátero de lado 2, la simetría divide en dos la base y el ángulo de la cima. Frente a $30^\circ$ queda un cateto de 1; la altura mide $\sqrt3$. Así $\operatorname{sen}30^\circ=1/2$ y $\cos30^\circ=\sqrt3/2$. Recuperá los de $60^\circ$ cambiando de vértice.

**Completá sin medir.** Si $\cos P=7/25$ y $Q$ es su complemento, ¿cuánto valen $\operatorname{sen} P$ y $\operatorname{tg} Q$? ¿Puede el segundo resultado superar a 1?

<details>
<summary>Comparar desde ambos vértices</summary>

Elegí un representante con hipotenusa 25 y adyacente a $P$ igual a 7. El tercer lado mide 24. Entonces $\operatorname{sen}P=24/25$ y $\operatorname{tg}Q=7/24$. Este resultado es menor que 1; una tangente sí puede superarlo, como $\operatorname{tg}P=24/7$. Los acotados estrictamente entre 0 y 1 son el seno y el coseno agudos.

</details>

## Si el dibujo no trae el ángulo

Una cinta transportadora asciende 3 m en un recorrido inclinado de 6 m. Marcá el ángulo con la horizontal. Los datos son opuesto e hipotenusa, no avance horizontal: $\operatorname{sen}\alpha=3/6$. La inclinación es $30^\circ$. Si los 6 m fueran horizontales, tendrías $\operatorname{tg}\alpha=1/2$ y el ángulo sería distinto.

¿Por qué una sola respuesta aguda? Para una tangente positiva cualquiera, dibujá avance 1 y subida igual a ese número. Existe el triángulo y toda otra copia con esa razón es semejante. Para un seno entre 0 y 1, fijá hipotenusa 1: la longitud del otro cateto queda determinada por la raíz positiva. Análogamente para el coseno. El botón de inversa pide **el ángulo**, no el recíproco. En modo DEG, $\arctan(1/2)\approx26{,}56505^\circ$. Para pasar a grados, minutos y segundos, multiplicá el resto decimal por 60: son aproximadamente $33{,}903$ minutos; el nuevo resto por 60 da unos 54 segundos. Redondeando al final: $26^\circ33'54''$.

**Elegí qué medir.** Un panel recto de 2 m se apoya con un extremo en el suelo y el otro a 1 m de distancia horizontal del primero y por encima de él. Decidí si cumple una inclinación máxima de $55^\circ$ respecto del piso. Si el fabricante sólo indicara que los dos ángulos agudos difieren en $30^\circ$, ¿alcanzaría ese dato para decidir?

<details>
<summary>Comprobar la referencia y el límite</summary>

La proyección horizontal es el adyacente y el panel la hipotenusa. El coseno vale $1/2$, luego el ángulo es $60^\circ$ y excede el límite. Con sólo la diferencia y la suma de $90^\circ$ recuperás $60^\circ$ y $30^\circ$, pero no cuál está junto al piso. Al intercambiar las proyecciones cambia la decisión.

</details>
