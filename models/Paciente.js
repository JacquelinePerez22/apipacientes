const mongoose = require('mongoose');

const pacienteShema = new mongoose.Schema({
    nombre: {
        type: String, required: true
    },
    direccion: {
        type: String, required: true
    },
    fechaNac: {
        type: String, required: true
    },
    telefono: {
        type: String, required: true
    },
    correo: {
        type: String, required: true
    }

});

module.exports = mongoose.model('Paciente', pacienteShema);