const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() { this.historiales = {}; }

    obtenerHistorial(mascota) {
        if (!this.historiales[mascota]) this.historiales[mascota] = new ListaEnlazada();
        return this.historiales[mascota];
    }

    registrarAtencion(mascota, atencion) {
        this.obtenerHistorial(mascota).agregarAlFinal(atencion);
    }

    eliminarAtencion(mascota, condicion) {
        if (!this.historiales[mascota]) return null;
        return this.historiales[mascota].eliminar(condicion);
    }

    listarMascotas() { return Object.keys(this.historiales); }
}

module.exports = RegistroClinico;
