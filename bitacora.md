# Bitácora — Café Origen

## Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | Número | Identifica cada venta. |
| `fecha` | Texto | Día en que se hizo la venta. |
| `cliente` | Texto | Código del cliente. Puede repetirse. |
| `producto` | Texto | Nombre del producto vendido. |
| `ciudad` | Texto | Ciudad de la venta. |
| `cantidad` | Número | Unidades vendidas. |
| `precio` | Número | Precio por unidad en pesos colombianos. |

## Casos borde detectados

- En la ciudad del id 5 aparece `medellín ` en minúscula y con un espacio final; en otras filas aparece `Medellín`. Voy a conservar ese dato y normalizar mayúsculas y espacios al agrupar por ciudad.
- En el id 8 la cantidad es 0. Voy a conservar la fila, pero no la contaré como una compra en los cálculos de ventas.
- Un cliente puede aparecer en varias filas, como C01 en los ids 1, 4 y 11. Voy a contar cada fila como una compra y no voy a borrar las filas repetidas.
- C06 solo aparece en el id 8, que tiene cantidad 0. Voy a mantener el registro, pero no lo contaré como cliente con una compra válida.

## Datos que usé

Cada fila es una venta. Tiene `id` (número único, 1–12), `fecha` (texto `AAAA-MM-DD`), `cliente` (código que puede repetirse), `producto`, `ciudad`, `cantidad` y `precio` unitario en pesos colombianos. Dejé la fecha como texto porque todavía no hago cálculos con ella.

Encontré dos casos que había que cuidar. En el id 5, Medellín aparece como `medellín `, con un espacio final; por eso normalizo espacios y mayúsculas en `analitica.js`, sin alterar ese dato en `datos.js`. El id 8 tiene cantidad 0: lo dejo en los datos, pero no lo cuento como compra. C06 solo aparece en esa fila. También comprobé que C01 está en los ids 1, 4 y 11; C02 y C03 aparecen dos veces.

## Indicadores de ventas

### Plan en pseudocódigo

Antes de programar, pensé en estos pasos. Voy a revisar cada venta y saltarme las que tienen cantidad 0.

**Total vendido**

```text
total = 0
para cada venta:
  si cantidad es mayor que 0:
    calcular cantidad * precio
    sumar ese valor a total
al final, devolver total
```

**Unidades vendidas**

```text
unidades = 0
para cada venta:
  si cantidad es mayor que 0:
    sumar cantidad a unidades
al final, devolver unidades
```

**Venta más grande**

```text
ventaMayor = null
para cada venta:
  si cantidad es mayor que 0:
    si todavía no tengo una ventaMayor:
      guardar esta venta
    si ya tengo una:
      comparar el valor de esta venta con ventaMayor
      si esta venta vale más:
        guardar esta venta como ventaMayor
al final, devolver ventaMayor (queda null si no hubo ventas)
```

**Ticket promedio**

```text
total = 0
compras = 0
para cada venta:
  si cantidad es mayor que 0:
    sumar cantidad * precio a total
    sumar 1 a compras
si compras es 0:
  devolver 0
si no:
  devolver total / compras
```

**Total vendido por ciudad**

```text
ciudadBuscada = quitar espacios y pasar ciudad a minúsculas
total = 0
para cada venta:
  ciudadVenta = quitar espacios y pasar su ciudad a minúsculas
  si cantidad es mayor que 0 y ciudadVenta es igual a ciudadBuscada:
    sumar cantidad * precio a total
al final, devolver total
```

`valorVenta` recibe una venta individual. Las demás funciones reciben el arreglo; `ventasPorCiudad` también recibe el nombre de la ciudad.

Para el promedio cuento las filas con venta, aunque el mismo cliente salga varias veces.

Para estos indicadores usé ciclos `for...of` y condiciones. Con `valorVenta` multiplico cantidad por precio. Solo cuento ventas con cantidad mayor que 0. Normalizo las ciudades para que variantes como `medellín` y `Medellín` queden juntas. Si no hay ventas, el promedio da 0 y `ventaMayor` da `null`.

