# Café Origen Analítica v1.0

Herramienta para revisar las ventas de café y accesorios de Café Origen. Muestra los resultados en la terminal. Está hecha con JavaScript y Node.js; incluye ventas de ejemplo y puede crear más datos para probar.

## Cómo ejecutarlo

```bash
node src/reporte.js        # usa las 12 ventas de ejemplo
node src/reporte.js 100000 # genera y analiza 100.000 ventas
```

Para generar ventas, escribe un número entero mayor que 0. Por ejemplo: `node src/reporte.js 5000`. Los datos generados cambian cada vez.

## Qué muestra

- ¿Cuánto dinero y cuántas unidades se vendieron?
- ¿Cuál fue la venta más grande y cuánto se vendió, en promedio, por compra?
- ¿Cuánto se vendió en cada ciudad?
- ¿Qué productos vendieron más unidades o generaron más dinero?
- ¿Qué pasó en un día con ventas y en otro sin ventas?
- ¿Qué clientes compraron varias veces?
- ¿Qué producto se vendió más en cada ciudad?
- ¿Qué productos forman un regalo y cuáles se acercan más a un presupuesto sin pasarse?
- ¿Cuál fue la semana con más ventas en septiembre?

Las filas con cantidad 0 no cuentan como ventas. También junto nombres de ciudad que solo cambian en mayúsculas o espacios, como `Medellín` y `medellín`.

## Estructura del proyecto

```text
cafe-origen-analitica/
├── src/
│   ├── analitica.js   # funciones de análisis
│   ├── catalogo.js    # productos y precios
│   ├── datos.js       # 12 ventas de ejemplo
│   ├── explorar.js    # inspección de la muestra
│   ├── generador.js   # ventas aleatorias
│   ├── medir.js       # conteos y mediciones
│   ├── pruebas.js     # pruebas automatizadas
│   ├── reporte.js     # reporte final
│   └── verificar.js   # compara implementaciones
├── bitacora.md        # decisiones, ejemplos y trazas
├── README.md          # guía del producto
└── RENDIMIENTO.md     # complejidades y mediciones
```

## Requisitos

- Tener Node.js y una terminal.
- No hace falta instalar paquetes.

## Desde cero

```bash
git clone https://github.com/valentina07333-ui/cafe-origen-analitica--.git
cd cafe-origen-analitica--
node src/reporte.js
node src/reporte.js 100000
```
