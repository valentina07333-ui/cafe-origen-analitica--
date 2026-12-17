let datos = require("./datos");
let analitica = require("./analitica");
let assert = require("node:assert/strict");

let ventas = datos.ventas;
let unaVenta = [ventas[0]];
let vacio = [];
let ventaCiudad = [
  { ciudad: "medellín ", cantidad: 3, precio: 45000 }
];

assert.equal(ventas[4].ciudad, "medellín ");
assert.equal(analitica.ventasPorCiudad(ventas, "Medellín"), 356000);
assert.equal(analitica.ticketPromedio(vacio), 0);
assert.equal(analitica.ventaMayor(vacio), null);
console.log("PASS: espacio final en ciudad y casos vacíos");

console.log("Resultados (todas, una, vacías):");
console.log("Valor:", analitica.valorVenta(ventas[0]));
console.log("Clientes recurrentes:", analitica.clientesRecurrentesOriginal(ventas));

console.log("Total:",
  analitica.totalVendido(ventas),
  analitica.totalVendido(unaVenta),
  analitica.totalVendido(vacio));

console.log("Unidades:",
  analitica.unidadesVendidas(ventas),
  analitica.unidadesVendidas(unaVenta),
  analitica.unidadesVendidas(vacio));

console.log("Mayor:",
  analitica.ventaMayor(ventas).id,
  analitica.ventaMayor(unaVenta).id,
  analitica.ventaMayor(vacio));

console.log("Promedio:",
  analitica.ticketPromedio(ventas),
  analitica.ticketPromedio(unaVenta),
  analitica.ticketPromedio(vacio));

console.log("Medellín:",
  analitica.ventasPorCiudad(ventas, "Medellín"),
  analitica.ventasPorCiudad(unaVenta, "Medellín"),
  analitica.ventasPorCiudad(vacio, "Medellín"));

console.log("Medellín con espacios:", analitica.ventasPorCiudad(ventaCiudad, " Medellín "));
