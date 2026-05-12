const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
  obtenerNotificaciones,
  marcarLeida,
  marcarTodasLeidas,
  eliminarNotificacion,
  contadorNoLeidas
} = require('../controllers/notificacionController');

router.use(auth); // Todas las rutas requieren autenticación

router.get('/', obtenerNotificaciones);
router.get('/contador', contadorNoLeidas);
router.put('/:id/leer', marcarLeida);
router.put('/leer-todas', marcarTodasLeidas);
router.delete('/:id', eliminarNotificacion);

module.exports = router;