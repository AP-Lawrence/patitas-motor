const Recepcion = require('./Recepcion');

function aMinutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h + ':' + String(m).padStart(2, '0');
}

const llegadas = [
  { horaLlegada: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { horaLlegada: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { horaLlegada: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { horaLlegada: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { horaLlegada: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { horaLlegada: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { horaLlegada: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' }
];

const recepcion = new Recepcion();
const DURACION = 20;

let indice = 0;
let reloj = aMinutos(llegadas[0].horaLlegada);

let esperaUrgencias = 0;
let totalUrgencias = 0;
let esperaGenerales = 0;
let totalGenerales = 0;

console.log('=== SIMULACIÓN MAÑANA DEL SÁBADO - PATITAS ===\n');

while (indice < llegadas.length || recepcion.hayEsperando()) {
  while (indice < llegadas.length && aMinutos(llegadas[indice].horaLlegada) <= reloj) {
    recepcion.registrarLlegada(llegadas[indice]);
    indice++;
  }

  if (recepcion.hayEsperando()) {
    const turno = recepcion.llamarSiguiente();
    const espera = reloj - aMinutos(turno.horaLlegada);

    if (turno.tipo === 'Urgencia') {
      esperaUrgencias += espera;
      totalUrgencias++;
    } else {
      esperaGenerales += espera;
      totalGenerales++;
    }

    console.log(
      turno.mascota + ' (' + turno.tipo + ') | ' +
      'Llegó: ' + turno.horaLlegada + ' | ' +
      'Atención: ' + aHora(reloj) + ' | ' +
      'Espera: ' + espera + ' min | ' +
      turno.motivo
    );

    reloj += DURACION;
  } else {
    reloj = aMinutos(llegadas[indice].horaLlegada);
  }
}

const promUrgencias = totalUrgencias > 0 ? (esperaUrgencias / totalUrgencias).toFixed(2) : 0;
const promGenerales = totalGenerales > 0 ? (esperaGenerales / totalGenerales).toFixed(2) : 0;

console.log('\n=== PROMEDIOS DE ESPERA ===');
console.log('Urgencias (' + totalUrgencias + '): ' + promUrgencias + ' min');
console.log('Generales (' + totalGenerales + '): ' + promGenerales + ' min');