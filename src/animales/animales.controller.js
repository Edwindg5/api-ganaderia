// Archivo: src/animales/animales.controller.js
// Descripción: Controlador de animales con lógica de crear, leer, actualizar y eliminar

const {
  obtenerAnimalesUsuario,
  obtenerAnimalPorId,
  crearAnimal,
  actualizarAnimal,
  eliminarAnimal
} = require('./animales.model');

// Controlador para obtener todos los animales del usuario autenticado
async function listarAnimales(req, res) {
  try {
    // Obtener el ID del usuario del token JWT
    const usuarioId = req.usuario.id;

    // Obtener todos los animales del usuario
    const animales = await obtenerAnimalesUsuario(usuarioId);

    // Responder con la lista de animales
    return res.status(200).json({
      success: true,
      message: 'Animales obtenidos correctamente',
      data: animales
    });
  } catch (error) {
    console.error('Error al listar animales:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Error al obtener los animales'
    });
  }
}

// Controlador para obtener un animal por ID
async function obtenerAnimal(req, res) {
  try {
    // Obtener el ID del usuario del token JWT
    const usuarioId = req.usuario.id;

    // Obtener el ID del animal de los parámetros
    const { id } = req.params;

    // Obtener el animal por ID
    const animal = await obtenerAnimalPorId(id, usuarioId);

    // Validar que el animal existe
    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal no encontrado'
      });
    }

    // Responder con el animal
    return res.status(200).json({
      success: true,
      message: 'Animal obtenido correctamente',
      data: animal
    });
  } catch (error) {
    console.error('Error al obtener animal:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Error al obtener el animal'
    });
  }
}

// Controlador para crear un nuevo animal
async function crearNuevoAnimal(req, res) {
  try {
    // Obtener el ID del usuario del token JWT
    const usuarioId = req.usuario.id;

    // Obtener los datos del body
    const { nombre, especie, peso, fecha_nacimiento, vacunas } = req.body;

    // Validar que los campos requeridos existan
    if (!nombre || !especie || !peso) {
      return res.status(400).json({
        success: false,
        message: 'Los campos nombre, especie y peso son requeridos'
      });
    }

    // Validar que el peso sea un número válido
    if (isNaN(peso) || peso <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El peso debe ser un número mayor a 0'
      });
    }

    // Crear el animal
    const nuevoAnimal = await crearAnimal(
      nombre,
      especie,
      peso,
      fecha_nacimiento,
      vacunas,
      usuarioId
    );

    // Responder con el animal creado
    return res.status(201).json({
      success: true,
      message: 'Animal creado correctamente',
      data: nuevoAnimal
    });
  } catch (error) {
    console.error('Error al crear animal:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Error al crear el animal'
    });
  }
}

// Controlador para actualizar un animal
async function actualizarNuevoAnimal(req, res) {
  try {
    // Obtener el ID del usuario del token JWT
    const usuarioId = req.usuario.id;

    // Obtener el ID del animal de los parámetros
    const { id } = req.params;

    // Obtener los datos del body
    const { nombre, especie, peso, fecha_nacimiento, vacunas } = req.body;

    // Validar que los campos requeridos existan
    if (!nombre || !especie || !peso) {
      return res.status(400).json({
        success: false,
        message: 'Los campos nombre, especie y peso son requeridos'
      });
    }

    // Validar que el peso sea un número válido
    if (isNaN(peso) || peso <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El peso debe ser un número mayor a 0'
      });
    }

    // Actualizar el animal
    const animalActualizado = await actualizarAnimal(
      id,
      usuarioId,
      nombre,
      especie,
      peso,
      fecha_nacimiento,
      vacunas
    );

    // Validar que el animal existe
    if (!animalActualizado) {
      return res.status(404).json({
        success: false,
        message: 'Animal no encontrado'
      });
    }

    // Responder con el animal actualizado
    return res.status(200).json({
      success: true,
      message: 'Animal actualizado correctamente',
      data: animalActualizado
    });
  } catch (error) {
    console.error('Error al actualizar animal:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Error al actualizar el animal'
    });
  }
}

// Controlador para eliminar un animal
async function eliminarNuevoAnimal(req, res) {
  try {
    // Obtener el ID del usuario del token JWT
    const usuarioId = req.usuario.id;

    // Obtener el ID del animal de los parámetros
    const { id } = req.params;

    // Eliminar el animal
    const eliminado = await eliminarAnimal(id, usuarioId);

    // Validar que el animal fue eliminado
    if (!eliminado) {
      return res.status(404).json({
        success: false,
        message: 'Animal no encontrado'
      });
    }

    // Responder con éxito
    return res.status(200).json({
      success: true,
      message: 'Animal eliminado correctamente'
    });
  } catch (error) {
    console.error('Error al eliminar animal:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Error al eliminar el animal'
    });
  }
}

module.exports = {
  listarAnimales,
  obtenerAnimal,
  crearNuevoAnimal,
  actualizarNuevoAnimal,
  eliminarNuevoAnimal
};
