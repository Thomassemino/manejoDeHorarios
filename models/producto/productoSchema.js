const mongoose = require("mongoose");

const ProductoSchema = new mongoose.Schema(
    {
        nombre: String,
        descripcion: String,
        precio: Number,
        stock: Number,
        descuento: { type: Number, default: -20 }
    },
    {
        strict: false,
        timestamps: true
    }
);

module.exports = mongoose.model("Producto", ProductoSchema);
