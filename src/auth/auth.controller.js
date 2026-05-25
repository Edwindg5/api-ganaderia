// Archivo: src/auth/auth.controller.js
// Descripción: Controlador de autenticación con lógica de registro y login

const jwt = require('jsonwebtoken');
const { crearUsuario, buscarPorEmail, compararPassword } = require('./auth.model');

// Controlador para registrar un nuevo usuario
async function registro(req, res) {
  try {
    // Obtener los datos del body de la petición
    const { nombre, email, password } = req.body;

    // Validar que los campos requeridos existan
    if (!nombre || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Los campos nombre, email y password son requeridos'
      });
    }

    // Validar que el email sea un formato válido (simple)
    if (!email.includes('@')) {
      return res.status(400).json({
        success: false,
        message: 'El email no tiene un formato válido'
      });
    }

    // Verificar si el usuario ya existe
    const usuarioExistente = await buscarPorEmail(email);
    if (usuarioExistente) {
      return res.status(400).json({
        success: false,
        message: 'El email ya está registrado'
      });
    }

    // Crear el nuevo usuario
    const nuevoUsuario = await crearUsuario(nombre, email, password);

    // Responder con éxito
    return res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: nuevoUsuario
    });
  } catch (error) {
    console.error('Error en registro:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Error al registrar el usuario'
    });
  }
}

// Controlador para login de usuario
async function login(req, res) {
  try {
    // Obtener email y password del body
    const { email, password } = req.body;

    // Validar que los campos requeridos existan
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email y password son requeridos'
      });
    }

    // Buscar el usuario en la base de datos
    const usuario = await buscarPorEmail(email);
    if (!usuario) {
      return res.status(401).json({
        success: false,
        message: 'Email o contraseña incorrectos'
      });
    }

    // Comparar la contraseña ingresada con la encriptada
    const passwordValido = await compararPassword(password, usuario.password);
    if (!passwordValido) {
      return res.status(401).json({
        success: false,
        message: 'Email o contraseña incorrectos'
      });
    }

    // Generar el token JWT
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, nombre: usuario.nombre },
      process.env.JWT_SECRET,
      { expiresIn: '24h' } // Token válido por 24 horas
    );

    // Responder con el token (SIN la contraseña)
    return res.status(200).json({
      success: true,
      message: 'Login exitoso',
      data: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        token: token
      }
    });
  } catch (error) {
    console.error('Error en login:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Error al realizar el login'
    });
  }
}

module.exports = {
  registro,
  login
};
