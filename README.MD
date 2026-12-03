# patitas-motor (v1.0)

Núcleo del sistema de gestión para la clínica veterinaria **Patitas** (Envigado), desarrollado desde cero en JavaScript (Node.js) con estructuras de datos propias y recursión.

## Estructura del proyecto

- `demo.js`: Demostración completa del motor (catálogo, simulación con urgencias, deshacer/rehacer, historiales y paquetes).
- `src/estructuras/`:
  - `Nodo.js`: Unidad básica (`dato` y `siguiente`) reutilizada por todas las estructuras enlazadas.
  - `ListaEnlazada.js`: Historial clínico secuencial con inserción $O(1)$ al inicio y final, búsqueda, inserción intermedia y eliminación.
  - `Cola.js`: Estructura FIFO para la sala de espera sin usar `Array.prototype.shift()`.
  - `Pila.js`: Estructura LIFO para el control de historial de acciones.
- `src/dominio/`:
  - `RegistroClinico.js`: Índice de historiales clínicos (`Map` de `ListaEnlazada` por mascota).
  - `Recepcion.js`: Sala de espera con dos colas (`urgencias` con prioridad sobre `generales`).
  - `Editor.js`: Envoltorio sobre `RegistroClinico` con `deshacer()` y `rehacer()` usando dos pilas.
  - `catalogo.js`: Catálogo jerárquico de servicios con funciones recursivas de conteo, listado, búsqueda, rutas y paquetes.
- `src/reporte.js` y `src/simulacion.js`: Reporte de historiales (v0.1) y simulación de la mañana (v0.2).
- `pruebas/`: Pruebas unitarias por módulo y suite general en `pruebas/todo.js`.
- `bitacora.md`: Diagramas de nodos, trazas manuales, análisis de pila de llamadas y cierre de los 12 MiniRetos.

## Tabla de estructuras y complejidades

| Estructura | Principio | Uso en Patitas | Operaciones principales | Complejidad temporal | Complejidad espacial |
| :--- | :--- | :--- | :--- | :---: | :---: |
| `ListaEnlazada` | Secuencial (nodos) | Historial clínico por mascota | `agregarAlFinal`, `agregarAlInicio`, `obtenerTamanio` | $O(1)$ | $O(1)$ |
| `ListaEnlazada` | Secuencial (nodos) | Búsqueda y corrección de historial | `buscar`, `insertarDespuesDe`, `eliminar`, `recorrer` | $O(n)$ | $O(1)$ |
| `Cola` | FIFO | Turnos en `Recepcion` (`urgencias` y `generales`) | `encolar`, `desencolar`, `verFrente`, `tamanio` | $O(1)$ | $O(1)$ |
| `Pila` | LIFO | `pilaDeshacer` y `pilaRehacer` en `Editor` | `apilar`, `desapilar`, `verTope`, `tamanio` | $O(1)$ | $O(1)$ |
| `Map` (`RegistroClinico`) | Clave-valor | Acceso al historial por nombre de mascota | `registrarAtencion`, `obtenerHistorial` | $O(1)$ promedio | $O(m)$ *(mascotas)* |
| Catálogo (Árbol) | Jerárquico (recursión) | Categorías, rutas y paquetes de servicios | `contarServicios`, `buscarServicio`, `rutaDeServicio`, `precioPaquete` | $O(n)$ *(nodos del catálogo)* | $O(h)$ *(profundidad)* |


### La consulta cero: el repositorio y el nodo
### El historial clínico como lista enlazada
### Corregir el historial sin romper la cadena
### Patitas v0.1: historiales completos
### La sala de espera: una cola de turnos
### Urgencias primero
### Deshacer y rehacer: la pila
### Patitas v0.2: la recepción completa
### El catálogo de servicios anidado
### Buscar en profundidad: rutas y paquetes
### El historial, de forma recursiva
### Patitas v1.0: lanzamiento