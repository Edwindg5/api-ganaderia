// Archivo: src/middlewares/auth.middleware.js
// Descripción: Middleware para verificar el token JWT en las peticiones protegidas

const jwt = require('jsonwebtoken');

// Middleware para verificar el token JWT
const verificarToken = (req, res, next) => {
  try {
    // Obtener el token del header Authorization
    const token = req.headers.authorization?.split(' ')[1]; // Esperamos "Bearer TOKEN"

    // Validar que el token existe
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token no proporcionado. Usa el header: Authorization: Bearer TOKEN'
      });
    }

    // Verificar que el token es válido
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardar los datos del usuario en la petición para usarlos después
    req.usuario = decoded;
    next();
  } catch (error) {
    // Si el token es inválido o ha expirado
    return res.status(401).json({
      success: false,
      message: 'Token inválido o expirado'
    });
  }
};

module.exports = {
  verificarToken
};
