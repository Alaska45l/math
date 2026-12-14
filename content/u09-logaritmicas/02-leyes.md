# 2. Sumar exponentes no es sumar argumentos

**Objetivos U09.03 y U09.04.** Recuperá las leyes de potencias reales con base positiva y la definición de logaritmo como exponente único.

## Reconstruí las reglas, no la tabla

Dos etapas de un zoom amplían por $u$ y por $v$. La ampliación total es $uv$, no $u+v$. Si medimos cada etapa en duplicaciones, en cambio, los tiempos se suman. Con base $a>0$, $a\ne1$, escribí $u=a^p$ y $v=a^q$ para $u,v>0$. Entonces $p=\log_a u$ y $q=\log_a v$.

- Al multiplicar, $uv=a^{p+q}$. Por unicidad, $\log_a(uv)=p+q$.
- Al deshacer la segunda etapa, $u/v=a^{p-q}$. Entonces $\log_a(u/v)=p-q$.
- Al elevar a un real $r$, $u^r=a^{pr}$, de donde $\log_a(u^r)=rp$. Para un entero $n\ge1$, aplicá $r=1/n$ y obtenés $\log_a\sqrt[n]{u}=p/n$.

Por ejemplo, $\log_2(12)-\log_2(3)=\log_2(4)=2$. Si cambiamos el cociente por una suma, la demostración se rompe: $2^p+2^q$ no es en general $2^{p+q}$. Con $u=v=1$, $\log_2(1+1)=1$ pero ambos logaritmos sueltos valen cero. Tampoco conviene confundir el cuadrado de un exponente con el doble de ese exponente: para $u=8$, $(\log_2 u)^2=9$ y $\log_2(u^2)=6$.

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

**Completá y después elegí.** Si $\log_5 11=p$ y $\log_5 7=q$, expresá $\log_7 11$ con esas dos lecturas. Sin usar decimales decidí luego cuál es mayor: $\log_{1/4}9$ o $\log_{1/2}9$. ¿Qué relación exacta hay entre ambos?

<details>
<summary>Comprobá orden y cambio de unidad</summary>

La primera respuesta es $p/q$: en la base elegida dividimos la lectura del argumento por la de la base. Como $(1/2)^2=1/4$, el cambio a base $1/2$ da $\log_{1/4}9=(\log_{1/2}9)/2$. Las dos lecturas son negativas. La mitad de una cantidad negativa queda más cerca de cero, así que la primera es mayor.

</details>
