const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const {
  catalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require('../src/dominio/catalogo');

let pasadas = 0;
let falladas = 0;

function probar(nombre, condicion) {
  if (condicion) {
    pasadas++;
    console.log('[OK]    ' + nombre);
  } else {
    falladas++;
    console.log('[FALLA] ' + nombre);
  }
}

console.log('=== SUITE DE PRUEBAS FINAL - PATITAS v1.0 ===\n');

// ListaEnlazada
const lista = new ListaEnlazada();
const a1 = { fecha: '02/02', motivo: 'Vacuna', veterinario: 'Dra. Ríos', costo: 85000 };
const a2 = { fecha: '15/03', motivo: 'Control', veterinario: 'Dr. Gómez', costo: 40000 };
const a3 = { fecha: '20/05', motivo: 'Dental', veterinario: 'Dra. Ríos', costo: 150000 };

probar('ListaEnlazada (borde): eliminar en lista vacía devuelve null', lista.eliminar(() => true) === null);

lista.agregarAlFinal(a2);
lista.agregarAlInicio(a1);
lista.insertarDespuesDe((a) => a.motivo === 'Control', a3);
probar(
  'ListaEnlazada (normal): inserciones mantienen orden, cabeza, cola y tamaño',
  lista.aArreglo().map((a) => a.motivo).join(',') === 'Vacuna,Control,Dental' &&
  lista.obtenerTamanio() === 3 &&
  lista.tamanioRecursivo() === 3 &&
  lista.costoTotalRecursivo() === 275000 &&
  lista.cola.siguiente === null
);

probar(
  'ListaEnlazada (normal): buscar y buscarRecursivo coinciden',
  lista.buscar((a) => a.motivo === 'Control') === a2 &&
  lista.buscarRecursivo((a) => a.motivo === 'Control') === a2
);

const elimCola = lista.eliminar((a) => a.motivo === 'Dental');
probar(
  'ListaEnlazada (borde): eliminar cola actualiza nueva cola con siguiente null',
  elimCola === a3 && lista.cola.dato === a2 && lista.cola.siguiente === null && lista.obtenerTamanio() === 2
);

probar(
  'ListaEnlazada (borde): eliminar inexistente devuelve null y no altera tamaño',
  lista.eliminar((a) => a.motivo === 'NoExiste') === null && lista.obtenerTamanio() === 2
);

// Cola
const cola = new Cola();
probar('Cola (borde): desencolar vacía devuelve null', cola.desencolar() === null && cola.frente === null && cola.final === null);

cola.encolar('Lola');
cola.encolar('Toby');
cola.encolar('Mía');
probar(
  'Cola (normal): respeta orden FIFO y verFrente',
  cola.verFrente() === 'Lola' &&
  cola.desencolar() === 'Lola' &&
  cola.desencolar() === 'Toby' &&
  cola.desencolar() === 'Mía' &&
  cola.estaVacia() &&
  cola.frente === null &&
  cola.final === null
);

// Recepcion
const recepcion = new Recepcion();
probar('Recepcion (borde): llamarSiguiente en sala vacía devuelve null', recepcion.llamarSiguiente() === null);

recepcion.registrarLlegada({ mascota: 'Toby', tipo: 'General' });
recepcion.registrarLlegada({ mascota: 'Luna', tipo: 'Urgencia' });
recepcion.registrarLlegada({ mascota: 'Kira', tipo: 'Urgencia' });
probar(
  'Recepcion (normal): urgencias salen primero respetando orden de llegada',
  recepcion.llamarSiguiente().mascota === 'Luna' &&
  recepcion.llamarSiguiente().mascota === 'Kira' &&
  recepcion.llamarSiguiente().mascota === 'Toby'
);

// Pila
const pila = new Pila();
probar('Pila (borde): desapilar vacía devuelve null', pila.desapilar() === null && pila.verTope() === null);

pila.apilar('A');
pila.apilar('B');
probar(
  'Pila (normal): respeta orden LIFO',
  pila.verTope() === 'B' &&
  pila.desapilar() === 'B' &&
  pila.desapilar() === 'A' &&
  pila.estaVacia()
);

// RegistroClinico y Editor
const registro = new RegistroClinico();
const editor = new Editor(registro);
probar('RegistroClinico (borde): mascota sin historial devuelve null', registro.obtenerHistorial('Fantasma') === null);
probar('Editor (borde): deshacer y rehacer en vacío devuelven null', editor.deshacer() === null && editor.rehacer() === null);

editor.agregar('Lola', a1);
editor.agregar('Lola', a2);
editor.deshacer();
editor.rehacer();
probar(
  'Editor (normal): deshacer y rehacer restauran estado exacto',
  registro.obtenerHistorial('Lola').aArreglo().map((a) => a.motivo).join(',') === 'Vacuna,Control'
);

editor.deshacer();
editor.agregar('Lola', a3);
probar(
  'Editor (borde): acción nueva vacía pila de rehacer',
  editor.rehacer() === null &&
  registro.obtenerHistorial('Lola').aArreglo().map((a) => a.motivo).join(',') === 'Vacuna,Dental'
);

// Catálogo recursivo
probar('Catálogo (normal): contarServicios devuelve 9 y profundidad 3', contarServicios(catalogo) === 9 && profundidad(catalogo) === 3);
probar(
  'Catálogo (normal): rutaDeServicio("Gata") devuelve ruta completa',
  rutaDeServicio(catalogo, 'Gata').join(' > ') === 'Patitas > Cirugías > Esterilización > Gata'
);
probar(
  'Catálogo (normal): precioPaquete de Cirugías devuelve 702000',
  precioPaquete(catalogo.subcategorias[1]) === 702000
);
probar(
  'Catálogo (normal): serviciosEnRango(80000, 150000) devuelve 5 servicios',
  serviciosEnRango(catalogo, 80000, 150000).length === 5
);
probar(
  'Catálogo (borde): servicio inexistente devuelve null y categoría vacía cuesta 0',
  buscarServicio(catalogo, 'Peluquería') === null &&
  rutaDeServicio(catalogo, 'Peluquería') === null &&
  precioPaquete({ nombre: 'Vacía', servicios: [], subcategorias: [] }) === 0
);

console.log('\n-----------------------------------------------');
console.log('Resumen: ' + pasadas + ' OK | ' + falladas + ' FALLA');