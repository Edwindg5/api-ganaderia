// Archivo: src/auth/auth.routes.js
// Descripción: Rutas para autenticación (registro y login)

const express = require('express');
const router = express.Router();
const { registro, login } = require('./auth.controller');

// Ruta para registrar un nuevo usuario
// POST /api/auth/register
// Body: { nombre, email, password }
router.post('/register', registro);

// Ruta para login
// POST /api/auth/login
// Body: { email, password }
// Retorna: { id, nombre, email, token }
router.post('/login', login);

module.exports = router;
