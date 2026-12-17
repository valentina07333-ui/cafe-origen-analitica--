let datos = require("./datos");
let generador = require("./generador");
let analitica = require("./analitica");

let ventas = datos.ventas;
let generarVentas = generador.generarVentas;
let totalVendido = analitica.totalVendido;
let unidadesVendidas = analitica.unidadesVendidas;
let ventasPorCiudad = analitica.ventasPorCiudad;
let totalVendidoM = analitica.totalVendidoM;
let unidadesVendidasM = analitica.unidadesVendidasM;
let ventasPorCiudadM = analitica.ventasPorCiudadM;
let totalCiudadCadena = analitica.totalCiudadCadena;
let totalCiudadUnaPasada = analitica.totalCiudadUnaPasada;
let clientesRecurrentes = analitica.clientesRecurrentes;
let clientesRecurrentesSet = analitica.clientesRecurrentesSet;
let clientesRecurrentesOriginal = analitica.clientesRecurrentesOriginal;

function comparar(nombre, resultadoCiclo, resultadoMetodos) {
  let estado = "DIFERENTE";
  if (resultadoCiclo == resultadoMetodos) {
    estado = "OK";
  }
  console.log(nombre + ": " + resultadoCiclo + " y " + resultadoMetodos + " -> " + estado);
  if (estado == "DIFERENTE") {
    process.exitCode = 1;
  }
}

comparar("totalVendido", totalVendido(ventas), totalVendidoM(ventas));
comparar("unidadesVendidas", unidadesVendidas(ventas), unidadesVendidasM(ventas));
comparar("ventasPorCiudad (Medellín)", ventasPorCiudad(ventas, "Medellín"), ventasPorCiudadM(ventas, "Medellín"));
