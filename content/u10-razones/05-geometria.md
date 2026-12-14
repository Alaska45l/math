# 5. Encontrar el triángulo que no se ve

**U10.09 y U10.10.** Construí un corte a partir de las condiciones del problema y justificá qué segmentos forman un ángulo recto.

## Del centro al borde

Una placa hexagonal regular tiene los vértices sobre un círculo de radio 8 cm. Para cortarla necesitás la longitud de un lado y la distancia del centro al borde por ese lado. Trazá los dos radios que llegan a los extremos del lado. ¿Qué lados del triángulo son iguales por el dato del radio? ¿Dónde podrías agregar un ángulo recto?

Los dos radios son iguales, de modo que el centro está en la mediatriz del lado. Uní el centro al punto medio del lado. El segmento es perpendicular al lado y divide el triángulo isósceles en dos iguales. Ese segmento se llama **apotema**. Como el hexágono es regular, sus seis ángulos centrales son iguales y cada uno mide $360^\circ/6=60^\circ$. La mitad del lado queda frente a un ángulo de $30^\circ$ y el radio es la hipotenusa. El lado mide $2\cdot8\operatorname{sen}30^\circ=8$ cm y la apotema $8\cos30^\circ=4\sqrt3$ cm.

Cada lado aporta un triángulo con esa apotema como altura. Sumar las bases da el perímetro $P=48$ cm y el área es $96\sqrt3$ cm². Para un polígono regular convexo de $n\ge3$ lados de longitud $L$ y apotema $p$, el ángulo de trabajo es la mitad del central. Queda

$$ \operatorname{tg}(180^\circ/n)=\frac{L}{2p},\qquad A=\frac{Pp}{2}. $$

En el pizarrón, observá qué pasa al aumentar $n$ con el lado fijo. Antes de mover el control, predecí si crece la apotema. Como el semiángulo disminuye y el cateto opuesto sigue midiendo $L/2$, el cateto adyacente tiene que crecer. ¿Dónde usarías la misma construcción si sólo quisieras medir una cuerda?

**Rehacé el dibujo al revés.** Una placa cuadrada tiene apotema de 5 cm. ¿Qué longitud tendrías que usar para recortar el borde? ¿Entraría en un disco de radio 6 cm?

<details>
<summary>Decidir con dos medidas distintas</summary>

El semiángulo central es $45^\circ$, así que el medio lado mide 5 cm y el recorte exige 40 cm. El radio hasta el vértice es $5\sqrt2$ cm. Desplazar la placa no le permitiría entrar: la distancia entre dos vértices opuestos es $10\sqrt2$ cm y supera el diámetro del disco de 12 cm.

</details>

## Un marco con cuatro lados iguales

Un taller fabrica marcos romboidales. Quiere calcular el área interior sin medir una altura por fuera del marco. Llamá $A,B,C,D$ a sus vértices en orden y trazá $AC$ y $BD$. ¿Qué garantiza que se crucen perpendicularmente?

Como $AB=AD$ y $CB=CD$, tanto $A$ como $C$ están a la misma distancia de $B$ y de $D$. Por eso $AC$ es la mediatriz de $BD$: la corta en dos partes iguales y a $90^\circ$. Al intercambiar los papeles de las diagonales, $BD$ pasa por el punto medio de $AC$. Además, reflejar el marco respecto de $AC$ intercambia $B$ y $D$, de modo que $AC$ divide en dos el ángulo en $A$. La igualdad de los cuatro lados permite hacer estas deducciones aunque el dibujo esté torcido.

### Cuatro intentos para medir un rombo

1. **Caso resuelto.** El lado mide 10 cm y el ángulo en $A$ mide $60^\circ$. Si $O$ es el cruce de las diagonales, el triángulo $AOB$ tiene hipotenusa de 10 cm y un ángulo de $30^\circ$ en $A$. Así $OB=10\operatorname{sen}30^\circ=5$ cm y $OA=10\cos30^\circ=5\sqrt3$ cm. Las diagonales miden 10 y $10\sqrt3$ cm. Los cuatro triángulos rectángulos tienen catetos $OA$ y $OB$, así que el área total es $4\cdot OA\cdot OB/2=50\sqrt3$ cm². Si llamás $d_1,d_2$ a las diagonales completas, esta misma suma da $A=d_1 d_2/2$.
2. **Completá el cálculo.** En otro marco, cada lado mide 8 cm y el ángulo en $A$ vale $90^\circ$. Ya está elegido el triángulo $AOB$, recto en $O$. Calculá el ángulo en $A$ de ese triángulo y completá las longitudes y el área, con una explicación.
3. **Elegí el triángulo.** En un marco de lado 13 cm, la diagonal $BD$ mide 10 cm. Averiguá el área. Escribí qué dato se usa completo y cuál tenés que dividir.
4. **Medición autónoma.** El borde de un marco romboidal mide 52 cm y una de sus esquinas interiores es de $60^\circ$. ¿La superficie encerrada supera 140 cm²? Explicá por escrito cómo lo determinaste. Si sólo se conserva la longitud total del borde, ¿podés seguir decidiendo? Justificá con dos marcos posibles.

<details>
<summary>Comprobar el cálculo del segundo marco</summary>

El ángulo del triángulo en $A$ es $45^\circ$. Las dos semidiagonales miden $4\sqrt2$ cm y el área de los cuatro triángulos es $64$ cm². Un rombo con ángulo recto es un cuadrado, así que $8^2=64$ sirve para verificar.

</details>

