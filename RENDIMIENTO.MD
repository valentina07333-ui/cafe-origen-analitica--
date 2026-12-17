# Rendimiento

Este informe muestra cuánto trabajo y memoria necesita cada función. En la tabla, `n` es la cantidad de datos, `u` los clientes distintos, `c` las ciudades distintas, `p` los productos distintos y `L` la longitud de un texto. O(n) suele significar que el trabajo crece junto con la lista; O(n²) suele aparecer cuando se comparan muchos pares. Para la memoria, O(1) significa que el espacio extra se mantiene casi igual, y O(n) que crece con los datos. No cuento la lista que la función recibe, pero sí las listas u objetos que crea.

Los tiempos son aproximados y pueden cambiar en otra corrida. Las funciones `clientesRecurrentes` y `clientesRecurrentesSet` se midieron con la misma lista. `totalCiudadCadena` está para comparar; el reporte usa `totalCiudadUnaPasada`. Las filas que terminan en `Conteo` también muestran cuántas operaciones se contaron.

| Función | Qué hace | Tiempo (Big O) | Memoria extra (Big O) | Por qué | Medición |
|---|---|---|---|---|---:|
| `valorVenta` | Calcula el valor de una venta. | O(1) | O(1) | Solo multiplica cantidad por precio. | 0,038 ms |
| `totalVendido` | Suma el valor de las ventas válidas. | O(n) | O(1) | Revisa las ventas y lleva un total. | 2,936 ms |
| `unidadesVendidas` | Suma las unidades vendidas. | O(n) | O(1) | Revisa las ventas y lleva la suma. | 1,166 ms |
| `ventaMayor` | Encuentra la venta de mayor valor. | O(n) | O(1) | Va guardando cuál es la mayor que ha visto. | 0,416 ms |
| `ticketPromedio` | Calcula el promedio por venta válida. | O(n) | O(1) | Guarda la suma y cuántas ventas contó. | 1,078 ms |
| `normalizarTexto` | Quita espacios sobrantes y pasa el texto a minúsculas. | O(L) | O(L) | Revisa y crea el texto normalizado. | No medido |
| `ventasPorCiudad` | Suma las ventas válidas de una ciudad. | O(n) | O(1) | Mira todas las ventas y suma las de esa ciudad. | 0,958 ms |
| `totalVendidoM` | Suma las ventas válidas con `filter` y `reduce`. | O(n) | O(n) | `filter` arma una lista aparte antes de sumar. | 11,753 ms |
| `unidadesVendidasM` | Suma unidades con `filter` y `reduce`. | O(n) | O(n) | También arma una lista temporal con `filter`. | 0,858 ms |
| `ventasPorCiudadM` | Suma las ventas de una ciudad con `filter` y `reduce`. | O(n) | O(n) | Primero guarda las ventas que coinciden y después las suma. | 1,790 ms |
| `totalCiudadUnaPasada` | Suma las ventas válidas de una ciudad. | O(n) | O(1) | Revisa cada venta una vez y solo guarda la suma. | 1,433 ms |
| `totalCiudadCadena` | Suma las ventas válidas de una ciudad usando métodos. | O(n) | O(n) | `map` y `filter` revisan todas las ventas. Los otros dos métodos revisan las que pasaron el filtro. Crea tres listas. | 2,592 ms |
| `convertirNombreCiudad` | Limpia el nombre y pone mayúscula al inicio. | O(L) | O(L) | Normaliza el texto y construye el nombre para mostrarlo. | No medido |
| `totalPorCiudad` | Suma las ventas por ciudad. | O(n) | O(c), hasta O(n) | Guarda un total por ciudad; en el peor caso hay tantas ciudades como ventas. | 2,306 ms |
| `unidadesPorProducto` | Suma las unidades de cada producto. | O(n) | O(p), hasta O(n) | Guarda un total por producto; puede haber tantos productos como ventas. | 1,178 ms |
| `topProductosPorValor` | Ordena los productos por valor y devuelve los primeros k. | O(n + p log p) | O(p), hasta O(n) | Suma por producto y ordena una copia de las p entradas antes de devolver las primeras k. | 1,113 ms |
| `ventasDelDia` | Busca las ventas válidas de una fecha y las devuelve. | O(n) | O(n) | Revisa todas las ventas y arma una lista con las de ese día. | 0,612 ms |
| `totalVendidoConteo` | Suma las ventas y cuenta visitas y comparaciones. | O(n) | O(1) | Recorre la lista y actualiza el total y el contador. | 0,563 ms; 20.000 operaciones |
| `ventaMayorConteo` | Busca la venta mayor y cuenta visitas y comparaciones. | O(n) | O(1) | Recorre la lista y se queda con la mayor. | 0,633 ms; 39.999 operaciones |
| `totalPorCiudadConteo` | Suma por ciudad y cuenta algunas operaciones. | O(n) | O(c), hasta O(n) | Recorre las ventas y guarda un total por ciudad. | 1,569 ms; 30.000 operaciones |
| `primeraVentaConteo` | Devuelve la primera venta si existe. | O(1) | O(1) | Solo mira si la lista está vacía y accede al primer elemento. | 0,019 ms; 2 operaciones |
| `comprasPorCliente` | Cuenta las compras válidas de cada cliente. | O(n) promedio | O(u) | Actualiza un `Map` por cada venta con cantidad mayor que cero. | 0,557 ms |
| `clientesRecurrentesOriginal` | Busca los clientes que aparecen más de una vez. | O(n³) en el peor caso | O(u), hasta O(n) | Guarda cada cliente repetido una sola vez en una lista. | 213 ms (otra corrida) |
| `clientesRecurrentes` | Devuelve los clientes con más de una compra. | O(n) promedio | O(u) | Toma del `Map` los clientes que aparecen más de una vez. | 1,273 ms |
| `clientesRecurrentesSet` | Hace lo mismo con dos `Set`. | O(n) promedio | O(u) | Uno recuerda quién apareció; el otro, quién se repitió. | 0,697 ms |
| `productoEstrellaPorCiudad` | Devuelve el producto más vendido por ciudad. | O(n) promedio | O(n) | `Map` anidado cuenta por ciudad y producto; los empates conservan el primero. | 6,758 ms |
| `primerClienteUnico` | Busca el primer cliente con una compra. | O(n) promedio | O(u) | Dos recorridos y un `Map` de compras por cliente. | 1,34 ms |
| `comboRegalo` | Busca un par que sume el valor de la tarjeta. | O(n²) | O(1) auxiliar | Prueba pares distintos hasta encontrar uno. | No medido; catálogo |
| `comboRegaloOptimizado` | Busca un par que sume el valor de la tarjeta. | O(n) promedio | O(n) | Usa un `Map` para buscar el precio que falta. | No medido; catálogo |
| `comboRegaloFuerzaBruta` | Devuelve todos los pares que suman el objetivo. | O(n²) | O(m) de resultados + O(1) auxiliar | Prueba cada par de productos una vez; m es el número de combos. | No medido; catálogo |
| `mejorSemanaBruta` | Halla el máximo de ventanas de k días. | O((n−k+1)k) | O(1) | Vuelve a sumar cada bloque desde cero; con k fijo es O(n). | 1,066 ms; 100.000 días, k=7 |
| `mejorSemana` | Halla máximo e inicio con ventana deslizante. | O(n) | O(1) | Suma una vez y resta el día que sale; agrega el que entra. | 0,119 ms; 100.000 días, k=7 |
| `parMasCercano` | Busca el par más cercano bajo el presupuesto. | O(n log n) | O(n) | Copia y ordena los precios; después recorre la copia con dos punteros. | No medido; catálogo |
| `generarVentas` | Genera n ventas aleatorias. | O(n) | O(n) | Crea y devuelve un arreglo con n registros. | No medido |

