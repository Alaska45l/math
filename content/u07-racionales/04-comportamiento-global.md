# 4. Leer el extremo del gráfico y reconstruir una familia

**Objetivos: U07.08–U07.09.**

Un gráfico puede seguir cambiando aunque parezca pegarse a una recta. En $g(x)=2+6/(x^2+1)$ calculá la diferencia con 2 para $x=\pm1,\pm3,\pm10$.

<details>
<summary>Comprobá tu respuesta</summary>

Las diferencias positivas son 3, 0,6 y $6/101$. Si pedís un error menor a 0,01, basta $|x|\ge25$ porque $6/(25^2+1)<0{,}01$ y el denominador solo aumenta. Podés ajustar la distancia al origen para cualquier tolerancia positiva.

</details>

## De los factores dominantes a la asíntota

Decir que $y=L$ es una asíntota horizontal significa que la diferencia $f(x)-L$ se acerca a $0$ hacia un extremo del eje $x$. No significa que la gráfica no la corte. Por ejemplo, para $h(x)=1+x/(x^2+1)$, $h(x)-1$ se acerca a $0$ en ambos extremos y $h(0)=1$.

Supongamos $P,Q$ no nulos y $Q$ de grado $n$, coeficiente principal $b\ne0$. Al dividir numerador y denominador por $x^n$ para estudiar entradas grandes en magnitud:

- Si $\deg P<n$, el numerador escalado tiende a $0$ y el denominador escalado a $b\ne0$. Entonces $y=0$ es asíntota horizontal.
- Si $\deg P=n$, el numerador escalado tiende a su coeficiente principal $a$ y el denominador a $b$. Entonces $y=a/b$ es asíntota horizontal en ambos extremos.
- Si $\deg P>n$, escribimos $P/Q=C+R/Q$ por división, con $R=0$ o $\deg R<n$. El segundo término se acerca a $0$, pero $C$ es un polinomio no constante y crece sin cota en magnitud hacia ambos extremos. No hay asíntota horizontal. **Ampliación:** si $C$ tiene grado $1$, su recta es una asíntota oblicua; el error sigue siendo $R/Q$.

Por ejemplo, $\frac{2x^2+3x-1}{x^2+1}=2+\frac{3x-3}{x^2+1}$. El cociente del resto por el divisor, $(3x-3)/(x^2+1)$, se vuelve pequeño en ambos extremos, pero en $x=1$ la diferencia es exactamente cero. En el explorador de asíntotas, anotá qué predice el grado del resto y qué punto podría ser un cruce; después ampliá la ventana y verificá la tendencia. Si $P=0$, $P/Q$ toma siempre el valor $0$ salvo en los ceros de $Q$ y no hace falta hablar del grado de $P$.

**Decidí sin pistas.** En una familia de modelos $F_{a,b}(x)=\frac{ax^2+3x+2}{bx^2+1}$, los parámetros $a$ y $b$ pueden ser cero. Una persona dice que todos tienen asíntota horizontal porque «numerador y denominador son de grado dos». Determiná qué modelos tienen asíntota horizontal y cuáles tienen específicamente a $y=2$ por asíntota. Si un modelo no tiene asíntota horizontal, explicá por qué. Por separado: ¿qué modelos alcanzan el valor $2$ en alguna entrada finita?

<details>
<summary>Ver razonamiento</summary>

Si $b\ne0$, el denominador tiene grado $2$. Con $a=0$ el numerador tiene grado $1$ y la altura asintótica es $0$; con $a\ne0$ la altura es $a/b$. Tienen asíntota $y=2$ exactamente los pares con $b\ne0$ y $a=2b$. Por separado, **todos** los modelos alcanzan $2$ en $x=0$: el denominador vale $1$ y el numerador $2$, sin importar los parámetros. Para los modelos con asíntota $y=2$, la diferencia $F_{a,b}(x)-2=3x/(bx^2+1)$ se anula solo allí. Alcanzar una altura y aproximarse a ella en el extremo son hechos distintos. Si $b=0$, el denominador es $1$ y queda un polinomio de grado $2$ o $1$ (el coeficiente $3$ no desaparece). En ningún caso de $b=0$ hay asíntota horizontal.

</details>

## Leer la función completa