<details>
<summary>Comprobar la construcción del tercer marco</summary>

Desde el cruce de las diagonales hasta $B$ hay 5 cm. El lado de 13 cm es la hipotenusa. La otra semidiagonal mide $\sqrt{13^2-5^2}=12$ cm. El área es $10\cdot24/2=120$ cm². El dato de 10 cm se parte porque corresponde a una diagonal completa.

</details>

<details>
<summary>Cotejar el razonamiento y la conclusión</summary>

El perímetro fija el lado en 13 cm. El ángulo queda dividido en dos de $30^\circ$ y por eso las diagonales son 13 y $13\sqrt3$ cm. El área $169\sqrt3/2$ cm² es aproximadamente $146{,}36$ cm², superior a 140. Si perdemos el ángulo, también es posible un marco de lado 13 y diagonales 10 y 24 cm: sus cuatro triángulos tienen hipotenusa 13 y catetos 5 y 12. Su área es 120 cm².

Tu croquis y tu escrito deben mostrar dónde se obtiene el ángulo recto y por qué las diagonales quedan partidas por la mitad. Verificá que calculaste el área del marco completo y que tus dos marcos cumplen el mismo perímetro y quedan de lados distintos del umbral. Este cotejo es de autocorrección.

</details>

## Cuando el dibujo sólo parece simétrico

Una mesa tiene forma de trapecio. Sus bases paralelas miden 20 y 12 cm, y ambos lados no paralelos miden 5 cm. Bajá una perpendicular desde cada extremo de la base de 12 cm. El paralelismo hace que ambas alturas coincidan y que la proyección de esa base también mida 12 cm.

Cada lado de 5 cm es la hipotenusa de un triángulo con la misma altura. Por Pitágoras, los desplazamientos horizontales de ambos lados tienen la misma magnitud. Si uno saliera hacia fuera por un extremo y entrara por el otro, las bases resultarían de igual longitud. Como la base larga excede en 8 cm a la corta, cada extremo aporta 4 cm. La altura es $\sqrt{25-16}=3$ cm y el área vale $(20+12)\cdot3/2=48$ cm².

**Qué dato sostiene la simetría.** Si el informe sólo asegurara que uno de los lados no paralelos mide 5 cm, ¿seguiría determinada el área? Dibujá una variante que puedas comprobar con los datos.

<details>
<summary>Comprobar dos trapecios posibles</summary>

El trapecio isósceles del ejemplo cumple los datos. También es posible otro en el que el lado conocido sea perpendicular a las bases: allí la altura es 5 cm, el otro lado mide $\sqrt{5^2+8^2}$ cm y el área es 80 cm². La hipótesis que justificaba partir 8 cm por la mitad era la igualdad de los dos lados.

</details>

## Un corte que sale del papel

Una caja rectangular tiene una base de 8 por 15 cm y 6 cm de altura. Un alambre recto conecta una esquina de la base con la esquina superior opuesta. Para dibujar el triángulo que sigue al alambre:

1. Nombrá $P$ la esquina inferior y $R$ la superior. Desde $R$ bajá por la arista vertical hasta $Q$, en la base. Esa arista es perpendicular al plano de la base por la forma rectangular de la caja.
2. Uní $P$ con $Q$. Esa diagonal es la proyección del alambre sobre la base. En el plano que contiene $P,Q,R$, $PQ$ y $QR$ se encuentran perpendicularmente en $Q$.
3. Primero calculá $PQ$ en el piso: $\sqrt{8^2+15^2}=17$ cm. Después calculá $PR$ en el plano de corte: $\sqrt{17^2+6^2}=\sqrt{325}$ cm. Su ángulo con el piso tiene tangente $6/17$ porque lo medimos con respecto a la proyección $PQ$.

En el modo «Prisma 3D» del pizarrón, identificá la proyección de la diagonal espacial. Si aumentás la altura con la base fija, ¿qué cambia en el corte? La proyección conserva su longitud y crecen la diagonal espacial y su inclinación.

**Completá el corte.** Una pirámide recta tiene base cuadrada de lado 10 cm. Desde la cima hasta el punto medio de un lado hay 13 cm. ¿Cuál es la altura vertical? Usá $V=A_{\text{base}}h/3$ para calcular el volumen.

<details>
<summary>Localizar el pie de la altura</summary>

La cima está sobre el centro. Desde allí al punto medio del lado hay 5 cm. El segmento inclinado de 13 cm es la hipotenusa: $h=\sqrt{169-25}=12$ cm. El volumen es $100\cdot12/3=400$ cm³. Si los 13 cm llegaran a un vértice, su proyección sería media diagonal del cuadrado.

</details>

**Elegí un embalaje.** Una varilla recta de 18 cm y grosor despreciable debe quedar dentro de una caja rectangular de dimensiones interiores 12, 12 y 7 cm. ¿Tiene que ir apoyada en una cara? ¿Cambiaría tu decisión con una varilla de 19 cm? Suponé que la caja se arma alrededor de la pieza.

<details>
<summary>Comparar mi respuesta</summary>

La mayor diagonal de cara mide $12\sqrt2<18$ cm. En el espacio, cada separación por eje está limitada por la arista correspondiente, así que la distancia máxima es $\sqrt{12^2+12^2+7^2}=\sqrt{337}$ cm. Los vértices opuestos la alcanzan. Como $18^2<337<19^2$, la primera varilla cabe sobre un tramo de la diagonal espacial, sin quedar sobre una cara. La segunda no cabe en ninguna posición.

</details>
