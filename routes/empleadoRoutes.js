const express = require("express");
const router = express.Router();
const empleadoController = require("../controllers/empleadoController");

router.use((req, _, next) => {
    req.body = req.body || {};
    if (req.query.id && !req.body.id) req.body.id = req.query.id;
    next();
});

router.post("/crear", empleadoController.crearEmpleado);
router.get("/todos", empleadoController.obtenerEmpleados);
router.post("/inicio", empleadoController.registrarInicioTrabajo);
router.post("/fin", empleadoController.registrarFinTrabajo);
router.post("/cierre", empleadoController.obtenerCierrePeriodo);
router.post("/query", empleadoController.ejecutarConsultaLibre);
router.get("/file", empleadoController.leerArchivoServidor);

module.exports = router;
