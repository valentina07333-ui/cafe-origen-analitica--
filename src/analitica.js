function valorVenta(venta){
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas){
    let total=0;

for(let venta of ventas){
    if(venta.cantidad>0){
        let valor=valorVenta(venta);
        total = total+valor;
    }
}
return total;
}

function unidadesVendidas(ventas){
    let totalUnidades=0;

    for(let venta of ventas){
        if (venta.cantidad>0){
            totalUnidades=totalUnidades+venta.cantidad;
        }
    }
    return totalUnidades;
}

function ventaMayor(ventas){
    let ventaMasGrande=null;
    let valorMasGrande=0;

    for(let venta of ventas){
        if(venta.cantidad>0){
            let valorDeEstaVenta=valorVenta(venta);
            if (ventaMasGrande==null){
                ventaMasGrande=venta;
                valorMasGrande=valorDeEstaVenta;
            }else{
                if (valorDeEstaVenta>valorMasGrande){
                    ventaMasGrande=venta;
                    valorMasGrande=valorDeEstaVenta;
                }
            }
        }
    }
    return ventaMasGrande;
}

function ticketPromedio(ventas){
    let totalVentas=0;
    let cantidadVentas=0;

    for(let venta of ventas){
        if(venta.cantidad>0){
            let valorDeEstaVenta=valorVenta(venta);
            totalVentas=totalVentas+valorDeEstaVenta;
            cantidadVentas=cantidadVentas+1;
        }
    }
    if(cantidadVentas==0){
        return 0;
    }
    return totalVentas/cantidadVentas
}

function normalizarTexto(texto){
    return texto.trim().toLowerCase();
}

function ventasPorCiudad(ventas, ciudad){
    let ciudadBuscada=normalizarTexto(ciudad);
    let  totalCiudad=0;

    for(let venta of ventas){
        let ciudadDeVenta=normalizarTexto(venta.ciudad);
        if(venta.cantidad>0){
            if(ciudadDeVenta==ciudadBuscada){
                let valorDeEstaVenta=valorVenta(venta);
                totalCiudad=totalCiudad+valorDeEstaVenta;
            }
        }
    }
    return totalCiudad;
}
function totalVendidoM(ventas) {
    let validas=ventas.filter(function (venta){
        return venta.cantidad>0;
    });

    let valores=validas.map(function(venta){
        return valorVenta(venta);
    });

    return valores.reduce(function(suma,valor){
        return suma+valor;
    },0);
}

function unidadesVendidasM(ventas){
    let validas=ventas.filter(function(venta){
        return venta.cantidad>0;
 });

 let cantidades=validas.map(function(venta){
    return venta.cantidad;
 });

 return cantidades.reduce(function(suma,cantidad){
    return suma+cantidad;
 },0);
}

function ventasPorCiudadM(ventas,ciudad){
    let buscada=normalizarTexto(ciudad);

    let validas=ventas.filter(function(venta){
        let ciudadVenta=normalizarTexto(venta.ciudad);
        return venta.cantidad>0 && ciudadVenta==buscada;
    });

    let valores=validas.map(function(venta){
        return valorVenta(venta);
    });

    return valores.reduce(function(suma, valor){
        return suma+valor;
    },0);
}

function totalCiudadUnaPasada(ventas,ciudad){
    let buscada =normalizarTexto(ciudad);
    let suma=0;

    for(let i=0; i<ventas.length; i++){
        let venta=ventas[i];
        let ciudadVenta=normalizarTexto(venta.ciudad);
        if (venta.cantidad>0 && ciudadVenta==buscada){
            suma=suma+valorVenta(venta);
        }
    }
    return suma;
}
function totalCiudadCadena(ventas,ciudad){
    let buscada =normalizarTexto(ciudad);
    return ventas
    .map(function(venta){
        return{
            venta:venta,
            ciudad:normalizarTexto(venta.ciudad)
        };
    })
    .filter(function(dato){
        return dato.venta.cantidad>0 && dato.ciudad==buscada;
    })
    .map(function(dato){
        return valorVenta(dato.venta);
    })
    .reduce(function(suma,valor){
        return suma+valor;
    },0);
}

function convertirNombreCiudad(ciudad){
    let texto=normalizarTexto(ciudad);
    return texto.charAt(0).toUpperCase()+texto.slice(1);
}
function totalPorCiudad(ventas){
    let resultado={};

    for(let i=0;i<ventas.length; i++){
        let venta=ventas[i];
        if(venta.cantidad>0){
            let ciudad=convertirNombreCiudad(venta.ciudad);
            if(resultado[ciudad]==null){
                resultado[ciudad]=0;
            }
            resultado[ciudad]=resultado[ciudad]+valorVenta(venta);
        }
    }
    return resultado;
}

