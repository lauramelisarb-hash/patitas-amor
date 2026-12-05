function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const subcategoria of categoria.subcategorias) total += contarServicios(subcategoria);
    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    console.log(" ".repeat(nivel * 2) + categoria.nombre);
    for (const servicio of categoria.servicios) {
        console.log(" ".repeat((nivel + 1) * 2) + servicio.nombre + " - $" + servicio.precio);
    }
    for (const subcategoria of categoria.subcategorias) listarCatalogo(subcategoria, nivel + 1);
}

function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) return 1;
    let mayor = 0;
    for (const subcategoria of categoria.subcategorias) {
        const nivel = profundidad(subcategoria);
        if (nivel > mayor) mayor = nivel;
    }
    return 1 + mayor;
}

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) if (servicio.nombre === nombre) return servicio;
    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);
        if (encontrado !== null) return encontrado;
    }
    return null;
}

function rutaDeServicio(categoria, nombre, ruta = []) {
    const nuevaRuta = [...ruta, categoria.nombre];
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) return [...nuevaRuta, servicio.nombre];
    }
    for (const subcategoria of categoria.subcategorias) {
        const resultado = rutaDeServicio(subcategoria, nombre, nuevaRuta);
        if (resultado !== null) return resultado;
    }
    return null;
}

function sumarServicios(categoria) {
    let total = 0;
    for (const servicio of categoria.servicios) total += servicio.precio;
    for (const subcategoria of categoria.subcategorias) total += sumarServicios(subcategoria);
    return total;
}

function precioPaquete(categoria) { return sumarServicios(categoria) * 0.90; }

function serviciosEnRango(categoria, min, max, resultado = []) {
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) resultado.push(servicio);
    }
    for (const subcategoria of categoria.subcategorias) serviciosEnRango(subcategoria, min, max, resultado);
    return resultado;
}

module.exports = { contarServicios, listarCatalogo, profundidad, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango, sumarServicios };
