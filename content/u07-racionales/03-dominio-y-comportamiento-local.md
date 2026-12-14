# 3. ¿Qué ocurre cerca de un punto excluido?

**Objetivo: U07.07.**

Tres sensores comparten una entrada deshabilitada, $x=1$. ¿Podemos deducir qué mostrarán cuando nos acerquemos a 1 usando otras entradas? Factorizá $x^2-1$ y dividí por $x-1$.

<details>
<summary>Comprobá tu respuesta</summary>

La regla corta es $x+1$ para $x\ne1$, pero el original sigue sin dar salida en 1.

</details>

## Tres gráficas pierden la misma entrada

Para $x\ne1$, A es $(x^2-1)/(x-1)=x+1$, B es $(x-1)/(x-1)^2=1/(x-1)$ y C es $(x-1)^2(x+1)/(x-1)=(x-1)(x+1)$. Completá primero las dos filas con entradas más alejadas de 1.

| Entrada | A | B | C |
|---|---:|---:|---:|
| 0,9 | 1,9 | −10 | −0,19 |
| 0,99 | 1,99 | −100 | −0,0199 |
| 1 | Sin valor | Sin valor | Sin valor |
| 1,01 | 2,01 | 100 | 0,0201 |
| 1,1 | 2,1 | 10 | 0,21 |

Contrastá los dos primeros casos en el simulador. Para C, volvé al primero y cambiá la multiplicidad de arriba a 2, con la de abajo en 1. Mové la sonda a ambos lados de 1. A y C tienen puntos abiertos en $(1,2)$ y $(1,0)$ respectivamente. En B, dibujá la vertical $x=1$. El signo de $x-1$ explica por qué una rama baja y la otra sube. Los números sugieren el comportamiento y las fórmulas reducidas lo explican.

## El dominio dice dónde; la factorización explica cómo

Que una fórmula no exista en $x=a$ no predice por sí solo el comportamiento cercano. Si los polinomios $P$ y $Q$ son no nulos, escribí sus factores cerca de $a$:

$$ P=(x-a)^m p(x),\qquad Q=(x-a)^n q(x),\qquad p(a)q(a)\ne0. $$

Si $P(a)\ne0$, tomamos $m=0$: no hay factor $x-a$ que extraer de $P$. Análogamente $n=0$ si $Q(a)\ne0$. Si $a$ es un cero del denominador, $n\ge1$ y $a$ sigue excluido de la función original. Cerca de $a$, con $x\ne a$, el cociente es $(x-a)^{m-n}R(x)$, con $R=p/q$. El número $m-n$ cuenta qué queda del factor. Si es negativo, todavía hay copias en el denominador. Si vale cero, el factor desaparece de la regla reducida. Si es positivo, quedan copias en el numerador.

¿Cómo sabemos que $R(x)$ no cambia esa clasificación? Como $p,q$ son continuos y $q(a)\ne0$, $R(x)$ se acerca a $R(a)\ne0$. Por ejemplo, si $R(a)=3$, al acercarnos lo suficiente podemos exigir $2<R(x)<4$. Así, el signo y el tamaño de $R(x)$ son estables en ese entorno. Lo que se hace diminuto o crece sin cota viene del factor $(x-a)^{m-n}$.

| Exponente residual | Qué se observa al acercarse a $a$ | Qué falta en la gráfica |
|---|---|---|
| Negativo | La magnitud crece sin cota. El signo de $R(a)$ y la paridad del exponente determinan los dos lados. | Asíntota vertical $x=a$. |
| Cero | La altura se acerca a $R(a)$, finita y no nula. | Agujero en $(a,R(a))$. |
| Positivo | La altura se acerca a $0$. | Agujero en $(a,0)$, no un cero de la función. |

Si $P$ es el polinomio cero, no se le asigna una multiplicidad finita: la función es $0$ donde $Q\ne0$ y tiene un agujero de altura $0$ en cada cero real de $Q$.

El conjunto de ceros $Z(f)$ reúne las entradas de $\operatorname{Dom}(f)$ con salida cero. Buscá los ceros del numerador y descartá los del denominador original. Un agujero sobre el eje horizontal sigue fuera del dominio.

## Un punto faltante no siempre quita una altura

La función dada por $\frac{(x-1)x^2}{x-1}$, con su dominio natural, coincide con $x^2$ salvo en $1$. El gráfico pierde el punto $(1,1)$, pero **la imagen aún contiene $1$**: se obtiene con $x=-1$. Si consideramos la misma regla restringida a $x\ge0$ (y $x\ne1$), sí falta esa altura porque ya no existe otra preimagen de $1$. Para decidir si falta la altura hay que mirar **todas** sus preimágenes permitidas, no solo el punto perforado.

## Tres decisiones sobre el mismo tipo de corte

En $\frac{x-2}{(x-2)^3}$ contamos $m=1$ y $n=3$. El exponente residual es $-2$: como el cuadrado es positivo también a la izquierda, ambos lados van a $+\infty$.

**Completá la decisión.** Cerca de $x=4$, $\frac{(x-4)^2(x+1)}{(x-4)^3}$ coincide con $\frac{x+1}{x-4}$. ¿Por qué los dos comportamientos laterales tienen signos distintos?

<details>
<summary>Ver razonamiento</summary>

$x+1$ es positivo cerca de $4$; el único factor de signo variable es el denominador $x-4$. La altura cae sin cota al acercarnos con $x<4$ y sube sin cota al acercarnos con $x>4$.

</details>

**Probá por tu cuenta.** Dos gráficas se construyen con $\frac{(x+2)x}{(x+2)^2}$ y $\frac{(x+2)^2x}{x+2}$. Sin calcular valores a un único punto cercano, describí qué debería mostrar una sonda al aproximarse a $-2$ por cada lado. ¿Es $-2$ un cero de alguna de las dos funciones?

<details>
<summary>Ver razonamiento</summary>

La primera coincide con $x/(x+2)$ para $x\ne-2$. El numerador es negativo alrededor de $-2$, así que la altura va a $+\infty$ al acercarse con $x<-2$ y a $-\infty$ al acercarse con $x>-2$. La segunda coincide con $(x+2)x$ en el mismo dominio: la altura se aproxima a $0$ desde valores positivos al acercarse con $x<-2$ y negativos al acercarse con $x>-2$. Ninguna función admite $-2$ como entrada; no hay un cero en ese punto.

</details>
