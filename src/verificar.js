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

let ventasGeneradas = generarVentas(10000);
comparar(
  "totalCiudad (Medellín, 10.000 ventas)",
  totalCiudadUnaPasada(ventasGeneradas, "Medellín"),
  totalCiudadCadena(ventasGeneradas, "Medellín")
);

function arreglosIguales(arreglo1, arreglo2) {
  if (arreglo1.length != arreglo2.length) {
    return false;
  }

  for (let i = 0; i < arreglo1.length; i++) {
    if (arreglo1[i] != arreglo2[i]) {
      return false;
    }
  }

  return true;
}

function compararClientesRecurrentes(nombre, arreglo) {
  let resultado1 = clientesRecurrentesOriginal(arreglo);
  let resultado2 = clientesRecurrentes(arreglo);
  let resultado3 = clientesRecurrentesSet(arreglo);

  resultado1.sort();
  resultado2.sort();
  resultado3.sort();

  let estado = "OK";
  if (arreglosIguales(resultado1, resultado2) == false ||
      arreglosIguales(resultado1, resultado3) == false) {
    estado = "DIFERENTE";
  }

  console.log(nombre + " -> " + estado);
  if (estado != "OK") {
    process.exitCode = 1;
  }
}

compararClientesRecurrentes("Clientes recurrentes (Día 1)", ventas);
compararClientesRecurrentes("Clientes recurrentes (5.000 ventas)", generarVentas(5000));
