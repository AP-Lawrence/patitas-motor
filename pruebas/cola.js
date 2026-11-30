const Cola = require('../src/Cola');

const cola = new Cola();

console.log('=== PRUEBAS DE COLA (FIFO) ===');

console.log('Vacía al inicio:', cola.estaVacia());
console.log('Desencolar vacía (debe ser null):', cola.desencolar());
console.log('frente y final en null:', cola.frente === null && cola.final === null);

const turnos = [
  { mascota: 'Lola', tutor: 'Ana', horaLlegada: '08:00', motivo: 'Vacunación' },
  { mascota: 'Toby', tutor: 'Carlos', horaLlegada: '08:05', motivo: 'Control de peso' },
  { mascota: 'Mía', tutor: 'Sofía', horaLlegada: '08:10', motivo: 'Limpieza dental' },
  { mascota: 'Max', tutor: 'Luis', horaLlegada: '08:15', motivo: 'Revisión de piel' },
  { mascota: 'Nala', tutor: 'Laura', horaLlegada: '08:20', motivo: 'Desparasitación' }
];

for (const turno of turnos) {
  cola.encolar(turno);
}

console.log('\nTamaño tras encolar 5 turnos:', cola.tamanio());
console.log('Siguiente en turno (verFrente):', cola.verFrente().mascota);

console.log('\nOrden de atención (FIFO):');
const ordenSalida = [];
while (!cola.estaVacia()) {
  const atendido = cola.desencolar();
  ordenSalida.push(atendido.mascota);
  console.log(atendido.horaLlegada + ' | ' + atendido.mascota + ' (' + atendido.tutor + ') - ' + atendido.motivo);
}

const esperado = ['Lola', 'Toby', 'Mía', 'Max', 'Nala'];
const okOrden = ordenSalida.join(',') === esperado.join(',');
console.log('\n[Orden FIFO correcto]:', okOrden ? 'OK' : 'ERROR');
console.log('[Estado final válido (vacía, frente=null, final=null)]:',
  cola.estaVacia() && cola.frente === null && cola.final === null && cola.desencolar() === null ? 'OK' : 'ERROR'
);

const N = 100000;
console.log('\n=== BENCHMARK: ' + N + ' TURNOS ===');

console.time('Cola con nodos (encolar + desencolar)');
const colaBench = new Cola();
for (let i = 0; i < N; i++) {
  colaBench.encolar({ id: i });
}
for (let i = 0; i < N; i++) {
  colaBench.desencolar();
}
console.timeEnd('Cola con nodos (encolar + desencolar)');

console.time('Arreglo (push + shift)');
const arrBench = [];
for (let i = 0; i < N; i++) {
  arrBench.push({ id: i });
}
for (let i = 0; i < N; i++) {
  arrBench.shift();
}
console.timeEnd('Arreglo (push + shift)');