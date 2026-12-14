# 6. Del valor posible a todas sus direcciones

<!-- U11.12–U11.13 | trig_functions.periodic_equations_and_domain_checks | #estrategia-y-soluciones | UNMdP cap. 10, ecuaciones y clases. -->

**U11.12. Una raíz algebraica no es todavía un ángulo.** Si pedís una altura $h$ en el círculo unitario, buscás los puntos $(u;h)$ que satisfacen $u^2=1-h^2$. Para $|h|>1$ no hay ninguno; para $|h|=1$ hay uno; para $|h|<1$ hay dos, simétricos respecto del eje vertical. Cada punto da un representante en $[0;2\pi)$ y una clase en la recta real. Para el coseno intercambiá los papeles de las dos coordenadas.

Probá con $2\operatorname{sen}^2 x+\operatorname{sen}x-1=0$. Al reconocer una misma altura en dos potencias, llamala $h$. Factorizar da $(2h-1)(h+1)=0$: $h=1/2$ o $h=-1$. La primera altura corta el círculo en dos puntos; la segunda lo toca abajo. En una vuelta hay tres ángulos: $\pi/6$, $5\pi/6$ y $3\pi/2$. En $\mathbb R$ la solución es $C_{\pi/6}\cup C_{5\pi/6}\cup C_{3\pi/2}$. En $[0;\pi/2]$ solo queda $\pi/6$. Las tres respuestas describen la misma condición y diferentes dominios de búsqueda.

En el explorador de soluciones periódicas, anticipá cuántas direcciones desaparecen al subir la altura desde un valor intermedio hasta el máximo y después superarlo. Explicá por qué el recuento puede cambiar aunque el círculo permanezca igual.

**Completá.** Para $2\cos^2 x-5\cos x+2=0$, ya tenés $(2c-1)(c-2)=0$ con $c=\cos x$. ¿Qué candidato se descarta y cuáles son todas las soluciones reales?

<details>
<summary>Cotejar las direcciones</summary>

El coseno no alcanza $2$. Para $c=1/2$, hay un punto arriba y otro abajo, de modo que quedan $C_{\pi/3}\cup C_{5\pi/3}$. Sustituir $1/2$ en el polinomio da cero.
</details>

**U11.13. Antes de dividir, decidí qué podría desaparecer.** Para $\operatorname{sen}x\cos x=\operatorname{sen}x$, dividir directamente por el seno borraría el caso $\operatorname{sen}x=0$. En cambio, al factorizar $\operatorname{sen}x(\cos x-1)=0$ aparecen $x=k\pi$ o $x=2k\pi$. La segunda familia ya está contenida en la primera. No hay que contarla dos veces.

En un cociente existe el riesgo opuesto: **agregar** entradas. Si $\operatorname{sen}^2 x/\cos x=\operatorname{tg}x$, la condición original es $\cos x\ne0$. En ese dominio multiplicar por el coseno es reversible y queda $\operatorname{sen}x(\operatorname{sen}x-1)=0$. La altura $1$ anula el denominador. Solo queda $x=k\pi$; en la fórmula original ambos miembros valen cero.

**Tu turno.** Encontrá todas las soluciones de $\operatorname{sen}^2 x+\cos x=1$ en $[0;2\pi]$. ¿Cuántas son entradas distintas y cuántas son direcciones distintas?

<details>
<summary>Comparar el recuento</summary>

Sustituí $\operatorname{sen}^2 x=1-\cos^2 x$. Queda $\cos x(1-\cos x)=0$. Las entradas admisibles son $0$, $\pi/2$, $3\pi/2$ y $2\pi$. Hay cuatro entradas y tres direcciones: los extremos se cuentan como números distintos en este intervalo cerrado aunque representen el mismo rayo.
</details>

**El registro de eventos.** Un sistema archiva un evento si $(1+\cos x)/\operatorname{sen}x=1$. Un registro propone marcar también el instante $x=\pi$ porque las dos partes de $1+\cos x=\operatorname{sen}x$ coinciden allí. ¿Qué eventos conservarías en una vuelta? ¿Qué regla repetirías indefinidamente?

<details>
<summary>Revisar si falta o sobra un evento</summary>

En el registro original hace falta $\operatorname{sen}x\ne0$. En el círculo buscás $v=1+u$ y $u^2+v^2=1$. Reemplazar da $2u(u+1)=0$, de modo que los puntos son $(0;1)$ y $(-1;0)$. El segundo no sirve: el sistema dividiría por cero. El primero sí da cociente uno. Conservá solo $\pi/2$ en $[0;2\pi)$ y repetí $C_{\pi/2}$.
</details>

**Cuando el reloj y el ángulo no coinciden.** Un eje hace tres vueltas uniformes en doce segundos. Su marca empieza a la derecha y gira en sentido antihorario. Un lector se activa cuando la altura de la marca, respecto del centro, es la mitad del radio y es positiva. ¿Cuándo se activa en los primeros seis segundos? No cuentes solo las posiciones: justificá que no faltan instantes.

<details>
<summary>Comparar ángulos e instantes</summary>

El ángulo en radianes es $x=6\pi t/12=\pi t/2$. Para $0\le t\le6$ recorre $[0;3\pi]$. Dividir la altura por el radio da $\operatorname{sen}x=1/2$. En ese recorrido corresponden $\pi/6$, $5\pi/6$, $13\pi/6$ y $17\pi/6$. Volvé al reloj con $t=2x/\pi$: son $1/3$, $5/3$, $13/3$ y $17/3$ segundos. La primera vuelta aporta dos y la media vuelta siguiente vuelve a pasar por ambas posiciones.
</details>