### Memoria extra

- Sumas y contadores: O(1).
- `totalPorCiudad`: O(c), hasta O(n).
- `topProductosPorValor`: O(p), hasta O(n); guarda todos los productos antes de elegir k.
- `comboRegaloFuerzaBruta`: O(m) pares, hasta O(n²).

Los conteos no incluyen cada instrucción de JavaScript; son las visitas y comparaciones que decidí contar en `medir.js`. `u` representa los clientes distintos. Los tiempos son de una sola corrida y pueden variar, sobre todo en funciones que crean arreglos.

Probé las dos funciones con 10.000 ventas y dieron el mismo total. `totalCiudadCadena` hace cuatro pasos y crea tres listas. `totalCiudadUnaPasada` revisa cada venta una vez y no crea listas. Las dos son O(n): con más ventas, hacen más trabajo. Aunque la cadena hace cuatro pasos, ese número no cambia. Elegí la versión de una pasada porque usa menos memoria.

`clientesRecurrentes` usa un `Map` para no comparar cada venta con todas las demás.

## Proyección

No ejecuté las funciones con un millón de ventas. Para las que crecen más o menos en línea, multipliqué por 100 el tiempo medido con 10.000 ventas. Para las funciones de clientes usé también las mediciones con 100.000. Son estimaciones; los tiempos pueden variar.

