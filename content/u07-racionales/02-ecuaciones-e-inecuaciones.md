# 2. Resolver sin ampliar el conjunto de soluciones

**Objetivos: U07.05–U07.06.**

Al eliminar denominadores obtenés una ecuación más simple. ¿Cómo decidís si sus soluciones responden al problema inicial? Compará $2<3$ antes y después de multiplicar por $-1$.

<details>
<summary>Comprobá tu respuesta</summary>

Resulta $-2>-3$: el signo del factor importará al resolver una desigualdad.

</details>

## Ecuaciones: cada paso vive en un dominio

Una ecuación de fracciones no pregunta si una ecuación que obtuvimos después tiene solución; pregunta **en qué entradas definidas** se igualan sus miembros. Por ejemplo, $\frac{x^2-1}{x-1}=2$ solo se plantea para $x\ne1$. En ese dominio, multiplicar por $x-1$ es reversible:

$$ \frac{x^2-1}{x-1}=2
\iff x^2-1=2(x-1)
\iff (x-1)^2=0 \qquad (x\ne1). $$

El único candidato del polinomio es $1$ y no pertenece al dominio. No hay soluciones. Si al limpiar denominadores obtuvieras una identidad, todas las entradas del dominio resolverían la ecuación; si obtuvieras una contradicción, no resolvería ninguna. Por ejemplo, $\frac{x^2-1}{x-1}=x+1$ vale para todo real salvo $1$, no para «todo real».

**Completá la decisión.** Para $\frac{x^2-9}{x-3}=6$ alguien llega a $(x-3)^2=0$. ¿Qué debe escribir debajo de su despeje y por qué?

<details>
<summary>Ver razonamiento</summary>

Debe escribir que el conjunto solución es vacío. Multiplicó por $x-3$ en el dominio donde el paso es reversible, de modo que el candidato $3$ no se admite.

</details>

**Probá por tu cuenta.** ¿Qué reales satisfacen $\frac{x^2-4}{x-2}=5$? Si dos métodos producen listas diferentes de candidatos, justificá si dan o no el mismo conjunto solución.

<details>
<summary>Ver razonamiento</summary>

Para $x\ne2$ el cociente es $x+2$ y $x+2=5$ da $x=3$. También se puede multiplicar la ecuación por $x-2$ en el dominio y despejar $(x-2)(x-3)=0$. La segunda lista preliminar contiene $2$, que queda fuera en cuanto se aplica la restricción del dominio. El conjunto solución es $\{3\}$ por las dos vías.

</details>

## Inecuaciones: primero averiguá el signo

Multiplicar una desigualdad por $x-3$ sin saber de qué lado de $3$ está $x$ no es reversible con un único sentido. Es más seguro pasar todo a un miembro, escribir un solo cociente y estudiar su signo. Un factor $(x-a)^m$ cambia de signo al cruzar $a$ si $m$ es impar y mantiene su signo si $m$ es par; el recíproco se comporta igual para el signo. Entre cortes, ningún factor cambia de signo. Para una desigualdad no estricta, incluí solo los ceros admitidos; un valor que anula el denominador original nunca se incluye, se cancele o no su factor. En la próxima sección distinguiremos si esa exclusión aparece en la gráfica como un agujero (altura cercana finita) o un polo (alturas cercanas de magnitud ilimitada).

**Modelo.** Para resolver

$$ \frac{(x-1)(x+2)^2}{(x-1)(x-3)}\le0, $$

marcamos tres cortes: $-2$ (cero admisible), $1$ (excluido aunque se cancele) y $3$ (excluido y con factor en el denominador reducido). Para $x\ne-2,1,3$, el numerador reducido es estrictamente positivo. El signo por intervalos es:

| Intervalo | Signo | Decisión |
|---|---|---|
| $(-\infty,-2)$ | $-$ | Se incluye. |
| $(-2,1)$ | $-$ | Se incluye. |
| $(1,3)$ | $-$ | Se incluye. |
| $(3,\infty)$ | $+$ | No se incluye. |

El signo no cambia al cruzar $-2$ por su multiplicidad par, y el valor ahí es $0$. El $1$ separa intervalos aunque no altere el signo. El $3$ lo invierte, pero no se evalúa. Solución: $(-\infty,1)\cup(1,3)$.

**Completá la decisión.** Para $\frac{x^3+6x^2-32}{x^2-7x+10}\ge0$, ya sabés que $x=2$ es una raíz común. Completá ambas factorizaciones y justificá qué extremos o puntos aislados quedan.

<details>
<summary>Ver razonamiento</summary>

Al dividir por $x-2$, obtenés $(x+4)^2$ arriba y $x-5$ abajo. El signo es positivo a la derecha de $5$ y negativo a su izquierda salvo en el cero y las exclusiones. Queda $\{-4\}\cup(5,\infty)$. El cero $-4$ se incluye aunque ningún intervalo a su alrededor satisfaga la desigualdad. $2$ y $5$ quedan excluidos.

</details>

**Probá por tu cuenta.** Un umbral se activa cuando el valor de la expresión $\frac{x^3-6x^2+4x+11}{-x^2+x+2}$ es al menos $1$. Determiná **todas** las entradas que lo activan. ¿Es posible que una entrada active el umbral aunque ninguna entrada inmediatamente a sus lados lo active? Justificá.

<details>
<summary>Ver razonamiento</summary>

Restar $1$ deja un numerador $x^3-5x^2+3x+9=(x+1)(x-3)^2$ y un denominador $-x^2+x+2=(x+1)(2-x)$. Cancelar es reversible para $x\ne-1,2$. El signo de $(x-3)^2/(2-x)$ es positivo en $(-\infty,-1)$ y $(-1,2)$, y negativo en $(2,3)$ y $(3,\infty)$. En $3$ el numerador se anula y el denominador no: se activa exactamente en $(-\infty,-1)\cup(-1,2)\cup\{3\}$. El punto aislado $3$ cumple porque el umbral incluye la igualdad y el factor de multiplicidad par no invierte el signo; $-1$ y $2$ no son entradas aceptables.

</details>
