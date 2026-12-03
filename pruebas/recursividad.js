const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require('../src/dominio/catalogo');

const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const RegistroClinico = require('../src/dominio/RegistroClinico');

console.log('=== CATÁLOGO ORIGINAL ===');
listarCatalogo(catalogo);
console.log('\nTotal servicios (debe ser 9):', contarServicios(catalogo));
console.log('Profundidad (debe ser 3):', profundidad(catalogo));

const catalogoAmpliado = structuredClone(catalogo);
catalogoAmpliado.subcategorias[0].subcategorias[0].subcategorias.push({
  nombre: 'Oftalmología',
  servicios: [{ nombre: 'Revisión ocular', precio: 95000 }],
  subcategorias: []
});

console.log('\n=== CATÁLOGO AMPLIADO (CON OFTALMOLOGÍA) ===');
listarCatalogo(catalogoAmpliado);
console.log('\nTotal servicios (debe ser 10):', contarServicios(catalogoAmpliado));
console.log('Profundidad (debe ser 4):', profundidad(catalogoAmpliado));

console.log('\n=== PRUEBAS BÚSQUEDA, RUTAS Y PAQUETES ===');

console.log('\nBuscar "Rabia" (primer nivel):', buscarServicio(catalogo, 'Rabia'));
console.log('Buscar "Gata" (nivel profundo):', buscarServicio(catalogo, 'Gata'));
console.log('Buscar "Peluquería" (no existe):', buscarServicio(catalogo, 'Peluquería'));

console.log('\nRuta "Rabia":', rutaDeServicio(catalogo, 'Rabia'));
console.log('Ruta "Gata":', rutaDeServicio(catalogo, 'Gata'));
console.log('Ruta "Peluquería":', rutaDeServicio(catalogo, 'Peluquería'));

const cirugias = catalogo.subcategorias[1];
const vacunas = catalogo.subcategorias[2];
console.log('\nPrecio paquete Cirugías (debe ser 702000): $' + precioPaquete(cirugias));
console.log('Precio paquete Vacunas (debe ser 117000): $' + precioPaquete(vacunas));
console.log('Precio paquete categoría vacía (debe ser 0): $' + precioPaquete({ nombre: 'Vacía', servicios: [], subcategorias: [] }));

const enRango = serviciosEnRango(catalogo, 80000, 150000);
console.log('\nServicios entre $80000 y $150000 (' + enRango.length + ' encontrados):');
for (const s of enRango) {
  console.log('  - ' + s.nombre + ': $' + s.precio);
}

console.log('\n=== HISTORIAL RECURSIVO ===');

const registro = new RegistroClinico();

registro.registrarAtencion('Lola', { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
registro.registrarAtencion('Lola', { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
registro.registrarAtencion('Lola', { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

registro.registrarAtencion('Toby', { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 });
registro.registrarAtencion('Toby', { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 });
registro.registrarAtencion('Toby', { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });

registro.registrarAtencion('Mía', { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 });
registro.registrarAtencion('Mía', { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 });

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);

  let costoIter = 0;
  historial.recorrer((a) => {
    costoIter += a.costo;
  });

  const condVacuna = (a) => a.motivo.toLowerCase().includes('vacun');
  const vacunaIter = historial.buscar(condVacuna);
  const vacunaRec = historial.buscarRecursivo(condVacuna);

  const okTam = historial.obtenerTamanio() === historial.tamanioRecursivo();
  const okCosto = costoIter === historial.costoTotalRecursivo();
  const okBuscar = vacunaIter === vacunaRec;

  console.log('\nMascota:', mascota);
  console.log('  Tamaño (iter vs rec):', historial.obtenerTamanio(), 'vs', historial.tamanioRecursivo(), okTam ? '[OK]' : '[ERROR]');
  console.log('  Costo (iter vs rec): $' + costoIter, 'vs $' + historial.costoTotalRecursivo(), okCosto ? '[OK]' : '[ERROR]');
  console.log('  Buscar vacuna coinciden:', okBuscar ? '[OK]' : '[ERROR]');
  console.log('  Historial al revés (más reciente a más antigua):');
  historial.imprimirAlReves();
}

console.log('\n=== PRUEBA DE DESBORDAMIENTO (100.000 NODOS) ===');
const listaMasiva = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  listaMasiva.agregarAlFinal({ fecha: '01/01', motivo: 'Atención ' + i, veterinario: 'Dr. Gómez', costo: 10000 });
}

console.log('obtenerTamanio() iterativo/O(1):', listaMasiva.obtenerTamanio());
try {
  console.log('tamanioRecursivo():', listaMasiva.tamanioRecursivo());
} catch (error) {
  console.log('Error capturado en tamanioRecursivo():', error.name + ':', error.message);
}