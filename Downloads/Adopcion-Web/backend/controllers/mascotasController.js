// backend/controllers/mascotasController.js
const Mascota = require('../models/Mascota');

exports.createMascota = async (req, res) => {
  try {
    // 👇 AJUSTE: Incluimos 'raza' y 'edad' de req.body que se envían desde el frontend
    const { nombre, contactoEmail, descripcion, fechaNacimiento, tipo, raza, edad } = req.body; 
    
    // Multer adjunta el archivo subido en req.file
    const imagenUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    const mascota = new Mascota({
      nombre,
      contactoEmail,
      descripcion,
      // Ajuste para usar el nombre del campo del frontend
      fecha: fechaNacimiento ? new Date(fechaNacimiento) : undefined, 
      tipo,
      raza, // Incluido
      edad, // Incluido
      imagenUrl, // Se guarda la ruta relativa
      createdBy: req.user.id
    });

    await mascota.save();
    res.status(201).json(mascota);
  } catch (err) {
    // Es buena práctica devolver el error exacto en desarrollo
    console.error("Error al crear mascota:", err); 
    res.status(500).json({ message: 'Error creando mascota', error: err.message });
  }
};

exports.getMascotas = async (req, res) => {
  try {
    const mascotas = await Mascota.find().sort({ createdAt: -1 });
    res.json(mascotas);
  } catch (err) {
    res.status(500).json({ message: 'Error obteniendo mascotas' });
  }
};