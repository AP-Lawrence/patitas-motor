const Recepcion = require('./src/dominio/Recepcion');
const RegistroClinico = require('./src/dominio/RegistroClinico');
const Editor = require('./src/dominio/Editor');
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require('./src/dominio/catalogo');

function aMinutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h + ':' + String(m).padStart(2, '0');
}

console.log('===============================================');
console.log('       MOTOR PATITAS v1.0 - DEMOSTRACIÓN       ');
console.log('===============================================');

// CATÁLOGO DE SERVICIOS CON SU JERARQUÍA
console.log('\n CATÁLOGO DE SERVICIOS (JERARQUÍA)');
console.log('-----------------------------------------------');
listarCatalogo(catalogo);
console.log('\nTotal de servicios:', contarServicios(catalogo));
console.log('Niveles de profundidad:', profundidad(catalogo));

// SIMULACIÓN DE LA MAÑANA CON URGENCIAS
console.log('\n SIMULACIÓN DE LA MAÑANA CON URGENCIAS');
console.log('-----------------------------------------------');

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
      'Espera: ' + espera + ' min'
    );

    editor.agregar(turno.mascota, {
      fecha: 'Sábado ' + aHora(reloj),
      motivo: turno.motivo,
      veterinario: turno.veterinario,
      costo: turno.costo
    });

    reloj += DURACION;
  } else {
    reloj = aMinutos(llegadas[indice].horaLlegada);
  }
}

console.log('Promedio espera Urgencias:', (esperaUrgencias / totalUrgencias).toFixed(2), 'min');
console.log('Promedio espera Generales:', (esperaGenerales / totalGenerales).toFixed(2), 'min');

// CORRECCIÓN CON DESHACER Y REHACER
console.log('\n CORRECCIÓN CON DESHACER Y REHACER');
console.log('-----------------------------------------------');
const atencionEquivocada = {
  fecha: 'Sábado 10:20',
  motivo: 'Limpieza dental (registro erróneo)',
  veterinario: 'Dra. Ríos',
  costo: 150000
};

editor.agregar('Toby', atencionEquivocada);
console.log('Tras registro erróneo en Toby -> atenciones:', registro.obtenerHistorial('Toby').obtenerTamanio());

editor.deshacer();
console.log('Tras deshacer() -> atenciones en Toby:', registro.obtenerHistorial('Toby').obtenerTamanio());

editor.rehacer();
console.log('Tras rehacer() -> atenciones en Toby:', registro.obtenerHistorial('Toby').obtenerTamanio());

editor.deshacer();
console.log('Tras deshacer() final -> atenciones en Toby:', registro.obtenerHistorial('Toby').obtenerTamanio());

// HISTORIALES FINALES
console.log('\n HISTORIALES FINALES');
console.log('-----------------------------------------------');
for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let total = 0;

  console.log('\nMascota:', mascota, '(' + historial.obtenerTamanio() + ' atención)');
  historial.recorrer((a) => {
    total += a.costo;
    console.log('  - ' + a.fecha + ' | ' + a.motivo + ' | ' + a.veterinario + ' | $' + a.costo);
  });
  console.log('  Costo total: $' + total);
}

// BÚSQUEDA DE SERVICIO, RUTA Y PRECIO DE PAQUETE
console.log('\n BÚSQUEDA DE SERVICIO, RUTA Y PAQUETE');
console.log('-----------------------------------------------');
const servicio = buscarServicio(catalogo, 'Gata');
const ruta = rutaDeServicio(catalogo, 'Gata');
const cirugias = catalogo.subcategorias[1];
const enRango = serviciosEnRango(catalogo, 80000, 150000);

console.log('Servicio encontrado:', servicio.nombre, '($' + servicio.precio + ')');
console.log('Ruta completa:', ruta.join(' > '));
console.log('Precio paquete Cirugías (10% desc.): $' + precioPaquete(cirugias));
console.log('Servicios entre $80000 y $150000:', enRango.map((s) => s.nombre).join(', '));