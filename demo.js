const catalogo = require("./src/dominio/catalogo");
const funciones = require("./src/dominio/funcionesCatalogo");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");

console.log("\n========== 1. CATÁLOGO DE SERVICIOS ==========");
funciones.listarCatalogo(catalogo);
console.log("Servicios registrados:", funciones.contarServicios(catalogo));
console.log("Profundidad:", funciones.profundidad(catalogo));

console.log("\n========== 2. SIMULACIÓN DE RECEPCIÓN ==========");
const llegadas = [
    { hora: "8:00", minutos: 480, mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
    { hora: "8:05", minutos: 485, mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
    { hora: "8:10", minutos: 490, mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: "8:20", minutos: 500, mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
    { hora: "8:25", minutos: 505, mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
    { hora: "8:40", minutos: 520, mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { hora: "9:00", minutos: 540, mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];
const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);
let indice = 0;
let tiempo = 480;
let turnoActual = null;
let finAtencion = 0;
const reporte = [];

while (indice < llegadas.length || recepcion.hayTurnos() || turnoActual !== null) {
    while (indice < llegadas.length && llegadas[indice].minutos <= tiempo) {
        recepcion.registrarLlegada(llegadas[indice]);
        indice++;
    }
    if (turnoActual === null && recepcion.hayTurnos()) {
        turnoActual = recepcion.llamarSiguiente();
        const espera = tiempo - turnoActual.minutos;
        reporte.push({ mascota: turnoActual.mascota, llegada: turnoActual.hora, inicio: tiempo, espera, tipo: turnoActual.tipo });
        finAtencion = tiempo + 20;
        console.log(`${turnoActual.mascota}: llegó ${turnoActual.hora}, inicia ${Math.floor(tiempo / 60)}:${String(tiempo % 60).padStart(2, "0")}, espera ${espera} minutos`);
    }
    if (turnoActual !== null && tiempo >= finAtencion) {
        const atencion = { fecha: "Sábado", motivo: turnoActual.motivo, veterinario: "Equipo médico", costo: 60000 };
        editor.agregar(turnoActual.mascota, atencion);
        turnoActual = null;
    }
    if (turnoActual !== null) tiempo = finAtencion;
    else if (indice < llegadas.length && !recepcion.hayTurnos()) tiempo = Math.max(tiempo + 1, llegadas[indice].minutos);
    else if (recepcion.hayTurnos()) tiempo++;
    else break;
}

const urgencias = reporte.filter(item => item.tipo === "Urgencia");
const generales = reporte.filter(item => item.tipo !== "Urgencia");
const promedio = grupo => grupo.length ? grupo.reduce((suma, item) => suma + item.espera, 0) / grupo.length : 0;
console.log("Espera promedio urgencias:", promedio(urgencias), "minutos");
console.log("Espera promedio generales:", promedio(generales), "minutos");

console.log("\n========== 3. CORRECCIÓN CON DESHACER Y REHACER ==========");
const correccion = { fecha: "Sábado", motivo: "Registro de prueba", veterinario: "Equipo médico", costo: 0 };
editor.agregar("Mascota equivocada", correccion);
editor.deshacer();
editor.agregar("Toby", correccion);
editor.deshacer();
editor.rehacer();
console.log("Se registró, deshizo y rehízo una acción de prueba.");

console.log("\n========== 4. HISTORIALES FINALES ==========");
for (const mascota of registro.listarMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    console.log(mascota, "- atenciones:", historial.obtenerTamanio(), "- costo:", historial.costoTotalRecursivo());
}

console.log("\n========== 5. BÚSQUEDA Y PAQUETE ==========");
console.log("Servicio Gata:", funciones.buscarServicio(catalogo, "Gata"));
console.log("Ruta:", funciones.rutaDeServicio(catalogo, "Gata"));
const cirugias = catalogo.subcategorias.find(categoria => categoria.nombre === "Cirugías");
console.log("Paquete Cirugías con 10% de descuento:", funciones.precioPaquete(cirugias));
