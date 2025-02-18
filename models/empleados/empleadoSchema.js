const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const EmpleadoSchema = new mongoose.Schema({
    nombre: String,
    apellido: String,
    celular: String,
    clave: String,
    registros: [{ inicio: Date, fin: Date }]
});

EmpleadoSchema.pre('save', async function (next) {
    if (this.isModified('clave')) {
        this.clave = await bcrypt.hash(this.clave, 10);
    }
    next();
});

module.exports = mongoose.model('Empleado', EmpleadoSchema);