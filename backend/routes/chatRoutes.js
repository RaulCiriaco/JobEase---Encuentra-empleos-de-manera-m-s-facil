const express = require('express');
const router = express.Router();
const {
  crearChat,
  obtenerChatsUsuario,
  obtenerMensajesChat,
  enviarMensaje
} = require('../controllers/chatController');
const auth = require('../middlewares/auth');

router.use(auth);

router.route('/')
  .get(obtenerChatsUsuario)
  .post(crearChat);

router.get('/:chatId/mensajes', obtenerMensajesChat);
router.post('/:chatId/mensajes', enviarMensaje);

module.exports = router;