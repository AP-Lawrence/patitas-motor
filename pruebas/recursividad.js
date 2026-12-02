const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require('../src/catalogo');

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