const Recepcion = require('./dominio/Recepcion');
const RegistroClinico = require('./dominio/RegistroClinico');
const Editor = require('./dominio/Editor');

function aMinutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h + ':' + String(m).padStart(2, '0');
}

function llamarConValidacion(recepcion) {
  const turno = recepcion.llamarSiguiente();
  if (turno === null) {
    console.log('[Aviso] No hay mascotas esperando en la sala.');
    return null;
  }
  return turno;
}

const llegadas = [
  { horaLlegada: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas', veterinario: 'Dra. Ríos', costo: 85000 },
  { horaLlegada: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel', veterinario: 'Dr. Gómez', costo: 50000 },
  { horaLlegada: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación', veterinario: 'Dra. Ríos', costo: 140000 },
  { horaLlegada: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas', veterinario: 'Dr. Gómez', costo: 25000 },
  { horaLlegada: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata', veterinario: 'Dr. Gómez', costo: 110000 },
  { horaLlegada: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación', veterinario: 'Dra. Ríos', costo: 35000 },
  { horaLlegada: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar', veterinario: 'Dra. Ríos', costo: 160000 }
];

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);
const DURACION = 20;

let indice = 0;
let reloj = aMinutos(llegadas[0].horaLlegada);

let esperaUrgencias = 0;
let totalUrgencias = 0;
let esperaGenerales = 0;
let totalGenerales = 0;
const reporteAtencion = [];

console.log('=== SIMULACIÓN - PATITAS v0.2 ===\n');

llamarConValidacion(recepcion);

while (indice < llegadas.length || recepcion.hayEsperando()) {
  while (indice < llegadas.length && aMinutos(llegadas[indice].horaLlegada) <= reloj) {
    recepcion.registrarLlegada(llegadas[indice]);
    indice++;
  }

  if (recepcion.hayEsperando()) {
    const turno = llamarConValidacion(recepcion);
    const espera = reloj - aMinutos(turno.horaLlegada);

    if (turno.tipo === 'Urgencia') {
      esperaUrgencias += espera;
      totalUrgencias++;
    } else {
      esperaGenerales += espera;
      totalGenerales++;
    }

    reporteAtencion.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      llegada: turno.horaLlegada,
      atencion: aHora(reloj),
      espera,
      motivo: turno.motivo
    });

    const atencion = {
      fecha: 'Sábado ' + aHora(reloj),
      motivo: turno.motivo,
      veterinario: turno.veterinario,
      costo: turno.costo
    };

    if (turno.mascota === 'Kira') {
      console.log('\n[Error simulado] Recepcionista registra atención de Kira en el historial de Toby...');
      editor.agregar('Toby', atencion);
      console.log('[Corrección] Se ejecuta deshacer() para revertir el registro erróneo.');
      editor.deshacer();
      console.log('[Registro correcto] Se guarda la atención en el historial de Kira.\n');
      editor.agregar('Kira', atencion);
    } else {
      editor.agregar(turno.mascota, atencion);
    }

    reloj += DURACION;
  } else {
    reloj = aMinutos(llegadas[indice].horaLlegada);
  }
}

llamarConValidacion(recepcion);

console.log('\n=== REPORTE DE ATENCIÓN ===');
for (const item of reporteAtencion) {
  console.log(
    item.mascota + ' (' + item.tipo + ') | ' +
    'Llegó: ' + item.llegada + ' | ' +
    'Atención: ' + item.atencion + ' | ' +
    'Espera: ' + item.espera + ' min | ' +
    item.motivo
  );
}

const promUrgencias = totalUrgencias > 0 ? (esperaUrgencias / totalUrgencias).toFixed(2) : 0;
const promGenerales = totalGenerales > 0 ? (esperaGenerales / totalGenerales).toFixed(2) : 0;

console.log('\n=== PROMEDIOS DE ESPERA ===');
console.log('Urgencias (' + totalUrgencias + '): ' + promUrgencias + ' min');
console.log('Generales (' + totalGenerales + '): ' + promGenerales + ' min');

console.log('\n=== HISTORIALES ACTUALIZADOS ===');
for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  console.log('\nMascota:', mascota, '(' + historial.obtenerTamanio() + ' atención)');
  historial.recorrer((a) => {
    console.log('  - ' + a.fecha + ' | ' + a.motivo + ' | ' + a.veterinario + ' | $' + a.costo);
  });
}