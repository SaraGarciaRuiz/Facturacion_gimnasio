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
    Precio: `${reciboCuota.precioUnitario} ${configuracion.moneda.codigo}`,
    Importe: `${reciboCuota.precioUnitario * 1.21} ${configuracion.moneda.codigo}`,
    Pagada: reciboCuota.pagada ? "Sí" : "No",
    "Forma de pago": reciboCuota.formaPago || "Pendiente"
});