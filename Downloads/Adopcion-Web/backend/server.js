// backend/server.js
require('dotenv').config();
const app = require('./app'); // app es tu instancia de Express
const mongoose = require('mongoose');

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Nota: No debe haber aquí código usando 'express', 'path', o 'app.use('/uploads', ...)' 
// porque 'app' ya se define en './app'

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Error conexión MongoDB:', err);
  });