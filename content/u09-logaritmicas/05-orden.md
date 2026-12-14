# 5. Leer el orden antes de dibujar

**Objetivos U09.09 y U09.10.** Recuperá de Desigualdades qué pasa al multiplicar por un número negativo. En una composición, importa qué hace cada paso con el orden.

## Dos inversiones se compensan

Seguí una entrada de $f(x)=\log_{1/2}(4-x)$. La operación $x\mapsto4-x$ invierte el orden; el logaritmo de base $1/2$ lo vuelve a invertir. Por eso, si $x_1<x_2<4$, entonces $4-x_1>4-x_2>0$ y $f(x_1)<f(x_2)$. **La curva sube**, aunque la base sea menor que uno.

- La condición $4-x>0$ da $x<4$. El argumento recorre todos los positivos una sola vez, así que la imagen es $\mathbb R$. Con ese codominio, la función es biyectiva: para cualquier salida $y$ se recupera únicamente $x=4-(1/2)^y$.
- El argumento vale $1$ en $x=3$. Como la función aumenta, $C_0=\{3\}$, $C^-=(-\infty;3)$ y $C^+=(3;4)$. Además, $f(0)=-2$. Los puntos $(0;-2)$ y $(3;0)$ ya fijan dos referencias para un bosquejo.
- Cuando $x$ se acerca a $4$ por la izquierda, $4-x$ se acerca a cero positivo. Para lograr potencias de $1/2$ tan pequeñas hacen falta exponentes positivos sin cota: la recta $x=4$ es asíntota vertical. Hacia la izquierda, el argumento crece sin cota y la salida baja sin cota.

**Completá el gráfico mentalmente.** Si ahora graficás $1-f(x)$, ¿qué se conserva? ¿En qué entrada cruza el eje horizontal?

<details>
<summary>Revisá el efecto de la operación exterior</summary>

Se conservan dominio, imagen y posición de la asíntota. La resta invierte el orden: la nueva curva baja. El cero exige $f(x)=1$, o sea $4-x=1/2$, por lo que $x=7/2$. Cerca de $4$ por la izquierda, esta vez la salida baja sin cota.

</details>

**Probá sin gráfico.** Reconstruí el recorrido, los cortes con los ejes, el sentido de variación, los signos y la frontera de $g(x)=2-\log_3(2x+1)$. ¿Cómo justificarías que ningún valor real queda sin preimagen?

<details>
<summary>Contrastá tu bosquejo con una entrada para cada altura</summary>

El dominio es $x>-1/2$. El argumento crece y la base es mayor que $1$, pero la resta exterior hace que $g$ decrezca estrictamente. $g(0)=2$; para $g(x)=0$ se requiere $2x+1=9$, por lo que $x=4$. Es positiva en $(-1/2;4)$ y negativa en $(4;+\infty)$. Al acercarse por derecha a $-1/2$, la salida crece sin cota, de modo que hay asíntota vertical allí. Al aumentar $x$ sin cota, la salida baja sin cota. Para cada $y\in\mathbb R$, la entrada única $x=(3^{2-y}-1)/2$ está dentro del dominio y da $y$.

</details>

**Ampliación: cuando no hay curva que reflejar.** Para $k\log_a(mx+d)+c$ con base válida y $m,k$ no nulos, cada cambio de orden cuenta: pendiente interior negativa, base menor que uno y factor exterior negativo. Si $m=0$, el argumento es constante: con $d>0$ hay una constante en todo $\mathbb R$; con $d\le0$, ninguna entrada. Si $k=0$ y $m\ne0$, queda el valor $c$ solo donde $mx+d>0$: multiplicar por cero no define un logaritmo inexistente. El borde de ese dominio ya no es una asíntota porque la salida es constante.

## Comparar alturas y hallar encuentros

Para resolver $\log_a u\ge c$, escribí $c=\log_a(a^c)$. Con $a>1$ conservar el orden da $u\ge a^c$. Con $0<a<1$ se invierte y queda $0<u\le a^c$: sin el extremo inferior aceptaríamos entradas prohibidas. No hace falta suponer que $u$ crece con $x$; hasta acá comparamos **argumentos**. Recién después se resuelve su condición en $x$.

Por ejemplo, $\log_{1/3}(2x-1)\ge-1$ exige $0<2x-1\le3$, es decir, $1/2<x\le2$. En el borde incluido la altura es exactamente $-1$; en el otro extremo el logaritmo ni siquiera existe.

**Decisión autónoma.** Dos indicadores muestran $p(x)=\log_{1/2}(5-x)$ y $q(x)=1+\log_{1/2}(x-1)$. ¿Dónde coinciden y en qué entradas la primera lectura supera a la segunda? ¿Qué muestra el gráfico al acercarse desde adentro a las fronteras del dominio común?

<details>
<summary>Compará la resolución algebraica y la gráfica</summary>

Ambas lecturas existen para $1<x<5$. Como $1=\log_{1/2}(1/2)$, resulta $q(x)=\log_{1/2}((x-1)/2)$. La igualdad de argumentos da $5-x=(x-1)/2$, de donde $x=11/3$ y la altura común es $\log_{1/2}(4/3)$. Para que $p>q$ el argumento de $p$ debe ser **menor**: $5-x<(x-1)/2$. Dentro del dominio, esto deja $(11/3;5)$. Al acercarse a $1$ desde la derecha, $q$ crece sin cota mientras $p$ se acerca a $-2$; al acercarse a $5$ por la izquierda, $p$ crece sin cota y $q$ se acerca a $-1$. Ninguno de los extremos es una entrada común. Una curva sube y la otra baja, de modo que no hay otro encuentro.

</details>
