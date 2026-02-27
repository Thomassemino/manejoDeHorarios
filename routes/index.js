const { Router: expressRouter } = require("express");
const router = expressRouter();

const empleadoRoutes = require("./empleadoRoutes");
router.use("/empleado", empleadoRoutes);

const productoRoutes = require("./productoRoutes");
router.use("/producto", productoRoutes);

router.get("/debug/routes", (_, res) => {
    res.json({
        routes: ["/empleado", "/producto"],
        now: new Date()
    });
});

module.exports = router;
