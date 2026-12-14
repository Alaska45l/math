# 1. ¿Qué se pierde al mirar solo la posición final?

<!-- U11.01–U11.02 | trig_functions.congruence_classes_and_cartesian_def | #angulo-y-representante | UNMdP cap. 10, pp. 114–115. -->

**U11.01. Del arco al giro con signo.** Una rueda gira sin cambiar de sentido. Una marca a dos centímetros del centro recorre tres centímetros sobre su circunferencia. ¿Terminó arriba o abajo del eje horizontal? Si la marca arrancó a la derecha del centro, aún nos falta saber en qué sentido giró.

En [Razones trigonométricas](razones-trigonometricas.html#arco-y-cuerda) medíamos el ángulo mediante arco dividido por radio. Fijemos como inicio el semieje horizontal positivo y como sentido positivo el antihorario. La longitud física $s=r|\theta|$ no tiene signo. En cambio, el giro orientado de la rueda mide $3/2$ o $-3/2$ radianes. Como $0<3/2<\pi$, el primero termina arriba y el segundo abajo. Una vuelta recorre $2\pi r$: dividir por $r>0$ explica por qué $2\pi$ radianes equivalen a $360^\circ$, sin importar el tamaño de la rueda.

**U11.02. El giro y su clase.** Si desde ese mismo inicio dos giros terminan sobre el mismo rayo, hacer el primer giro y deshacer el segundo deja un giro $\alpha-\beta$ de un número entero de vueltas. Recíprocamente, agregar vueltas enteras nunca cambia el rayo. Llamamos **congruentes** a esos ángulos. El conjunto de todos los giros congruentes con $\alpha$ es

$$C_\alpha=\{\alpha+2k\pi:k\in\mathbb Z\}.$$

Así, $C_0$ reúne las vueltas enteras, incluidas la nula y las negativas. No significa «ceros de una función»: para eso escribiremos $Z(f)$.

Para guardar la dirección con un único número, elegimos el representante que cumple $0\leq\theta<2\pi$. Pensá en la recta real dividida en tramos de longitud $2\pi$, cerrados a izquierda y abiertos a derecha. El giro cae en exactamente uno; trasladá ese tramo al primero. Dos representantes diferentes dentro de él distarían menos de una vuelta y no podrían ser congruentes. Por eso $2\pi$ se guarda como $0$, no como otra dirección.

Por ejemplo, para $-29\pi/8$ sumá dos vueltas: $-29\pi/8+32\pi/8=3\pi/8$. Verificá los dos requisitos por separado: pertenece al intervalo y difiere del original en $4\pi$. En el explorador, predecí qué cambiaría al sumar media vuelta en vez de dos. ¿Coincidirá el rayo o solo la recta que lo contiene?

**Completá.** Un disco giró $-765^\circ$. Ya sabés que agregar $720^\circ$ no alcanza. ¿Qué dirección en radianes mostraría el visor? Si la marca está a $4$ cm del centro, ¿cuánto recorrió en el giro real, sin retrocesos?

<details>
<summary>Comparar posición y recorrido</summary>

Quedan $-45^\circ$; agregando otra vuelta obtenés $315^\circ=7\pi/4$. Para la longitud usá el giro original: $765\pi/180=17\pi/4$ en valor absoluto. Recorrió $17\pi$ cm, no $7\pi$ cm.
</details>

**Desafío.** Dos registradores partieron de la misma orientación y anotaron $-13\pi/5$ y $252^\circ$. ¿Una fotografía final de las dos marcas permite decidir cuál hizo cada giro? ¿Y si además se sabe que cada disco mantuvo su propio sentido de giro, sin saber cuál era el de cada uno?

<details>
<summary>Revisar la conclusión</summary>

$252^\circ=7\pi/5$ y la diferencia es $4\pi$: ambas marcas terminan en el mismo rayo. Saber que cada una mantuvo su propio sentido no alcanza para identificarlas. Si conocés el sentido de una de ellas, sí: el registro negativo corresponde al movimiento horario y el positivo al antihorario.
</details>
