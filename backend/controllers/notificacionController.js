const { Notificacion, Usuario } = require('../models');
const { Op } = require('sequelize');

// Obtener notificaciones del usuario
const obtenerNotificaciones = async (req, res) => {
  try {
    const notificaciones = await Notificacion.findAll({
      where: { usuario_id: req.usuario.id },
      order: [['creada_en', 'DESC']],
      limit: 50
    });
    
    res.json(notificaciones);
  } catch (error) {
    console.error('Error al obtener notificaciones:', error);
    res.status(500).json({ error: 'Error al obtener notificaciones' });
  }
};

// Marcar notificación como leída
const marcarLeida = async (req, res) => {
  try {
    const { id } = req.params;
    
    const notificacion = await Notificacion.findOne({
      where: { 
        id,
        usuario_id: req.usuario.id 
      }
    });
    
    if (!notificacion) {
      return res.status(404).json({ error: 'Notificación no encontrada' });
    }
    
    await notificacion.update({ leida: true });
    
    res.json({ mensaje: 'Notificación marcada como leída' });
  } catch (error) {
    console.error('Error al marcar notificación:', error);
    res.status(500).json({ error: 'Error al marcar notificación' });
  }
};

// Marcar todas como leídas
const marcarTodasLeidas = async (req, res) => {
  try {
    await Notificacion.update(
      { leida: true },
      { 
        where: { 
          usuario_id: req.usuario.id,
          leida: false
        } 
      }
    );
    
    res.json({ mensaje: 'Todas las notificaciones marcadas como leídas' });
  } catch (error) {
    console.error('Error al marcar notificaciones:', error);
    res.status(500).json({ error: 'Error al marcar notificaciones' });
  }
};

// Eliminar notificación
const eliminarNotificacion = async (req, res) => {
  try {
    const { id } = req.params;
    
    await Notificacion.destroy({
      where: { 
        id,
        usuario_id: req.usuario.id 
      }
    });
    
    res.json({ mensaje: 'Notificación eliminada' });
  } catch (error) {
    console.error('Error al eliminar notificación:', error);
    res.status(500).json({ error: 'Error al eliminar notificación' });
  }
};

// Obtener contador de no leídas
const contadorNoLeidas = async (req, res) => {
  try {
    const count = await Notificacion.count({
      where: { 
        usuario_id: req.usuario.id,
        leida: false
      }
    });
    
    res.json({ count });
  } catch (error) {
    console.error('Error al obtener contador:', error);
    res.status(500).json({ error: 'Error al obtener contador' });
  }
};

module.exports = {
  obtenerNotificaciones,
  marcarLeida,
  marcarTodasLeidas,
  eliminarNotificacion,
  contadorNoLeidas
};