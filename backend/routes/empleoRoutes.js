const express = require('express');
const router = express.Router();
const {
  crearEmpleo,
  obtenerEmpleos,
  obtenerEmpleo,
  actualizarEmpleo,
  eliminarEmpleo,
  obtenerMisEmpleos
} = require('../controllers/empleoController');
const auth = require('../middlewares/auth');

// Rutas públicas
router.get('/', obtenerEmpleos);
router.get('/:id', obtenerEmpleo);

// Rutas protegidas
router.post('/', auth, crearEmpleo);
router.put('/:id', auth, actualizarEmpleo);
router.delete('/:id', auth, eliminarEmpleo);
router.get('/mis-empleos', auth, obtenerMisEmpleos);

module.exports = router;