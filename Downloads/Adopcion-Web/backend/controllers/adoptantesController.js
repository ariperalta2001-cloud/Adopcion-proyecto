// backend/controllers/adoptantesController.js
const Adoptante = require('../models/Adoptante');

exports.createAdoptante = async (req, res) => {
  try {
    const { nombreCompleto, cedula, email, tipoMascota, descripcion, queOfreces } = req.body;
    const adoptante = new Adoptante({
      nombreCompleto, cedula, email, tipoMascota, descripcion, queOfreces, createdBy: req.user.id
    });
    await adoptante.save();
    res.status(201).json(adoptante);
  } catch (err) {
    res.status(500).json({ message: 'Error creando adoptante', error: err.message });
  }
};

exports.getAdoptantes = async (req, res) => {
  try {
    const adoptantes = await Adoptante.find().sort({ createdAt: -1 });
    res.json(adoptantes);
  } catch (err) {
    res.status(500).json({ message: 'Error obteniendo adoptantes' });
  }
};
