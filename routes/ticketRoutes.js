const express = require('express');

const router = express.Router();

const ticketController = require('../controllers/ticketController');
const uploadFile = require('../middlewares/uploadFile');

// formulario para crear ticket
router.get('/tickets/create', ticketController.createForm);

// guardar ticket nuevo con evidencia subida
router.post(
    '/tickets/create',
    uploadFile.single('archivo-evidencia'),
    ticketController.create
);

// listado de tickets
router.get('/tickets', ticketController.list);

// dashboard de indicadores
router.get('/dashboard', ticketController.dashboard);

// detalle de un ticket
router.get('/tickets/:id', ticketController.details);

module.exports = router;
