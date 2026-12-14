# 6. Elegir un modelo antes de despejar

**Objetivos U09.11 y U09.12.** Comparar modelos con datos y supuestos, decidir si una meta es alcanzable y traducir diferencias de lectura a razones físicas.

## Elegir antes de despejar

Un detector registra $80$, $40$ y $20$ milivoltios a los $0$, $3$ y $6$ minutos. ¿Para predecir el minuto $9$ conviene restar una cantidad fija o conservar la misma fracción?

**Recuperación.** Calculá las dos diferencias y los dos cocientes entre mediciones consecutivas. Anotá qué números poseen unidades y qué hipótesis representa cada comparación.

<details>
<summary>Comprobá las dos comparaciones</summary>

Las diferencias son $-40$ y $-20$ milivoltios. Ambos cocientes son $1/2$ y carecen de unidades porque comparamos medidas de la misma magnitud. Una recta requeriría diferencias iguales en intervalos iguales. Una exponencial sin desplazamiento conservaría la fracción.

</details>

Los registros sugieren que el factor es $1/2$ cada tres minutos. Para predecir entre registros, adoptamos una interpolación exponencial: en cualquier intervalo de la misma duración, incluso si es una fracción de tres minutos, el factor es el mismo. Si $t$ se mide en minutos, transcurrieron $t/3$ de esos intervalos. Podemos escribir el valor en milivoltios como $V(t)=80(1/2)^{t/3}$ para $t\ge0$. Para llegar a $12$ milivoltios, $(1/2)^{t/3}=12/80$ y obtenemos

$$ t=3\frac{\ln(12/80)}{\ln(1/2)}\approx8{,}21\ \text{minutos}. $$

A los $6$ minutos la señal era de $20$ y a los $9$ será de $10$ milivoltios, así que el tiempo estimado cae donde corresponde. Si se registra solo al final de cada minuto entero, el primer registro por debajo de $12$ es el del minuto $9$.

**Contrastá dos metas.** ¿Cuándo habrá $100$ milivoltios? ¿Y cero? Intentá distinguir los dos obstáculos antes de calcular.

<details>
<summary>Revisá la ventana y la imagen</summary>

La ecuación para $100$ da un tiempo negativo, fuera de la ventana $t\ge0$. El cero queda fuera de la imagen de la exponencial, incluso si extendemos el tiempo a todos los reales.

</details>

### La misma exponencial en base natural

