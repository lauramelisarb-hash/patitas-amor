const Nodo = require("../src/estructuras/Nodo");
const Lista = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const Registro = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const catalogo = require("../src/dominio/catalogo");
const f = require("../src/dominio/funcionesCatalogo");

let correctas = 0;
let fallidas = 0;
function probar(nombre, condicion) {
    if (condicion) { console.log("OK - " + nombre); correctas++; }
    else { console.log("FALLA - " + nombre); fallidas++; }
}

const nodo = new Nodo("dato");
probar("Nodo inicia siguiente en null", nodo.dato === "dato" && nodo.siguiente === null);
const lista = new Lista();
lista.agregarAlFinal(2); lista.agregarAlInicio(1); lista.agregarAlFinal(3);
probar("Lista agrega al inicio y final", lista.aArreglo().join(",") === "1,2,3");
probar("Lista busca", lista.buscar(dato => dato === 2) === 2);
lista.insertarDespuesDe(dato => dato === 2, 5);
probar("Lista inserta después", lista.aArreglo().join(",") === "1,2,5,3");
probar("Lista elimina cola", lista.eliminar(dato => dato === 3) === 3 && lista.cola.dato === 5);
probar("Lista vacía devuelve null al eliminar", new Lista().eliminar(() => true) === null);
probar("Tamaño recursivo", lista.tamanioRecursivo() === lista.obtenerTamanio());
const cola = new Cola(); cola.encolar("A"); cola.encolar("B");
probar("Cola FIFO", cola.desencolar() === "A" && cola.desencolar() === "B");
probar("Cola vacía devuelve null", cola.desencolar() === null && cola.final === null);
const pila = new Pila(); pila.apilar(1); pila.apilar(2);
probar("Pila LIFO", pila.desapilar() === 2 && pila.desapilar() === 1);
probar("Pila vacía devuelve null", pila.desapilar() === null);
const registro = new Registro(); const editor = new Editor(registro);
const atencion = { motivo: "Control", costo: 10 };
editor.agregar("Lola", atencion);
probar("Registro crea historial", registro.obtenerHistorial("Lola").obtenerTamanio() === 1);
probar("Editor deshace y rehace", editor.deshacer() && registro.obtenerHistorial("Lola").estaVacia() && editor.rehacer() && registro.obtenerHistorial("Lola").obtenerTamanio() === 1);
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "General", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Urgencia", tipo: "Urgencia" });
probar("Recepción prioriza urgencia", recepcion.llamarSiguiente().mascota === "Urgencia");
probar("Recepción conserva turno general", recepcion.llamarSiguiente().mascota === "General");
probar("Recepción vacía devuelve null", recepcion.llamarSiguiente() === null);
probar("Catálogo cuenta servicios", f.contarServicios(catalogo) === 10);
probar("Busca servicio Gata", f.buscarServicio(catalogo, "Gata") !== null);
probar("Ruta de Gata", f.rutaDeServicio(catalogo, "Gata").join(" > ") === "Patitas > Cirugías > Esterilización > Gata");
probar("Servicio inexistente", f.buscarServicio(catalogo, "Peluquería") === null);
probar("Paquete Cirugías", f.precioPaquete(catalogo.subcategorias.find(c => c.nombre === "Cirugías")) === 702000);
probar("Servicios en rango", f.serviciosEnRango(catalogo, 80000, 150000).length >= 5);
console.log(`\nResultado: ${correctas} OK, ${fallidas} FALLA`);
if (fallidas > 0) process.exitCode = 1;
