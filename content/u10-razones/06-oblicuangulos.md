# 6. Cuando la altura cae fuera del triángulo

## La distancia entre dos extremos

Dos senderos rectos parten de $O$ y forman $120^\circ$. Hay una señal $A$ a 7 m por el primero y otra $B$ a 6 m por el segundo. Queremos tender un cable recto entre señales. Sería tentador usar los dos recorridos como catetos. Pero el ángulo recto **no está** en $O$.

Antes de dibujar la perpendicular, imaginá los mismos senderos abiertos a $90^\circ$. ¿Cuánto mediría el cable en ese caso? ¿Esperás que se alargue o se acorte al abrirlos hasta $120^\circ$? Conservá la longitud $\sqrt{85}$ m como referencia para el cálculo.

Dibujá $OA$ hacia la derecha. Trazá la perpendicular desde $B$ a la recta de $OA$ y llamá $F$ al pie. Queda a la izquierda de $O$, porque el ángulo es obtuso. El ángulo entre $OB$ y esa prolongación vale $60^\circ$. Por eso $OF=6\cos60^\circ=3$ m y $BF=6\operatorname{sen}60^\circ=3\sqrt3$ m. Entre $F$ y $A$ hay $3+7=10$ m. El cable mide $\sqrt{100+27}=\sqrt{127}$ m. Es menor que recorrer los dos senderos por $O$, pero mayor que si se cruzaran a $90^\circ$.

**De la figura al teorema.** Escribí $OA=a$, $OB=b$, $AB=c$. Sea $\gamma$ el ángulo comprendido, entre $0^\circ$ y $180^\circ$ sin los extremos. Para no repetir dibujos, llamá $p$ a la coordenada de $F$ respecto de $O$: positiva hacia $A$, negativa hacia el otro lado. La altura $h=BF$ cumple $h^2=b^2-p^2$. La base del triángulo auxiliar mide $|a-p|$, incluso si $F$ queda más allá de $A$. Sustituyendo:

$$ c^2=(a-p)^2+h^2=a^2+b^2-2ap. $$

Con $\gamma$ agudo, $p=b\cos\gamma$. Si es recto, $p=0$. Para un obtuso, $p=-b\cos(180^\circ-\gamma)$. Extendemos entonces el coseno al ángulo recto con valor cero y al obtuso con el negativo del coseno de su suplemento. En los tres casos:

$$ c^2=a^2+b^2-2ab\cos\gamma. $$

En el pizarrón de geometría, cambiá al modo «Puente Oblicuángulo». Antes de pasar de un ángulo menor que $90^\circ$ a uno mayor, anticipá en qué lado de $O$ quedará la proyección y qué signo tendrá el término que corrige a Pitágoras.

**Completá la predicción.** Mantené las dos longitudes del ejemplo y abrí sólo $60^\circ$. ¿En qué lado de $O$ cae la proyección? ¿Qué pasa con la distancia?

<details>
<summary>Cotejar el signo</summary>

Ahora $p=3$ m, entre $O$ y $A$. La altura no cambia. La separación es $\sqrt{4^2+27}=\sqrt{43}$ m. El signo de la proyección distingue dos figuras que tienen la misma altura.

</details>

**Verificá el informe.** Dos ramales de 0,008 km y 15 m salen de una plaza. Un plano los muestra formando un ángulo agudo; otro indica que sus extremos distan 18 m. ¿Pueden ser correctos los dos? ¿Es posible algún ángulo con esa separación?

<details>
<summary>Revisar mi justificación</summary>

Son 8 y 15 m. Con un ángulo recto la distancia sería 17 m; con uno agudo sería menor, no 18. El coseno requerido es $(8^2+15^2-18^2)/(2\cdot8\cdot15)=-7/48$. Existe el agudo con coseno $7/48$; su suplemento da la apertura obtusa buscada. No son compatibles ambos planos.

</details>

