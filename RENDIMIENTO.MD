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
