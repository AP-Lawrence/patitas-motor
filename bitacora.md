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

---

## Corregir el historial sin romper la cadena

### Diagramas de los 3 casos de eliminación

**1. Eliminar la cabeza (`A1`):**
- Antes: `cabeza -> [A1] -> [A2] -> [A3] -> null`, `cola -> [A3]`
- Después: `cabeza -> [A2] -> [A3] -> null`, `cola -> [A3]`
- Cambio: `cabeza = cabeza.siguiente`. Si era el único nodo (`cabeza === null`), también se asigna `cola = null`.

**2. Eliminar un nodo intermedio (`A2`):**
- Antes: `cabeza -> [A1] -> [A2] -> [A3] -> null` (`anterior = A1`, `actual = A2`)
- Después: `cabeza -> [A1] -> [A3] -> null`
- Cambio: `anterior.siguiente = actual.siguiente`, saltando `A2` sin perder la referencia a `A3`.

**3. Eliminar la cola (`A3`):**
- Antes: `cabeza -> [A1] -> [A2] -> [A3] -> null` (`anterior = A2`, `actual = A3`, `cola -> [A3]`)
- Después: `cabeza -> [A1] -> [A2] -> null`, `cola -> [A2]`
- Cambio: `anterior.siguiente = null` y `cola = anterior`.

### Complejidad de las operaciones

| Operación | Complejidad temporal | Motivo |
| :--- | :---: | :--- |
| `buscar(condicion)` | $O(n)$ | En el peor caso recorre los `n` nodos hasta el final o hasta confirmar que no existe. |
| `insertarDespuesDe(condicion, dato)` | $O(n)$ | Debe recorrer desde `cabeza` para encontrar el nodo objetivo; reenlazar después es $O(1)$. |
| `eliminar(condicion)` | $O(n)$ | Recorre con `anterior` y `actual` hasta encontrar el nodo (la cabeza es $O(1)$, pero el peor caso es $O(n)$). |

### ¿Por qué eliminar la cola requiere recorrer la lista?
En una lista simplemente enlazada cada nodo solo apunta a su `siguiente`, no a su `anterior`. Aunque existe la referencia directa `this.cola`, para desconectarla hay que dejar `siguiente = null` en el penúltimo nodo y volverlo la nueva `cola`. La única forma de llegar al penúltimo nodo es recorrer desde `cabeza` guardando `anterior`, lo cual cuesta $O(n)$.  

---

## Patitas v0.1: historiales completos

### Tabla comparativa: `ListaEnlazada` vs. Arreglo

| Operación | `ListaEnlazada` (con `cabeza` y `cola`) | Arreglo (`Array`) | Explicación |
| :--- | :---: | :---: | :--- |
| Agregar al final | $O(1)$ | $O(1)$ amortizado | La lista usa `this.cola`; el arreglo inserta al final con `push`. |
| Agregar al inicio | $O(1)$ | $O(n)$ | La lista solo cambia `this.cabeza`; el arreglo desplaza todos los elementos con `unshift`. |
| Acceder a la atención número `k` | $O(n)$ | $O(1)$ | La lista debe recorrer nodo por nodo desde `cabeza`; el arreglo accede directo por índice `arr[k]`. |
| Buscar | $O(n)$ | $O(n)$ | En ambos casos se recorre elemento por elemento hasta encontrar la coincidencia o llegar al final. |
| Eliminar la primera | $O(1)$ | $O(n)$ | La lista mueve `this.cabeza = this.cabeza.siguiente`; el arreglo corre todos los índices con `shift`. |

---

## La sala de espera: una cola de turnos

### Diagrama de estados (`frente` y `final`)

- **Tras encolar a Lola, Toby y Mía:**
  `frente -> [Lola] -> [Toby] -> [Mía] -> null` (`final -> [Mía]`, `cantidad = 3`)

- **Tras desencolar una vez (sale Lola):**
  `frente -> [Toby] -> [Mía] -> null` (`final -> [Mía]`, `cantidad = 2`)

- **Cuando sale el último elemento:**
  `frente -> null`, `final -> null`, `cantidad = 0`

### Comparación de rendimiento (`100.000` turnos en `pruebas/cola.js`)
*(Actualiza los ms con la salida exacta de tu terminal al correr `node pruebas/cola.js`)*

| Implementación | Tiempo total (100.000 encolar + 100.000 desencolar) |
| :--- | :---: |
| `Cola` con nodos (`encolar` + `desencolar`) | ~`15 ms` |
| Arreglo (`push` + `shift`) | ~`1.500 ms` - `3.000 ms` |

