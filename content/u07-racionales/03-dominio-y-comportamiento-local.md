# 3. ¿Qué ocurre cerca de un punto excluido?

**Objetivo: U07.07.** Usá la factorización y conservá el dominio original. No necesitamos una definición formal de límite para esta lectura de factores.

## El dominio dice dónde; la factorización explica cómo

Que una fórmula no exista en $x=a$ no predice por sí solo el comportamiento cercano. Si los polinomios $P$ y $Q$ son no nulos, escribí sus factores cerca de $a$:

$$ P=(x-a)^m p(x),\qquad Q=(x-a)^n q(x),\qquad p(a)q(a)\ne0. $$

Si $P(a)\ne0$, tomamos $m=0$: no hay factor $x-a$ que extraer de $P$. Análogamente $n=0$ si $Q(a)\ne0$. Si $a$ es un cero del denominador, $n\ge1$ y $a$ sigue excluido de la función original. Cerca de $a$, con $x\ne a$, el cociente es $(x-a)^{m-n}R(x)$, con $R=p/q$. Como $p,q$ son continuos y $q(a)\ne0$, el valor de $R(x)$ se aproxima a $R(a)\ne0$: en un intervalo suficientemente chico conserva ese signo. Por eso, el exponente residual $m-n$ controla qué hace el resto:

| Exponente residual | Qué se observa al acercarse a $a$ | Qué falta en la gráfica |
|---|---|---|
| Negativo | La magnitud crece sin cota. El signo de $R(a)$ y la paridad del exponente determinan los dos lados. | Asíntota vertical $x=a$. |
| Cero | La altura se acerca a $R(a)$, finita y no nula. | Agujero en $(a,R(a))$. |
| Positivo | La altura se acerca a $0$. | Agujero en $(a,0)$, no un cero de la función. |

Si $P$ es el polinomio cero, no se le asigna una multiplicidad finita: la función es $0$ donde $Q\ne0$ y tiene un agujero de altura $0$ en cada cero real de $Q$.

**Contraste en un mismo lugar.** Cerca de $a=2$, $\frac{x-2}{(x-2)^3}=1/(x-2)^2$ crece positivamente por ambos lados; $\frac{(x-2)(x+1)}{x-2}$ se acerca a $3$ por ambos lados; $\frac{(x-2)^2}{x-2}$ se acerca a $0$ y cambia de signo. Los tres excluyen $2$. En el explorador de agujeros y asíntotas, predecí la altura o el sentido desde cada lado antes de acercar la sonda: una lista de valores observados no explica la diferencia, pero ayuda a poner a prueba tu predicción.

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
