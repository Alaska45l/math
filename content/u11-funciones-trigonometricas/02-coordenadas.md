# 2. Qué conserva un rayo al cambiar de escala

<!-- U11.03–U11.04 | trig_functions.congruence_classes_and_cartesian_def | #coordenadas-normalizadas | UNMdP cap. 10, p. 116. -->

## Una dirección medida a dos distancias

En el mismo rayo están $(3;4)$ y $(6;8)$. ¿Qué pasa con la distancia al origen al duplicar las coordenadas? Calculá las longitudes con Pitágoras: pasan de $5$ a $10$. Las coordenadas describen puntos a distinta distancia, pero queremos un modo de registrar lo que ambos conservan: su dirección. Si el rayo terminal de $\theta$ pasa por $P=(u;v)\ne(0;0)$, por Pitágoras su distancia al origen es $r=\sqrt{u^2+v^2}$. Dividí las dos coordenadas por esa misma longitud:

$$Q=(u/r;v/r)=(\cos\theta;\operatorname{sen}\theta).$$

Esto **define** el coseno y el seno de cualquier ángulo. El nuevo punto sigue en el rayo y su distancia al origen es uno, ya que $(u/r)^2+(v/r)^2=1$. En el primer cuadrante recuperás cateto adyacente e hipotenusa en el coseno, opuesto e hipotenusa en el seno. Fuera de él, las coordenadas llevan signo aunque las longitudes sigan siendo positivas.

Si reemplazás $P$ por $(\lambda u;\lambda v)$ con $\lambda>0$, la nueva distancia es $\lambda r$, así que el cociente de cada coordenada por ella no cambia. Para $\lambda<0$ la distancia es $|\lambda|r$ y **se niegan ambas coordenadas**: pasaste al punto opuesto. El origen no sirve, porque allí no hay un rayo determinado ni podemos dividir por $r$.

## Leer pendientes y recíprocos

Para $P=(-5;12)$ tenemos $r=13$, de modo que el coseno vale $-5/13$ y el seno $12/13$. El rayo apunta a la izquierda y arriba: antes de calcular, ya podías anticipar los signos.

- Si $u\ne0$, la pendiente es $\operatorname{tg}\theta=v/u=-12/5$ y la secante es $\sec\theta=r/u=-13/5$.
- Si $v\ne0$, el avance horizontal por unidad vertical es $\operatorname{cotg}\theta=u/v=-5/12$ y la cosecante es $\operatorname{cosec}\theta=r/v=13/12$.

Fijate qué se dividió en cada caso: las dos primeras líneas de cálculo no cambian por pasar de $P$ a $Q$. En cualquier cuadrante, el signo del recíproco es el de la coordenada correspondiente. Los dos cocientes son positivos si las coordenadas tienen igual signo, negativos si son opuestos. En los ejes, volvé a las definiciones en vez de asignar un cuadrante.

En el laboratorio, elegí dos puntos sobre un mismo rayo y comprobá qué valores conservan al variar el radio vector. Cambiá luego al punto opuesto y anticipá el efecto sobre el signo de cada cociente.

**Completá.** Para $(0;-9)$ el punto normalizado es $(0;-1)$. ¿Qué funciones faltan y cuáles valen cero? ¿Por qué escribir siempre la cotangente como recíproco de la tangente sería un problema?

<details>
<summary>Ver el caso sobre el eje</summary>

No existen tangente ni secante, pues $u=0$. El coseno y la cotangente valen cero, mientras el seno y la cosecante valen $-1$. La cotangente está definida aunque la tangente no lo esté. Recíprocas entre sí, sí, pero solo donde ambas existen.
</details>

**Volvé del registro a la geometría.** Un sensor informa pendiente $-5/12$ y distancia al origen $26$. ¿Cuántas direcciones posibles hay? Luego te avisan que la componente horizontal es positiva. Reconstruí el punto y los seis valores; explicá qué habría cambiado al duplicar la distancia.

<details>
<summary>Solución y criterios de autocorrección</summary>

La pendiente determina una recta, no un rayo. Los vectores $(12;-5)$ y $(-12;5)$ tienen longitud $13$ y sentidos opuestos; al duplicarlos obtenés las dos posibilidades. La condición extra elige $(24;-10)$. Así, coseno $12/13$, seno $-5/13$, tangente $-5/12$, cotangente $-12/5$, secante $13/12$ y cosecante $-13/5$. Duplicar una distancia positiva en la misma dirección no modifica ninguna de las seis razones. Comprobá que hayas distinguido recta y rayo, usado el signo adicional y explicado qué factor se cancela al cambiar la distancia.
</details>
