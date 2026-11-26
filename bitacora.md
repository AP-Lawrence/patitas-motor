# Bitácora - patitas-motor

## La consulta cero: el repositorio y el nodo

### Diagrama de nodos y flechas
`cabeza -> [02/02 | Vacunación anual | $85000] -> [15/03 | Control de peso | $40000] -> [20/05 | Limpieza dental | $150000] -> null`

### Enlace perdido (`n1.siguiente = null`)
`cabeza -> [02/02 | Vacunación anual | $85000] -> null`

Al asignar `null` a `n1.siguiente`, el recorrido `while (actual !== null)` imprime únicamente la primera atención y termina. Los nodos 2 y 3 quedan desconectados de `cabeza` y no pueden alcanzarse recorriendo la cadena.

---

## El historial clínico como lista enlazada

### Diagramas de cambios de referencias (6 casos)

**1. `agregarAlFinal` en lista vacía:**
- Antes: `cabeza -> null`, `cola -> null`, `tamanio = 0`
- Después: `cabeza -> [A1] -> null`, `cola -> [A1]`, `tamanio = 1`
- Cambian: `cabeza` y `cola` pasan a apuntar al nuevo nodo.

**2. `agregarAlFinal` en lista con 1 nodo:**
- Antes: `cabeza, cola -> [A1] -> null`
- Después: `cabeza -> [A1] -> [A2] -> null`, `cola -> [A2]`, `tamanio = 2`
- Cambian: `cola.siguiente` apunta a `A2`, y luego `cola` avanza a `A2`.

**3. `agregarAlFinal` en lista con varios nodos:**
- Antes: `cabeza -> [A1] -> [A2] -> null`, `cola -> [A2]`
- Después: `cabeza -> [A1] -> [A2] -> [A3] -> null`, `cola -> [A3]`, `tamanio = 3`
- Cambian: `cola.siguiente` apunta a `A3` y `cola` avanza a `A3` (`cabeza` no cambia).

**4. `agregarAlInicio` en lista vacía:**
- Antes: `cabeza -> null`, `cola -> null`, `tamanio = 0`
- Después: `cabeza -> [A3] -> null`, `cola -> [A3]`, `tamanio = 1`
- Cambian: `cabeza` y `cola` pasan a apuntar al nuevo nodo.

**5. `agregarAlInicio` en lista con 1 nodo:**
- Antes: `cabeza, cola -> [A3] -> null`
- Después: `cabeza -> [A2] -> [A3] -> null`, `cola -> [A3]`, `tamanio = 2`
- Cambian: `nuevo.siguiente` apunta a `cabeza` (`A3`) y `cabeza` pasa a ser `A2` (`cola` no cambia).

**6. `agregarAlInicio` en lista con varios nodos:**
- Antes: `cabeza -> [A2] -> [A3] -> null`, `cola -> [A3]`
- Después: `cabeza -> [A1] -> [A2] -> [A3] -> null`, `cola -> [A3]`, `tamanio = 3`
- Cambian: `nuevo.siguiente` apunta a la `cabeza` anterior (`A2`) y `cabeza` pasa a ser `A1`.

### Complejidad de cada método

| Método | Complejidad temporal | Motivo |
| :--- | :---: | :--- |
| `agregarAlFinal(dato)` | $O(1)$ | Inserta directo usando la referencia `cola`, sin recorrer la lista. |
| `agregarAlInicio(dato)` | $O(1)$ | Enlaza al frente usando la referencia `cabeza`, sin ciclos. |
| `estaVacia()` | $O(1)$ | Comparación directa de `this.tamanio === 0`. |
| `obtenerTamanio()` | $O(1)$ | Retorna la propiedad almacenada `this.tamanio`. |
| `recorrer(callback)` | $O(n)$ | Visita cada uno de los `n` nodos desde `cabeza` hasta `null`. |
| `aArreglo()` | $O(n)$ | Recorre los `n` nodos para copiar sus datos en un arreglo. |