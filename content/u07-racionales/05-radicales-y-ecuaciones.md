# 5. Raíces reales: invertir sin perder el signo

**Objetivos: U07.10–U07.12.**

Un despeje produjo dos candidatos para una ecuación con raíz. ¿Cómo puede pasar que uno tenga el cuadrado correcto y aun así falle? Escribí las soluciones de $u^2=9$ y comparalas con $\sqrt9$.

<details>
<summary>Comprobá tu respuesta</summary>

La primera tiene dos soluciones y la raíz principal devuelve solo la salida no negativa.

</details>

## ¿Por qué la raíz cuadrada no da dos valores?

Si elevamos al cuadrado, $2$ y $-2$ terminan en $4$, de modo que la función $t\mapsto t^2$ sobre todo $\mathbb R$ no tiene inversa. En cambio, para $0\le u<v$ se cumple $v^2-u^2=(v-u)(v+u)>0$: el cuadrado es estrictamente creciente en $[0,\infty)$. Como es continuo, comienza en $0$ y crece sin cota, su imagen en esa rama es $[0,\infty)$. Ahí sí existe una inversa, y es la raíz principal $\sqrt{\phantom{x}}$. La ecuación $t^2=4$ tiene dos soluciones, pero el símbolo $\sqrt4$ designa solo $2$. Por esta misma razón, $\sqrt{t^2}=|t|$, no siempre $t$.

Para cualquier entero par positivo, la potencia también es estrictamente creciente en la rama no negativa: si $0\le u<v$, multiplicar conserva el orden entre las potencias. Para un entero impar positivo, la potencia es estrictamente creciente incluso entre negativos (podés comparar magnitudes y luego cambiar el signo), y recorre todo $\mathbb R$. Su raíz real no necesita restringir el signo de entrada ni el de salida.

**Decidí sin pistas.** Dos estudiantes simplifican $\sqrt{(x-2)^2}$ como $x-2$ y $\sqrt[3]{(x-2)^3}$ también como $x-2$. ¿En qué entradas es válida cada igualdad? Explicá cómo darías una fórmula para la primera sin usar radicales, que funcione en todos los reales.

<details>
<summary>Ver razonamiento</summary>

La raíz cuadrada devuelve la magnitud no negativa: vale $x-2$ solo cuando $x\ge2$, y vale $2-x$ cuando $x<2$. Una fórmula en todo el dominio es $|x-2|$. La raíz cúbica es la inversa de la potencia cúbica en todos los reales, así que la segunda igualdad vale siempre.

</details>

## El dominio se obtiene siguiendo todas las operaciones

Para que $\sqrt{g(x)}$ exista en los reales, $g(x)$ primero debe existir y luego debe ser no negativo. Por ejemplo, para $\sqrt{(x-1)/(x+2)}$ se necesita $x\ne-2$ **y** que el cociente sea no negativo. Los cortes son $-2$ y $1$: el cociente es positivo a la izquierda de $-2$ y a la derecha de $1$, y negativo entre ambos. El dominio es $(-\infty,-2)\cup[1,\infty)$.

Ahora compará $\sqrt{x}$, $1/\sqrt{x}$ y $1/(1+\sqrt{x})$. La primera acepta $0$; la segunda no, porque el denominador entero se anula allí. La tercera sí lo acepta, porque el denominador total es siempre al menos $1$ donde la raíz existe. La regla no es «si hay una raíz en el denominador, su argumento debe ser positivo», sino **exigí que exista cada operación y que el denominador entero no sea cero**. Si la raíz par es por sí sola el denominador o es un factor del denominador, entonces sí debe ser estrictamente positiva.

**Decidí sin pistas.** Encontrá y compará los dominios de estas tres expresiones. Justificá en cada una si puede quedar prohibido un valor donde el radicando existe:

$$ \frac1{\sqrt{(x-1)/(x+2)}},\qquad
\frac1{\sqrt[3]{(x-1)/(x+2)}},\qquad
\frac1{1+\sqrt[3]{(x-1)/(x+2)}}. $$

<details>
<summary>Ver razonamiento</summary>

En las tres, $x=-2$ está prohibido porque no existe el radicando. En la primera, el cociente debe ser estrictamente positivo: el dominio es $(-\infty,-2)\cup(1,\infty)$. En la segunda, la raíz existe incluso para radicandos negativos, pero no puede ser cero en el denominador: el dominio es $\mathbb R\setminus\{-2,1\}$. En la tercera, prohibimos la raíz igual a $-1$, no igual a $0$. Resolver $(x-1)/(x+2)=-1$ con $x\ne-2$ da $x=-1/2$. El dominio es $\mathbb R\setminus\{-2,-1/2\}$; en $x=1$ el denominador es $1$.

