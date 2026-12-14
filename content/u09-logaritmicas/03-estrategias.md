# 3. Antes de operar, ¿qué se repite?

**Objetivos U09.05 y U09.06.** Recuperá factorización, ecuaciones cuadráticas, eliminación en sistemas y las condiciones de cada logaritmo.

## Dos candidatas, una sola respuesta

$$ \log_2(x-3)+\log_2(x-1)=3. $$

Hay dos entradas distintas y una misma base. Antes de combinarlas marcá en la recta las condiciones $x>3$ y $x>1$: la zona común es $x>3$. **Dentro de esa zona**, podemos recorrer en ambos sentidos

$$ \log_2((x-3)(x-1))=3\ \Longleftrightarrow\ (x-3)(x-1)=8. $$

Al expandir y pasar el $8$ queda $x^2-4x-5=(x-5)(x+1)=0$. El polinomio admite $5$ y $-1$. Solo $5$ sirve: en la original $\log_2 2+\log_2 4=1+2=3$. En $-1$ los factores $-4$ y $-2$ también dan producto $8$, pero no hay dos logaritmos reales para sumar. La condensación no falló: la ecuación polinómica, aislada de sus condiciones, acepta más entradas.

**Completá la decisión.** Para $\log_3(x-2)+\log_3(x+2)=2$, alguien ya obtuvo $x^2=13$. ¿Qué parte de esa cuenta queda por justificar y qué respuesta se conserva?

<details>
<summary>Revisá tu argumento</summary>

La combinación es reversible sobre $x>2$. Allí el producto debe ser $3^2=9$ y $(x-2)(x+2)=x^2-4$, por lo que la cuenta es válida. De las dos raíces solo $\sqrt{13}>2$ sirve; ambos factores son positivos y su producto es $9$.

</details>

## Cuando la estructura pide otra herramienta

Si $5^{2x+1}=13$, no hay dos logaritmos para combinar. Las dos cantidades son positivas; aplicarles la misma función inyectiva $\ln$ conserva la igualdad en ambos sentidos. Así $(2x+1)\ln5=\ln13$ y $x=(\ln13/\ln5-1)/2$. La base $5$ elevada a $2x+1$ vuelve a dar $13$. Si el segundo miembro hubiera sido $-13$, podíamos descartar la igualdad por el signo, sin aplicar logaritmos.

En $(\ln x)^2-\ln x=2$ se repite **el mismo número**. Con $u=\ln x$ queda $(u-2)(u+1)=0$. Tanto $2$ como $-1$ son exponentes posibles, de modo que $x=e^2$ o $x=e^{-1}$. En cambio, en $4^x-2^x=2$ la misma cuadrática se obtiene con $u=2^x$. Ahora $u>0$ y solo sobrevive $u=2$, así que $x=1$. No descartamos raíces por ser negativas: las descartamos cuando quedan fuera de la imagen de lo que nombramos con $u$.

**Sin método indicado.** Para cada registro decidí si hay una, varias o ninguna lectura real de $t$. Justificá por qué tu primer paso sirve y comprobá la vuelta.

1. $3^{2t}-2\cdot3^t=3$.
2. $\log_5(t+4)=1+\log_5(t-4)$.
3. $2^{t-1}=3^{t+1}$.
4. $(\log_2 t)^2=4$.

<details>
<summary>Compará las decisiones, no solo la cantidad de soluciones</summary>

1. $u=3^t>0$ da $(u-3)(u+1)=0$: solo $u=3$, luego $t=1$ y $9-6=3$.
2. Se necesita $t>4$. Restar logaritmos da $(t+4)/(t-4)=5$, luego $t=6$. Las entradas $10$ y $2$ son positivas y su razón es $5$.
3. Los miembros son positivos: $(t-1)\ln2=(t+1)\ln3$. Por lo tanto $t=\ln6/\ln(2/3)$, pues $2/3\ne1$. Es negativo; esto no impide evaluar potencias. Al reconstruir $(2/3)^t=6$ y multiplicar por $3^t/2$ obtenemos la igualdad original.
4. Ambos signos son posibles para el exponente: $\log_2 t=2$ o $-2$. Las entradas $4$ y $1/4$ son positivas y sus exponentes al cuadrado dan $4$.

</details>

## Dos datos, dos incógnitas

Para $\log_2 x+\log_2 y=3$ y $\log_2 x-\log_2 y=1$, exigí $x,y>0$. Llamá $u=\log_2 x$, $v=\log_2 y$. En el plano de los exponentes hay dos rectas: $u+v=3$ y $u-v=1$. Al sumar, $2u=4$ y luego $v=1$. El punto $(2;1)$ de ese plano corresponde a $(4;2)$ en las variables originales. Es una solución única porque cada exponente determina una sola entrada. Otra ruta obtiene $xy=8$ y $x/y=2$; al llegar a $y^2=4$ hay que volver al cuadrante positivo.

**Probá con otra estructura.** Dos valores reales cumplen $\log_2 x+\log_2 y=2$ y $x+y=5$. ¿Hay una sola pareja ordenada? ¿Qué cambia si el segundo dato fuera $x+y=4$?

<details>
<summary>Compará tus respuestas</summary>

En el cuadrante positivo, la primera condición equivale a $xy=4$. La segunda es una recta en las variables originales, no en sus logaritmos. Con $y=5-x$ resulta $x^2-5x+4=0$ y las parejas $(1;4)$ y $(4;1)$. En ambas, la suma de exponentes es $0+2=2$. Con suma $4$ queda $(x-2)^2=0$: una sola pareja $(2;2)$, que también verifica. La hipérbola y la recta pueden tocarse sin cruzarse.

</details>
