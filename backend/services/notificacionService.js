const { Notificacion } = require('../models');

class NotificacionService {
  constructor(io) {
    this.io = io;
  }

  // Notificación de nuevo empleo (para trabajadores)
  async notificarNuevoEmpleo(empleo) {
    try {
      // Buscar trabajadores que puedan estar interesados
      // Esto es un ejemplo simple - puedes agregar lógica más compleja
      const trabajadores = await Usuario.findAll({
        where: { tipo: 'trabajador' }
      });

      for (const trabajador of trabajadores) {
        const notificacion = await Notificacion.create({
          usuario_id: trabajador.id,
          tipo: 'nuevo_empleo',
          titulo: 'Nuevo empleo disponible',
          contenido: `${empleo.titulo} - $${empleo.pago}`,
          datos: {
            empleo_id: empleo.id,
            categoria: empleo.categoria,
            ubicacion: empleo.ubicacion
          }
        });

        // Emitir en tiempo real
        this.io.to(`usuario_${trabajador.id}`).emit('nueva_notificacion', {
          id: notificacion.id,
          tipo: 'nuevo_empleo',
          titulo: notificacion.titulo,
          contenido: notificacion.contenido,
          datos: notificacion.datos,
          creada_en: notificacion.creada_en
        });
      }
    } catch (error) {
      console.error('Error al notificar nuevo empleo:', error);
    }
  }

  // Notificación de nuevo mensaje
  async notificarNuevoMensaje(chat, mensaje, emisor, receptorId) {
    try {
      const notificacion = await Notificacion.create({
        usuario_id: receptorId,
        tipo: 'mensaje',
        titulo: `Nuevo mensaje de ${emisor.nombre}`,
        contenido: mensaje.mensaje.length > 50 
          ? mensaje.mensaje.substring(0, 50) + '...' 
          : mensaje.mensaje,
        datos: {
          chat_id: chat.id,
          emisor_id: emisor.id,
          emisor_nombre: emisor.nombre,
          mensaje_id: mensaje.id
        }
      });

      // Emitir en tiempo real
      this.io.to(`usuario_${receptorId}`).emit('nueva_notificacion', {
        id: notificacion.id,
        tipo: 'mensaje',
        titulo: notificacion.titulo,
        contenido: notificacion.contenido,
        datos: notificacion.datos,
        creada_en: notificacion.creada_en
      });
    } catch (error) {
      console.error('Error al notificar mensaje:', error);
    }
  }

  // Notificación de aplicación a empleo
  async notificarAplicacion(empleo, trabajador, empleadorId) {
    try {
      const notificacion = await Notificacion.create({
        usuario_id: empleadorId,
        tipo: 'aplicacion',
        titulo: 'Alguien aplicó a tu empleo',
        contenido: `${trabajador.nombre} está interesado en "${empleo.titulo}"`,
        datos: {
          empleo_id: empleo.id,
          trabajador_id: trabajador.id,
          trabajador_nombre: trabajador.nombre
        }
      });

      this.io.to(`usuario_${empleadorId}`).emit('nueva_notificacion', {
        id: notificacion.id,
        tipo: 'aplicacion',
        titulo: notificacion.titulo,
        contenido: notificacion.contenido,
        datos: notificacion.datos,
        creada_en: notificacion.creada_en
      });
    } catch (error) {
      console.error('Error al notificar aplicación:', error);
    }
  }
}

module.exports = NotificacionService;