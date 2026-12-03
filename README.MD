# patitas-motor

Núcleo del sistema de gestión para la clínica veterinaria **Patitas** (Envigado), desarrollado en JavaScript (Node.js) con estructuras de datos propias.

## Estructuras y módulos implementados (v0.2)
- `src/Nodo.js`: Nodo base (`dato` y `siguiente`).
- `src/ListaEnlazada.js`: Lista enlazada con `cabeza`, `cola` y `tamanio` para historiales clínicos.
- `src/RegistroClinico.js`: Índice de historiales (`Map` de `ListaEnlazada` por mascota).
- `src/Cola.js`: Cola FIFO basada en nodos (`encolar` y `desencolar` en $O(1)$).
- `src/Recepcion.js`: Gestión de sala de espera con prioridad (`urgencias` antes que `generales`).
- `src/Pila.js`: Pila LIFO basada en nodos (operaciones en $O(1)$).
- `src/Editor.js`: Registro reversible con `deshacer()` y `rehacer()` usando dos pilas.
- `src/reporte.js`: Reporte de historiales clínicos (v0.1).
- `src/simulacion.js`: Simulación completa de la mañana integrando recepción, editor e historiales (v0.2).

### La consulta cero: el repositorio y el nodo
### El historial clínico como lista enlazada
### Corregir el historial sin romper la cadena 
### Patitas v0.1: historiales completos
### La sala de espera: una cola de turnos
### Urgencias primero
### Deshacer y rehacer: la pila
### El catálogo de servicios anidado
### Buscar en profundidad: rutas y paquetes
### El historial, de forma recursiva