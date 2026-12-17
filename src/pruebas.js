let datos = require("./datos");
let analitica = require("./analitica");

let ventas = datos.ventas;
let unaVenta = [ventas[0]];
let vacio = [];
let ventaCiudad = [
  { ciudad: "medellín ", cantidad: 3, precio: 45000 }
];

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
