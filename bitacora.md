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

- En la ciudad del id 5 aparece `medellín` en minúscula y en otras filas aparece `Medellín`. Voy a normalizar mayúsculas y espacios al agrupar por ciudad, pero dejaré el dato original sin cambiar.
- En el id 8 la cantidad es 0. Voy a conservar la fila, pero no la contaré como una compra en los cálculos de ventas.
- Un cliente puede aparecer en varias filas, como C01 en los ids 1, 4 y 11. Voy a contar cada fila como una compra y no voy a borrar las filas repetidas.
- C06 solo aparece en el id 8, que tiene cantidad 0. Voy a mantener el registro, pero no lo contaré como cliente con una compra válida.

## Datos que usé

Cada fila es una venta. Tiene `id` (número único, 1–12), `fecha` (texto `AAAA-MM-DD`), `cliente` (código que puede repetirse), `producto`, `ciudad`, `cantidad` y `precio` unitario en pesos colombianos. Dejé la fecha como texto porque todavía no hago cálculos con ella.

Encontré dos casos que había que cuidar. En el id 5, Medellín aparece como `medellín`; por eso normalizo espacios y mayúsculas en `analitica.js`, sin tocar `datos.js`. El id 8 tiene cantidad 0: lo dejo en los datos, pero no lo cuento como compra. C06 solo aparece en esa fila. También comprobé que C01 está en los ids 1, 4 y 11; C02 y C03 aparecen dos veces.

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

También comparé estilos. Las versiones `M` de los tres indicadores usan `filter`, `map` y `reduce`, así que