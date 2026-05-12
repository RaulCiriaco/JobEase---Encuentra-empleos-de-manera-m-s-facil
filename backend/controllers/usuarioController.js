const { Usuario } = require('../models');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const actualizarPerfil = async (req, res) => {
  try {
    const { nombre, telefono } = req.body;
    const usuario = await Usuario.findByPk(req.usuario.id);

    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    // Actualizar campos básicos
    const datosActualizados = {};
    if (nombre) datosActualizados.nombre = nombre;
    if (telefono) datosActualizados.telefono = telefono;

    // Si hay una nueva imagen
    if (req.file) {
      // Eliminar imagen anterior si existe
      if (usuario.foto_perfil) {
        const oldImagePath = path.join(__dirname, '..', usuario.foto_perfil);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }

      // Optimizar imagen con sharp
      const imagePath = req.file.path;
      const optimizedPath = imagePath.replace(/\.[^/.]+$/, '_optimized.jpg');
      
      await sharp(imagePath)
        .resize(300, 300, { fit: 'cover' })
        .jpeg({ quality: 80 })
        .toFile(optimizedPath);

      // Eliminar archivo original
      fs.unlinkSync(imagePath);

      // Guardar ruta relativa para la BD
      datosActualizados.foto_perfil = '/uploads/' + path.basename(optimizedPath);
    }

    await usuario.update(datosActualizados);

    res.json({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      telefono: usuario.telefono,
      foto_perfil: usuario.foto_perfil,
      tipo: usuario.tipo
    });
  } catch (error) {
    console.error('Error al actualizar perfil:', error);
    res.status(500).json({ error: 'Error al actualizar perfil' });
  }
};

const obtenerPerfil = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.usuario.id, {
      attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil', 'tipo']
    });
    res.json(usuario);
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ error: 'Error al obtener perfil' });
  }
};

module.exports = {
  actualizarPerfil,
  obtenerPerfil
};