| Función o reporte | Tiempo estimado con 1.000.000 de ventas |
|---|---:|
| `valorVenta` | Casi inmediato por llamada; ya está incluido en los cálculos |
| `totalVendido` | 0,29 s |
| `unidadesVendidas` | 0,12 s |
| `ventaMayor` | 0,04 s |
| `ticketPromedio` | 0,11 s |
| `ventasPorCiudad` | 0,10 s |
| `totalVendidoM` | 1,18 s |
| `unidadesVendidasM` | 0,09 s |
| `ventasPorCiudadM` | 0,18 s |
| `totalCiudadUnaPasada` | 0,14 s |
| `totalCiudadCadena` | 0,26 s |
| `totalPorCiudad` | 0,23 s |
| `productoEstrellaPorCiudad` | 0,68 s |
| `primerClienteUnico` | 0,13 s |
| `unidadesPorProducto` | 0,12 s |
| `topProductosPorValor` | 0,11 s, si hay pocos productos |
| `ventasDelDia` | 0,06 s |
| `totalVendidoConteo` | 0,06 s |
| `ventaMayorConteo` | 0,06 s |
| `totalPorCiudadConteo` | 0,16 s |
| `primeraVentaConteo` | Casi igual que ahora |
| `comprasPorCliente` | 0,04 s |
| `clientesRecurrentes` | 0,10 s |
| `clientesRecurrentesSet` | 0,07 s |
| Reporte completo v0.1 | 0,73 s |
| Reporte completo v1.0 | 1,20 s |
| `clientesRecurrentesOriginal` | Cerca de 57 min, si sigue creciendo como en la prueba |

Para `clientesRecurrentesOriginal`, usé el tiempo medido con 100.000 ventas: 34,166 s. Si al multiplicar las ventas por 10 el tiempo crece unas 100 veces, tardaría unos 3.417 s, es decir, cerca de 57 min. Esta cuenta sigue el comportamiento de los datos generados; en otros datos podría tardar más. No ejecuté esta prueba con un millón.

Los tiempos documentados para v0.1 fueron 38,23 ms con 10.000 ventas y 72,61 ms con 100.000. Volví a medir v1.0 con cinco ejecuciones por tamaño; la mediana fue 60 ms con 10.000 y 120 ms con 100.000. El proceso incluye el arranque de Node, generar los datos y ejecutar el reporte; para evitar que la terminal afecte la medida, la salida se redirigió. En el primer proceso se observa el calentamiento de Node, por lo que reporto la mediana. En esta máquina v1.0 demoró cerca de 1,57× y 1,65× respectivamente: calcula más secciones, pero sigue bajo un segundo con 100.000 ventas. No proyecto aparte los ayudantes que trabajan con un solo dato; su tiempo ya está dentro de los reportes. Las funciones que reciben un catálogo o una lista de días no trabajan con un millón de ventas.

## Riesgos

Las ordené de la que más se demora a la que menos.

1. **Mayor riesgo: `clientesRecurrentesOriginal`.** Revisa las ventas muchas veces. La medición documentada con 100.000 ventas fue de 34,166 s. Es mejor usar las versiones nuevas.
2. **Riesgo alto:** `comboRegalo` y `comboRegaloFuerzaBruta` comparan productos de dos en dos. Si el catálogo crece, pueden tardar mucho. `mejorSemanaBruta` también tarda más si se revisan muchos días.
3. **Riesgo medio:** funciones con `filter`, `map` o grupos guardan listas y datos extra. Si hay más ventas, pueden necesitar más memoria.
4. **Menor riesgo:** `totalVendido` y `totalCiudadUnaPasada` revisan las ventas una vez y solo guardan un total.

