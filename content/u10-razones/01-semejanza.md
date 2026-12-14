# 1. ¿Una foto alcanza para medir la rampa?

## Qué dato fija la longitud

Una rampa recta sube 8 cm por cada 15 cm de avance horizontal. El suelo y la vertical forman un ángulo recto. Los dos lados que lo forman son los **catetos**; la rampa va enfrente del ángulo recto, sobre la **hipotenusa**. En un tramo con esas medidas, ¿su longitud es $8+15$ cm? Esa suma describe el camino quebrado, no el directo.

**Recuperá las piezas.** Dibujá el perfil de la rampa a escala. ¿Cuánto suman los dos ángulos agudos si el tercero ya ocupa $90^\circ$ de los $180^\circ$ del triángulo? ¿Qué área tiene el triángulo de base 15 cm y altura 8 cm?

<details>
<summary>Comprobar los dos datos previos</summary>

Los dos ángulos suman $90^\circ$: por eso se llaman complementarios. Dos copias del triángulo arman un rectángulo de 15 por 8 cm. Una copia ocupa la mitad, 60 cm².

</details>

Para deducir Pitágoras, dibujá un cuadrado de lado $a+b$. En cada esquina colocá una copia de un triángulo rectángulo de catetos $a,b>0$, con el cateto $a$ siguiendo el perímetro en sentido horario y $b$ en sentido contrario. Sobre cada borde los catetos se encuentran sin superponerse. Las cuatro hipotenusas de longitud $c$ rodean una figura de lados iguales.

En cada esquina interior, los dos ángulos agudos de los triángulos vecinos y el ángulo de esa figura forman un ángulo llano. Como los dos agudos suman $90^\circ$, el que queda también es recto. La figura interior es un cuadrado. Su área es lo que queda al quitar las cuatro áreas triangulares:

$$ c^2=(a+b)^2-4\frac{ab}{2}=a^2+b^2. $$

De aquí $c=\sqrt{8^2+15^2}=17$ cm. La ecuación $c^2=289$ también admite $-17$, pero una longitud no. Para reconstruir un cateto hay que **restar**: si la hipotenusa midiera 17 y un cateto 15, el otro mediría $\sqrt{17^2-15^2}=8$. Un cateto de 18 sería incompatible con esa hipotenusa.

**Probá.** Una escalera recta de 26 dm toca una pared vertical a 24 dm del suelo horizontal. Dibujá los tres lados. ¿Cuánto separa su pie de la pared? ¿Serviría sumar los dos cuadrados?

<details>
<summary>Comprobar qué lado falta</summary>

La escalera está opuesta al ángulo recto. Si la separación es $x$, se tiene $x^2+24^2=26^2$. Luego $x=\sqrt{100}=10$ dm. Sumar daría un cateto más largo que la hipotenusa.

</details>

## Qué dato fija la inclinación

Prolongá en el dibujo la recta de la rampa. Trazá dos verticales en distintos puntos del suelo. Los triángulos resultantes comparten el ángulo de arranque y ambos tienen un recto. Por el criterio ángulo–ángulo de semejanza, que tomamos como propiedad geométrica, sus lados correspondientes guardan un solo factor de escala $\lambda>0$. Así **no hace falta conocer el tamaño para comparar la inclinación**:

$$ \frac{8\lambda}{15\lambda}=\frac8{15}. $$

También vale el camino de vuelta. Si el avance es $15\lambda$ y la razón es $8/15$, la subida debe ser $8\lambda$. Conocer la razón fija la forma. Una longitud medida fija, además, la escala.

En el constructor, predecí qué pasará con la longitud inclinada y con el área al triplicar los dos catetos. La primera se triplica, pero el área se multiplica por nueve: contiene dos longitudes multiplicadas.

**Sin escala impresa.** Una sección triangular tiene catetos en razón $7:24$. Un informe dice que el lado más largo mide 50 cm. Otro sólo consigna que el área es de 84 cm². ¿Puede describir cada informe esa forma? ¿Pueden referirse a la misma pieza? ¿Qué podrías afirmar sin ningún informe?

<details>
<summary>Contrastar los dos informes</summary>

Con longitudes en cm, los catetos son $7k$ y $24k$ para $k>0$. Pitágoras da $25k$ y el área es $84k^2$ en cm². El primer informe exige $k=2$ y el segundo $k=1$. Cada pieza es posible, pero no son la misma: sus áreas son 336 y 84 cm². Sin una medida adicional conocemos los ángulos y las proporciones, no las longitudes.

</details>
