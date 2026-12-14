# 6. Del valor posible a todas sus direcciones

<!-- U11.12–U11.13 | trig_functions.periodic_equations_and_domain_checks | #estrategia-y-soluciones | UNMdP cap. 10, ecuaciones y clases. -->

## Del valor posible a los puntos del círculo

Antes de resolver una ecuación completa, dibujá una horizontal que corte, toque o quede por encima del círculo. ¿Cuántas direcciones quedan en cada caso? Si pedís una altura $h$ en el círculo unitario, buscás los puntos $(u;h)$ que satisfacen $u^2=1-h^2$. Para $|h|>1$ no hay ninguno; para $|h|=1$ hay uno; para $|h|<1$ hay dos, simétricos respecto del eje vertical. Cada punto da un representante en $[0;2\pi)$ y una clase en la recta real. Para el coseno intercambiá los papeles de las dos coordenadas.

Probá con $2\operatorname{sen}^2 x+\operatorname{sen}x-1=0$. Al reconocer una misma altura en dos potencias, llamala $h$. Factorizar da $(2h-1)(h+1)=0$: $h=1/2$ o $h=-1$. La primera altura corta el círculo en dos puntos; la segunda lo toca abajo. En una vuelta hay tres ángulos: $\pi/6$, $5\pi/6$ y $3\pi/2$. En $\mathbb R$ la solución es $C_{\pi/6}\cup C_{5\pi/6}\cup C_{3\pi/2}$. En $[0;\pi/2]$ solo queda $\pi/6$. Las tres respuestas describen la misma condición y diferentes dominios de búsqueda.

En el explorador de soluciones periódicas, anticipá cuántas direcciones desaparecen al subir la altura desde un valor intermedio hasta el máximo y después superarlo. Explicá por qué el recuento puede cambiar aunque el círculo permanezca igual.

**Completá.** Para $2\cos^2 x-5\cos x+2=0$, ya tenés $(2c-1)(c-2)=0$ con $c=\cos x$. ¿Qué candidato se descarta y cuáles son todas las soluciones reales?

<details>
<summary>Cotejar las direcciones</summary>

El coseno no alcanza $2$. Para $c=1/2$, hay un punto arriba y otro abajo, de modo que quedan $C_{\pi/3}\cup C_{5\pi/3}$. Sustituir $1/2$ en el polinomio da cero.
</details>

## Conservar las soluciones al transformar una ecuación

Para $\operatorname{sen}x\cos x=\operatorname{sen}x$, dividir por el seno borraría el caso $\operatorname{sen}x=0$. En cambio, al factorizar $\operatorname{sen}x(\cos x-1)=0$ aparecen $x=k\pi$ o $x=2k\pi$. La segunda familia ya está contenida en la primera.

En una ecuación con un cociente puede ocurrir lo contrario: quitar el denominador puede agregar candidatos que la expresión original no admite. En los siguientes casos, decidí qué entradas llegan a verificarse en la ecuación original.

### Ejemplo resuelto

Para $\operatorname{sen}^2 x/\cos x=\operatorname{tg}x$, hace falta $\cos x\ne0$. Dentro de ese dominio podemos multiplicar por el coseno sin cambiar las soluciones. Queda $\operatorname{sen}x(\operatorname{sen}x-1)=0$. La altura $1$ exige coseno cero y se descarta. La altura $0$ da $x=k\pi$, con $k$ entero. En esas entradas los dos miembros originales valen cero.

### Con el dominio dado

Para $\cos^2 x/\operatorname{sen}x=\operatorname{cotg}x$, solo se aceptan entradas con $\operatorname{sen}x\ne0$. Transformá la ecuación y justificá qué familia sobrevive.

<details>
<summary>Comprobar los candidatos</summary>

En el dominio dado, multiplicar por el seno produce $\cos x(\cos x-1)=0$. El coseno $1$ exige seno cero y se descarta. El coseno $0$ da $x=\pi/2+k\pi$ para $k$ entero. Allí el seno vale $1$ o $-1$ y los dos miembros originales valen cero.
</details>

### Con una pregunta de control

Resolvé $(1-\operatorname{sen}x)/\cos x=1$ en $[0;2\pi)$. ¿Con qué condición es reversible eliminar el denominador?

<details>
<summary>Comprobar la transformación y el filtro</summary>

Con $\cos x\ne0$, queda $\operatorname{sen}x=1-\cos x$. En el círculo, $v=1-u$ da $u^2+(1-u)^2=1$, o $2u(u-1)=0$. El punto $(0;1)$ anula el denominador. En $(1;0)$ el cociente original vale $1$: la única solución del intervalo es $0$.
</details>

### Resolución autónoma

Un sistema archiva un evento si $(1+\cos x)/\operatorname{sen}x=1$. Un registro propone marcar el instante $x=\pi$ porque los dos miembros de $1+\cos x=\operatorname{sen}x$ coinciden allí. ¿Qué eventos conservarías en una vuelta? ¿Qué regla repetirías indefinidamente?

<details>
<summary>Solución y criterios de autocorrección</summary>

En el registro original hace falta $\operatorname{sen}x\ne0$. En el círculo buscás $v=1+u$ y $u^2+v^2=1$. Reemplazar da $2u(u+1)=0$, de modo que los puntos son $(0;1)$ y $(-1;0)$. El segundo no sirve: el sistema dividiría por cero. El primero sí da cociente uno. Conservá solo $\pi/2$ en $[0;2\pi)$ y repetí $C_{\pi/2}$. Revisá que hayas justificado cómo encontraste todos los candidatos, verificado ambos y distinguido la solución de una vuelta de su repetición.
</details>

## Cambiar de variable para leer el reloj

**Cuando el reloj y el ángulo no coinciden.** Un eje hace tres vueltas uniformes en doce segundos. Su marca empieza a la derecha y gira en sentido antihorario. Un lector se activa cuando la altura de la marca, respecto del centro, es la mitad del radio y es positiva. ¿Cuándo se activa en los primeros seis segundos? No cuentes solo las posiciones: justificá que no faltan instantes.

<details>
<summary>Comparar ángulos e instantes</summary>

El ángulo en radianes es $x=6\pi t/12=\pi t/2$. Para $0\le t\le6$ recorre $[0;3\pi]$. Dividir la altura por el radio da $\operatorname{sen}x=1/2$. En ese recorrido corresponden $\pi/6$, $5\pi/6$, $13\pi/6$ y $17\pi/6$. Volvé al reloj con $t=2x/\pi$: son $1/3$, $5/3$, $13/3$ y $17/3$ segundos. La primera vuelta aporta dos y la media vuelta siguiente vuelve a pasar por ambas posiciones.
</details>
