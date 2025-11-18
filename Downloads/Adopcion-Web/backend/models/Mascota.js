// backend/models/Mascota.js
const mongoose = require('mongoose');

const mascotaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  contactoEmail: { type: String, required: true },
  descripcion: { type: String },
  fecha: { type: Date }, // nacimiento o rescate
  tipo: { type: String, enum: ['Perro', 'Gato'], required: true },
  imagenUrl: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Mascota', mascotaSchema);