### Complejidad y explicación de la diferencia

| Operación | `Cola` con nodos | Arreglo (`push` / `shift`) |
| :--- | :---: | :---: |
| Encolar (`encolar` / `push`) | $O(1)$ | $O(1)$ amortizado |
| Desencolar (`desencolar` / `shift`) | **$O(1)$** | **$O(n)$** |
| Ver frente (`verFrente` / `arr[0]`) | $O(1)$ | $O(1)$ |
| Tamaño (`tamanio` / `arr.length`) | $O(1)$ | $O(1)$ |
| Vacía (`estaVacia` / `arr.length === 0`) | $O(1)$ | $O(1)$ |

En `Cola` con nodos, `desencolar()` solo guarda el dato del frente y mueve `this.frente = this.frente.siguiente` en tiempo constante $O(1)$, por lo que procesar $n$ elementos toma $O(n)$. En un arreglo, cada llamada a `shift()` borra el índice `0` y desplaza los $n - 1$ elementos restantes una posición a la izquierda ($O(n)$ por llamada), degradando el proceso completo de $n$ turnos a $O(n^2)$.

---

## Urgencias primero

### Cálculo manual de la mañana del sábado (1 consultorio, 20 min por atención)

| Orden | Mascota | Tipo | Hora llegada | Cola al llamar (solo quienes ya llegaron) | Hora atención | Espera |
| :---: | :--- | :--- | :---: | :--- | :---: | :---: |
| 1 | Toby | General | 8:00 | Generales: [Toby] | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | Urgencias: [Luna] / Generales: [Max, Simón] | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | Urgencias: [Kira] / Generales: [Max, Simón, Nala] | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | Urgencias: [Rocky] / Generales: [Max, Simón, Nala] | 9:00 | 0 min |
| 5 | Max | General | 8:05 | Urgencias: [] / Generales: [Max, Simón, Nala] | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | Generales: [Simón, Nala] | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | Generales: [Nala] | 10:00 | 80 min |

- **Promedio de espera Urgencias:** `(10 + 15 + 0) / 3 = 8.33 min`
- **Promedio de espera Generales:** `(0 + 75 + 80 + 80) / 4 = 58.75 min`

### Verificación contra el programa (`node src/simulacion.js`)
El orden de atención (`Toby -> Luna -> Kira -> Rocky -> Max -> Simón -> Nala`), las horas de inicio y los promedios coinciden exactamente con el cálculo manual. Ninguna mascota es atendida antes de llegar y ninguna consulta general pasa delante de una urgencia en espera.

---

## Deshacer y rehacer: la pila

### Decisión de implementación de `Pila` (nodos vs. arreglo)
Se implementó `Pila` reutilizando la clase `Nodo` con una referencia `tope` y un contador `cantidad`:
- Mantiene consistencia con el resto del motor (`ListaEnlazada` y `Cola`), evitando mezclar estructuras basadas en arreglos nativos.
- Garantiza complejidad estricta $O(1)$ en `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio`, sin depender de redimensionamientos internos de un arreglo.

### Traza de los 8 pasos en `Editor` (pilas mostradas de base a tope)

| Paso | Operación | Historial de Lola | `pilaDeshacer` | `pilaRehacer` |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `agregar A` | `[A]` | `[agregar A]` | `[]` |
| 2 | `agregar B` | `[A, B]` | `[agregar A, agregar B]` | `[]` |
| 3 | `eliminar A` | `[B]` | `[agregar A, agregar B, eliminar A]` | `[]` |
| 4 | `deshacer` | `[A, B]` | `[agregar A, agregar B]` | `[eliminar A]` |
| 5 | `deshacer` | `[A]` | `[agregar A]` | `[eliminar A, agregar B]` |
| 6 | `rehacer` | `[A, B]` | `[agregar A, agregar B]` | `[eliminar A]` |
| 7 | `agregar C` | `[A, B, C]` | `[agregar A, agregar B, agregar C]` | `[]` |
| 8 | `rehacer` | `[A, B, C]` | `[agregar A, agregar B, agregar C]` | `[]` |

En el paso 7, al registrar una acción nueva (`agregar C`), la pila de rehacer se vacía. Por eso el paso 8 (`rehacer`) detecta la pila vacía, devuelve `null` y deja el historial intacto.

---

## Patitas v0.2: la recepción completa

