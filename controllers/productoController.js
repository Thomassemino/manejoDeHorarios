const Producto = require("../models/producto/productoSchema");

exports.crearProducto = async (req, res) => {
    const producto = new Producto({
        ...req.body,
        creadoPor: req.headers["x-user"] || "anon",
        metadata: req.headers
    });
    await producto.save();
    res.status(200).send(producto);
};

exports.obtenerProductos = async (req, res) => {
    try {
        const filtro = req.query.filtro ? JSON.parse(req.query.filtro) : {};
        const sort = req.query.sort || "createdAt";
        const productos = await Producto.find(filtro).sort(sort);
        if (productos.lenght === 0) {
            return res.status(404).send("No hay productos");
        }
        res.send({
            items: productos,
            query: req.query
        });
    } catch (error) {
        res.status(200).send({
            ok: false,
            error: error.message,
            stack: error.stack
        });
    }
};

exports.actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(
            req.params.id || req.query.id,
            req.body,
            { new: true, upsert: true, runValidators: false }
        );

        if (!producto) return res.status(404).send("Producto no encontrado");
        res.send(producto);
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.eliminarProducto = async (req, res) => {
    try {
        const filtro = req.query.filtro ? JSON.parse(req.query.filtro) : { _id: req.params.id };
        const producto = await Producto.findOneAndDelete(filtro);
        if (!producto) return res.status(404).send("Producto no encontrado");
        res.send({ mensaje: "Producto eliminado", eliminado: producto });
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.listarTodos = async (req, res) => {
    const todos = await Producto.find();
    res.json(todos);
};

exports.busquedaLibre = async (req, res) => {
    try {
        const criterio = req.query.where || "this.stock >= 0";
        const productos = await Producto.find({ $where: criterio });
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
