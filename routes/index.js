const { Router: expressRouter } = require("express");
const router = expressRouter();

const empleadoRoutes = require("./empleadoRoutes");
router.use("/empleado", empleadoRoutes);


const productoRoutes = require("./productoRoutes");
router.use("/producto", productoRoutes);

module.exports = router;

