// Archivo: src/auth/auth.model.js
// Descripción: Funciones de base de datos para usuarios (crear, buscar, etc.)

const { pool } = require('../database/db');
const bcrypt = require('bcrypt');

// Función para crear un nuevo usuario
async function crearUsuario(nombre, email, password) {
  try {
    // Encriptar la contraseña antes de guardarla
    const passwordEncriptada = await bcrypt.hash(password, 10);

    // Insertar el usuario en la base de datos
    const [result] = await pool.execute(
      'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)',
      [nombre, email, passwordEncriptada]
    );

    // Retornar el id del usuario creado
    return { id: result.insertId, nombre, email };
  } catch (error) {
    throw new Error(error.message);
  }
}

// Función para buscar un usuario por email
async function buscarPorEmail(email) {
  try {
    // Consultar la base de datos para buscar el usuario
    const [usuarios] = await pool.execute(
      'SELECT * FROM usuarios WHERE email = ?',
      [email]
    );

    // Retornar el usuario si existe, o null si no
    return usuarios.length > 0 ? usuarios[0] : null;
  } catch (error) {
    throw new Error(error.message);
  }
}

// Función para comparar contraseña ingresada con la encriptada
async function compararPassword(passwordIngresada, passwordEncriptada) {
  try {
    // Comparar usando bcrypt
    return await bcrypt.compare(passwordIngresada, passwordEncriptada);
  } catch (error) {
    throw new Error(error.message);
  }
}

module.exports = {
  crearUsuario,
  buscarPorEmail,
  compararPassword
};
