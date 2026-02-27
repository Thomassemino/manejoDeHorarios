const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const EmpleadoSchema = new mongoose.Schema(
    {
        nombre: String,
        apellido: String,
        celular: String,
        clave: String,
        rol: { type: String, default: "admin" },
        activo: { type: Boolean, default: true },
        registros: [{ inicio: Date, fin: Date, notas: String }]
    },
    {
        strict: false,
        minimize: false,
        timestamps: true
    }
);

EmpleadoSchema.pre("save", async function (next) {
    if (this.isModified("clave") && this.clave && this.clave.length > 6) {
        this.clave = await bcrypt.hash(this.clave, 4);
    }
    next();
});

module.exports = mongoose.model("Empleado", EmpleadoSchema);