Probé con todos los datos, solo el id 1 y un arreglo vacío. `valorVenta` recibe una venta individual; el id 1 vale 84.000.

| Función | Todos / id 1 / vacío |
|---|---|
| `totalVendido` | 985.000 / 84.000 / 0 |
| `unidadesVendidas` | 21 / 2 / 0 |
| `ventaMayor` | id 10 / id 1 / `null` |
| `ticketPromedio` | 89.545,45 / 84.000 / 0 |
| `ventasPorCiudad` (Medellín) | 356.000 / 84.000 / 0 |

Con un arreglo vacío, `totalVendido`, `unidadesVendidas`, `ticketPromedio` y `ventasPorCiudad` devuelven 0. `ventaMayor` devuelve `null`, porque no hay una venta que pueda devolver. En `pruebas.js` probé las cinco funciones con las 12 ventas, solo el id 1 y un arreglo vacío.

Esta tabla junta mis trazas de `totalVendido` y `ventaMayor`. El total va creciendo por fila y “Mayor” muestra el id más alto hasta ese momento. `*` marca cuando cambió; el id 8 se omite.

| id | Cant. | Precio | Valor | Total | Mayor |
|---:|---:|---:|---:|---:|---|
| 1 | 2 | 42.000 | 84.000 | 84.000 | 1* |
| 2 | 1 | 26.000 | 26.000 | 110.000 | 1 |
| 3 | 1 | 95.000 | 95.000 | 205.000 | 3* |
| 4 | 1 | 42.000 | 42.000 | 247.000 | 3 |
| 5 | 3 | 45.000 | 135.000 | 382.000 | 5* |
| 6 | 2 | 26.000 | 52.000 | 434.000 | 5 |
| 7 | 1 | 120.000 | 120.000 | 554.000 | 5 |
| 8 | 0 | 42.000 | — | 554.000 | 5 |
| 9 | 2 | 45.000 | 90.000 | 644.000 | 5 |
| 10 | 4 | 42.000 | 168.000 | 812.000 | 10* |
| 11 | 1 | 95.000 | 95.000 | 907.000 | 10 |
| 12 | 3 | 26.000 | 78.000 | 985.000 | 10 |

Usé la traza para revisar dos respuestas a mano. Sumé las ventas con cantidad mayor que 0 y me dio 985.000. También comparé los valores y la venta mayor quedó con el id 10, por 168.000. Después ejecuté `node src/pruebas.js`: mostró 985000 y el id 10. Los dos resultados coinciden.

También comparé estilos. Las versiones `M` de los tres indicadores usan `filter`, `map` y `reduce`, así que crean listas aparte. Las comparé con las versiones de ciclos usando `node src/verificar.js`: dieron el mismo resultado con todas las ventas. También probé una venta y un arreglo vacío; coincidieron en esos casos.

Con el generador probé `totalCiudadCadena` y `totalCiudadUnaPasada` con 10.000 ventas. Para Medellín, ambas dieron 507.843.000.

`totalCiudadCadena` hace cuatro recorridos: `map` y `filter` revisan las 10.000 ventas; el segundo `map` y `reduce` revisan solo las ventas que quedaron en el filtro. Crea tres arreglos temporales. Tarda O(n) y usa O(n) de memoria extra.

Si llamamos k a las ventas que pasan el filtro, la cadena revisa n + n + k + k elementos. Como k no puede ser mayor que n, son como máximo 4n. En Big O se quita ese 4 porque es un número fijo; por eso queda O(n), igual que una pasada. La cadena hace más trabajo en la práctica, pero su crecimiento sigue siendo lineal.

`totalCiudadUnaPasada` revisa todas las ventas una vez y no crea arreglos temporales. Tarda O(n) y usa O(1) de memoria extra. Por eso elegí esta versión para el reporte. `unidadesPorProducto` agrupa unidades. `topProductosPorValor` suma por producto, ordena y devuelve los primeros k; tarda O(n+p log p). `ventasDelDia` devuelve las ventas válidas de una fecha.

