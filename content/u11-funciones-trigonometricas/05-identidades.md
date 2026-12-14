# 5. Dónde alcanza un dibujo y dónde hace falta una prueba

<!-- U11.10–U11.11 | trig_functions.pythagorean_identities_and_reduction | #justificar-identidades | UNMdP cap. 10, relaciones, notables y reducción. -->

**U11.10. Recuperar la magnitud y el signo por separado.** ¿Cómo evaluar una dirección que no figura en una tabla? Al reflejar el punto unitario en un eje solo se niega una coordenada. Si $\beta$ es el ángulo agudo entre el rayo y el eje horizontal, los valores absolutos de las coordenadas son $\cos\beta$ y $\operatorname{sen}\beta$. En los cuadrantes II, III y IV los giros de una vuelta son, respectivamente, $\pi-\beta$, $\pi+\beta$ y $2\pi-\beta$. En los ejes, leé directamente las coordenadas.

No hace falta memorizar las magnitudes más comunes. En un equilátero de lado $2$ la altura lo parte en dos triángulos con catetos $1$ y $\sqrt{3}$, por Pitágoras. El ángulo de $\pi/6$ enfrenta al cateto corto; el de $\pi/3$, al largo. Para $\pi/4$, los catetos iguales de longitud $1$ dan hipotenusa $\sqrt{2}$. Por ejemplo, $7\pi/6$ termina en III y su punto es $(-\sqrt{3}/2;-1/2)$. De ahí $\operatorname{tg}(7\pi/6)=1/\sqrt{3}=\sqrt{3}/3$. El último paso multiplica por $\sqrt{3}/\sqrt{3}=1$; cambia la escritura, no el valor.

¿Y si el ángulo no es notable? Pitágoras en el círculo da, para todo $x$,

$$\cos^2 x+\operatorname{sen}^2 x=1.$$

Acá $\cos^2 x$ significa $(\cos x)^2$, no $\cos(x^2)$. Si $\cos x=2/5$ y el rayo está en IV, obtenés $\operatorname{sen}^2 x=21/25$; la altura es negativa, de modo que $\operatorname{sen}x=-\sqrt{21}/5$. El signo vino del dibujo, no de la operación de extraer raíz.

**Completá.** Reflejá $5\pi/4$ hacia I. ¿Qué signos hay que devolver al coseno y al seno? ¿Cómo se nota el efecto sobre la secante y la cotangente?

<details>
<summary>Comprobar las razones</summary>

El ángulo de referencia es $\pi/4$. Las dos coordenadas valen $-\sqrt{2}/2$; la secante es $-\sqrt{2}$ y la cotangente $1$.
</details>

**¿Alcanza la información?** Conocés $\operatorname{tg}x=-2$ y sabés que la proyección vertical es positiva. Reconstruí las seis razones exactas y explicá qué dejaría de estar determinado sin la última condición.

<details>
<summary>Comparar con una construcción geométrica</summary>

El rayo pasa por $(-1;2)$, de longitud $\sqrt{5}$. El coseno vale $-\sqrt{5}/5$, el seno $2\sqrt{5}/5$, la tangente $-2$, la cotangente $-1/2$, la secante $-\sqrt{5}$ y la cosecante $\sqrt{5}/2$. Sin la condición sobre la altura también serviría $(1;-2)$: los cocientes no cambian y los otros cuatro valores cambian de signo.
</details>

**U11.11. Una identidad necesita un dominio.** Una ecuación pregunta para qué entradas se cumple una igualdad. En una identidad hay que justificarla para **todas** las entradas del dominio acordado. Verificar diez ejemplos puede sugerir una identidad; un solo contraejemplo admisible basta para refutarla.

Si $\cos x\ne0$, dividí la igualdad de Pitágoras por $\cos^2 x$ para obtener $1+\operatorname{tg}^2x=\sec^2x$. Al dividir por $\operatorname{sen}^2 x$ obtenés $1+\operatorname{cotg}^2x=\operatorname{cosec}^2x$, esta vez solo si $\operatorname{sen}x\ne0$. Elegimos el divisor según los cocientes que queremos construir.

**Completá una decisión.** Se escribió $(1-\cos^2 x)/(1-\cos x)=1+\cos x$. ¿Qué factorización lo justifica? ¿Los dos lados definen la misma función con sus dominios naturales?

<details>
<summary>Verificar las condiciones</summary>

$1-\cos^2 x=(1-\cos x)(1+\cos x)$. Solo se puede cancelar si $\cos x\ne1$, o sea, fuera de $C_0$. En $x=0$ el segundo lado vale $2$ y el primero ni siquiera existe. La igualdad en el dominio común no iguala los dominios naturales.
</details>

**Dictamen.** Dos calculadoras muestran $(1-\operatorname{sen}x)/\cos x$ y $\cos x/(1+\operatorname{sen}x)$. Una compañera dice que son intercambiables porque tres mediciones coincidieron. Decidí con precisión para qué entradas tiene razón y dónde cambiar de calculadora alteraría la respuesta o el error.

<details>
<summary>Contrastar el argumento</summary>

Si $\cos x\ne0$, entonces $\operatorname{sen}x\ne-1$. Los dos denominadores son no nulos y la igualdad equivale a $(1-\operatorname{sen}x)(1+\operatorname{sen}x)=\cos^2 x$, que es Pitágoras. Con seno $1$ la primera fórmula no existe y la segunda da $0$. Con seno $-1$ no existe ninguna. Por eso coinciden en el dominio común, pero la segunda responde en una clase de ángulos extra, $C_{\pi/2}$.
</details>
