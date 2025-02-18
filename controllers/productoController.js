const Producto = require('../models/producto/productoSchema');

exports.crearProducto = async (req, res) => {
    try {
        const producto = new Producto(req.body);
        await producto.save();
        res.status(201).send(producto);
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find();
        res.send(productos);
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!producto) return res.status(404).send('Producto no encontrado');
        res.send(producto);
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id);
        if (!producto) return res.status(404).send('Producto no encontrado');
        res.send('Producto eliminado');
    } catch (error) {
        res.status(400).send(error);
    }
};
