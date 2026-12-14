# 6. ¿Qué cambia cuando cambia la escala?

**Objetivos U09.11 y U09.12.** Recuperá la diferencia entre agregar una cantidad y multiplicar por un factor. Una igualdad entre números puede ser correcta y aun así representar mal la medición.

## Elegir antes de despejar

Un detector registra una señal de $80$, $40$ y $20$ milivoltios a los $0$, $3$ y $6$ minutos. En intervalos iguales, las diferencias son $-40$ y $-20$ milivoltios: no hay pérdida constante. En cambio, ambos cocientes son $1/2$. Entre una recta y una exponencial sin desplazamiento, la segunda explica los tres registros. Eso no demuestra una ley física única: hay otras curvas que pasan por esos puntos. Adoptamos como hipótesis que en **cualquier** tramo de tres minutos se conserva el mismo factor y que la variación sigue un modelo exponencial continuo.

Si $t$ es el tiempo en minutos, transcurrieron $t/3$ intervalos de tres minutos. La señal, expresada en milivoltios, es

$$ V(t)=80(1/2)^{t/3},\qquad t\ge0. $$

¿En qué instante alcanza $12$ milivoltios? Aislamos el factor: $(1/2)^{t/3}=12/80$. Es un cociente de valores medidos en la **misma unidad**. El resultado es

$$ t=3\frac{\ln(12/80)}{\ln(1/2)}\approx8{,}21\ \text{minutos}. $$

Ambos logaritmos son negativos y el cociente es positivo. A los seis minutos había $20$ milivoltios y a los nueve habrá $10$: la estimación cae donde corresponde. Si solo se registra al final de cada minuto entero, el primer registro por debajo de $12$ será el del minuto $9$, no el del $8$. Una predicción continua y el primer instante observable no son lo mismo.

**Completá el contraste.** Para el mismo modelo, ¿cuándo habrá $100$ milivoltios? ¿Y $0$? Explicá la diferencia entre los dos obstáculos.

<details>
<summary>Contrastá modelo y ventana de observación</summary>

Para $100$, la ecuación exponencial da $3\ln(100/80)/\ln(1/2)<0$: hay un instante matemático, pero no en la ventana $t\ge0$. El valor $0$ no se alcanza para ningún tiempo real finito. No existe el exponente que lo produzca.

</details>

**Armá tu argumento.** Cada cuatro horas se mide un depósito transparente. A las horas $0$, $4$ y $8$ se leen $12$, $18$ y $27$ gramos de una sustancia. Un equipo dice que cada hora se agrega la misma masa; otro propone crecimiento proporcional con una tasa constante y sin aporte externo. ¿Qué explicación sostienen mejor los datos? Si ese comportamiento continúa, ¿cuál sería el primer control de cuatro en cuatro horas que registre **más de** $60$ gramos? Proponé una medición que te haría revisar la hipótesis.

<details>
<summary>Verificá si la respuesta corresponde a un control real</summary>

Los aumentos de $6$ y $9$ gramos contradicen una recta exacta; los cocientes de $3/2$ coinciden. Para el control número $n$, contando desde cero, el segundo modelo predice $12(3/2)^n$ gramos. Queremos $(3/2)^n>5$, es decir, $n>\ln5/\ln(3/2)\approx3{,}97$. El cuarto control posterior al inicio, a las $16$ horas, da $60{,}75$ gramos; a las $12$ horas solo había $40{,}5$. Si se midieran, por ejemplo, $36$ gramos a las $12$ horas con error despreciable, el factor constante no explicaría esa lectura. Tres datos no certifican que la tendencia vaya a continuar.

</details>

## Una diferencia puede representar una razón

En un modelo simplificado de magnitud local tipo Richter, usamos $M=\log_{10}(A/A_0)$ para amplitud ajustada $A>0$ y referencia positiva $A_0$, expresadas en la misma unidad. Al multiplicar $A$ por $10$, $M$ aumenta en una unidad. No confundas esa escala de amplitudes ajustadas con una medición de energía.

Si dos observaciones tienen la misma referencia, restar da

$$ M_2-M_1=\log_{10}\frac{A_2/A_0}{A_1/A_0}=\log_{10}\frac{A_2}{A_1}. $$

Para una diferencia de $1{,}5$ el factor es $10^{1{,}5}\approx31{,}6$. En la otra dirección, un factor $50$ produce una diferencia entre $1$ y $2$, pues $10<50<100$. Podés anticiparlo sin calculadora. Si se invierte el orden de las lecturas, la razón se hace recíproca y la diferencia cambia de signo.

**¿Qué dato importa?** Dos instrumentos usan la misma regla decimal. El primero marca $3$ respecto de una referencia de $2$ micrómetros y el segundo marca $4$ respecto de una referencia de $100$ nanómetros. Un técnico concluye que la segunda amplitud es diez veces la primera. ¿Cómo lo verificarías? ¿Cambiaría tu comparación si se informaran ambas amplitudes en metros?

<details>
<summary>Revisá la comparación física</summary>

Cada amplitud se recupera multiplicando su propia referencia por diez elevado a la lectura. La primera es $2\cdot10^3=2000$ micrómetros; la segunda, $100\cdot10^4=1\,000\,000$ nanómetros, o $1000$ micrómetros. La segunda es la mitad de la primera. Con referencias distintas la resta compara **razones normalizadas** y no amplitudes directas. Pasar las dos amplitudes a metros multiplica ambas por el mismo factor y deja invariante el cociente.

</details>

**Invertí el diseño.** Un registrador debe marcar $0$ para $5$ milivoltios y $1$ para $20$ milivoltios. Se pretende que duplicar cualquier señal positiva incremente la lectura siempre en la misma cantidad. Proponé una regla, predecí qué marcará para $10$ milivoltios y qué señal corresponde a $-1$. Justificá si los dos puntos de calibración solos habrían bastado para elegir la regla.

<details>
<summary>Contrastá tu diseño con otra calibración</summary>

Si $V$ es el valor numérico medido en milivoltios, sirve $L(V)=\log_4(V/5)$. El cociente es adimensional. Dos duplicaciones llevan de $5$ a $20$, así que cada duplicación agrega $1/2$: $L(2V)-L(V)=\log_4 2$. Para $10$ la lectura es $1/2$; para leer $-1$ se necesita $V=5/4$. La recta $L(V)=(V-5)/15$ también pasa por ambos puntos, pero el incremento al duplicar es $V/15$, no una constante. La propiedad adicional descarta esa recta; no afirmamos que determine una única función entre todas las imaginables.

</details>
