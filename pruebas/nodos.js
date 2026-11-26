const Nodo = require('../src/Nodo');

const n1 = new Nodo({
  fecha: '02/02',
  motivo: 'Vacunación anual',
  veterinario: 'Dra. Ríos',
  costo: 85000
});

const n2 = new Nodo({
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000
});

const n3 = new Nodo({
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000
});

n1.siguiente = n2;
n2.siguiente = n3;
const cabeza = n1;

let actual = cabeza;
while (actual !== null) {
  console.log(
    actual.dato.fecha + ' | ' +
    actual.dato.motivo + ' | ' +
    actual.dato.veterinario + ' | $' +
    actual.dato.costo
  );
  actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log('Costo total: $' + total);
o
n1.siguiente = null;
console.log('\nRecorrido con enlace perdido:');
actual = cabeza;
while (actual !== null) {
  console.log(actual.dato.fecha + ' | ' + actual.dato.motivo);
  actual = actual.siguiente;
}