const { Empleo, Usuario } = require('../models');
const { Op } = require('sequelize');

const crearEmpleo = async (req, res) => {
  try {
    const empleo = await Empleo.create({
      ...req.body,
      usuario_id: req.usuario.id
    });
    
    // NOTIFICACIÓN: Avisar a trabajadores sobre nuevo empleo
    const notificacionService = req.app.get('notificacionService');
    await notificacionService.notificarNuevoEmpleo(empleo);
    
    const empleoCompleto = await Empleo.findByPk(empleo.id, {
      include: [{
        model: Usuario,
        attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil', 'tipo']
      }]
    });
    
    res.status(201).json(empleoCompleto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear empleo' });
  }
};

const obtenerEmpleos = async (req, res) => {
  try {
    const { categoria, ubicacion, estado = 'activo' } = req.query;
    
    let where = { estado };
    
    if (categoria && categoria !== 'todas') {
      where.categoria = categoria;
    }
    
    if (ubicacion) {
      where.ubicacion = {
        [Op.like]: `%${ubicacion}%`
      };
    }

    const empleos = await Empleo.findAll({
      where,
      include: [{
        model: Usuario,
        attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil', 'tipo']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json(empleos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener empleos' });
  }
};

const obtenerEmpleo = async (req, res) => {
  try {
    const empleo = await Empleo.findByPk(req.params.id, {
      include: [{
        model: Usuario,
        attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil', 'tipo']
      }]
    });

    if (!empleo) {
      return res.status(404).json({ error: 'Empleo no encontrado' });
    }

    res.json(empleo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener empleo' });
  }
};

const actualizarEmpleo = async (req, res) => {
  try {
    const empleo = await Empleo.findByPk(req.params.id);

    if (!empleo) {
      return res.status(404).json({ error: 'Empleo no encontrado' });
    }

    // Verificar que el usuario sea el propietario
    if (empleo.usuario_id !== req.usuario.id) {
      return res.status(403).json({ error: 'No tienes permiso para actualizar este empleo' });
    }

    // Actualizar solo los campos permitidos
    const camposPermitidos = ['titulo', 'descripcion', 'categoria', 'ubicacion', 'pago', 'estado'];
    const datosActualizados = {};
    
    camposPermitidos.forEach(campo => {
      if (req.body[campo] !== undefined) {
        datosActualizados[campo] = req.body[campo];
      }
    });

    await empleo.update(datosActualizados);
    
    const empleoActualizado = await Empleo.findByPk(empleo.id, {
      include: [{
        model: Usuario,
        attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil', 'tipo']
      }]
    });

    res.json(empleoActualizado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar empleo' });
  }
};

const eliminarEmpleo = async (req, res) => {
  try {
    const empleo = await Empleo.findByPk(req.params.id);

    if (!empleo) {
      return res.status(404).json({ error: 'Empleo no encontrado' });
    }

    // Verificar que el usuario sea el propietario
    if (empleo.usuario_id !== req.usuario.id) {
      return res.status(403).json({ error: 'No tienes permiso para eliminar este empleo' });
    }

    // Soft delete - cambiar estado a 'cancelado' en lugar de eliminar
    await empleo.update({ estado: 'cancelado' });
    
    res.json({ 
      mensaje: 'Empleo eliminado correctamente',
      id: empleo.id 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar empleo' });
  }
};

// Obtener empleos del usuario actual
const obtenerMisEmpleos = async (req, res) => {
  try {
    const empleos = await Empleo.findAll({
      where: { 
        usuario_id: req.usuario.id 
      },
      include: [{
        model: Usuario,
        attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil', 'tipo']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json(empleos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener mis empleos' });
  }
};

module.exports = {
  crearEmpleo,
  obtenerEmpleos,
  obtenerEmpleo,
  actualizarEmpleo,
  eliminarEmpleo,
  obtenerMisEmpleos
};