function productoEstrellaPorCiudad(ventas){
    let productosPorCiudad= new Map();

    for(let i=0; i<ventas.length; i++){
        let venta= ventas[i];
        if(venta.cantidad>0){
            let ciudad=convertirNombreCiudad(venta.ciudad);

            if(productosPorCiudad.has(ciudad)==false){
                productosPorCiudad.set(ciudad, new Map());
            }

            let productos=productosPorCiudad.get(ciudad);
            if(productos.has(venta.producto)==false){
                productos.set(venta.producto,0);
            }

            productos.set(venta.producto, productos.get(venta.producto)+1);
        }
    }

    let resultado={};
    let ciudades=productosPorCiudad.keys();

    for(let ciudad of ciudades){
        let productos=productosPorCiudad.get(ciudad);
        let nombres= productos.keys();
        let estrella= null;
        let mayor=0;

        for(let producto of nombres){
            let veces=productos.get(producto);
            if (estrella==null || veces > mayor){
                estrella=producto;
                mayor=veces;
            }
        }

        resultado[ciudad]=estrella;
    }

    return resultado;
}

function primerClienteUnico(ventas){
    let compras= new Map();

    for(let i=0; i<ventas.length;i++){
        let venta= ventas[i];
        if (venta.cantidad>0){
            if (compras.has(venta.cliente)==false){
                compras.set(venta.cliente,0);
            }
            compras.set(venta.cliente,compras.get(venta.cliente)+1);
        }
    }

    for(let i=0;i<ventas.length; i++){
        let venta=ventas[i];
        if(venta.cantidad>0){
            if(compras.get(venta.cliente)==1){
                return venta.cliente;
            }
        }
    }
    return null;
}

function unidadesPorProducto(ventas){
    let resultado={};

    for(let i=0;i<ventas.length;i++){
        let venta=ventas[i];
        if(venta.cantidad>0){
            if(resultado[venta.producto]==null){
                resultado[venta.producto]=0;
            }
            resultado[venta.producto]=resultado[venta.producto]+venta.cantidad;
        }
    }
    return resultado;
}

function topProductosPorValor(ventas, k) {
  let valores = {};

  for (let i = 0; i < ventas.length; i++) {
    let venta = ventas[i];
    if (venta.cantidad > 0) {
      if (valores[venta.producto] == null) {
        valores[venta.producto] = 0;
      }
      valores[venta.producto] = valores[venta.producto] + valorVenta(venta);
    }
  }

  if (!Number.isInteger(k) || k <= 0) {
    return [];
  }

  let arreglo = [...Object.entries(valores)].map(function ([producto, valor]) {
    return { producto: producto, valor: valor };
  });
  arreglo.sort(function (a, b) {
    return b.valor - a.valor;
  });
  return arreglo.slice(0, k);
}


function ventasDelDia(ventas, fecha) {
  let resultado = [];
  let buscada = fecha.trim();

  for (let i = 0; i < ventas.length; i++) {
    let venta = ventas[i];
    if (venta.cantidad > 0 && venta.fecha == buscada) {
      resultado.push(venta);
    }
  }

  return resultado;
}

function totalVendidoConteo(ventas, contador) {
  let suma = 0;

  for (let i = 0; i < ventas.length; i++) {
    contador.operaciones = contador.operaciones + 1;
    contador.operaciones = contador.operaciones + 1;
    if (ventas[i].cantidad > 0) {
      suma = suma + valorVenta(ventas[i]);
    }
  }

  return suma;
}

function ventaMayorConteo(ventas, contador) {
  let mejor = null;

  for (let i = 0; i < ventas.length; i++) {
    contador.operaciones = contador.operaciones + 1;
    contador.operaciones = contador.operaciones + 1;
    if (ventas[i].cantidad > 0) {
      contador.operaciones = contador.operaciones + 1;
      if (mejor == null) {
        mejor = ventas[i];
      } else {
        contador.operaciones = contador.operaciones + 1;
        if (valorVenta(ventas[i]) > valorVenta(mejor)) {
          mejor = ventas[i];
        }
      }
    }
  }

  return mejor;
}

function totalPorCiudadConteo(ventas, contador) {
  let resultado = {};

  for (let i = 0; i < ventas.length; i++) {
    contador.operaciones = contador.operaciones + 1;
    contador.operaciones = contador.operaciones + 1;
    let venta = ventas[i];
    if (venta.cantidad > 0) {
      let ciudad = convertirNombreCiudad(venta.ciudad);
      contador.operaciones = contador.operaciones + 1;
      if (resultado[ciudad] == null) {
        resultado[ciudad] = 0;
      }
      resultado[ciudad] = resultado[ciudad] + valorVenta(venta);
    }
  }

  return resultado;
}

