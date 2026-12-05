const Pila = require("../estructuras/Pila");

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.deshacerPila = new Pila();
        this.rehacerPila = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        this.deshacerPila.apilar({ tipo: "agregar", mascota, atencion });
        this.rehacerPila = new Pila();
    }

    eliminar(mascota, condicion) {
        const eliminado = this.registro.eliminarAtencion(mascota, condicion);
        if (eliminado !== null) {
            this.deshacerPila.apilar({ tipo: "eliminar", mascota, atencion: eliminado });
            this.rehacerPila = new Pila();
        }
        return eliminado;
    }

    deshacer() {
        const accion = this.deshacerPila.desapilar();
        if (accion === null) return false;
        if (accion.tipo === "agregar") {
            this.registro.eliminarAtencion(accion.mascota, dato => dato === accion.atencion);
        } else {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        }
        this.rehacerPila.apilar(accion);
        return true;
    }

    rehacer() {
        const accion = this.rehacerPila.desapilar();
        if (accion === null) return false;
        if (accion.tipo === "agregar") {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        } else {
            this.registro.eliminarAtencion(accion.mascota, dato => dato === accion.atencion);
        }
        this.deshacerPila.apilar(accion);
        return true;
    }
}

module.exports = Editor;
