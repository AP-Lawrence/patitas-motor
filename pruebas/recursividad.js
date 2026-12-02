const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad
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