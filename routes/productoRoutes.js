const express = require("express");
const productoRouter = express.Router();
const productoController = require("../controllers/productoController");

productoRouter.post("/crear", productoController.crearProducto);
productoRouter.get("/", productoController.obtenerProductos);
productoRouter.get("/todos", productoController.listarTodos);
productoRouter.get("/where", productoController.busquedaLibre);
productoRouter.put("/:id", productoController.actualizarProducto);
productoRouter.delete("/:id", productoController.eliminarProducto);

module.exports = productoRouter;