</details>

## Elevar al cuadrado: ¿ida o ida y vuelta?

Si $\sqrt{A}=B$ en los reales, necesariamente $B\ge0$ y $A=B^2$. La vuelta también vale donde $A$ y $B$ están definidos, porque $\sqrt{B^2}=|B|=B$ para $B\ge0$. Si omitimos ese signo, el cuadrado da apenas una condición necesaria. Podemos imponerlo desde el comienzo o comprobar cada candidato en la expresión original. Con varias raíces, volver a aislar un radical no elimina la necesidad de vigilar signos y probar los candidatos.

**Modelo.** Para $\sqrt{x+1}=x-1$, se necesita $x\ge1$ por el miembro derecho (que además garantiza $x+1\ge0$). En ese rango, cuadrar es reversible y da $x+1=(x-1)^2$, o $x(x-3)=0$. Se conserva solo $3$; en $0$ los cuadrados coinciden, pero $1\ne-1$.

**Completá la decisión.** Para $\sqrt{2x+3}=x$ ya obtuviste al cuadrar los candidatos $3$ y $-1$. No vuelvas a resolver la cuadrática: explicá cuál vive en el problema original y qué condición perdió el despeje.

<details>
<summary>Ver razonamiento</summary>

En el original, el miembro derecho representa la salida de una raíz principal, así que tiene que ser no negativo. $3$ funciona porque $\sqrt9=3$; $-1$ falla porque $\sqrt1=1$, no $-1$.

</details>

**Probá por tu cuenta.** Hallá todas las entradas de $\sqrt{x+4}=2-x$. Mostrá cómo sabés que no dejaste ninguna afuera ni incorporaste una inválida.

<details>
<summary>Ver razonamiento</summary>

Es necesario $x\ge-4$ y $x\le2$. En ese intervalo el cuadrado es reversible: $x+4=(2-x)^2$ implica $x(x-5)=0$. Solo $0$ cumple las restricciones, y $\sqrt4=2$. La solución es $\{0\}$.

</details>

## Dos radicales, dos decisiones de signo

**Modelo completo.** Resolvé $\sqrt{x+1}+\sqrt{x-2}=3$.

1. Las dos raíces existen si $x\ge2$. Aislá $\sqrt{x+1}=3-\sqrt{x-2}$. El lado derecho debe ser no negativo, así que también $\sqrt{x-2}\le3$, es decir $x\le11$.
2. En $[2,11]$ los dos lados son no negativos. Elevar al cuadrado es reversible y da $x+1=x+7-6\sqrt{x-2}$. Conservá el doble producto al desarrollar el cuadrado de una diferencia.
3. Al reordenar queda $\sqrt{x-2}=1$. Volver a cuadrar es reversible porque ambos lados son no negativos. Resulta $x=3$, que pertenece al intervalo guardado. En el original $\sqrt4+\sqrt1=3$. Es la única solución.

**Por tu cuenta.** Resolvé $\sqrt{x+8}+\sqrt{x-1}=5$. Escribí cuándo cada cuadrado es reversible y verificá las candidatas en el original.

<details>
<summary>Ver corrección y criterios</summary>

Primero $x\ge1$. Al aislar la primera raíz, $5-\sqrt{x-1}\ge0$ exige $x\le26$. En el intervalo permitido, al cuadrar queda $x+8=x+24-10\sqrt{x-1}$, es decir $\sqrt{x-1}=8/5$. Cuadrar da $x=89/25$. En el original las raíces valen $17/5$ y $8/5$. Verificá que tu procedimiento conserve el intervalo, el término cruzado y la prueba final.

</details>

**Ampliación: comparaciones con radicales.** En $\sqrt A\ge B$, una vez que ambas expresiones existen y $A\ge0$, si $B\le0$ la comparación se cumple directamente. Si $B>0$ se puede comparar $A$ con $B^2$ porque el cuadrado conserva el orden entre no negativos. Para $\sqrt x\ge3-x$, el tramo $x\ge3$ ya satisface la desigualdad; en $0\le x<3$, usar $x\ge(3-x)^2$ produce $x^2-7x+9\le0$. Su raíz inferior es $(7-\sqrt{13})/2$ y la superior excede $3$. Al reunir tramos queda $\left[(7-\sqrt{13})/2,\infty\right)$. No es el mismo problema si la desigualdad es estricta o si cambia de sentido: primero volvé a razonar qué permite el signo.

**Predicción en el widget de ecuaciones.** Antes de comprobar un candidato, escribí si podría igualar a una raíz principal aun antes de hacer la cuenta. Diferenciá «está en el dominio de la raíz» de «es una solución de la igualdad original».
