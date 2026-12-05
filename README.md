# Patitas de Amor - Motor clínico veterinario

Proyecto académico en JavaScript que utiliza listas enlazadas, colas, pilas y recursividad para representar historiales clínicos, administrar turnos y consultar un catálogo de servicios.

## Requisitos
- Node.js
- Git

No requiere instalar librerías externas.

## Cómo ejecutar
Desde la carpeta raíz:

```bash
node demo.js
node pruebas/todo.js
```

## Organización
- `src/estructuras/`: Nodo, ListaEnlazada, Cola y Pila.
- `src/dominio/`: RegistroClinico, Recepcion, Editor y catálogo.
- `pruebas/todo.js`: pruebas de estructuras y funciones principales.
- `demo.js`: demostración integrada.
- `bitacora.md`: decisiones, complejidades y registro de los retos.

## Estructuras y complejidades
| Estructura / operación | Complejidad |
|---|---|
| Nodo: crear | O(1) |
| Lista: agregar al inicio | O(1) |
| Lista: agregar al final con cola | O(1) |
| Lista: recorrer / buscar | O(n) |
| Lista: insertar después de buscar | O(n) |
| Lista: eliminar por condición | O(n) |
| Cola: encolar / desencolar | O(1) |
| Pila con arreglo: apilar / desapilar | O(1) amortizado |
| Catálogo recursivo: recorrer / buscar | O(n) |

## Notas
La pila usa un arreglo porque `push` y `pop` permiten implementar LIFO de forma sencilla. La lista enlazada mantiene referencias a cabeza y cola para insertar en ambos extremos sin recorrerla. La recursividad usa memoria adicional en la pila de llamadas, por lo que para listas muy grandes conviene preferir recorridos iterativos.
