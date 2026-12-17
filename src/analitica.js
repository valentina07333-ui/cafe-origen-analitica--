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
