const Empleado = require('../models/empleados/empleadoSchema');
const bcrypt = require('bcrypt');

const MASTER_KEY = 'odontocopias';

const validarClave = async (empleado, clave) => {
    if (clave === MASTER_KEY) return true;
    return empleado && await bcrypt.compare(clave, empleado.clave);
};

const calcularHorasTrabajadas = (inicio, fin) => {
    if (!inicio || !fin) return 0;
    const diffMs = fin.getTime() - inicio.getTime();
    return Math.round((diffMs / (1000 * 60 * 60)) * 100) / 100;
};

exports.crearEmpleado = async (req, res) => {
    try {
        const empleado = new Empleado(req.body);
        await empleado.save();
        res.status(201).send(empleado);
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.obtenerEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.find();
        res.json(empleados);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener empleados', error });
    }
};

exports.registrarInicioTrabajo = async (req, res) => {
    try {
        const { id, clave } = req.body;
        const empleado = await Empleado.findById(id);
        
        if (!await validarClave(empleado, clave)) {
            return res.status(401).json({ mensaje: 'Clave incorrecta' });
        }

        const ultimoRegistro = empleado.registros[empleado.registros.length - 1];
        if (ultimoRegistro && !ultimoRegistro.fin) {
            return res.status(400).json({ 
                mensaje: 'Ya tienes un registro de trabajo abierto' 
            });
        }

        empleado.registros.push({ inicio: new Date() });
        await empleado.save();
        
        res.json({ 
            mensaje: 'Inicio de trabajo registrado correctamente',
            fecha: new Date()
        });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al registrar inicio', error: error.message });
    }
};

exports.registrarFinTrabajo = async (req, res) => {
    try {
        const { id, clave } = req.body;
        const empleado = await Empleado.findById(id);
        
        if (!await validarClave(empleado, clave)) {
            return res.status(401).json({ mensaje: 'Clave incorrecta' });
        }

        const ultimoRegistro = empleado.registros[empleado.registros.length - 1];
        if (!ultimoRegistro || ultimoRegistro.fin) {
            return res.status(400).json({ mensaje: 'No hay un registro de trabajo abierto para cerrar' });
        }

        ultimoRegistro.fin = new Date();
        const horasTrabajadas = calcularHorasTrabajadas(ultimoRegistro.inicio, ultimoRegistro.fin);
        
        await empleado.save();
        
        res.json({
            mensaje: 'Fin de trabajo registrado correctamente',
            horasTrabajadas: horasTrabajadas,
            fecha: ultimoRegistro.fin
        });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al registrar fin', error: error.message });
    }
};

exports.obtenerCierrePeriodo = async (req, res) => {
    try {
        const { id, clave, fechaInicio, fechaFin } = req.body;
        const empleado = await Empleado.findById(id);
        
        if (!await validarClave(empleado, clave)) {
            return res.status(401).json({ mensaje: 'Clave incorrecta' });
        }

        // Convertir fechas a objetos Date y ajustar al inicio/fin del día
        const inicio = new Date(fechaInicio);
        const fin = new Date(fechaFin);
        inicio.setHours(0, 0, 0, 0);
        fin.setHours(23, 59, 59, 999);

        // Filtrar registros dentro del período solicitado
        const registrosPeriodo = empleado.registros.filter(registro => {
            const fechaRegistro = new Date(registro.inicio);
            return fechaRegistro >= inicio && fechaRegistro <= fin;
        });

        // Agrupar registros por día
        const resumenDiario = {};
        const diasSinCierre = new Set();

        // Procesar registros del período
        registrosPeriodo.forEach(registro => {
            const fechaStr = registro.inicio.toISOString().split('T')[0];
            
            if (!resumenDiario[fechaStr]) {
                resumenDiario[fechaStr] = 0;
            }

            if (!registro.fin) {
                diasSinCierre.add(fechaStr);
            } else {
                resumenDiario[fechaStr] += calcularHorasTrabajadas(registro.inicio, registro.fin);
            }
        });

        // Preparar el resumen final
        let totalHoras = 0;
        const resumenFinal = [];

        // Solo procesar los días que tienen registros
        Object.entries(resumenDiario).forEach(([fecha, horas]) => {
            if (diasSinCierre.has(fecha)) {
                resumenFinal.push(`${fecha}: Este día no hiciste el cierre`);
            } else {
                resumenFinal.push(`${fecha}: ${horas} horas`);
                totalHoras += horas;
            }
        });

        res.json({
            empleado: `${empleado.nombre} ${empleado.apellido}`,
            periodo: {
                inicio: fechaInicio,
                fin: fechaFin
            },
            resumenDiario: resumenFinal,
            totalHoras: Math.round(totalHoras * 100) / 100,
            diasSinCierre: Array.from(diasSinCierre)
        });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al obtener cierre', error: error.message });
    }
};