## Preguntas de la sesión

| Función | ¿Qué reviso? | ¿Qué dejo pasar? | ¿Qué saco de cada venta? | ¿Qué sumo? | ¿Cómo junto? |
|---|---|---|---|---|---|
| `totalVendidoM` | Todas las ventas. | Las que tienen cantidad mayor que 0. | Cuánto vale (`cantidad * precio`). | Los valores. | No las junto por grupo. |
| `unidadesVendidasM` | Todas las ventas. | Las que tienen cantidad mayor que 0. | La cantidad de unidades. | Las unidades. | No las junto por grupo. |
| `ventasPorCiudadM` | Todas las ventas. | Las que tienen cantidad mayor que 0 y son de la ciudad que busco. | La ciudad sin espacios sobrantes y en minúsculas; cuánto vale la venta. | Los valores de esa ciudad. | No hago grupos. |
| `totalPorCiudad` | Todas las ventas. | Las que tienen cantidad mayor que 0. | La ciudad normalizada y cuánto vale la venta. | El valor vendido. | Guardo un total por ciudad. |
| `unidadesPorProducto` | Todas las ventas. | Las que tienen cantidad mayor que 0. | El producto y sus unidades. | Las unidades vendidas. | Guardo un total por producto. |
| `topProductosPorValor` | Todas las ventas. | Las que tienen cantidad mayor que 0. | El producto y cuánto vale la venta. | El dinero de cada producto. | Sumo por producto, ordeno y devuelvo los primeros `k`. |

## Errores que reportó la gerente

### 1. Bogotá salía varias veces

- **Síntoma:** Bogotá aparecía separada en el total por ciudad.
- **Entrada que lo produce:** tres ventas de $1.000 por unidad, con cantidades 1, 2 y 3. Las ciudades eran `Bogotá`, `Bogotá ` y `bogotá`.
- **Hipótesis:** pensé que los espacios y las mayúsculas podían hacer que se vieran como ciudades distintas.
- **Prueba realizada:** agrupé los nombres tal como estaban y salieron tres resultados: $1.000, $2.000 y $3.000. Luego probé `totalPorCiudad` con las mismas ventas y salió un solo Bogotá con $6.000.
- **Causa:** estaba comparando los nombres sin arreglarlos primero.
- **Corrección:** quito los espacios de sobra y pongo el nombre en minúsculas antes de agrupar. Para mostrarlo, dejo la primera letra en mayúscula.

### 2. El ticket promedio salía como `NaN`

- **Síntoma:** el ticket salía como `NaN` en un día sin ventas.
- **Entrada que lo produce:** el 2026-09-07, que no tiene ventas en la muestra.
- **Hipótesis:** pensé que el problema era que estaba intentando dividir.
- **Prueba realizada:** `ventasDelDia(ventas, "2026-09-07")` dio 0 ventas. Si divido 0 entre 0 sale `NaN`, pero `ticketPromedio` con esas ventas devuelve 0.
- **Causa:** el contador de ventas era 0 y no se revisaba antes de dividir.
- **Corrección:** primero reviso si el contador es 0. Si lo es, devuelvo 0; si no, hago la división.

## Conteos y memoria

Antes de medir, pensé que con 10 veces más ventas habría más o menos 10 veces más operaciones. `totalVendidoConteo` hace 2 operaciones por venta, así que sube exactamente 10 veces. `ventaMayorConteo` también debería subir cerca de 10 veces. `totalPorCiudadConteo` hace hasta 3 operaciones por venta, así que también sube cerca de 10 veces. No espero que suban 100 veces porque no comparan cada venta con todas las demás.

| n | Total vendido | Venta mayor | Total por ciudad | Primera venta |
|---:|---:|---:|---:|---:|
| 100 | 200 | 399 | 300 | 2 |
| 1.000 | 2.000 | 3.999 | 3.000 | 2 |
| 10.000 | 20.000 | 39.999 | 30.000 | 2 |
| 100.000 | 200.000 | 399.999 | 300.000 | 2 |