## ¿Una solución en la pantalla significa un solo triángulo?

Si conocés un ángulo y su lado opuesto en lugar del ángulo entre dos lados, hace falta relacionar pares de lados y ángulos opuestos. Para hacerlo reutilizá la altura, esta vez para medir el área. Marcá un lado como base y probá explicar por qué el área sería la misma si eligieras otra base.

Llamemos ahora $a,b,c$ a los lados opuestos a $\alpha,\beta,\gamma$ respectivamente. La altura anterior era $b\operatorname{sen}\gamma$ para un agudo; para un obtuso usamos el seno de su suplemento, porque se conserva la altura. El seno de $90^\circ$ es 1. Con $a$ como base, el doble del área $K$ vale $ab\operatorname{sen}\gamma$. Hacé el mismo giro de base para obtener las otras expresiones:

$$ 2K=ab\operatorname{sen}\gamma=bc\operatorname{sen}\alpha=ca\operatorname{sen}\beta. $$

Dividí por $abc>0$. Quedan los senos divididos por los lados opuestos. Como los tres senos son positivos, podés invertir las razones:

$$ \frac{a}{\operatorname{sen}\alpha}=\frac{b}{\operatorname{sen}\beta}=\frac{c}{\operatorname{sen}\gamma}. $$

Para $a=5$, $b=8$ y $\alpha=30^\circ$ en unidades compatibles, resulta $\operatorname{sen}\beta=8\operatorname{sen}30^\circ/5=4/5$. Hay un ángulo agudo de unos $53{,}13^\circ$ y su suplemento de unos $126{,}87^\circ$. Ambos dejan un tercer ángulo positivo al sumarles $30^\circ$. No son dos dibujos de la misma forma: el tercer ángulo cambia. Cada par de ángulos fija una forma y el lado de 5 fija su escala.

**Variá un dato.** Conservá $\alpha=30^\circ$ y $b=8$. Si $a=4$, ¿se duplican las soluciones? ¿Qué pasa con $a=3$?

<details>
<summary>Reconocer una frontera</summary>

Para $a=4$ se requiere $\operatorname{sen}\beta=1$: $90^\circ$ coincide con su suplemento y queda un único triángulo. Para $a=3$ el valor requerido es $4/3$, imposible porque la altura nunca supera el lado usado para proyectarla.

</details>

**Una estructura para fabricar.** Desde $A$ trazás dos rayos separados por $30^\circ$. Sobre el primero fijás $C$ a 6 cm de $A$. Una pieza de 6 cm, articulada en $C$, debe terminar en un punto $B$ del otro rayo para cerrar un triángulo de área positiva. ¿Cuántas posiciones admite? Justificá por qué no hay otras.

<details>
<summary>Comparar una lectura geométrica con otra angular</summary>

Como $AC=BC$, los ángulos opuestos son iguales: $\beta=\alpha=30^\circ$. El tercero es $120^\circ$. El supuesto segundo ángulo $\beta=150^\circ$ dejaría $0^\circ$ en $C$. También podés trazar la circunferencia de centro $C$ y radio 6: el segundo rayo ya la corta en $A$, posición descartada. La proyección de $C$ está a $6\cos30^\circ=3\sqrt3$ cm de $A$ sobre el rayo. Por simetría el otro corte se encuentra a $6\sqrt3$ cm de $A$. Sólo éste sirve.

Al cotejar tu escrito, verificá que el dibujo ubica los dos extremos posibles de la pieza o que tu razonamiento angular agota los candidatos. Explicá qué condición elimina el caso degenerado. Informar sólo la cantidad de posiciones deja esa parte sin comprobar.

</details>

Los problemas de distancias oblicuas pertenecen al capítulo 9. Los dos teoremas y el análisis del caso ambiguo son una ampliación. El teorema del coseno compara distancias con Pitágoras y una proyección con signo. El del seno iguala cálculos de una misma área.
