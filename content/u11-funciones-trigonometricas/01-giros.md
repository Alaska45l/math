# 1. ¿Qué se pierde al mirar solo la posición final?

<!-- U11.01–U11.02 | trig_functions.congruence_classes_and_cartesian_def | #angulo-y-representante | UNMdP cap. 10, pp. 114–115. -->

## Del arco al giro con signo

Una rueda gira sin cambiar de sentido. Una marca a dos centímetros del centro recorre tres centímetros sobre su circunferencia. ¿Terminó arriba o abajo del eje horizontal? Si la marca arrancó a la derecha del centro, aún nos falta saber en qué sentido giró.

Recuperá la medida en [Razones trigonométricas](razones-trigonometricas.html#arco-y-cuerda): si un arco y su radio miden lo mismo, su cociente es uno y el giro abarca un radián. Fijemos como inicio el semieje horizontal positivo y como sentido positivo el antihorario. La longitud física $s=r|\theta|$ no tiene signo. En cambio, el giro orientado de la rueda mide $3/2$ o $-3/2$ radianes. Como $0<3/2<\pi$, el primero termina arriba y el segundo abajo. Una vuelta recorre $2\pi r$: dividir por $r>0$ explica por qué $2\pi$ radianes equivalen a $360^\circ$, sin importar el tamaño de la rueda.

## El giro y su clase

Si desde ese mismo inicio dos giros terminan sobre el mismo rayo, hacer el primer giro y deshacer el segundo deja un giro $\alpha-\beta$ de un número entero de vueltas. Recíprocamente, agregar vueltas enteras nunca cambia el rayo. Llamamos **congruentes** a esos ángulos. El conjunto de todos los giros congruentes con $\alpha$ es

$$C_\alpha=\{\alpha+2k\pi:k\in\mathbb Z\}.$$

Así, $C_0$ reúne las vueltas enteras, incluidas la nula y las negativas. La notación $Z(f)$ se reserva para el conjunto de ceros de una función.

Para guardar la dirección con un único número, elegimos el representante que cumple $0\leq\theta<2\pi$. Pensá en la recta real dividida en tramos de longitud $2\pi$, cerrados a izquierda y abiertos a derecha. El giro cae en exactamente uno; trasladá ese tramo al primero. Dos representantes diferentes dentro de él distarían menos de una vuelta y no podrían ser congruentes. Por eso $2\pi$ se guarda como $0$, no como otra dirección.

En el explorador, predecí qué cambia al sumar media vuelta a un ángulo: ¿coincide el rayo o solo la recta que lo contiene? Después probá con una vuelta entera.

## Comparar dos giros escritos en unidades distintas

### Ejemplo resuelto

¿Terminan en la misma dirección los giros $-29\pi/8$ y $67^\circ 30'$? Primero pasá el ángulo en grados a radianes: media unidad de grado son $30'$, así que $67^\circ 30'=67{,}5^\circ=3\pi/8$. Para el otro giro, sumá dos vueltas: $-29\pi/8+32\pi/8=3\pi/8$. Como coinciden sus representantes, los giros son congruentes. El signo del giro original seguiría importando si tuvieras que reconstruir cómo se movió cada rueda.

### Con una conversión dada

Compará $-765^\circ$ y $7\pi/4$. Ya sabés que $7\pi/4=315^\circ$. Encontrá un múltiplo entero de $360^\circ$ que te permita decidir si llegan al mismo rayo.

<details>
<summary>Comprobar la comparación</summary>

Al sumar $1080^\circ$ a $-765^\circ$ queda $315^\circ$, equivalente a $7\pi/4$. La diferencia entre los datos en grados son tres vueltas completas.
</details>

### Con una pregunta de control

Compará $11\pi/6$ y $-570^\circ$. ¿Qué datos necesitás poner en la misma unidad? Escribí qué demuestra tu decisión.

<details>
<summary>Comprobar el criterio</summary>

$11\pi/6=330^\circ$ y $-570^\circ+720^\circ=150^\circ$. Los representantes de una vuelta difieren en media vuelta y corresponden a rayos opuestos. Los giros no son congruentes.
</details>

### Resolución autónoma

Dos registradores partieron de la misma orientación y anotaron $-13\pi/5$ y $252^\circ$. ¿Una fotografía final permite distinguir las dos marcas? ¿Serviría saber que cada disco mantuvo su propio sentido de giro si no te dicen en qué sentido giró?

<details>
<summary>Solución y criterios de autocorrección</summary>

$252^\circ=7\pi/5$ y la diferencia es $4\pi$: ambas marcas terminan en el mismo rayo. Saber que cada una mantuvo su propio sentido no alcanza para distinguirlas. Si conocés el sentido de una, el registro negativo corresponde al movimiento horario. Revisá que tu explicación use la misma unidad, compruebe las vueltas enteras y distinga la posición fotografiada de la historia del giro.
</details>