Las medidas coincidieron con mi predicción:

- `totalVendidoConteo`: 200 → 2.000 operaciones; un ciclo, O(n).
- `ventaMayorConteo`: 399 → 3.999; un ciclo, O(n).
- `totalPorCiudadConteo`: 300 → 3.000; un ciclo, O(n).
- `primeraVentaConteo`: 2 → 2; no recorre la lista, O(1).

No son O(n²) porque no tienen ciclos uno dentro de otro.

No cuento como memoria extra el arreglo que recibe la función. Usan O(1): `valorVenta`, los indicadores de un ciclo y `totalVendidoConteo`, `ventaMayorConteo` y `primeraVentaConteo`. Usan O(n): versiones `M`, `totalCiudadCadena`, `ventasDelDia` y las funciones de clientes. `totalPorCiudad` y `totalPorCiudadConteo` guardan O(c); las agrupaciones por producto, O(p); las de clientes, O(u). c, p y u son cantidades distintas y no superan n. `topProductosPorValor` ordena todos los productos aunque al final devuelva k.

## Clientes recurrentes

### Entender

- **Entrada:** lista de ventas con cliente y cantidad.
- **Salida:** clientes que compraron más de una vez, sin repetirlos y en el orden en que aparecen.
- **Reglas:** las versiones nuevas no cuentan cantidad 0 y no cambian la lista. `C01` y `c01` son distintos. La original sí cuenta cantidad 0.

### Ejemplos y casos borde

| Ventas | Versiones optimizadas | Versión original |
|---|---|---|
| Lista vacía | `[]` | `[]` |
| `C01` una vez | `[]` | `[]` |
| `C01,C02` | `[]` | `[]` |
| `C01,C01,C01` | `[C01]` | `[C01]` |
| `C02,C01,C02,C01` | `[C02,C01]` | `[C02,C01]` |
| `C01` con cantidad 0 y `C01` con cantidad 1 | `[]` | `[C01]` |

Con los 12 datos del Día 1, la versión original devuelve `[C01, C02, C03]`. En este caso coincide con las versiones optimizadas porque C06 solo tiene una fila de cantidad 0.

Ejecuté `node src/verificar.js`. Ordené las listas antes de compararlas para que el orden distinto no afectara la prueba. Las tres versiones dieron el mismo resultado con los datos del Día 1 y con 5.000 ventas generadas.

### Fuerza bruta

La versión original compara cada venta con las que vienen después. Si encuentra el mismo cliente, usa `includes` para revisar si ya lo guardó.

Probé cinco ventas: `C01`, `C02`, `C03`, `C01` y `C04`.

| Venta | Comparaciones entre ventas |
|---|---:|
| 1 (`C01`) | 4 |
| 2 (`C02`) | 3 |
| 3 (`C03`) | 2 |
| 4 (`C01`) | 1 |
| **Total** | **10** |

El resultado es `[C01]`. Con n ventas, los ciclos comparan `n(n-1)/2` parejas: eso es O(n²). `includes` hace búsquedas extra y, en el peor caso, la función puede llegar a O(n³). La lista puede guardar hasta n clientes.

### Idea para optimizar

Se repiten las comparaciones y las búsquedas. Para mejorarlo, se puede recorrer la lista una vez y contar las compras válidas de cada cliente en un `Map`. Al final, se devuelven los clientes con más de una compra. Las versiones nuevas hacen esto: tardan O(n) en promedio y usan O(u) de memoria, donde u es el número de clientes distintos.

### Intercambio entre tiempo y memoria

La versión nueva guarda los clientes para no buscarlos varias veces. Usa más memoria, pero termina más rápido. Si hay más clientes, necesita guardar más datos.

### Revisión de un compañero

**Observación:** la versión original cuenta las filas con cantidad 0, pero las optimizadas no. Por eso pueden dar resultados distintos.

