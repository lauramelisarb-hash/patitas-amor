# Bitácora - Patitas de Amor

## MiniReto 1 - Nodo
Se creó `Nodo` con `dato` y `siguiente`. Tres atenciones de Lola se conectaron manualmente. El costo total es $275.000. Al asignar `null` a `nodo1.siguiente`, el recorrido desde cabeza deja de alcanzar los nodos posteriores.

Diagrama: `cabeza → Nodo 1 → Nodo 2 → Nodo 3 → null`.

## MiniReto 2 - Lista enlazada
Se implementaron cabeza, cola y tamaño. Agregar al inicio y al final es O(1), porque se actualizan referencias sin recorrer. Recorrer y convertir a arreglo es O(n). La lista vacía tiene cabeza y cola en null.

## MiniReto 3 - Búsqueda, inserción y eliminación
Buscar, insertar después de una condición y eliminar por condición son O(n) en el peor caso. Se mantiene un nodo anterior para reconectar la lista. Eliminar la cola requiere recorrer porque cada nodo solo conoce al siguiente; no conoce al anterior.

## MiniReto 4 - Registro clínico
Se guarda una lista por mascota en un objeto. Se cargan los historiales de Lola, Toby y Mía. Los costos iniciales esperados son Lola $275.000, Toby $265.000 y Mía $280.000. La comparación con arreglos: acceso por índice O(1) en arreglo y O(n) en lista; insertar al inicio O(n) en arreglo y O(1) en lista; agregar al final O(1) amortizado en arreglo y O(1) en lista con cola; buscar O(n) en ambas; eliminar el primero O(n) en arreglo y O(1) en lista si ya se conoce la cabeza.

## MiniReto 5 - Cola
La cola trabaja con FIFO: primero en entrar, primero en salir. Encolar y desencolar son O(1) con referencias a frente y final. En un arreglo, `push` es O(1) amortizado y `shift` es O(n), porque desplaza elementos.

## MiniReto 6 - Prioridad de urgencias
Se usan dos colas: urgencias y generales. Se atiende primero una urgencia disponible; dentro de cada cola se conserva el orden de llegada. Cada atención dura 20 minutos. La espera se calcula como hora de inicio menos hora de llegada. La simulación debe registrar llegadas a medida que ocurren.

## MiniReto 7 - Pila, deshacer y rehacer
La pila aplica LIFO. Se usa un arreglo porque `push` y `pop` son sencillos y eficientes. El editor guarda acciones inversas en dos pilas. Una acción nueva vacía la pila de rehacer.

## MiniReto 8 - Integración
La demostración conecta recepción, cola, editor, pila e historial. Si la sala está vacía, `llamarSiguiente` devuelve null sin producir error. Se prueba una acción equivocada, se deshace y se registra la correcta.

## MiniReto 9 - Catálogo recursivo
`contarServicios` suma los servicios de una categoría y sus subcategorías. `listarCatalogo` imprime niveles con sangría. `profundidad` devuelve el nivel máximo. Caso base: una categoría sin subcategorías.

## MiniReto 10 - Búsquedas y paquetes
La búsqueda devuelve el primer servicio o null. La ruta conserva los nombres de las categorías visitadas. El descuento se aplica una sola vez al total. Cirugías suma $780.000 y con 10% de descuento cuesta $702.000.

## MiniReto 11 - Recursividad en listas
Se agregaron tamaño, suma de costos y búsqueda recursivos, además de impresión inversa. Tiempo O(n) y memoria de llamadas O(n). Con listas muy grandes puede ocurrir `RangeError: Maximum call stack size exceeded`; por eso se recomienda mantener las versiones iterativas como oficiales para grandes volúmenes.

## MiniReto 12 - Patitas v1.0
Se organizaron los módulos en `estructuras` y `dominio`, se creó `demo.js`, las pruebas finales y la documentación. Las listas guardan historiales, las colas administran turnos, las pilas permiten deshacer/rehacer y la recursividad recorre el catálogo.

## Complejidades principales
- Lista enlazada: agregar inicio O(1), agregar final O(1), buscar O(n), eliminar O(n).
- Cola: encolar O(1), desencolar O(1).
- Pila: apilar O(1) amortizado, desapilar O(1).
- Catálogo: contar, listar, buscar y sumar O(n), siendo n el número de categorías y servicios visitados.
