# 5. Encontrar el triángulo que no se ve

**U10.09 y U10.10.** Recuperá Pitágoras, la perpendicular a una cuerda y el área de un triángulo. Antes de usar una fórmula, marcá en qué plano está el ángulo recto.

## Del centro al borde

Un hexágono regular tiene radio circunscripto 8 cm. Cada lado es una cuerda. Los seis triángulos que van del centro a cada lado tienen igual ángulo central: $360^\circ/6=60^\circ$. La perpendicular al lado, la **apotema**, divide uno de esos triángulos por simetría. Queda una hipotenusa de 8 cm, un ángulo de $30^\circ$ en el centro y enfrente medio lado. Así el lado mide $2\cdot8\operatorname{sen}30^\circ=8$ cm y la apotema $8\cos30^\circ=4\sqrt3$ cm.

¿Por qué el área resulta $96\sqrt3$ cm²? Cada lado aporta un triángulo con esa apotema como altura; sumar las bases da el perímetro $P=48$ cm. En general, para un polígono regular convexo de $n\ge3$ lados de longitud $L$, radio $r$ y apotema $p$:

$$ \operatorname{tg}(180^\circ/n)=\frac{L}{2p},\qquad A=\frac{Pp}{2}. $$

El radio une centro y vértice, no mide la altura del triángulo. Probá en el pizarrón qué sucede al aumentar $n$ con radio fijo. El semiángulo disminuye y el cateto que mide $p$ se aproxima al radio.

**Rehacé el dibujo al revés.** La apotema de una placa cuadrada es 5 cm. ¿Qué longitud tendrías que usar para recortar el borde? ¿Entraría en un disco de radio 6 cm?

<details>
<summary>Decidir con dos medidas distintas</summary>

El semiángulo central es $45^\circ$, así que el medio lado mide 5 cm y el recorte exige 40 cm. El radio hasta el vértice es $5\sqrt2$ cm, mayor que 6. Ni siquiera desplazando el cuadrado entra: su diagonal mide $10\sqrt2$ cm y supera el diámetro de 12 cm.

</details>

**Sin centro común.** Dos bases paralelas de un trapecio isósceles miden 20 y 12 cm. Los lados restantes miden 5 cm. ¿Qué área ocupa? Si se quitara la condición de isósceles y sólo se conociera uno de esos lados de 5 cm, ¿sería único el resultado?

<details>
<summary>Revisar mi justificación</summary>

Al bajar dos alturas desde la base menor quedan dos salientes iguales, por simetría. Cada uno mide $(20-12)/2=4$ cm. La altura es $\sqrt{25-16}=3$ cm, así que el área es $12\cdot3+2\cdot4\cdot3/2=48$ cm². Sin simetría, el lado conocido podría ser perpendicular a las bases: la altura sería 5 cm y el área $80$ cm². Que el croquis parezca simétrico no significa que los datos garanticen esa simetría.

</details>

## Un corte que sale del papel

En una caja rectangular de base 8 por 15 cm y altura 6 cm, la diagonal de la base mide 17 cm. La arista vertical es perpendicular a todo el plano de la base, incluida esa diagonal por su pie. El corte por ambas contiene una diagonal espacial de longitud $\sqrt{17^2+6^2}=\sqrt{325}$ cm. La inclinación respecto de la base tiene tangente $6/17$, porque la proyección de la diagonal espacial es la diagonal de la base, no la arista de 15 cm.

**Completá el corte.** Una pirámide recta tiene base cuadrada de lado 10 cm. Desde la cima hasta el punto medio de un lado hay 13 cm. ¿Cuál es la altura vertical? Usá la fórmula geométrica del volumen de una pirámide, $V=A_{\text{base}}h/3$.

<details>
<summary>Localizar el pie de la altura</summary>

La cima está sobre el centro. Desde allí al punto medio del lado hay 5 cm. El segmento inclinado de 13 cm es la hipotenusa: $h=\sqrt{169-25}=12$ cm. El volumen es $100\cdot12/3=400$ cm³. Si los 13 cm llegaran a un vértice usarías media diagonal, no medio lado.

</details>

**Elegí un embalaje.** Una varilla recta de 18 cm y grosor despreciable debe quedar dentro de una caja rectangular de dimensiones interiores 12, 12 y 7 cm. ¿Tiene que ir apoyada en una cara? ¿Cambiaría tu decisión con una varilla de 19 cm? Suponé que la caja se arma alrededor de la pieza.

<details>
<summary>Comparar mi respuesta</summary>

La mayor diagonal de cara mide $12\sqrt2<18$ cm. En el espacio, cada separación por eje está limitada por la arista correspondiente, así que la distancia máxima es $\sqrt{12^2+12^2+7^2}=\sqrt{337}$ cm. Los vértices opuestos la alcanzan. Como $18^2<337<19^2$, la primera varilla cabe en la diagonal sin quedar sobre una cara; la segunda no cabe en ninguna posición.

</details>
