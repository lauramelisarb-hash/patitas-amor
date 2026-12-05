class Pila {
    constructor() { this.datos = []; }
    apilar(dato) { this.datos.push(dato); }
    desapilar() { return this.estaVacia() ? null : this.datos.pop(); }
    verTope() { return this.estaVacia() ? null : this.datos[this.datos.length - 1]; }
    estaVacia() { return this.datos.length === 0; }
    tamanio() { return this.datos.length; }
}

module.exports = Pila;
