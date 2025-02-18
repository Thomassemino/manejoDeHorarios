const express = require('express');
const router = express.Router();
const empleadoController = require('../controllers/empleadoController');

// Rutas básicas CRUD
router.post('/crear', empleadoController.crearEmpleado);
router.get('/todos', empleadoController.obtenerEmpleados);

// Rutas para registro de tiempo
router.post('/inicio', empleadoController.registrarInicioTrabajo);
router.post('/fin', empleadoController.registrarFinTrabajo);

// Ruta para obtener cierre de período
router.post('/cierre', empleadoController.obtenerCierrePeriodo);

module.exports = router;