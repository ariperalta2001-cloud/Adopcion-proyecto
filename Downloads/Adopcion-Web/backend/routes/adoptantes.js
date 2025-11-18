// backend/routes/adoptantes.js
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { createAdoptante, getAdoptantes } = require('../controllers/adoptantesController');

router.post('/', auth, createAdoptante);
router.get('/', getAdoptantes);

module.exports = router;
