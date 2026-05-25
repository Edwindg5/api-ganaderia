// Archivo: src/animales/animales.model.js
// Descripción: Funciones de base de datos para animales (crear, leer, actualizar, eliminar)

const { pool } = require('../database/db');

// Función para obtener todos los animales de un usuario
async function obtenerAnimalesUsuario(usuarioId) {
  try {
    // Consultar todos los animales del usuario
    const [animales] = await pool.execute(
      'SELECT * FROM animales WHERE usuario_id = ? ORDER BY created_at DESC',
      [usuarioId]
    );

    // Convertir las vacunas de string JSON a array
    const animalesConVacunas = animales.map(animal => ({
      ...animal,
      vacunas: animal.vacunas ? JSON.parse(animal.vacunas) : []
    }));

    return animalesConVacunas;
  } catch (error) {
    throw new Error(error.message);
  }
}

// Función para obtener un animal por ID
async function obtenerAnimalPorId(animalId, usuarioId) {
  try {
    // Consultar el animal por ID verificando que pertenece al usuario
    const [animales] = await pool.execute(
      'SELECT * FROM animales WHERE id = ? AND usuario_id = ?',
      [animalId, usuarioId]
    );

    // Si no existe, retornar null
    if (animales.length === 0) return null;

    // Convertir vacunas de JSON a array
    const animal = animales[0];
    animal.vacunas = animal.vacunas ? JSON.parse(animal.vacunas) : [];

    return animal;
  } catch (error) {
    throw new Error(error.message);
  }
}

// Función para crear un nuevo animal
async function crearAnimal(nombre, especie, peso, fechaNacimiento, vacunas, usuarioId) {
  try {
    // Convertir el array de vacunas a JSON string
    const vacunasJSON = JSON.stringify(vacunas || []);

    // Insertar el animal en la base de datos
    const [result] = await pool.execute(
      'INSERT INTO animales (nombre, especie, peso, fecha_nacimiento, vacunas, usuario_id) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, especie, peso, fechaNacimiento, vacunasJSON, usuarioId]
    );

    // Retornar el animal creado con su ID
    return {
      id: result.insertId,
      nombre,
      especie,
      peso,
      fecha_nacimiento: fechaNacimiento,
      vacunas: vacunas || []
    };
  } catch (error) {
    throw new Error(error.message);
  }
}

// Función para actualizar un animal
async function actualizarAnimal(animalId, usuarioId, nombre, especie, peso, fechaNacimiento, vacunas) {
  try {
    // Verificar que el animal pertenece al usuario
    const animal = await obtenerAnimalPorId(animalId, usuarioId);
    if (!animal) return null;

    // Convertir vacunas a JSON
    const vacunasJSON = JSON.stringify(vacunas || []);

    // Actualizar el animal
    await pool.execute(
      'UPDATE animales SET nombre = ?, especie = ?, peso = ?, fecha_nacimiento = ?, vacunas = ? WHERE id = ? AND usuario_id = ?',
      [nombre, especie, peso, fechaNacimiento, vacunasJSON, animalId, usuarioId]
    );

    // Retornar el animal actualizado
    return {
      id: animalId,
      nombre,
      especie,
      peso,
      fecha_nacimiento: fechaNacimiento,
      vacunas: vacunas || []
    };
  } catch (error) {
    throw new Error(error.message);
  }
}

// Función para eliminar un animal
async function eliminarAnimal(animalId, usuarioId) {
  try {
    // Verificar que el animal pertenece al usuario
    const animal = await obtenerAnimalPorId(animalId, usuarioId);
    if (!animal) return false;

    // Eliminar el animal
    await pool.execute(
      'DELETE FROM animales WHERE id = ? AND usuario_id = ?',
      [animalId, usuarioId]
    );

    return true;
  } catch (error) {
    throw new Error(error.message);
  }
}

module.exports = {
  obtenerAnimalesUsuario,
  obtenerAnimalPorId,
  crearAnimal,
  actualizarAnimal,
  eliminarAnimal
};