**Modelo.** Sea $f(x)=(3x^2-3)/(x^2+x-2)$. Factorizar revela $(x-1)(3x+3)/((x-1)(x+2))$. El dominio excluye $-2$ y $1$ y, allí, $f(x)=3-3/(x+2)$. Su único cero es $-1$. La regla reducida muestra signo positivo para $x<-2$ y para $x>-1$ salvo $1$, y negativo para $-2<x<-1$. En $-2$ la gráfica sube sin cota desde la izquierda y baja sin cota desde la derecha. Al alejarte del origen, $-3/(x+2)$ se achica, así que la separa cada vez menos de $y=3$. En $x=1$ falta el punto $(1,2)$.

Para obtener la imagen, preguntá qué entradas dan una altura $y$. La ecuación $y=3-3/(x+2)$ excluye $3$ y da una única entrada para cada otra altura. La única entrada que daría $2$ es $1$, prohibida. Así, $\operatorname{Im}(f)=\mathbb R\setminus\{2,3\}$.

**Por tu cuenta.** Estudiá $g(x)=(x^2-9)/(x^2-x-6)$. Construí un boceto y acompañalo con dominio, ceros, signos, imagen y comportamiento junto a las exclusiones y lejos del origen.

<details>
<summary>Ver corrección y criterios</summary>

$g(x)=1+1/(x+2)$ para $x\notin\{-2,3\}$. $Z(g)=\{-3\}$, $g>0$ en $(-\infty,-3)\cup(-2,3)\cup(3,\infty)$ y $g<0$ en $(-3,-2)$. Junto a $-2$ baja sin cota desde la izquierda y sube desde la derecha. La horizontal es $y=1$ y falta el punto $(3,6/5)$. El valor $1$ es imposible y $6/5$ solo tendría preimagen en 3, por lo que $\operatorname{Im}(g)=\mathbb R\setminus\{1,6/5\}$. Comprobá que tu boceto conserve ambas exclusiones y que hayas estudiado las preimágenes de las alturas faltantes.

</details>

## Reconstruir es proponer y justificar, no adivinar

Buscamos una función con asíntotas $x=2$ e $y=1$, un agujero en $x=3$ y valor $f(0)=0$. Elegimos primero la familia $1+C/(x-2)$: si $C\ne0$, respeta ambas asíntotas. $f(0)=0$ da $0=1-C/2$, por lo que $C=2$. Su fórmula reducida es $x/(x-2)$. Para excluir $3$ sin cambiar los demás valores, escribimos

$$ f(x)=\frac{x(x-3)}{(x-2)(x-3)},\qquad x\ne2,3. $$

Al acercarnos a $3$ la altura tiende a $3$, pero no hay valor en $3$. El coeficiente es único **dentro de la familia elegida**. Fuera de ella, podés construir otra función en el mismo dominio. Una idea: sumar una corrección que valga $0$ en $0$, se acerque a $0$ en ambos extremos, tenga altura cercana finita en $3$ y no cancele el polo en $2$. Por ejemplo, $f(x)+x/(x-2)^2$ cumple: cerca de $2$ domina el término de orden $2$ en el denominador, y cerca de $3$ la altura tiende a $6$. La exclusión en $3$ sigue siendo removible, aunque su altura cambió. Los datos no fijaban ni esa altura ni el orden del polo.

**Completá la decisión.** Buscás asíntotas $x=1$ e $y=-1$, una exclusión removible en $x=4$ y valor $2$ en $x=0$. Ya elegiste $-1+C/(x-1)$. Determiná $C$ y justificá cómo incorporar la exclusión sin mover las asíntotas.

<details>
<summary>Ver razonamiento</summary>

$-1-C=2$ implica $C=-3$. Una fórmula es $\frac{(-x-2)(x-4)}{(x-1)(x-4)}$. Para $x\ne1,4$ coincide con $-1-3/(x-1)$; el polo en $1$ no se cancela y la diferencia con $-1$ se aproxima a $0$. En $4$ falta el valor $-2$ que tendría la fórmula reducida.

</details>

**Probá por tu cuenta.** El gráfico de un cociente tiene asíntotas $x=-2$ e $y=3$, no tiene valor en $x=1$ aunque cerca de ahí la altura no diverge, y pasa por $(0,5)$. Mostrá que los datos son compatibles. ¿Garantizan que solo exista una función posible?

<details>
<summary>Ver razonamiento</summary>

$3+4/(x+2)$ tiene las asíntotas y da $5$ en $0$. Una expresión que quita la entrada $1$ es $\frac{(3x+10)(x-1)}{(x+2)(x-1)}$. La altura cerca de $1$ tiende a $13/3$. No es única: sumar $x/(x+2)^2$ en el mismo dominio conserva los datos, y cambia los valores para entradas no nulas.

</details>
