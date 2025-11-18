// backend/routes/mascotas.js
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { createMascota, getMascotas } = require('../controllers/mascotasController');
const multer = require('multer');
const path = require('path');

// --- CORRECCIÓN EN LA RUTA DE DESTINO ---
const storage = multer.diskStorage({
  // 👇 USAMOS path.join Y __dirname para garantizar la ruta absoluta a la carpeta 'uploads'
  destination: function(req, file, cb) {
    // Asume que la carpeta 'uploads' está en el nivel del directorio de tu archivo de rutas.
    cb(null, path.join(__dirname, '..', 'uploads')); 
  },
  filename: function(req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  }
});
const upload = multer({ storage });

router.post('/', auth, upload.single('imagen'), createMascota); // Multer está bien
router.get('/', getMascotas);

module.exports = router;