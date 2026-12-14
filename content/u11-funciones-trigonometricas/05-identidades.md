# 5. Dónde alcanza un dibujo y dónde hace falta una prueba

<!-- U11.10–U11.11 | trig_functions.pythagorean_identities_and_reduction | #justificar-identidades | UNMdP cap. 10, relaciones, notables y reducción. -->

## Recuperar la magnitud y el signo por separado

Dibujá un punto en el primer cuadrante y reflejalo en el eje vertical. ¿Qué cambia en su abscisa? ¿Qué altura conserva? El mismo dibujo sirve para evaluar una dirección que no figura en una tabla. Al reflejar el punto unitario en un eje solo se niega una coordenada. Si $\beta$ es el ángulo agudo entre el rayo y el eje horizontal, los valores absolutos de las coordenadas son $\cos\beta$ y $\operatorname{sen}\beta$. En los cuadrantes II, III y IV los giros de una vuelta son, respectivamente, $\pi-\beta$, $\pi+\beta$ y $2\pi-\beta$. En los ejes, leé directamente las coordenadas.

No hace falta memorizar las magnitudes más comunes. En un equilátero de lado $2$ la altura lo parte en dos triángulos con catetos $1$ y $\sqrt{3}$, por Pitágoras. El ángulo de $\pi/6$ enfrenta al cateto corto; el de $\pi/3$, al largo. Para $\pi/4$, los catetos iguales de longitud $1$ dan hipotenusa $\sqrt{2}$. Por ejemplo, $7\pi/6$ termina en III y su punto es $(-\sqrt{3}/2;-1/2)$. De ahí $\operatorname{tg}(7\pi/6)=1/\sqrt{3}=\sqrt{3}/3$. El último paso multiplica por $\sqrt{3}/\sqrt{3}=1$; cambia la escritura, no el valor.

## Reconstruir las razones con la identidad pitagórica

¿Y si el ángulo no es notable? Pitágoras en el círculo da $\cos^2 x+\operatorname{sen}^2 x=1$ para todo $x$. Acá $\cos^2 x$ significa $(\cos x)^2$. La identidad permite reconstruir el módulo de una proyección, y la dirección permite elegir el signo.

### Ejemplo resuelto

Si $\cos x=2/5$ y el rayo está en IV, entonces $\operatorname{sen}^2 x=21/25$. La altura en IV es negativa: $\operatorname{sen}x=-\sqrt{21}/5$. Como las dos proyecciones son distintas de cero, se pueden calcular $\operatorname{tg}x=-\sqrt{21}/2$, $\operatorname{cotg}x=-2/\sqrt{21}$, $\sec x=5/2$ y $\operatorname{cosec}x=-5/\sqrt{21}$.

### Con el signo dado

Si $\cos x=-1/5$ y el rayo está en II, la altura es positiva. Recuperá las otras cinco razones, indicando dónde usás ese signo.

<details>
<summary>Comprobar los cinco valores</summary>

La altura es $\sqrt{1-1/25}=2\sqrt{6}/5$. La tangente vale $-2\sqrt{6}$, la cotangente $-1/(2\sqrt{6})$, la secante $-5$ y la cosecante $5/(2\sqrt{6})$. Elegir la altura positiva fija el signo de la cosecante y los dos cocientes.
</details>

### Con una pregunta de control

Si $\sec x=-17/8$ y $\operatorname{tg}x<0$, recuperá las seis razones. ¿Qué signo tiene la proyección que todavía no conocés?

<details>
<summary>Comprobar los signos y los cocientes</summary>

El coseno es $-8/17$. Para que la tangente sea negativa, el seno debe ser positivo. Por Pitágoras, el seno es $15/17$. Se obtiene $\operatorname{tg}x=-15/8$, $\operatorname{cotg}x=-8/15$, $\sec x=-17/8$ y $\operatorname{cosec}x=17/15$.
</details>

### Resolución autónoma

Un sensor registra $\operatorname{tg}x=-2$ y otro confirma que la altura es positiva. Reconstruí las seis razones exactas y explicá cuáles dejarían de estar determinadas sin el segundo sensor.

<details>
<summary>Solución y criterios de autocorrección</summary>

El rayo pasa por $(-1;2)$, de longitud $\sqrt{5}$. El coseno vale $-1/\sqrt{5}$, el seno $2/\sqrt{5}$, la tangente $-2$, la cotangente $-1/2$, la secante $-\sqrt{5}$ y la cosecante $\sqrt{5}/2$. Sin el dato de la altura también serviría $(1;-2)$: solo la tangente y la cotangente siguen determinadas. Revisá que hayas justificado la dirección, recuperado ambas proyecciones con su signo y explicado el efecto sobre cada lectura.
</details>

## Una identidad necesita un dominio

Una ecuación pregunta para qué entradas se cumple una igualdad. En una identidad hay que justificarla para **todas** las entradas del dominio acordado. Verificar diez ejemplos puede sugerir una identidad; un solo contraejemplo admisible basta para refutarla.

Si $\cos x\ne0$, dividí la igualdad de Pitágoras por $\cos^2 x$ para obtener $1+\operatorname{tg}^2x=\sec^2x$. Al dividir por $\operatorname{sen}^2 x$ obtenés $1+\operatorname{cotg}^2x=\operatorname{cosec}^2x$, esta vez solo si $\operatorname{sen}x\ne0$. Elegimos el divisor según los cocientes que queremos construir.

**Completá una decisión.** Se escribió $(1-\cos^2 x)/(1-\cos x)=1+\cos x$. ¿Qué factorización lo justifica? ¿Los dos lados definen la misma función con sus dominios naturales?

<details>
<summary>Verificar las condiciones</summary>

$1-\cos^2 x=(1-\cos x)(1+\cos x)$. Solo se puede cancelar si $\cos x\ne1$, o sea, fuera de $C_0$. En $x=0$ el segundo lado vale $2$ y el primero ni siquiera existe. La igualdad en el dominio común no iguala los dominios naturales.
</details>

**Dictamen.** Dos calculadoras muestran $(1-\operatorname{sen}x)/\cos x$ y $\cos x/(1+\operatorname{sen}x)$. Una compañera dice que son intercambiables porque tres mediciones coincidieron. Decidí con precisión para qué entradas tiene razón y dónde cambiar de calculadora alteraría la respuesta o el error.

<details>
<summary>Solución y criterios de autocorrección</summary>

Si $\cos x\ne0$, entonces $\operatorname{sen}x\ne-1$. Los dos denominadores son no nulos y la igualdad equivale a $(1-\operatorname{sen}x)(1+\operatorname{sen}x)=\cos^2 x$, que es Pitágoras. Con seno $1$ la primera fórmula no existe y la segunda da $0$. Con seno $-1$ no existe ninguna. Por eso coinciden en el dominio común, pero la segunda responde en una clase de ángulos extra, $C_{\pi/2}$. Tu argumento debe indicar el dominio común, probar la igualdad para todas sus entradas y analizar qué fórmula está definida en los casos excluidos.
</details>
