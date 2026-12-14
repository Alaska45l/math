# 1. ¿Cuántas veces hay que duplicar?

**Objetivos U09.01 y U09.02.** Recuperá la exponencial real, sus potencias negativas y la diferencia entre existencia y unicidad.

## Cuando la tabla no da la respuesta

Una animación amplía una figura de manera continua: al cabo de cada segundo duplica su ancho y, para una duración de $x$ segundos, el factor de ampliación es $2^x$. ¿Cuándo alcanza exactamente diez veces el ancho inicial? La pregunta no es cuánto da una potencia, sino **qué exponente hace falta**.

A los tres segundos el factor es $8$; a los cuatro, $16$. Probar $3{,}5$ da $8\sqrt 2$, mayor que $10$ porque sus cuadrados son $128$ y $100$. Ya sabemos que el instante buscado, si existe, está entre $3$ y $3{,}5$. Podríamos partir el intervalo otra vez. ¿Alcanza con probar cada vez más números?

- **Existencia.** Recuperamos de Exponenciales que la curva real es continua: entre dos alturas atraviesa todas las intermedias. Por eso pasa por $10$. Aceptamos aquí esa propiedad de la exponencial real y el resultado sobre valores intermedios; la tabla, por fina que sea, no los demuestra.
- **Unicidad.** Como $2^x$ es estrictamente creciente, dos instantes distintos no pueden dar la misma altura. La recta horizontal de altura $10$ la corta una sola vez.

Llamamos $\log_2 10$ a ese número exacto. Una calculadora muestra aproximadamente $3{,}322$; al elevar $2$ a ese decimal obtenemos una aproximación, no la definición. La animación solo usa $x\ge 0$; para invertir la exponencial **completa** admitimos también tiempos matemáticos negativos.

## Qué invierte el logaritmo

Para $a>0$ y $a\ne1$, la exponencial $E_a:\mathbb R\to(0;+\infty)$ recorre todas las alturas positivas. Si $a>1$, hacia la izquierda se acerca a cero sin tocarlo y hacia la derecha supera cualquier cota; la continuidad completa las alturas intermedias. Si $0<a<1$, escribí $a^x=(1/a)^{-x}$: se intercambian los extremos y la curva es estrictamente decreciente. En ambos casos hay exactamente un exponente para cada argumento positivo. Así queda definida su inversa:

$$ \log_a:(0;+\infty)\to\mathbb R,\qquad \log_a u=y\ \Longleftrightarrow\ a^y=u. $$

De ida y vuelta: $a^{\log_a u}=u$ para $u>0$ y $\log_a(a^y)=y$ para todo $y$ real. El argumento es positivo; el **resultado** puede ser negativo. Si $a=1$, la altura $1$ se repite y las demás faltan. Si $a=0$ no están definidos los exponentes negativos; si $a<0$ ya falla $1/2$ en los reales. No alcanza con que unas pocas potencias funcionen.

Con $4^y=1/8$ escribimos $2^{2y}=2^{-3}$: la unicidad da $y=-3/2$. Comprobación: $4^{-3/2}=1/(\sqrt4)^3=1/8$. Para predecir el signo sin calcular, ubicá la altura respecto de $a^0=1$ y mirá en qué sentido avanza la curva. En el explorador, compará la misma altura menor que $1$ con bases recíprocas.

Cuando no aclaramos la base, $\log$ significa base $10$ en este laboratorio; $\ln$ significa base $e$. Por ejemplo, $\log(0{,}01)=-2$ y $\ln(\sqrt e)=1/2$.

**Completá el razonamiento.** Si $(1/4)^y=8$, ¿en qué lado del cero buscarías a $y$? Determiná su valor exacto y escribí la igualdad inversa.

<details>
<summary>Comprobá la dirección y el exponente</summary>

La curva baja y $8>1$, de modo que $y<0$. De $2^{-2y}=2^3$ sale $y=-3/2$, es decir, $\log_{1/4}8=-3/2$. Al invertir la base también cambió la altura que estábamos buscando.

</details>

**Decidí sin tabla.** Una pantalla afirma que una curva $y=b^x$ pasa por $(-2;9)$ y luego por $(1;1/3)$. ¿Puede ser una única exponencial real de base válida? En esa curva, ¿cuántas entradas dan altura $7$ y entre qué dos enteros consecutivos están? ¿Y altura $0$?

<details>
<summary>Contrastá tus conclusiones con las dos lecturas</summary>

El segundo dato fija $b=1/3$ y el primero coincide porque $(1/3)^{-2}=9$. Las alturas en $-2$ y $-1$ son $9$ y $3$. Hay una única entrada $\log_{1/3}7$ entre esos enteros: la continuidad asegura que existe y el descenso estricto evita una repetición. No hay entrada de altura cero: aproximarse no es alcanzarla.

</details>
