const ListaEnlazada = require('../src/ListaEnlazada');

function verificar(titulo, lista, esperado) {
  const arr = lista.aArreglo().map((a) => a.motivo);
  const okOrden = arr.join(' -> ') === esperado.join(' -> ');
  const okTamanio = lista.obtenerTamanio() === esperado.length;
  const okCabeza = lista.cabeza !== null && lista.cabeza.dato.motivo === esperado[0];
  const okCola = lista.cola !== null && lista.cola.dato.motivo === esperado[esperado.length - 1];
  const okMismoNodo = esperado.length === 1 ? lista.cabeza === lista.cola : true;

  const estado = okOrden && okTamanio && okCabeza && okCola && okMismoNodo ? 'OK' : 'ERROR';
  console.log(`\n Estado: [${estado}] ${titulo}`);
  console.log('  Orden:', arr.join(' -> '));
  console.log('  Cabeza:', lista.cabeza.dato.motivo, '| Cola:', lista.cola.dato.motivo, '| Tamaño:', lista.obtenerTamanio());
}

const a1 = { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 };
const a2 = { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 };
const a3 = { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 };

const listaFinal = new ListaEnlazada();
console.log('\nLista vacía al inicio:', listaFinal.estaVacia());

listaFinal.agregarAlFinal(a1);
verificar('AgregarAlFinal en lista vacía', listaFinal, ['Vacunación anual']);

listaFinal.agregarAlFinal(a2);
verificar('AgregarAlFinal en lista con 1 nodo', listaFinal, ['Vacunación anual', 'Control de peso']);

listaFinal.agregarAlFinal(a3);
verificar('AgregarAlFinal en lista con varios nodos', listaFinal, ['Vacunación anual', 'Control de peso', 'Limpieza dental']);

const listaInicio = new ListaEnlazada();

listaInicio.agregarAlInicio(a3);
verificar('AgregarAlInicio en lista vacía', listaInicio, ['Limpieza dental']);

listaInicio.agregarAlInicio(a2);
verificar('AgregarAlInicio en lista con 1 nodo', listaInicio, ['Control de peso', 'Limpieza dental']);

listaInicio.agregarAlInicio(a1);
verificar('AgregarAlInicio en lista con varios nodos', listaInicio, ['Vacunación anual', 'Control de peso', 'Limpieza dental']);

console.log('\nRecorrido con callback:');
listaInicio.recorrer((atencion) => {
  console.log(atencion.fecha + ' | ' + atencion.motivo + ' | $' + atencion.costo);
});