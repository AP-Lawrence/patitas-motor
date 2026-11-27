const ListaEnlazada = require('../src/ListaEnlazada');

function verificar(titulo, lista, esperado) {
  const arr = lista.aArreglo().map((a) => a.motivo);
  const okOrden = arr.join(' -> ') === esperado.join(' -> ');
  const okTamanio = lista.obtenerTamanio() === esperado.length;

  let okRefs;
  if (esperado.length === 0) {
    okRefs = lista.cabeza === null && lista.cola === null;
  } else {
    const okCabeza = lista.cabeza !== null && lista.cabeza.dato.motivo === esperado[0];
    const okCola = lista.cola !== null && lista.cola.dato.motivo === esperado[esperado.length - 1];
    const okMismoNodo = esperado.length === 1 ? lista.cabeza === lista.cola : true;
    const okFin = lista.cola !== null && lista.cola.siguiente === null;
    okRefs = okCabeza && okCola && okMismoNodo && okFin;
  }

  const estado = okOrden && okTamanio && okRefs ? 'OK' : 'ERROR';
  const cabezaTxt = lista.cabeza ? lista.cabeza.dato.motivo : 'null';
  const colaTxt = lista.cola ? lista.cola.dato.motivo : 'null';

  console.log(`\n Estado: [${estado}] ${titulo}`);
  console.log('  Orden:', arr.length > 0 ? arr.join(' -> ') : '(vacía)');
  console.log('  Cabeza:', cabezaTxt, '| Cola:', colaTxt, '| Tamaño:', lista.obtenerTamanio());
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


const a4 = { fecha: '10/04', motivo: 'Desparasitación', veterinario: 'Dr. Gómez', costo: 35000 };
const a5 = { fecha: '30/06', motivo: 'Control dental', veterinario: 'Dra. Ríos', costo: 50000 };
const listaVacia = new ListaEnlazada();
const resVacia = listaVacia.eliminar((a) => a.motivo === 'Vacunación anual');
console.log('Retorno eliminar en vacía (debe ser null):', resVacia);
verificar('1. Eliminar en lista vacía', listaVacia, []);

const listaUnico = new ListaEnlazada();
listaUnico.agregarAlFinal(a1);
const resUnico = listaUnico.eliminar((a) => a.motivo === 'Vacunación anual');
console.log('\nEliminado único nodo:', resUnico.motivo);
verificar('2. Eliminar el único nodo', listaUnico, []);

const listaM3 = new ListaEnlazada();
listaM3.agregarAlFinal(a1);
listaM3.agregarAlFinal(a2);
listaM3.agregarAlFinal(a3);

const encontrada = listaM3.buscar((a) => a.motivo === 'Control de peso');
const noEncontrada = listaM3.buscar((a) => a.motivo === 'Cirugía');
console.log('\nBuscar existente:', encontrada ? encontrada.motivo : null);
console.log('Buscar inexistente (debe ser null):', noEncontrada);

listaM3.insertarDespuesDe((a) => a.motivo === 'Control de peso', a4);
verificar('Insertar en medio (después de Control de peso)', listaM3, [
  'Vacunación anual',
  'Control de peso',
  'Desparasitación',
  'Limpieza dental'
]);

listaM3.insertarDespuesDe((a) => a.motivo === 'Limpieza dental', a5);
verificar('3. Insertar después de la cola', listaM3, [
  'Vacunación anual',
  'Control de peso',
  'Desparasitación',
  'Limpieza dental',
  'Control dental'
]);

const resInexistente = listaM3.eliminar((a) => a.motivo === 'Radiografía');
console.log('\nRetorno eliminar inexistente (debe ser null):', resInexistente);
verificar('4. Eliminar inexistente (lista intacta)', listaM3, [
  'Vacunación anual',
  'Control de peso',
  'Desparasitación',
  'Limpieza dental',
  'Control dental'
]);

const resCabeza = listaM3.eliminar((a) => a.motivo === 'Vacunación anual');
console.log('\nEliminado cabeza:', resCabeza.motivo);
verificar('5. Eliminar la cabeza', listaM3, [
  'Control de peso',
  'Desparasitación',
  'Limpieza dental',
  'Control dental'
]);

const resMedio = listaM3.eliminar((a) => a.motivo === 'Desparasitación');
console.log('\nEliminado intermedio:', resMedio.motivo);
verificar('Eliminar nodo intermedio', listaM3, [
  'Control de peso',
  'Limpieza dental',
  'Control dental'
]);
    
const resCola = listaM3.eliminar((a) => a.motivo === 'Control dental');
console.log('\nEliminado cola:', resCola.motivo);
verificar('6. Eliminar la cola (nueva cola apunta a null)', listaM3, [
  'Control de peso',
  'Limpieza dental'
]);