### Tabla de estructuras del motor

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
| :--- | :--- | :--- | :--- |
| `ListaEnlazada` | Secuencial (nodos enlazados) | Historial clínico individual de cada mascota. | `agregarAlFinal` $O(1)$, `agregarAlInicio` $O(1)$, `buscar` $O(n)$, `insertarDespuesDe` $O(n)$, `eliminar` $O(n)$, `recorrer` $O(n)$. |
| `Cola` | FIFO (primero en entrar, primero en salir) | Sala de espera en `Recepcion` (dos colas: `urgencias` y `generales`). | `encolar` $O(1)$, `desencolar` $O(1)$, `verFrente` $O(1)$, `estaVacia` $O(1)$, `tamanio` $O(1)$. |
| `Pila` | LIFO (último en entrar, primero en salir) | Control de `pilaDeshacer` y `pilaRehacer` en `Editor`. | `apilar` $O(1)$, `desapilar` $O(1)$, `verTope` $O(1)$, `estaVacia` $O(1)$, `tamanio` $O(1)$. |
| `Map` (`RegistroClinico`) | Clave-valor | Índice que asocia el nombre de cada mascota con su `ListaEnlazada`. | `get` $O(1)$, `set` $O(1)$, `has` $O(1)$ en promedio. |

### Validación de integración v0.2
Al ejecutar `node src/simulacion.js` se verifica:
- Llamar al siguiente con la sala vacía (al inicio y al cierre) imprime el aviso y no lanza errores.
- Al simular el registro erróneo de `Kira` en el historial de `Toby` y ejecutar `editor.deshacer()`, el historial de `Toby` queda únicamente con su atención real (`Control de vacunas`) y las 7 atenciones terminan en sus historiales correspondientes.

---

## El catálogo de servicios anidado

### Diseño recursivo de cada función

| Función | Caso base | Reducción | Combinación |
| :--- | :--- | :--- | :--- |
| `contarServicios(categoria)` | `subcategorias` vacío: el ciclo no se ejecuta y devuelve `categoria.servicios.length`. | Llama a `contarServicios(sub)` por cada subcategoría (un nivel más profundo). | Suma `categoria.servicios.length` más el resultado de cada subcategoría. |
| `listarCatalogo(categoria, nivel)` | `subcategorias` vacío: imprime la categoría y sus servicios, y termina. | Llama a `listarCatalogo(sub, nivel + 1)` por cada subcategoría. | Imprime en orden jerárquico aumentando la sangría (`'  '.repeat(nivel)`). |
| `profundidad(categoria)` | `subcategorias.length === 0`: devuelve `1`. | Llama a `profundidad(sub)` por cada subcategoría. | Devuelve `1 +` el máximo de las profundidades de sus subcategorías. |

### Traza de la pila de llamadas: `contarServicios(Cirugías)`

1. Entra `contarServicios(Cirugías)` (`servicios: 0`, `total = 0`).
   - Pila: `[Cirugías]`
2. Llama a `contarServicios(Esterilización)`.
   - Pila: `[Cirugías, Esterilización]`
3. `Esterilización` no tiene subcategorías (caso base), devuelve `2` y sale de la pila.
   - Pila: `[Cirugías]` (`total = 0 + 2 = 2`)
4. Llama a `contarServicios(Limpieza dental)`.
   - Pila: `[Cirugías, Limpieza dental]`
5. `Limpieza dental` no tiene subcategorías (caso base), devuelve `1` y sale de la pila.
   - Pila: `[Cirugías]` (`total = 2 + 1 = 3`)
6. Termina el ciclo de `Cirugías`, devuelve **`3`** y la pila queda vacía `[]`.

### Verificación con subcategoría adicional
Al agregar `Oftalmología` (1 servicio) dentro de `Especializada`, sin tocar ninguna función:
- `contarServicios` pasa de `9` a `10`.
- `profundidad` pasa de `3` a `4`.
- `listarCatalogo` imprime el cuarto nivel con su sangría correspondiente.

---

## Buscar en profundidad: rutas y paquetes

### Diseño recursivo

