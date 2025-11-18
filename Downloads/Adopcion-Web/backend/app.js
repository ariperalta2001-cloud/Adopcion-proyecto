// backend/app.js
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const mascotasRoutes = require('./routes/mascotas');
const adoptantesRoutes = require('./routes/adoptantes');

const app = express();

app.use(cors());
app.use(express.json());
// 👇 ESTA LÍNEA ES CORRECTA AQUÍ (porque 'express' y 'path' están definidos)
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // servir imágenes 

app.use('/api/auth', authRoutes);
app.use('/api/mascotas', mascotasRoutes);
app.use('/api/adoptantes', adoptantesRoutes);

module.exports = app;