# Bitácora - patitas-motor

## La consulta cero: el repositorio y el nodo

### Diagrama de nodos y flechas
`cabeza -> [02/02 | Vacunación anual | $85000] -> [15/03 | Control de peso | $40000] -> [20/05 | Limpieza dental | $150000] -> null`

### Enlace perdido (`n1.siguiente = null`)
`cabeza -> [02/02 | Vacunación anual | $85000] -> null`

Al asignar `null` a `n1.siguiente`, el recorrido `while (actual !== null)` imprime únicamente la primera atención y termina. Los nodos 2 y 3 quedan desconectados de `cabeza` y no pueden alcanzarse recorriendo la cadena.