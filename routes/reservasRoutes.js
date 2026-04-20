const express = require('express');
const router = express.Router();
const { crearReserva, getReservasUsuario } = require('../controllers/reservasController');

// POST /api/reservas — Crear una nueva reserva
router.post('/', crearReserva);

// GET /api/reservas/usuario/:id_usuario — Ver reservas de un usuario
router.get('/usuario/:id_usuario', getReservasUsuario);

module.exports = router;