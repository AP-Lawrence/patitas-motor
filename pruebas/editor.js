const RegistroClinico = require('../src/RegistroClinico');
const Editor = require('../src/Editor');

function listarPila(pila) {
  const items = [];
  let actual = pila.tope;
  while (actual !== null) {
    items.unshift(actual.dato.tipo + ' ' + actual.dato.dato.motivo);
    actual = actual.siguiente;
  }
  return items;
}

function verificarPaso(paso, editor, mascota, esperado) {
  const historial = editor.registro.obtenerHistorial(mascota);
  const actual = historial ? historial.aArreglo().map((a) => a.motivo) : [];
  const ok = actual.join(',') === esperado.join(',');

  console.log(`\n[${ok ? 'OK' : 'ERROR'}] ${paso}`);
  console.log('  Historial:', actual.length > 0 ? actual.join(' -> ') : '(vacío)');
  console.log('  Deshacer: ', listarPila(editor.pilaDeshacer));
  console.log('  Rehacer:  ', listarPila(editor.pilaRehacer));
}

const registro = new RegistroClinico();
const editor = new Editor(registro);
const mascota = 'Lola';

const A = { fecha: '02/02', motivo: 'A', veterinario: 'Dra. Ríos', costo: 85000 };
const B = { fecha: '15/03', motivo: 'B', veterinario: 'Dr. Gómez', costo: 40000 };
const C = { fecha: '20/05', motivo: 'C', veterinario: 'Dra. Ríos', costo: 150000 };

console.log('=== PRUEBAS EDITOR (DESHACER / REHACER) ===');

console.log('Deshacer en vacío (null):', editor.deshacer());
console.log('Rehacer en vacío (null): ', editor.rehacer());

editor.agregar(mascota, A);
verificarPaso('Agregar A', editor, mascota, ['A']);

editor.agregar(mascota, B);
verificarPaso('Agregar B', editor, mascota, ['A', 'B']);

editor.eliminar(mascota, (a) => a.motivo === 'A');
verificarPaso('Eliminar A', editor, mascota, ['B']);

editor.deshacer();
verificarPaso('Deshacer (revierte eliminar A)', editor, mascota, ['A', 'B']);

editor.deshacer();
verificarPaso('Deshacer (revierte agregar B)', editor, mascota, ['A']);

editor.rehacer();
verificarPaso('Rehacer (reaplica agregar B)', editor, mascota, ['A', 'B']);

editor.agregar(mascota, C);
verificarPaso('Agregar C (vacía pila de rehacer)', editor, mascota, ['A', 'B', 'C']);

const ultimoRehacer = editor.rehacer();
console.log('\nRetorno paso 8 rehacer (debe ser null):', ultimoRehacer);
verificarPaso('Rehacer (sin efecto)', editor, mascota, ['A', 'B', 'C']);