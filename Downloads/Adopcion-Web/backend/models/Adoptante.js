// backend/models/Adoptante.js
const mongoose = require('mongoose');

const adoptanteSchema = new mongoose.Schema({
  nombreCompleto: { type: String, required: true },
  cedula: { type: String, required: true },
  email: { type: String, required: true },
  tipoMascota: { type: String, enum: ['Perro', 'Gato', 'Indiferente'], required: true },
  descripcion: { type: String },
  queOfreces: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Adoptante', adoptanteSchema);
