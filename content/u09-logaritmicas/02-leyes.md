# 2. Sumar exponentes no es sumar argumentos

**Objetivos U09.03 y U09.04.** Deducir las propiedades a partir de potencias, conservar el dominio y reconstruir el cambio de base.

## Cómo se combinan dos factores de ampliación

Un zoom amplía una imagen al triple y luego duplica su ancho. ¿Qué registrarías como ampliación total si tuvieras que anotarla como un solo factor?

**Recuperación.** Partí de una imagen de $1$ centímetro, aplicá primero un factor de $3$ y luego uno de $2$. En el mismo papel, escribí $2^3\cdot2^{-1}$ como una sola potencia y compará con lo que da el cálculo directo.

<details>
<summary>Comprobá el factor y la suma de exponentes</summary>

El ancho pasa a $3$ centímetros y después a $6$, así que el factor compuesto es $3\cdot2=6$. En la segunda cuenta $2^3\cdot2^{-1}=8/2=4$, lo mismo que $2^{3+(-1)}$.

</details>

Si usamos una base $a>0$, $a\ne1$, podemos representar dos factores positivos como $u=a^p$ y $v=a^q$. Los exponentes que buscamos al aplicar logaritmos son $p=\log_a u$ y $q=\log_a v$. La ley de las potencias nos permite saber qué les ocurre al combinar los factores.

- Al multiplicar, $uv=a^{p+q}$. Por unicidad, $\log_a(uv)=p+q$.
- Al deshacer la segunda etapa, $u/v=a^{p-q}$. Entonces $\log_a(u/v)=p-q$.
- Al elevar a un real $r$, $u^r=a^{pr}$, de donde $\log_a(u^r)=rp$. Para un entero $n\ge1$, aplicá $r=1/n$ y obtenés $\log_a\sqrt[n]{u}=p/n$.

Por ejemplo, $\log_2(12)-\log_2(3)=\log_2(4)=2$. Si cambiamos el cociente por una suma, la demostración se rompe: $2^p+2^q$ no es en general $2^{p+q}$. Con $u=v=1$, $\log_2(1+1)=1$ pero ambos logaritmos sueltos valen cero. Tampoco conviene confundir el cuadrado de un exponente con el doble de ese exponente: para $u=8$, $(\log_2 u)^2=9$ y $\log_2(u^2)=6$.

También podés comprobar por separado el cociente de dos logaritmos y su producto. Con $u=8$, $v=2$ y base $2$, las lecturas son $3$ y $1$. Su cociente vale $3$ y $\log_2(u-v)=\log_2 6$ queda entre $2$ y $3$. Su producto también vale $3$, mientras que $\log_2(uv)=4$.

La dirección de lectura importa. Para $z=-3$ existe $\log_2(z^2)$, pero no $\log_2 z$. En todo el dominio original $z\ne0$ la reescritura correcta es $2\log_2|z|$, porque $z^2=|z|^2$ y $|z|>0$.

**Completá la condición.** Si $\log_5(uv)$ existe, ¿cuándo podés separarlo en dos logaritmos reales? Proponé un ejemplo que impida hacerlo.

<details>
<summary>Compará los dominios</summary>

El producto positivo admite dos factores negativos: $u=-2$, $v=-3$ dan $\log_5 6$, pero ninguno de los dos logaritmos individuales existe. Para separar se necesita $u>0$ y $v>0$. Para condensar desde dos logaritmos válidos, esas dos restricciones se conservan.

</details>

**Dos fórmulas para una misma entrada.** Un informe sustituye $\log_3((t-4)^2)-\log_3 9$ por $2\log_3((t-4)/3)$. ¿Es una sustitución válida para todos los datos originales? Dejá una sola fórmula equivalente sin perder entradas.

<details>
<summary>Contrastar la justificación</summary>

El original pide $t\ne4$, la propuesta pide $t>4$. Por ejemplo, con $t=1$ el original vale $0$ y la propuesta no da un real. Sirven $\log_3((t-4)^2/9)$ o $2\log_3(|t-4|/3)$, ambas con el dominio original.

</details>

## Cambiar la unidad con que medimos el exponente

¿Cómo calcular $\log_7 20$ si solo hay una tecla de logaritmo natural? Sea $p=\log_a u$. Aplicá $\log_b$ a $u=a^p$ con $b>0$ y $b\ne1$. Por la regla de potencia, $\log_b u=p\log_b a$. El divisor $\log_b a$ no es cero, pues eso exigiría $a=b^0=1$. Luego

$$ \log_a u=\frac{\log_b u}{\log_b a}. $$

Para $a=7$, $u=20$, obtenemos $\ln20/\ln7$. Como $7<20<49$, el número debe superar $1$ y ser menor que $2$. Invertir la fracción daría un valor menor que $1$: la estimación detecta el error.

<!-- Fórmula anotada -->

En el diagnóstico, elegí la supuesta regla de la suma y predecí qué pasa con argumentos $1$ y $1$. Encontrá después otra elección que la refute. Para las reglas válidas, compará los valores y volvé a la deducción para explicar por qué valen para todos los argumentos admitidos.

<!-- Diagnóstico -->

**Completá y después elegí.** Si $\log_5 11=p$ y $\log_5 7=q$, expresá $\log_7 11$ con esas dos lecturas. Sin usar decimales decidí luego cuál es mayor: $\log_{1/4}9$ o $\log_{1/2}9$. ¿Qué relación exacta hay entre ambos?

<details>
<summary>Comprobá orden y cambio de unidad</summary>

La primera respuesta es $p/q$: en la base elegida dividimos la lectura del argumento por la de la base. Como $(1/2)^2=1/4$, el cambio a base $1/2$ da $\log_{1/4}9=(\log_{1/2}9)/2$. Las dos lecturas son negativas. La mitad de una cantidad negativa queda más cerca de cero, así que la primera es mayor.

</details>

Al usar una propiedad vas a mantener las condiciones de los argumentos de partida. En el siguiente pizarrón, esa decisión determinará cuáles de las raíces algebraicas resuelven una ecuación logarítmica.
