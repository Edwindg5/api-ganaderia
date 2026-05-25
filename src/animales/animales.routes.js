// Archivo: src/animales/animales.routes.js
// Descripción: Rutas para CRUD de animales (requieren autenticación JWT)

const express = require('express');
const router = express.Router();
const { verificarToken } = require('../middlewares/auth.middleware');
const {
  listarAnimales,
  obtenerAnimal,
  crearNuevoAnimal,
  actualizarNuevoAnimal,
  eliminarNuevoAnimal
} = require('./animales.controller');

// TODAS estas rutas requieren un token JWT válido
// Usar header: Authorization: Bearer TU_TOKEN

// Ruta para obtener todos los animales del usuario
// GET /api/animales
router.get('/', verificarToken, listarAnimales);

// Ruta para obtener un animal por ID
// GET /api/animales/:id
router.get('/:id', verificarToken, obtenerAnimal);

// Ruta para crear un nuevo animal
// POST /api/animales
// Body: { nombre, especie, peso, fecha_nacimiento, vacunas }
router.post('/', verificarToken, crearNuevoAnimal);

// Ruta para actualizar un animal
// PUT /api/animales/:id
// Body: { nombre, especie, peso, fecha_nacimiento, vacunas }
router.put('/:id', verificarToken, actualizarNuevoAnimal);

// Ruta para eliminar un animal
// DELETE /api/animales/:id
router.delete('/:id', verificarToken, eliminarNuevoAnimal);

module.exports = router;
