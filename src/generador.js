const { catalogo } = require("./catalogo");

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

function aleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegir(lista) {
  return lista[aleatorio(0, lista.length - 1)];
}

function generarVentas(n) {
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero seguro mayor o igual que cero.");
  }

  const maxClientes = Math.max(1, Math.floor(n / 3));
  const ventas = [];

  for (let i = 0; i < n; i++) {
    const producto = elegir(catalogo);
    const numeroCliente = aleatorio(1, maxClientes);

    ventas.push({
      id: i + 1,
      fecha: `2026-09-${String(aleatorio(1, 30)).padStart(2, "0")}`,
      cliente: numeroCliente < 10 ? `C0${numeroCliente}` : `C${numeroCliente}`,
      producto: producto.producto,
      ciudad: elegir(ciudades),
      cantidad: aleatorio(1, 5),
      precio: producto.precio
    });
  }

  return ventas;
}

module.exports = { generarVentas };
