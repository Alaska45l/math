# 3. Resolver ecuaciones y decidir qué transformaciones sirven

**Objetivos U09.05 y U09.06.** Elegir una transformación equivalente en su dominio, comprobar las candidatas e interpretar un cambio de variable en ecuaciones o sistemas.

## Dos candidatas, una sola respuesta

Un compañero suma $\log_2(x-1)$ y $\log_2 x$ y luego sustituye ambos por $\log_2((x-1)x)$. Con $x=-1$ el producto vale $2$. ¿Las expresiones de partida también tienen una lectura real allí?

**Recuperación.** Escribí por separado cuándo existe cada término de la suma. Dibujá las dos condiciones en una recta y marcá la zona común. El signo del producto por sí solo admite dos factores negativos. [Las leyes de la sección anterior](02-leyes.md#cómo-se-combinan-dos-factores-de-ampliación) se aplican a dos argumentos positivos.

<details>
<summary>Comprobá la zona común</summary>

El primer argumento exige $x>1$ y el segundo $x>0$: se necesitan ambos, de modo que $x>1$. En $x=-1$ ninguno de los dos logaritmos de la suma existe.

</details>

<!-- Práctica graduada -->

<!-- Nivel 1: Completo -->

Resolvemos $\log_2(x-1)+\log_2 x=1$. En el dominio $x>1$ podemos condensar y deshacer el logaritmo en ambos sentidos:

$$ \log_2((x-1)x)=1\ \Longleftrightarrow\ (x-1)x=2. $$

La cuadrática queda $x^2-x-2=(x-2)(x+1)=0$. Admite $2$ y $-1$. Solo $2$ cumple $x>1$ y en la ecuación original da $\log_2 1+\log_2 2=1$. El producto aislado acepta más entradas que la ecuación inicial.

<!-- Nivel 2: Dominio dado -->

Resuelve $\log_3(x-2)+\log_3 x=1$ trabajando en $x>2$. A partir de esa condición, escribí una transformación equivalente y decidí cuál de las candidatas devuelve la igualdad original.

<details>
<summary>Compará la transformación y el filtro</summary>

En $x>2$, la suma se condensa y $(x-2)x=3$. La factorización $(x-3)(x+1)=0$ da $3$ y $-1$. Solo $3>2$: al volver a los argumentos originales aparece $\log_3 1+\log_3 3=1$.

</details>

<!-- Nivel 3: Sin pasos dados -->

Resuelve $\log_2(x-3)+\log_2(x-1)=3$. Escribí el dominio, justificá el paso decisivo y comprobá qué candidatas son admisibles.

<details>
<summary>Solución y criterios para revisar el procedimiento</summary>

El dominio es $x>3$. Allí, la suma se condensa y $(x-3)(x-1)=8$. La cuadrática queda $(x-5)(x+1)=0$. Solo $5>3$, y $\log_2 2+\log_2 4=3$. El producto da $8$ también en $-1$, pero ambos argumentos originales son negativos. Revisá que hayas conservado cada condición antes de operar y explicado por qué una candidata falla.

</details>

<!-- Fin de la práctica graduada -->

## Cuando la estructura pide otra herramienta

Si $5^{2x+1}=13$, ambos miembros son positivos y aplicar $\ln$ conserva la igualdad porque es inyectivo. Así $(2x+1)\ln5=\ln13$ y $x=(\ln13/\ln5-1)/2$. Sustituir devuelve $5^{\ln13/\ln5}=13$ por cambio de base. Si el segundo miembro fuera $-13$, la desigualdad de signos bastaría para descartar una solución.

En $(\ln x)^2-\ln x=2$ se repite el mismo número. Con $u=\ln x$ queda $(u-2)(u+1)=0$. Tanto $2$ como $-1$ son exponentes posibles: $x=e^2$ o $x=e^{-1}$. En $4^x-2^x=2$ aparece la misma cuadrática con $u=2^x$. Ahora $u>0$ y solo sobrevive $u=2$, de modo que $x=1$. La imagen de la expresión que reemplazaste determina qué valores de $u$ tienen vuelta.

### Dos datos, dos incógnitas

Para $\log_2 x+\log_2 y=3$ y $\log_2 x-\log_2 y=1$, exigí $x,y>0$. Nombrá $u=\log_2 x$ y $v=\log_2 y$. Las dos ecuaciones se vuelven rectas, $u+v=3$ y $u-v=1$. Al sumar, $u=2$ y luego $v=1$. El punto $(2;1)$ de ese plano de exponentes corresponde a $(4;2)$ en las variables originales. Comprobá las dos ecuaciones y observá que cada exponente determina una sola entrada.

**Probá con otra estructura.** Dos valores reales cumplen $\log_2 x+\log_2 y=2$ y $x+y=5$. ¿Hay una sola pareja ordenada? ¿Qué cambia si el segundo dato fuera $x+y=4$?

<details>
<summary>Compará tus respuestas</summary>

En el cuadrante positivo, la primera condición equivale a $xy=4$. La segunda es una recta en las variables originales. Con $y=5-x$ resulta $x^2-5x+4=0$ y las parejas $(1;4)$ y $(4;1)$. En ambas, la suma de exponentes es $0+2=2$. Con suma $4$ queda $(x-2)^2=0$: una sola pareja $(2;2)$, que también verifica. La hipérbola y la recta pueden tocarse en un solo punto.

</details>

<!-- Fórmula anotada -->

En la balanza, elegí una familia y anticipá qué restricción conservarías en el siguiente paso. Avanzá después para comparar tu predicción y fijate qué cambiaría al aceptar una raíz extraña en la familia de ecuaciones logarítmicas.

<!-- Balanza -->

### Nivel 4 · Elegir y justificar sin esquema

Para cada ecuación escribí las condiciones, explicá por qué tu primer paso es equivalente bajo esas condiciones y comprobá la vuelta.

1. $3^{2t}-2\cdot3^t=3$.
2. $\log_5(t+4)=1+\log_5(t-4)$.
3. $2^{t-1}=3^{t+1}$.
4. $(\log_2 t)^2=4$.

<details>
<summary>Soluciones y criterios de autocorrección</summary>

1. $u=3^t>0$ da $(u-3)(u+1)=0$. Solo $u=3$ permite volver: $t=1$ y $9-6=3$.
2. Se necesita $t>4$. Restar y condensar da $(t+4)/(t-4)=5$, luego $t=6$. Los argumentos son $10$ y $2$, cuya razón es $5$.
3. Los miembros son positivos: $(t-1)\ln2=(t+1)\ln3$. Como $2/3\ne1$, $t=\ln6/\ln(2/3)$. Al reconstruir $(2/3)^t=6$ y multiplicar por $3^t/2$ vuelve la igualdad original.
4. Para $t>0$ ambos signos del exponente son posibles: $\log_2 t=2$ o $-2$. Las entradas $4$ y $1/4$ son positivas y ambos exponentes al cuadrado dan $4$.

Al comparar, buscá tres cosas en tu respuesta: explicitaste la condición original o la imagen de una sustitución, explicaste qué parte de la ecuación hace útil tu estrategia y verificaste todas las candidatas en la ecuación original. Un mismo paso puede servir para varias estructuras si preserva esas condiciones.

</details>

Al despejar obtuviste una entrada de la exponencial. Si la misma operación devuelve una única entrada para cada lectura admisible, podés definir una función inversa completa.
