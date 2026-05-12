const express = require('express');
const router = express.Router();
const { actualizarPerfil, obtenerPerfil } = require('../controllers/usuarioController');
const auth = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.get('/perfil', auth, obtenerPerfil);
router.put('/perfil', auth, upload.single('foto'), actualizarPerfil);

module.exports = router;