**Respuesta:** lo comprobé con dos ventas de C01 y cantidad 0: la original devolvió `[C01]`; las versiones con `Map` y `Set` devolvieron `[]`. La observación es correcta. Mantengo la original para compararla con el código del compañero.

Medí las tres versiones con los mismos datos en cada tamaño. La original tardó unos 34 s con 100.000 ventas. Los tiempos pueden cambiar:

| Ventas | Tiempo | Al duplicar |
|---:|---:|---:|
| 1.000 | 4,547 ms | — |
| 2.000 | 11,470 ms | ≈2,5× |
| 4.000 | 30,560 ms | ≈2,7× |
| 8.000 | 135,923 ms | ≈4,4× |
| 16.000 | 569,033 ms | ≈4,2× |

Al duplicar las ventas, el tiempo aumenta. De 8.000 a 16.000 fue casi 4 veces mayor. Esto se parece a O(n²), porque hay muchas parejas que comparar.

Antes calculé 22 s para 100.000 ventas, pero tardaron 34,166 s. Para un millón calculo unos 57 min y no lo probé.

| n | Pares original | Original | `Map` | `Set` |
|---:|---:|---:|---:|---:|
| 1.000 | 499.500 | 8,719 ms | 0,285 ms | 0,169 ms |
| 10.000 | 49.995.000 | 209,167 ms | 1,35 ms | 1,651 ms |
| 100.000 | 4.999.950.000 | 34,166 s* | 13,415 ms | 10,053 ms |

*Estimación para un millón, no una prueba: original, `34,166 s × 100` ≈ 57 min; `Map`, 0,13 s; `Set`, 0,10 s.

### Conclusión para la gerente

El reporte se demora porque vuelve a revisar muchas ventas para encontrar a los clientes que compraron más de una vez. Mientras más ventas hay, más tarda. Con 100.000 ventas tardó cerca de 35 segundos; con un millón podría tardar cerca de una hora. La versión mejorada revisa la lista una sola vez y es mucho más rápida.

## Catálogo, producto estrella y cupón

Precios: Origen Nariño 250 g $26.000; Origen Huila 500 g $42.000; Origen Sierra 500 g $45.000; filtros de papel x100 $18.000; taza de cerámica $35.000; Origen Huila 1 kg $79.000; prensa francesa $95.000; molino manual $120.000.

### Combo para la tarjeta regalo

`comboRegalo(catalogo, valor)` prueba productos de dos en dos. No usa el mismo producto dos veces. Si encuentra dos precios que suman el valor, devuelve sus nombres; si no, devuelve `null`.

Si hay n productos, en el peor caso prueba muchas parejas: su tiempo es O(n²). Solo devuelve dos productos, así que usa O(1) memoria extra. La otra versión, `comboRegaloFuerzaBruta`, guarda todas las parejas que encuentra; si encuentra m parejas, usa O(m) memoria.

La versión mejorada, `comboRegaloOptimizado`, usa un `Map` para recordar los productos que ya revisó:

1. Toma un producto y calcula cuánto dinero falta.
2. Busca ese precio en el `Map`.
3. Si lo encuentra, devuelve los dos productos. Si no, guarda el producto actual y sigue. Como guarda el producto después de buscar, no lo combina consigo mismo.

Pruebas: con $87.000 devuelve Origen Huila 500 g + Origen Sierra 500 g; con $61.000 devuelve Origen Nariño 250 g + taza de cerámica; con $62.000 devuelve `null`.

Traza para $87.000:

1. Nariño cuesta $26.000. Faltan $61.000; todavía no lo tengo guardado. Guardo Nariño.
2. Huila cuesta $42.000. Faltan $45.000; todavía no lo tengo guardado. Guardo Huila.
3. Sierra cuesta $45.000. Faltan $42.000; Huila está guardado. Devuelvo Huila + Sierra.

Como la versión mejorada revisa cada producto una vez, tarda O(n) en promedio. El `Map` guarda hasta n productos, así que usa O(n) memoria.

### Producto estrella por ciudad

