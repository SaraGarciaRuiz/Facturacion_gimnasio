"use strict";
// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Hotel, Gimnasio, Taller, Autoescuela o Restaurante)
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

const configuracion = Object.freeze({
    iva: 0.21,
    moneda:{ codigo: "EUR" }
});
console.log(Object.isFrozen(configuracion));

const nombre = "Pilates reformer";
const cif = "B12345678";
const ciudad = "Granada";
const iban = "ES12 1212 3232 1331 1394";
const socio = {
    nombreSocio: nombre,
    tarifa: ["Completa", "Mañanas"]
};

const reciboCuota = {
    numero: "RC-001",
    fecha: "2/12/2026", 
    cliente: {
        nombre: "Lea López", 
        nif: "12547858D", 
        email: "lea.lópez@email.com", 
    }, 
    socio: socio,
    concepto: "Cuota mensual",
    tarifa: socio.tarifa[0],
    meses: "Diciembre",
    precioUnitario: 35 ,
    pagada: false
};
console.log(reciboCuota.numero);
console.log(reciboCuota.cliente.nombre);
console.log(reciboCuota.socio.nombreSocio);
console.log(reciboCuota["precioUnitario"]);
console.log(reciboCuota.cliente["email"]);

const campo = "unidades";
console.log(reciboCuota[campo]);
console.log(reciboCuota.campo);

reciboCuota.pagada = true;
console.log(reciboCuota.pagada);
reciboCuota.formaPago = "Tarjeta";
console.log(reciboCuota.formaPago);
reciboCuota.notas = "Cliente con asma";
delete reciboCuota.notas;

pintarFicha("#ficha-principal", `Recibo ${reciboCuota.numero}`, {
    Fecha: reciboCuota.fecha,
    Cliente: reciboCuota.cliente.nombre,
    NIF: reciboCuota.cliente.nif,
    Socio: reciboCuota.socio.nombreSocio,
    Tarifa: reciboCuota.tarifa,
    Concepto: reciboCuota.concepto,
    Meses: reciboCuota.meses,
    Precio: `${reciboCuota.precioUnitario.toFixed(2)} ${configuracion.moneda.codigo}`,
    Importe: `${reciboCuota.precioUnitario * 1.21} ${configuracion.moneda.codigo}`,
    Pagada: reciboCuota.pagada ? "Sí" : "No",
    "Forma de pago": reciboCuota.formaPago || "Pendiente"
});

//copia
const copia = reciboCuota;
console.log(copia === reciboCuota);

//copia superficial - no es suficiente porque solo vuelca las propiedades, pero no lo copia, además de ser una copia superficial, solo copia el primer nivel, si una propiedad tiene otro objeto, ese objeto no se copia, sino que se referencia apuntando al original
const copiaSuperficial = {... reciboCuota, numero: "RC-002"};
console.log(copiaSuperficial === reciboCuota);
console.log(copiaSuperficial.cliente === reciboCuota.cliente);

// clonar una factura
const duplicado = structuredClone(reciboCuota);
duplicado.numero = "RC-002";
duplicado.meses = "Enero";
duplicado.cliente.tarifa = "Mañanas";

console.log(reciboCuota.numero, reciboCuota.cliente.email);
console.log(duplicado.numero, duplicado.cliente.email);

pintarFicha("#oferta", `Recibo ${duplicado.numero}`, {
    Fecha: duplicado.fecha,
    Cliente: duplicado.cliente.nombre,
    NIF: duplicado.cliente.nif,
    Tarifa: duplicado.tarifa,
    Concepto: duplicado.concepto,
    Meses: duplicado.meses,
    Precio: `${duplicado.precioUnitario.toFixed(2)} ${configuracion.moneda.codigo}`,
    Importe: `${duplicado.precioUnitario * 1.21} ${configuracion.moneda.codigo}`,
    Pagada: duplicado.pagada ? "Sí" : "No",
    "Forma de pago": duplicado.formaPago || "Pendiente"
});

