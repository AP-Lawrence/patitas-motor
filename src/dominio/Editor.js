const Pila = require('../estructuras/Pila');

class Editor {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({
      tipo: 'agregar',
      mascota,
      dato: atencion
    });
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) {
      return null;
    }

    const elementos = historial.aArreglo();
    const indice = elementos.findIndex(condicion);
    if (indice === -1) {
      return null;
    }

    const anterior = indice > 0 ? elementos[indice - 1] : null;
    const eliminado = historial.eliminar(condicion);

    this.pilaDeshacer.apilar({
      tipo: 'eliminar',
      mascota,
      dato: eliminado,
      anterior
    });
    this.pilaRehacer = new Pila();

    return eliminado;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaDeshacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === 'agregar') {
      historial.eliminar((d) => d === accion.dato);
    } else if (accion.tipo === 'eliminar') {
      if (accion.anterior === null) {
        historial.agregarAlInicio(accion.dato);
      } else {
        historial.insertarDespuesDe((d) => d === accion.anterior, accion.dato);
      }
    }

    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaRehacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === 'agregar') {
      this.registro.registrarAtencion(accion.mascota, accion.dato);
    } else if (accion.tipo === 'eliminar') {
      historial.eliminar((d) => d === accion.dato);
    }

    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;