En [Exponenciales](../../exponenciales.html#sec-7) escribimos un cambio multiplicativo continuo como $V_0e^{kt}$. Reconstruí esa forma a partir del detector. Si el factor es $q>0$ cada $T$ unidades de tiempo, entonces $q=e^{\ln q}$ y

$$ q^{t/T}=e^{kt},\qquad k=\frac{\ln q}{T}. $$

Las dos expresiones describen el mismo modelo continuo. La base $q$ dice qué factor se observa en un intervalo $T$. En base $e$, $k$ mide cuántas unidades de exponente natural se acumulan por unidad de tiempo. Cada vuelta de duración $T$ multiplica la señal por $e^{kT}=q$. En el detector, $k=\ln(1/2)/3<0$ por minuto. Al tomar $\ln(V/V_0)$ queda $kt$, una recta que permite comprobar si los datos son compatibles con un $k$ constante. Así se conecta una fracción observada con una tasa continua, y se lee la tasa sin confundirla con el porcentaje perdido en un minuto.

### Cuando existe una capacidad

Un programa de talleres tiene $90$ plazas. Al abrir inscripciones hay $30$ confirmadas y al cabo de dos semanas hay $45$. Tres personas proponen mecanismos distintos. La primera supone un aumento fijo de inscripciones. La segunda supone que en intervalos iguales se multiplica por el mismo factor. La tercera supone que la ocupación se acerca a las $90$ plazas y que la proporción entre plazas vacantes y ocupadas se reduce siempre por el mismo factor.

Construí las dos primeras fórmulas. En el modelo lineal, se agregan $15$ plazas ocupadas por cada dos semanas, así que $P(t)=30+7{,}5t$. El exponencial conserva el factor $45/30=3/2$, de modo que $P(t)=30(3/2)^{t/2}$. Ambos pasan por los datos pero, si se prolongan, terminan excediendo las $90$ plazas. Estudiemos cómo el tercer supuesto incorpora ese límite desde el comienzo.

Llamemos $K=90$ a la capacidad y $P(t)$ a las plazas ocupadas. Al inicio hay dos vacantes por cada plaza ocupada, $(90-30)/30=2$. En la segunda medición hay una por cada ocupada, $(90-45)/45=1$. Adoptamos una interpolación exponencial para ese cociente: el factor depende solo de la duración del intervalo. Para dos semanas es $1/2$. Al resolver la ecuación del cociente para $P$, obtenemos

$$ \frac{90-P(t)}{P(t)}=2(1/2)^{t/2}
   \ \Longleftrightarrow\ P(t)=\frac{90}{1+2(1/2)^{t/2}}. $$

Este es un modelo continuo para la tendencia, aunque las inscripciones se cuenten en enteros. En general, lo escribimos como $P(t)=K/(1+Ae^{-kt})$ con $K,A,k>0$. $K$ da la capacidad. $A=(K-P(0))/P(0)$ es el cociente inicial, por lo que un $A$ mayor significa una ocupación inicial menor. $k$ indica qué tan rápido cae el cociente: cuanto mayor sea, más rápido se reduce para un mismo intervalo. En el ejemplo, $A=2$ y $k=\ln 2/2$ por semana. Para cualquier tiempo finito, el denominador es mayor que $1$. Cuando pasa mucho tiempo se acerca a $1$, y $P(t)$ se acerca a $K$ por debajo. Una capacidad conocida motiva la búsqueda de saturación; que este cociente decaiga exponencialmente es el supuesto específico que produce la forma logística.

| Semanas desde la apertura | Modelo lineal | Modelo exponencial | Modelo logístico |
| --- | ---: | ---: | ---: |
| 0 | 30 | 30 | 30 |
| 2 | 45 | 45 | 45 |
| 4 | 60 | 67,5 | 60 |
| 6 | 75 | 101,25 | 72 |

La coincidencia inicial no identifica la ley. Incluso la lectura de la semana $4$ dejaría empatados dos modelos si se registraran $60$ plazas. Elegí un control posterior y compará contra las predicciones. Por ejemplo, en la semana $6$ los tres predicen valores distintos y la predicción exponencial ya viola la capacidad.

**Una meta y un límite.** Para alcanzar $75$ plazas, estimá primero si el modelo logístico llega a esa altura y en qué intervalo. Como $75$ está entre la ocupación inicial y la capacidad, despejamos el cociente: $(90-75)/75=1/5$. Por lo tanto $2(1/2)^{t/2}=1/5$ y $t=2\log_2 10\approx6{,}64$ semanas, entre las semanas $6$ y $8$. Con meta $90$ necesitaríamos cociente cero, imposible a tiempo finito. Una meta superior a $90$ requeriría un cociente negativo, también imposible. Si la meta fuera menor que $30$, habría que distinguir entre estar ya por encima del objetivo y haberlo cruzado exactamente en el intervalo de observación.

**Construí y poné a prueba otro modelo.** Un depósito tiene capacidad de $120$ litros. Contiene $40$ al inicio y $60$ a las $3$ horas. Si el cociente vacante/ocupado conserva su factor cada tres horas, proponé una fórmula, decidí cuándo supera por primera vez los $90$ litros en controles de tres en tres horas y qué lectura te haría revisar el supuesto. Una persona afirma que al cabo de cierto tiempo el depósito tendrá exactamente $120$ litros. Escribí una respuesta para ella.

<details>
<summary>Solución y criterios de autocorrección</summary>

Los cocientes inicial y a las tres horas son $2$ y $1$. El volumen previsto es $120/[1+2(1/2)^{t/3}]$ litros. Para superar $90$ litros hace falta un cociente menor que $1/3$, es decir, $(1/2)^{t/3}<1/6$. Así $t>3\log_2 6\approx7{,}75$ horas y el primer control que supera la meta es el de las $9$ horas. Por ejemplo, si allí se midieran $84$ litros con error despreciable, la hipótesis fallaría: el modelo predice $96$. La capacidad es un límite del modelo y el denominador siempre supera $1$ a tiempo finito. Compará si tu explicación reconstruye tanto la fórmula como sus parámetros, respeta la comparación estricta y distingue el cruce continuo del primer control.

</details>

**Una medición logarítmica en el tiempo.** Un modelo de calibración usa $h(t)=18+8\log_2 t$ con $h$ en centímetros y $t$ en meses, para $t\ge1$. ¿Cuándo predice una altura de $0{,}5$ metros? Antes de despejar, decidí qué variable cambia una cantidad fija cada vez que el tiempo se duplica.

<details>
<summary>Comprobá la unidad y la lectura temporal</summary>

Al duplicar $t$, $h$ aumenta $8$ centímetros. La meta es $50$ centímetros. $50-18=32$ centímetros representan cuatro duplicaciones desde $t=1$, o sea $\log_2 t=4$ y $t=16$ meses. Esta predicción depende de que el modelo valga hasta ese instante.

</details>

## Una diferencia puede representar una razón

En un modelo simplificado de magnitud local tipo Richter usamos $M=\log_{10}(A/A_0)$, donde $A$ es una amplitud ajustada y $A_0$ es su referencia. Ambas son positivas y se expresan en la misma unidad. Multiplicar $A$ por $10$ aumenta $M$ en una unidad. Si dos observaciones comparten la referencia, al restar se cancela $A_0$:

$$ M_2-M_1=\log_{10}\frac{A_2/A_0}{A_1/A_0}=\log_{10}\frac{A_2}{A_1}. $$

Para una diferencia de $1{,}5$ el factor de amplitudes ajustadas es $10^{1{,}5}\approx31{,}6$. En la otra dirección, un factor $50$ produce una diferencia entre $1$ y $2$, pues $10<50<100$. La amplitud ajustada y la energía son magnitudes físicas distintas.

<!-- Fórmula anotada -->

**¿Qué dato importa?** Dos instrumentos usan la misma regla decimal. El primero marca $3$ respecto de una referencia de $2$ micrómetros y el segundo marca $4$ respecto de una referencia de $100$ nanómetros. Un técnico concluye que la segunda amplitud es diez veces la primera. ¿Cómo lo verificarías? ¿Cambiaría tu comparación si se informaran ambas amplitudes en metros?

<details>
<summary>Revisá la comparación física</summary>

Cada amplitud se recupera multiplicando su propia referencia por diez elevado a la lectura. La primera es $2\cdot10^3=2000$ micrómetros. La segunda es $100\cdot10^4=1\,000\,000$ nanómetros, o $1000$ micrómetros. La segunda es la mitad de la primera. Con referencias distintas la resta compara razones normalizadas. Pasar las dos amplitudes a metros multiplica ambas por el mismo factor y deja invariante el cociente.

</details>

**Invertí el diseño.** Un registrador debe marcar $0$ para $5$ milivoltios y $1$ para $20$ milivoltios. Se pretende que duplicar cualquier señal positiva incremente la lectura siempre en la misma cantidad. Proponé una regla, predecí qué marcará para $10$ milivoltios y qué señal corresponde a $-1$. Justificá si los dos puntos de calibración solos habrían bastado para elegir la regla.

<details>
<summary>Contrastá tu diseño con otra calibración</summary>

Si $V$ es el valor medido en milivoltios, sirve $L(V)=\log_4(V/5)$. El cociente es adimensional. Dos duplicaciones llevan de $5$ a $20$, así que cada una agrega $1/2$: $L(2V)-L(V)=\log_4 2$. Para $10$ milivoltios la lectura es $1/2$. Para leer $-1$ se necesita $V=5/4$ milivoltios. La recta $L(V)=(V-5)/15$ también pasa por ambos puntos, pero al duplicar agrega un incremento variable $V/15$. En tu diseño, verificá ambos datos y la propiedad adicional para cualquier $V>0$.

</details>

Antes de despejar, identificá qué cambia en intervalos iguales, fijá las unidades y contrastá la meta con las salidas posibles. Una medición posterior permite confrontar la hipótesis que produjo tu respuesta.
