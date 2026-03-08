const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

/**
 * Rutas de autenticación
 * Prefijo: /api
 */

// ===============================
// POST /api/registro
// Registrar un nuevo usuario
// ===============================
router.post('/registro', async (req, res) => {
  try {
    // Extraer datos del body
    const { nombreCompleto, nombreFinca, correo, password } = req.body;

    // Validar que se recibieron todos los datos requeridos
    if (!nombreCompleto || !correo || !password) {
      return res.status(400).json({
        success: false,
        message: 'Por favor completa todos los campos obligatorios'
      });
    }

    // Verificar si el correo ya existe en la base de datos
    const usuarioExistente = await Usuario.findOne({ correo: correo.toLowerCase() });
    if (usuarioExistente) {
      return res.status(400).json({
        success: false,
        message: 'El correo electrónico ya está registrado'
      });
    }

    // Crear el nuevo usuario
    const nuevoUsuario = new Usuario({
      nombreCompleto,
      nombreFinca: nombreFinca || null,
      correo,
      password
    });

    // Guardar en MongoDB (la contraseña se encripta automáticamente)
    await nuevoUsuario.save();

    // Responder al cliente (sin incluir la contraseña)
    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: {
        id: nuevoUsuario._id,
        nombreCompleto: nuevoUsuario.nombreCompleto,
        nombreFinca: nuevoUsuario.nombreFinca,
        correo: nuevoUsuario.correo
      }
    });

  } catch (error) {
    console.error('Error en registro:', error);
    
    // Manejar errores de validación de Mongoose
    if (error.name === 'ValidationError') {
      const mensajes = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: mensajes.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error al registrar el usuario'
    });
  }
});

// ===============================
// POST /api/login
// Iniciar sesión
// ===============================
router.post('/login', async (req, res) => {
  try {
    // Extraer datos del body
    const { correo, password } = req.body;

    // Validar que se recibieron los datos
    if (!correo || !password) {
      return res.status(400).json({
        success: false,
        message: 'Por favor ingresa tu correo y contraseña'
      });
    }

    // Buscar al usuario por correo
    const usuario = await Usuario.findOne({ correo: correo.toLowerCase() });
    if (!usuario) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    // Comparar la contraseña ingresada con la encriptada
    const esPasswordValido = await usuario.compararPassword(password);
    if (!esPasswordValido) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    // Respuesta exitosa
    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: {
        id: usuario._id,
        nombreCompleto: usuario.nombreCompleto,
        nombreFinca: usuario.nombreFinca,
        correo: usuario.correo
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      success: false,
      message: 'Error al iniciar sesión'
    });
  }
});

// Exportar el router
module.exports = router;