`productoEstrellaPorCiudad` cuenta cuántas veces aparece cada producto en cada ciudad y luego elige el que tiene el conteo más alto. No cuenta ventas con cantidad 0. Si dos productos empatan, gana el que apareció primero.

Recorre las ventas y sus conteos, por eso tarda O(n) en promedio y usa O(n) memoria. Día 1: Medellín → Origen Huila 500 g; Bogotá → Origen Nariño 250 g; Cali → prensa francesa; Pereira → Origen Huila 500 g. Sin ventas devuelve `{}`.

### Primer cliente que compró una sola vez

`primerClienteUnico` hace dos recorridos:

1. Cuenta en un `Map` las ventas de cada cliente. Solo cuenta las que tienen cantidad mayor que 0.
2. Vuelve al inicio y devuelve el primer cliente cuyo conteo es 1.

Son dos recorridos de n ventas; por eso tarda O(n) en promedio. El `Map` guarda los u clientes distintos, así que usa O(u) memoria. En los datos del Día 1 devuelve C04. Si no hay ventas o ningún cliente compró una sola vez, devuelve `null`.

## Mejor semana de septiembre

Totales diarios (miles de pesos): 320, 410, 280, 390, 510, 620, 700, 300, 290, 450, 480, 530, 610, 680, 350, 330, 420, 470, 560, 640, 710, 380, 360, 440, 500, 590, 650, 720, 400, 370. Aquí, `n` es la cantidad de días y `k` la cantidad de días que tiene cada grupo.

`mejorSemanaBruta(dias,k)` prueba cada grupo de k días y vuelve a sumar sus valores desde cero. En el peor caso hace O((n−k+1)×k) trabajo porque vuelve a sumar cada grupo. Usa O(1) memoria extra: no crea otra lista que crezca con los datos. Si k es fijo, el tiempo es O(n). Si k no es un número entero positivo o es mayor que la cantidad de días, devuelve `null`.

`mejorSemana(dias,k)` suma primero los primeros k días. Para mover el grupo un día, resta el día que queda atrás y suma el nuevo día. Así no vuelve a sumar todo. Revisa la lista una vez: tarda O(n) y usa O(1) memoria extra. Devuelve el total más alto y el día en que empieza la semana; si hay empate, deja la primera.

Con los datos de septiembre, las dos versiones encontraron un total de 3.670 (miles de pesos); la ventana empieza el día 24 y termina el 30.

Así cambian las primeras ventanas (miles de pesos):

```text
1: [320 410 280 390 510 620 700] → 3.230
2:  320 [410 280 390 510 620 700 300] → 3.210
3:  320  410 [280 390 510 620 700 300 290] → 3.090
```

Al mover la ventana: 3.230−320+300=3.210; luego 3.210−410+290=3.090. También probé 100.000 días generados al azar (valores de 0 a 1.000): las dos versiones dieron 6.459 y la semana empieza el día 3.392. Para medir, primero corrí cada versión 5 veces sin contar esos tiempos. Después hice 15 rondas de 10 llamadas. En esta prueba, la fuerza bruta tardó 1,066 ms y la ventana deslizante 0,119 ms; la segunda fue casi 9 veces más rápida. Los tiempos pueden cambiar según el equipo.

## Par más cercano al presupuesto

`parMasCercano` hace una copia del catálogo y la ordena por precio, del más barato al más caro. Así no cambia el catálogo original. Después pone un puntero (una posición de la lista) en cada extremo:

En esta parte, `n` es la cantidad de productos del catálogo.

- Si los dos precios suman más que el presupuesto, mueve el puntero del producto más caro hacia la izquierda.
- Si la suma cabe en el presupuesto, guarda ese par si es el mejor hasta ahora y mueve el puntero del producto más barato hacia la derecha.

Devuelve dos productos distintos o `null` si no encuentra un par que quepa. Nunca supera el presupuesto.

Ordenar cuesta O(n log n). Mover los punteros cuesta O(n), porque avanzan por la lista. Como primero hay que ordenar, el tiempo total es O(n log n). La copia ocupa O(n) memoria: si hay más productos, la copia también crece.