function primeraVentaConteo(ventas, contador) {
  contador.operaciones = contador.operaciones + 1;
  if (ventas.length == 0) {
    return null;
  }
  contador.operaciones = contador.operaciones + 1;
  return ventas[0];
}

function comprasPorCliente(ventas) {
  let resultado = new Map();

  for (let i = 0; i < ventas.length; i++) {
    let venta = ventas[i];
    if (venta.cantidad > 0) {
      if (resultado.has(venta.cliente) == false) {
        resultado.set(venta.cliente, 0);
      }
      resultado.set(venta.cliente, resultado.get(venta.cliente) + 1);
    }
  }

  return resultado;
}

function clientesRecurrentesOriginal(ventas) {
  let recurrentes = [];

  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente &&
          !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }

  return recurrentes;
}

function clientesRecurrentes(ventas) {
  let compras = comprasPorCliente(ventas);
  let resultado = [];
  let nombres = compras.keys();

  for (let cliente of nombres) {
    if (compras.get(cliente) > 1) {
      resultado.push(cliente);
    }
  }

  return resultado;
}

function clientesRecurrentesSet(ventas) {
  let resultado = [];
  let vistos = new Set();
  let repetidos = new Set();

  for (let i = 0; i < ventas.length; i++) {
    let venta = ventas[i];
    if (venta.cantidad > 0) {
      if (vistos.has(venta.cliente)) {
        repetidos.add(venta.cliente);
      }
      vistos.add(venta.cliente);
    }
  }

  let nombres = vistos.values();
  for (let cliente of nombres) {
    if (repetidos.has(cliente)) {
      resultado.push(cliente);
    }
  }

  return resultado;
}

function comboRegaloFuerzaBruta(catalogo, valor) {
  let resultado = [];

  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio == valor) {
        resultado.push([
          catalogo[i].producto,
          catalogo[j].producto
        ]);
      }
    }
  }

  return resultado;
}

function comboRegalo(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i].producto, catalogo[j].producto];
      }
    }
  }

  return null;
}

function comboRegaloOptimizado(catalogo, valor) {
  let guardados = new Map();

  for (let i = 0; i < catalogo.length; i++) {
    let faltante = valor - catalogo[i].precio;

    if (guardados.has(faltante)) {
      let anterior = guardados.get(faltante);
      if (anterior.indice != i) {
        return [anterior.producto, catalogo[i].producto];
      }
    }

    let actual = {
      indice: i,
      producto: catalogo[i].producto
    };
    guardados.set(catalogo[i].precio, actual);
  }

  return null;
}

function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
    return null;
  }

  let mejor = 0;
  let diaInicio = 0;
  let hayMejor = false;

  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma = suma + dias[j];
    }

    if (hayMejor == false || suma > mejor) {
      mejor = suma;
      diaInicio = i + 1;
      hayMejor = true;
    }
  }

  return {
    total: mejor,
    diaInicio: diaInicio
  };
}

function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
    return null;
  }

  let suma = 0;
  for (let i = 0; i < k; i++) {
    suma = suma + dias[i];
  }

  let mejor = suma;
  let inicio = 0;

  for (let i = k; i < dias.length; i++) {
    suma = suma - dias[i - k] + dias[i];
    if (suma > mejor) {
      mejor = suma;
      inicio = i - k + 1;
    }
  }

  return {
    total: mejor,
    diaInicio: inicio + 1
  };
}

function parMasCercano(precios, presupuesto) {
  if (!Array.isArray(precios) || precios.length < 2) {
    return null;
  }

  let copia = [];
  for (let i = 0; i < precios.length; i++) {
    copia.push(precios[i]);
  }

  copia.sort(function (a, b) {
    return a.precio - b.precio;
  });

  let izquierda = 0;
  let derecha = copia.length - 1;
  let mejorSuma = -Infinity;
  let mejorPar = null;

  while (izquierda < derecha) {
    let suma = copia[izquierda].precio + copia[derecha].precio;

    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [
          copia[izquierda].producto,
          copia[derecha].producto
        ];
      }
      izquierda = izquierda + 1;
    } else {
      derecha = derecha - 1;
    }
  }

  return mejorPar;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalCiudadUnaPasada,
  totalCiudadCadena,
  totalPorCiudad,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  totalVendidoConteo,
  ventaMayorConteo,
  totalPorCiudadConteo,
  primeraVentaConteo,
  comprasPorCliente,
  clientesRecurrentesOriginal,
  clientesRecurrentes,
  clientesRecurrentesSet,
  comboRegalo,
  comboRegaloFuerzaBruta,
  comboRegaloOptimizado,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};
