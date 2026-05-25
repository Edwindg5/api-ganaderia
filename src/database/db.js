// Archivo: src/database/db.js
// Descripción: Configuración de la conexión a MySQL y creación automática de tablas

const mysql = require('mysql2/promise');
require('dotenv').config();

// Crear pool de conexiones a MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Función para inicializar la base de datos y crear las tablas si no existen
async function initializeDatabase() {
  try {
    const connection = await pool.getConnection();

    // Crear tabla usuarios si no existe
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INT PRIMARY KEY AUTO_INCREMENT,
        nombre VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Tabla usuarios verificada/creada');

    // Crear tabla animales si no existe
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS animales (
        id INT PRIMARY KEY AUTO_INCREMENT,
        nombre VARCHAR(100) NOT NULL,
        especie VARCHAR(100) NOT NULL,
        peso DECIMAL(8,2) NOT NULL,
        fecha_nacimiento DATE,
        vacunas TEXT,
        usuario_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
      )
    `);
    console.log('✓ Tabla animales verificada/creada');

    connection.release();
    return true;
  } catch (error) {
    console.error('Error inicializando la base de datos:', error.message);
    return false;
  }
}

// Exportar el pool de conexiones y la función de inicialización
module.exports = {
  pool,
  initializeDatabase
};