## Plan de optimización

`clientesRecurrentesOriginal` revisa varias veces las mismas ventas y puede volver a buscar al mismo cliente. Para mejorarla, se puede contar cada cliente mientras se recorren las ventas. Un `Map` puede guardar esos conteos. Al final, se devuelven los clientes con más de una compra. Aquí solo explico la idea; no cambio el código.

## Clientes recurrentes después del cambio

Antes la función comparaba cada venta con las demás. Ahora `comprasPorCliente` lleva la cuenta en un `Map`, y `clientesRecurrentes` usa esos conteos para devolver los clientes repetidos. Dejé también `clientesRecurrentesSet` para hacer lo mismo con dos `Set`. Las dos versiones entregan los clientes en el mismo orden.

En la última corrida de `node src/medir.js` con 100.000 ventas, contar las compras tardó 5,19 ms; obtener los recurrentes tardó 12,486 ms con `Map` y 6,565 ms con `Set`. La versión original se omitió en ese tamaño por su costo. Como referencia, una corrida anterior registrada en la bitácora midió 34,166 s para la original, 13,415 ms para `Map` y 10,053 ms para `Set`.

### Comparación de tiempos

Con 1.000 ventas las tres responden rápido. Con 10.000, la versión original tarda más que `Map` y `Set`. La medición de 100.000 ventas registrada en la bitácora fue de 34,166 s; otra corrida anterior dio cerca de 40 s.

| Ventas | Original | `Map` | `Set` |
|---:|---:|---:|---:|
| 1.000 | 8,719 ms | 0,285 ms | 0,169 ms |
| 10.000 | 209,167 ms | 1,35 ms | 1,651 ms |
| 100.000 | 34,166 s | 13,415 ms | 10,053 ms |

Los tiempos cambian un poco en cada corrida porque los datos se generan al azar. La medición de la versión original y las de `Map` y `Set` se hicieron en pruebas separadas.

También se ve al contar el trabajo: la versión original compara cada venta con las que vienen después. Las otras dos revisan las ventas una vez y luego recorren la lista de clientes distintos.

| Ventas | Pares revisados por la original | Trabajo de `Map` | Trabajo de `Set` |
|---:|---:|---:|---:|
| 1.000 | 499.500 | O(1.000 + u), lineal | O(1.000 + u), lineal |
| 10.000 | 49.995.000 | O(10.000 + u), lineal | O(10.000 + u), lineal |
| 100.000 | 4.999.950.000 | O(100.000 + u), lineal | O(100.000 + u), lineal |

En las nuevas versiones, u es la cantidad de clientes distintos y no puede ser mayor que n. Por eso n + u crece en línea con las ventas: O(n). Las comparaciones por pares de la original crecen como O(n²); además, `includes` puede hacer que su peor caso llegue a O(n³).

La mejora también usa memoria para guardar los clientes distintos. Es O(u), y como u puede llegar a n, en el peor caso es O(n). A cambio, `Map` y `Set` evitan volver a recorrer la lista para encontrar un cliente; esas búsquedas toman O(1) en promedio.

## Tiempo total del reporte: v0.1 y v1.0

Comparé el primer reporte, v0.1, con el reporte final, v1.0. Adapté la entrada de v0.1 para usar la misma cantidad de ventas y la misma semilla; así recibieron los mismos datos. Para medir el tiempo completo conté el inicio de Node, la creación de datos, los cálculos y la impresión del reporte. Hice 3 corridas de preparación y luego 7 mediciones; la tabla muestra el valor del medio.

| Ventas | v0.1 | v1.0 | Diferencia |
|---:|---:|---:|---:|
| 10.000 | 38,23 ms | 60 ms | v1.0 +21,77 ms (1,57×) |
| 100.000 | 72,61 ms | 120 ms | v1.0 +47,39 ms (1,65×) |

El v1.0 tarda un poco más porque también calcula clientes recurrentes, productos por ciudad, combos, cupones, la mejor semana y el par para el presupuesto. El v0.1 no tenía esas partes. Esta comparación es del reporte completo, no de una sola función. Los tiempos pueden cambiar según el equipo.