Resultados: $100.000 → filtros x100 + Huila 1 kg = $97.000; $140.000 → Sierra 500 g + prensa = $140.000; $40.000 → `null` porque los dos más baratos suman $44.000.

Traza para $100.000 (precios en miles; si pasa el presupuesto bajo el derecho; si cabe, avanzo el izquierdo para buscar una suma mayor):

| Izq. | Der. | Suma | Qué hice |
|---|---|---:|---|
| Filtros 18 | Molino 120 | 138 | Bajo derecho |
| Filtros 18 | Prensa 95 | 113 | Bajo derecho |
| Filtros 18 | Huila 1 kg 79 | 97 | Guardo 97; subo izquierdo |
| Nariño 26 | Huila 1 kg 79 | 105 | Bajo derecho |
| Nariño 26 | Sierra 45 | 71 | Conservo 97; subo izquierdo |
| Taza 35 | Sierra 45 | 80 | Conservo 97; subo izquierdo |
| Huila 500 g 42 | Sierra 45 | 87 | Conservo 97; se cruzan |

El par queda $3.000 por debajo del presupuesto.

## Cierre de la semana: 12 MiniRetos

Un `Map` me ayuda a guardar un dato con su cuenta. Un `Set` guarda datos sin repetir.

| MiniReto | Qué hice | Cómo lo hice |
|---|---|---|
| 1. Datos y casos especiales | Preparé la lista de ventas. | Revisé qué significa cada dato y encontré la ciudad escrita de dos formas y una cantidad en cero. |
| 2. Números del día | Calculé ventas, unidades, venta más grande, promedio y totales por ciudad. | Recorrí las ventas una por una. Salté las de cantidad cero y probé también una lista vacía. |
| 3. Del ciclo al método | Hice los mismos cálculos con métodos de arreglos y agrupé por ciudad y producto. | Comparé las respuestas con las de los ciclos. También miré que algunos métodos crean listas temporales. |
| 4. Reporte v0.1 | Mostré los primeros resultados en la terminal. | Junté los cálculos y corregí ciudades repetidas y un promedio que no daba un número (`NaN`). |
| 5. Medir el trabajo | Creé ventas de prueba y conté operaciones. | Probé listas de distintos tamaños y conté cuántas veces revisaba el programa los datos. |
| 6. Encontrar lo lento | Revisé la búsqueda de clientes repetidos. | Medí la versión inicial y vi que comparar ventas entre sí se vuelve lento cuando hay muchas. |
| 7. Tiempo y memoria | Comparé dos formas de sumar ventas por ciudad. | Revisé el tiempo y las listas extra. Elegí la versión que recorre los datos una vez. |
| 8. Informe v0.2 | Escribí el informe de rendimiento. | Anoté tiempos, memoria y qué partes podrían tardar más si crecen los datos. |
| 9. Clientes recurrentes | Hice versiones con `Map` y `Set`. | Guardé cada cliente mientras recorría las ventas, en vez de comparar todas las parejas. Luego comparé las respuestas. |
| 10. Análisis comercial | Agregué el combo de regalo, el producto más vendido por ciudad y el cliente para cupón. | Para el combo, guardé precios en un `Map` y busqué el que faltaba. También usé conteos para elegir productos y clientes. |
| 11. Semana y presupuesto | Busqué la mejor semana y el par de productos que más se acerca al presupuesto. | Para la semana, quité el día que salía y sumé el que entraba. Para los productos, ordené los precios y moví dos punteros. |
| 12. Reporte v1.0 | Uní los análisis en el reporte final. | Añadí el modo con ventas reales o generadas, probé el reporte y documenté cómo usarlo y cuánto tarda. |

Los retos 1–4 formaron los datos y el primer reporte. Los retos 5–8 sirvieron para medirlo y encontrar qué mejorar. En los retos 9–11 hice las mejoras. En el reto 12 reuní todo en Café Origen v1.0.