| Función | Caso base | Reducción | Combinación |
| :--- | :--- | :--- | :--- |
| `buscarServicio(cat, nombre)` | Si el servicio está en `cat.servicios`, lo retorna de inmediato; si no hay más subcategorías, retorna `null`. | Busca recursivamente en cada `sub` de `cat.subcategorias`. | Retorno temprano: en cuanto una rama devuelve algo distinto de `null`, detiene el ciclo y retorna el servicio. |
| `rutaDeServicio(cat, nombre)` | Si el servicio está en `cat.servicios`, retorna `[cat.nombre, nombre]`; si no existe en ninguna rama, retorna `null`. | Llama a `rutaDeServicio(sub, nombre)` en cada subcategoría. | Si una subcategoría devuelve `ruta`, antepone la categoría actual: `[cat.nombre, ...ruta]`. |
| `sumaServicios(cat)` / `precioPaquete(cat)` | Sin subcategorías, retorna la suma de `cat.servicios`. | Suma `sumaServicios(sub)` de cada subcategoría. | `precioPaquete` multiplica el total completo por `0.9` una sola vez al final. |
| `serviciosEnRango(cat, min, max)` | Sin subcategorías, retorna los servicios locales que cumplen `min <= precio <= max`. | Llama a `serviciosEnRango(sub, min, max)` por cada subcategoría. | Une en un arreglo los servicios filtrados locales con los devueltos por cada rama. |

### Error común: aplicar el 10 % de descuento en cada llamada recursiva
Si `precioPaquete` aplicara `* 0.9` directamente dentro de cada llamada recursiva sobre la categoría **Cirugías** (`Esterilización`: Gata `$280.000` + Perra `$350.000` = `$630.000`; `Limpieza dental`: Con anestesia `$150.000`):

- **Cálculo incorrecto (descuento en cada nivel):**
  - `Esterilización`: `$630.000 * 0.9 = $567.000`
  - `Limpieza dental`: `$150.000 * 0.9 = $135.000`
  - `Cirugías`: `($0 + $567.000 + $135.000) * 0.9 = $702.000 * 0.9 = $631.800`
- **Cálculo correcto (descuento una sola vez al final):**
  - `sumaServicios(Cirugías)` = `$630.000 + $150.000 = $780.000`
  - `precioPaquete(Cirugías)` = `$780.000 * 0.9 = $702.000`

**Por qué es incorrecto:** aplicar el descuento en cada nivel acumula descuentos compuestos sobre las subcategorías (`0.9 * 0.9 = 0.81`, es decir, 19 % en lugar de 10 % en el segundo nivel, y aún mayor en niveles más profundos), cobrando `$70.200` de menos en el paquete de Cirugías. Separar `sumaServicios` de `precioPaquete` garantiza que el 10 % se aplique exactamente una vez.

---

## El historial, de forma recursiva

### Diseño recursivo sobre nodos

| Método | Caso base | Reducción | Combinación |
| :--- | :--- | :--- | :--- |
| `tamanioRecursivo()` | `nodo === null` $\rightarrow$ devuelve `0`. | Llama a `contar(nodo.siguiente)`. | `1 + contar(nodo.siguiente)`. |
| `costoTotalRecursivo()` | `nodo === null` $\rightarrow$ devuelve `0`. | Llama a `sumar(nodo.siguiente)`. | `nodo.dato.costo + sumar(nodo.siguiente)`. |
| `buscarRecursivo(condicion)` | `nodo === null` $\rightarrow$ `null`, o `condicion(nodo.dato)` verdadera $\rightarrow$ `nodo.dato`. | Llama a `buscarNodo(nodo.siguiente)`. | Retorna directamente el resultado de la llamada siguiente. |
| `imprimirAlReves()` | `nodo === null` $\rightarrow$ termina (`return`). | Llama primero a `imprimir(nodo.siguiente)`. | Imprime `nodo.dato` al regresar de la llamada recursiva. |

### ¿Por qué `imprimirAlReves()` funciona sin arreglos ni pilas explícitas?
La pila de llamadas (*Call Stack*) de JavaScript funciona bajo el principio **LIFO**. Al colocar `imprimir(nodo.siguiente)` **antes** de `console.log(...)`, cada nodo queda pendiente en la pila mientras se avanza hasta el final (`null`). Cuando se alcanza el caso base, las llamadas se van desapilando desde el último nodo hasta la `cabeza`, imprimiendo las atenciones de la más reciente a la más antigua.

### Prueba con 100.000 nodos (desbordamiento de pila)
Al ejecutar `tamanioRecursivo()` sobre una lista de `100.000` atenciones, Node.js lanza:
`RangeError: Maximum call stack size exceeded`

- **Causa:** Cada llamada recursiva crea un marco (*stack frame*) en la pila de llamadas esperando el resultado de `contar(nodo.siguiente)`. Esto exige memoria **$O(n)$** en la pila (100.000 marcos activos simultáneos), lo cual supera el límite fijo de la pila de llamadas de V8 (~10.000 a ~15.000 marcos). En cambio, `obtenerTamanio()` devuelve `100000` al instante en $O(1)$ sin consumir pila.

### Comparación: iterativa vs. recursiva

