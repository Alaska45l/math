# 4. ¿El ángulo crece cuando crece el radio?

## Una abertura, dos escalas

Dibujá dos rayos desde un centro y recorré un cuarto de vuelta entre ellos. Para un círculo de 2 cm de radio, ¿cuánto mide la circunferencia completa? ¿Cuánto mide sólo ese cuarto? Usá la longitud de vuelta $2\pi r$ para calcular el tramo también en un círculo de radio 6 cm.

Resultan $\pi$ cm y $3\pi$ cm. El arco triplicó su longitud, pero la abertura no cambió. ¿Cómo describirla sin que importe qué círculo elegiste?

Si la abertura ocupa una fracción $f$ de vuelta, el arco ocupa la misma fracción de circunferencia: $s=f\,2\pi r$. Para $r>0$, medir el arco **en radios** elimina la escala:

$$ \theta=\frac{s}{r}=2\pi f. $$

Ésta es la medida no negativa en radianes. Usá las mismas unidades para ambas longitudes: el cociente es adimensional y «rad» señala la convención. Un radián corresponde a recorrer un radio sobre la curva. Si dividís las dos coordenadas de un punto de la circunferencia por el radio, obtenés el punto del mismo rayo a distancia 1 del centro, tomado como origen. Agrandar todo por un factor positivo no altera ese punto normalizado.

Como una vuelta son $360^\circ$ o $2\pi$ rad, convertí grados multiplicando por $\pi/180$ y radianes por $180/\pi$. Cada minuto es $1/60$ de grado, cada segundo $1/3600$. Así $22^\circ30'=22{,}5^\circ$ equivale a $\pi/8$ rad. Un giro horario lleva signo negativo si elegimos positivo el sentido antihorario.

En el conversor, compará un giro de $45^\circ$ con un radio de 4 cm y el mismo giro con un radio de 8 cm. Predecí qué cambia en la longitud y qué se conserva. Multiplicar 4 por 45 daría 180 cm, incluso más que toda la vuelta de radio 4 cm. La abertura equivale a $\pi/4$ rad y el arco mide $\pi$ cm en ese caso.

Este bloque prepara la medición angular del capítulo 10 del cuadernillo de ingreso, página 114.

**Completá la vuelta.** Un mecanismo avanzó $5\pi/12$ rad. ¿Qué ángulo sexagesimal le falta para un cuarto de vuelta? ¿Y si hubiera avanzado sólo $5^\circ12'$?

<details>
<summary>Comparar ambas lecturas</summary>

El primer avance es $5\cdot180^\circ/12=75^\circ$, faltan $15^\circ$. El segundo es $5{,}2^\circ$, faltan $84^\circ48'$. Minutos y fracciones de radián no son intercambiables.

</details>

## Qué distancia querés medir

En una rueda fija por su centro, una marca del borde gira $-2\pi/3$ rad sin retrocesos. El radio es 12 cm. La longitud recorrida es $r|\theta|=8\pi$ cm, no negativa. La **cuerda** une los extremos en línea recta. Para una abertura menor $\varphi$ entre $0^\circ$ y $180^\circ$, imaginá el triángulo isósceles de los dos radios. La perpendicular desde el centro al segmento lo divide por la mitad y biseca la abertura por simetría. Entonces:

$$ \frac{\text{media cuerda}}{r}=\operatorname{sen}(\varphi/2). $$

Aquí $\varphi=120^\circ$, por lo que la cuerda mide $12\sqrt3$ cm. Para media vuelta obtenés el diámetro; tras una vuelta completa la cuerda mide cero, aunque la marca recorrió toda la circunferencia.

**Dos sensores.** El primero informa que el borde giró $-135^\circ$ y después $45^\circ$. El segundo midió en total $9\pi$ cm de recorrido sobre el borde, sin otros cambios de sentido. ¿Qué radio tiene la rueda? ¿A qué distancia en línea recta quedó la marca de su inicio?

<details>
<summary>Contrastar recorrido con posición</summary>

Las magnitudes de los dos barridos suman $180^\circ$, o $\pi$ rad. Así $r=9\pi/\pi=9$ cm. El giro neto es $-90^\circ$: los radios inicial y final son perpendiculares, de modo que la distancia es $9\sqrt2$ cm. Usar el valor absoluto del giro neto para el recorrido ignoraría el tramo desandado.

</details>

**Decidí qué es posible.** En una rueda de radio 6 cm un sensor sólo registró 6 cm de distancia recta entre los extremos. En menos de una vuelta y sin invertir el sentido, ¿se puede recuperar un único recorrido?

<details>
<summary>Cotejar mi respuesta</summary>

Los dos radios y la cuerda forman un equilátero. La abertura menor es $60^\circ$, pero también se llega al otro extremo por el arco mayor de $300^\circ$. Los recorridos posibles son $6\pi/3=2\pi$ cm y $6\cdot5\pi/3=10\pi$ cm. La distancia recta no distingue los dos arcos.

</details>
