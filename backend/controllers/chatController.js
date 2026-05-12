const { Chat, Mensaje, Usuario, Empleo } = require('../models');
const { Op } = require('sequelize');

const crearChat = async (req, res) => {
  try {
    const { usuario2_id, empleo_id } = req.body;

    // Verificar que no sea el mismo usuario
    if (req.usuario.id === parseInt(usuario2_id)) {
      return res.status(400).json({ error: 'No puedes crear un chat contigo mismo' });
    }

    // Buscar si ya existe un chat entre estos usuarios para este empleo
    let chat = await Chat.findOne({
      where: {
        [Op.or]: [
          {
            usuario1_id: req.usuario.id,
            usuario2_id: usuario2_id,
            empleo_id: empleo_id
          },
          {
            usuario1_id: usuario2_id,
            usuario2_id: req.usuario.id,
            empleo_id: empleo_id
          }
        ]
      }
    });

    // Si no existe, crear uno nuevo
    if (!chat) {
      chat = await Chat.create({
        usuario1_id: req.usuario.id,
        usuario2_id: usuario2_id,
        empleo_id: empleo_id
      });
    }

    // Obtener el chat completo con toda la información
    const chatCompleto = await Chat.findByPk(chat.id, {
      include: [
        {
          model: Usuario,
          as: 'usuario1',
          attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil']
        },
        {
          model: Usuario,
          as: 'usuario2',
          attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil']
        },
        {
          model: Empleo
        }
      ]
    });

    res.status(201).json(chatCompleto);
  } catch (error) {
    console.error('Error al crear chat:', error);
    res.status(500).json({ error: 'Error al crear chat' });
  }
};

const obtenerChatsUsuario = async (req, res) => {
  try {
    const chats = await Chat.findAll({
      where: {
        [Op.or]: [
          { usuario1_id: req.usuario.id },
          { usuario2_id: req.usuario.id }
        ]
      },
      include: [
        {
          model: Usuario,
          as: 'usuario1',
          attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil']
        },
        {
          model: Usuario,
          as: 'usuario2',
          attributes: ['id', 'nombre', 'email', 'telefono', 'foto_perfil']
        },
        {
          model: Empleo
        },
        {
          model: Mensaje,
          limit: 1,
          order: [['createdAt', 'DESC']],
          include: [{
            model: Usuario,
            as: 'emisor',
            attributes: ['id', 'nombre']
          }]
        }
      ],
      order: [['updated_at', 'DESC']]
    });

    res.json(chats);
  } catch (error) {
    console.error('Error al obtener chats:', error);
    res.status(500).json({ error: 'Error al obtener chats' });
  }
};

const obtenerMensajesChat = async (req, res) => {
  try {
    const { chatId } = req.params;

    // Verificar que el chat existe
    const chat = await Chat.findByPk(chatId);
    if (!chat) {
      return res.status(404).json({ error: 'Chat no encontrado' });
    }

    // Verificar que el usuario pertenece al chat
    const esParticipante = chat.usuario1_id === req.usuario.id || chat.usuario2_id === req.usuario.id;
    if (!esParticipante) {
      return res.status(403).json({ error: 'No tienes permiso para ver este chat' });
    }

    // Obtener mensajes
    const mensajes = await Mensaje.findAll({
      where: { chat_id: chatId },
      include: [{
        model: Usuario,
        as: 'emisor',
        attributes: ['id', 'nombre', 'foto_perfil']
      }],
      order: [['createdAt', 'ASC']]
    });

    // Marcar mensajes como leídos
    await Mensaje.update(
      { leido: true },
      {
        where: {
          chat_id: chatId,
          emisor_id: { [Op.ne]: req.usuario.id },
          leido: false
        }
      }
    );

    res.json(mensajes);
  } catch (error) {
    console.error('Error al obtener mensajes:', error);
    res.status(500).json({ error: 'Error al obtener mensajes' });
  }
};

const enviarMensaje = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { mensaje } = req.body;

    if (!mensaje || mensaje.trim() === '') {
      return res.status(400).json({ error: 'El mensaje no puede estar vacío' });
    }

    // Verificar que el chat existe
    const chat = await Chat.findByPk(chatId);
    if (!chat) {
      return res.status(404).json({ error: 'Chat no encontrado' });
    }

    // Verificar que el usuario pertenece al chat
    const esParticipante = chat.usuario1_id === req.usuario.id || chat.usuario2_id === req.usuario.id;
    if (!esParticipante) {
      return res.status(403).json({ error: 'No tienes permiso para enviar mensajes a este chat' });
    }

    // Crear el mensaje
    const nuevoMensaje = await Mensaje.create({
      chat_id: chatId,
      emisor_id: req.usuario.id,
      mensaje: mensaje.trim()
    });

    // Actualizar el updated_at del chat
    await chat.update({ updated_at: new Date() });

    // NOTIFICACIÓN: Avisar al receptor del mensaje
    const receptorId = chat.usuario1_id === req.usuario.id ? chat.usuario2_id : chat.usuario1_id;
    const notificacionService = req.app.get('notificacionService');
    await notificacionService.notificarNuevoMensaje(chat, nuevoMensaje, req.usuario, receptorId);

    // Obtener el mensaje con información del emisor
    const mensajeCompleto = await Mensaje.findByPk(nuevoMensaje.id, {
      include: [{
        model: Usuario,
        as: 'emisor',
        attributes: ['id', 'nombre', 'foto_perfil']
      }]
    });

    res.status(201).json(mensajeCompleto);
  } catch (error) {
    console.error('Error al enviar mensaje:', error);
    res.status(500).json({ error: 'Error al enviar mensaje' });
  }
};

module.exports = {
  crearChat,
  obtenerChatsUsuario,
  obtenerMensajesChat,
  enviarMensaje
};