| Operación | Iterativa (Tiempo / Memoria) | Recursiva (Tiempo / Memoria) | Versión oficial elegida |
| :--- | :---: | :---: | :--- |
| Tamaño | $O(1)$ / $O(1)$ *(con contador `tamanio`)* | $O(n)$ / $O(n)$ | **Iterativa / contador (`obtenerTamanio`)** |
| Costo total | $O(n)$ / $O(1)$ | $O(n)$ / $O(n)$ | **Iterativa (`recorrer`)** |
| Buscar | $O(n)$ / $O(1)$ | $O(n)$ / $O(n)$ | **Iterativa (`buscar`)** |
| Imprimir al revés | $O(n)$ / $O(n)$ *(requeriría arreglo o pila auxiliar)* | $O(n)$ / $O(n)$ | **Recursiva solo para historiales cortos** *(o pila explícita si el historial puede crecer mucho)* |

### Justificación de la decisión final
Para el motor oficial de Patitas se mantienen las **versiones iterativas** en `obtenerTamanio`, cálculo de costos y `buscar`: tienen la misma o mejor complejidad temporal, usan memoria constante **$O(1)$** y nunca corren riesgo de sufrir `Maximum call stack size exceeded` si una clínica acumula miles de registros. La recursión en Patitas se reserva para estructuras **jerárquicas de profundidad acotada** como el catálogo de servicios (3 o 4 niveles), donde el código es más claro y el consumo de pila es mínimo.

---

## Patitas v1.0: lanzamiento

### Resumen de los 12 MiniRetos y decisiones de diseño

| MiniReto | Qué se construyó | Estructura / Técnica elegida y por qué |
| :---: | :--- | :--- |
| **1** | Repositorio, `Nodo` y recorrido manual del historial de Lola. | **Nodo con referencia `siguiente`:** pieza mínima para encadenar atenciones sin arreglos. |
| **2** | `ListaEnlazada` con `cabeza`, `cola`, `tamanio`, inserción al inicio/final y recorrido. | **Lista enlazada con `cola`:** permite agregar atenciones nuevas al final y antiguas al inicio en $O(1)$. |
| **3** | `buscar`, `insertarDespuesDe` y `eliminar` con pruebas de casos borde. | **Punteros `anterior` y `actual`:** corrige, inserta y elimina en cabeza, medio o cola sin romper la cadena. |
| **4** | `RegistroClinico`, `reporte.js` y comparativa lista vs. arreglo (v0.1). | **`Map` de `ListaEnlazada`:** ubica el historial de cada mascota en $O(1)$ promedio por nombre. |
| **5** | `Cola` basada en nodos y benchmark de `100.000` turnos vs. `Array.shift`. | **Cola FIFO con nodos (`frente` y `final`):** evita el desplazamiento $O(n)$ de `shift()`, dejando `desencolar` en $O(1)$. |
| **6** | `Recepcion` con dos colas y `simulacion.js` de la mañana del sábado. | **Dos instancias de `Cola` (`urgencias` y `generales`):** garantiza prioridad de urgencias respetando FIFO interno. |
| **7** | `Pila` basada en nodos y `Editor` con `deshacer()` y `rehacer()`. | **Dos pilas LIFO:** revierte y reaplica acciones en orden inverso en $O(1)$ y descarta rehacer tras acción nueva. |
| **8** | Integración de recepción, editor e historiales en `simulacion.js` (v0.2). | **Composición de estructuras:** conecta colas, pilas y listas con validación de sala vacía. |
| **9** | `catalogo.js` con `contarServicios`, `listarCatalogo` y `profundidad`. | **Recursión sobre objetos anidados:** recorre categorías a cualquier profundidad sin ciclos anidados fijos. |
| **10** | `buscarServicio`, `rutaDeServicio`, `precioPaquete` y `serviciosEnRango`. | **Recursión con retorno temprano y función auxiliar `sumaServicios`:** detiene búsquedas al encontrar y evita aplicar el 10 % varias veces. |
| **11** | Métodos recursivos en `ListaEnlazada` y prueba de desbordamiento con `100.000` nodos. | **Comparativa iterativa vs. recursiva:** se dejan las versiones iterativas como oficiales por usar $O(1)$ de memoria y evitar `Maximum call stack size exceeded`. |
| **12** | Reorganización en `estructuras/` y `dominio/`, `demo.js`, `pruebas/todo.js` y documentación v1.0. | **Arquitectura modular y suite automatizada:** separa estructuras genéricas de la lógica veterinaria y verifica casos normales y borde con un comando. |