/*calcular importes con metodos y this.*/
const operaciones ={
    calcularDescuento(){
        return this.precioUnitario * 0.90;
    },   
    calcularIva(){
        return this.calcularDescuento() * configuracion.iva;

    },
    calcularTotal(){
        return this.calcularDescuento() + this.calcularIva();
    }
};

reciboCuota.calcularDescuento = operaciones.calcularDescuento;
reciboCuota.calcularIva = operaciones.calcularIva;
reciboCuota.calcularTotal = operaciones.calcularTotal;

duplicado.calcularDescuento = operaciones.calcularDescuento;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

console.log(reciboCuota.calcularDescuento());
console.log(duplicado.calcularDescuento());

function pintarFacturas(){
pintarFicha("#ficha-principal", `Recibo ${reciboCuota.numero}`, {
    Fecha: reciboCuota.fecha,
    Cliente: reciboCuota.cliente.nombre,
    NIF: reciboCuota.cliente.nif,
    Socio: reciboCuota.socio.nombreSocio,
    Tarifa: reciboCuota.tarifa,
    Concepto: reciboCuota.concepto,
    Meses: reciboCuota.meses,
    Precio: `${reciboCuota.precioUnitario.toFixed(2)} ${configuracion.moneda.codigo}`,
    Importe: `${reciboCuota.precioUnitario * 1.21} ${configuracion.moneda.codigo}`,
    Pagada: reciboCuota.pagada ? "Sí" : "No",
    "Forma de pago": reciboCuota.formaPago || "Pendiente",
    Descuento: `${reciboCuota.calcularDescuento().toFixed(2)} ${configuracion.moneda.codigo}`,
    IVA: `${reciboCuota.calcularIva().toFixed(2)} ${configuracion.moneda.codigo}`,
    Total: `${reciboCuota.calcularTotal().toFixed(2)} ${configuracion.moneda.codigo}`
});

pintarFicha("#oferta", `Recibo ${duplicado.numero}`, {
    Fecha: duplicado.fecha,
    Cliente: duplicado.cliente.nombre,
    NIF: duplicado.cliente.nif,
    Tarifa: duplicado.tarifa,
    Concepto: duplicado.concepto,
    Meses: duplicado.meses,
    Precio: `${duplicado.precioUnitario.toFixed(2)} ${configuracion.moneda.codigo}`,
    Importe: `${duplicado.precioUnitario * 1.21} ${configuracion.moneda.codigo}`,
    Pagada: duplicado.pagada ? "Sí" : "No",
    "Forma de pago": duplicado.formaPago || "Pendiente",
    Total: `${duplicado.calcularTotal().toFixed(2)} ${configuracion.moneda.codigo}`
});

}


pintarFacturas();

console.log(reciboCuota.socio.domiciliacion?.iban);
console.log(reciboCuota.socio.domiciliacion?.iban ?? "Pago en recepción");

const {numero, concepto} = reciboCuota;
console.log(numero, concepto);

const {socio: numeroSocio, tarifa = "Completa" } = duplicado;
console.log(numeroSocio, tarifa);

function calcularTotales(operaciones){
    return{
        base: operaciones.calcularDescuento(),
        iva: operaciones.calcularIva(),
        total: operaciones.calcularTotal()
    };
}

function pintarResumen(selector, {
    numero,
    fecha, 
    concepto,
    unidades,
    cliente: {nombre, nif, direccion, telefono = "Sin indicar" }
}, {base, iva, total }) {
    const [anio, mes, dia] = fecha.split("-");
    const { moneda } = configuracion;

    pintarFicha(selector, `Recibo ${numero}`, {
        Fecha: `${dia}/${mes}/${anio}`,
        Cliente: `${nombre} (${nif})}`,
        "Envío a": direccion?.ciudad ?? "Sin indicar",
        Teléfono: telefono,
        Concepto: concepto,
        Unidades: unidades,
        Base: `${base} ${moneda}`,
        IVA: `${iva} ${moneda}`,
        Total: `${total} ${moneda}`
    });
}

function pintarFacturas2(){
    pintarResumen("#resumen-principal", reciboCuota, calcularTotales(reciboCuota));
    pintarResumen("#resumen-oferta", duplicado, calcularTotales(duplicado));
}
pintarFacturas2();
