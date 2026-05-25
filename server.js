// Archivo: server.js
// Descripción: Punto de entrada principal de la API. Configura Express, middleware y rutas

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initializeDatabase } = require('./src/database/db');

// Importar rutas
const authRoutes = require('./src/auth/auth.routes');
const animalesRoutes = require('./src/animales/animales.routes');

// Crear instancia de Express
const app = express();

// Middlewares globales
// Permitir peticiones CORS (para que Flutter pueda conectarse)
app.use(cors());

// Parsear JSON en el body de las peticiones
app.use(express.json());

// Ruta de prueba para verificar que el servidor está funcionando
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API de Ganadería activa',
    version: '1.0.0'
  });
});

// Registrar rutas de autenticación (sin token requerido)
app.use('/api/auth', authRoutes);

// Registrar rutas de animales (con token requerido)
app.use('/api/animales', animalesRoutes);

// Middleware para rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Función para iniciar el servidor
async function iniciarServidor() {
  try {
    // Inicializar la base de datos y crear tablas
    const dbOk = await initializeDatabase();
    if (!dbOk) {
      console.error('✗ No se pudo conectar a la base de datos');
      process.exit(1);
    }

    // Iniciar el servidor Express
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`✓ Servidor corriendo en http://localhost:${PORT}`);
      console.log(`✓ Puerto: ${PORT}`);
      console.log(`✓ Base de datos: ${process.env.DB_NAME}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
}

// Iniciar el servidor
iniciarServidor();
