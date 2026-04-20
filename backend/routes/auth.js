/**
 * ============================================================
 * RUTAS DE AUTENTICACIÓN - /api
 * ============================================================
 * 
 * Define los endpoints REST para el registro e inicio de sesión
 * de los usuarios (agricultores) en el sistema EcoArroz.
 * 
 * Endpoints:
 *  POST /api/registro          → Crea una nueva cuenta de usuario
 *  POST /api/login             → Autentica un usuario existente
 *  PUT  /api/auth/cambiar-password → Cambia la contraseña del usuario
 * 
 * Todas las respuestas siguen el formato estándar:
 *  { success: boolean, message: string, data?: object }
 * 
 * Nota: actualmente no se implementa JWT ni manejo de sesiones;
 * el frontend almacena los datos del usuario en estado local.
 */

const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// ─────────────────────────────────────────────────────────────
// POST /api/registro
// Registra un nuevo usuario en la base de datos
// ─────────────────────────────────────────────────────────────
router.post('/registro', async (req, res) => {
  try {
    // 1. Extraer los datos enviados desde el formulario de registro
    const { nombreCompleto, nombreFinca, correo, password } = req.body;

    // 2. Validar que los campos obligatorios estén presentes
    if (!nombreCompleto || !correo || !password) {
      return res.status(400).json({
        success: false,
        message: 'Por favor completa todos los campos obligatorios'
      });
    }

    // 3. Verificar que el correo no esté ya registrado
    //    (búsqueda case-insensitive convirtiendo a minúsculas)
    const usuarioExistente = await Usuario.findOne({ correo: correo.toLowerCase() });
    if (usuarioExistente) {
      return res.status(400).json({
        success: false,
        message: 'El correo electrónico ya está registrado'
      });
    }

    // 4. Crear la instancia del nuevo usuario
    //    (la contraseña se encriptará automáticamente en el middleware pre-save)
    const nuevoUsuario = new Usuario({
      nombreCompleto,
      nombreFinca: nombreFinca || null,
      correo,
      password
    });

    // 5. Persistir el usuario en MongoDB
    await nuevoUsuario.save();

    // 6. Responder con los datos públicos del usuario creado
    //    (nunca incluir la contraseña en la respuesta)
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
    
    // Capturar errores de validación de Mongoose y devolver mensajes legibles
    if (error.name === 'ValidationError') {
      const mensajes = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: mensajes.join(', ')
      });
    }

    // Error genérico del servidor (500)
    res.status(500).json({
      success: false,
      message: 'Error al registrar el usuario'
    });
  }
});

// ─────────────────────────────────────────────────────────────
// POST /api/login
// Autentica un usuario comparando correo y contraseña
// ─────────────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    // 1. Extraer credenciales del cuerpo de la petición
    const { correo, password } = req.body;

    // 2. Validar que se proporcionaron ambos campos
    if (!correo || !password) {
      return res.status(400).json({
        success: false,
        message: 'Por favor ingresa tu correo y contraseña'
      });
    }

    // 3. Buscar al usuario por correo (en minúsculas para consistencia)
    const usuario = await Usuario.findOne({ correo: correo.toLowerCase() });
    if (!usuario) {
      // Mensaje genérico para no revelar si el correo existe o no
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    // 4. Comparar la contraseña ingresada contra el hash almacenado (bcrypt)
    const esPasswordValido = await usuario.compararPassword(password);
    if (!esPasswordValido) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    // 5. Autenticación exitosa → devolver datos públicos del usuario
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

// ─────────────────────────────────────────────────────────────
// PUT /api/auth/cambiar-password
// Cambia la contraseña del usuario autenticado
// ─────────────────────────────────────────────────────────────
router.put('/cambiar-password', async (req, res) => {
  try {
    // 1. Extraer datos del cuerpo de la petición
    const { usuarioId, passwordActual, nuevaPassword } = req.body;

    // 2. Validar que todos los campos estén presentes
    if (!usuarioId || !passwordActual || !nuevaPassword) {
      return res.status(400).json({
        success: false,
        message: 'Por favor completa todos los campos'
      });
    }

    // 3. Validar longitud de la nueva contraseña
    if (nuevaPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'La nueva contraseña debe tener al menos 6 caracteres'
      });
    }

    // 4. Buscar al usuario por ID
    const usuario = await Usuario.findById(usuarioId);
    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    // 5. Verificar que la contraseña actual sea correcta
    const esPasswordValido = await usuario.compararPassword(passwordActual);
    if (!esPasswordValido) {
      return res.status(401).json({
        success: false,
        message: 'La contraseña actual es incorrecta'
      });
    }

    // 6. Verificar que la nueva contraseña sea diferente
    const esMismaPassword = await usuario.compararPassword(nuevaPassword);
    if (esMismaPassword) {
      return res.status(400).json({
        success: false,
        message: 'La nueva contraseña debe ser diferente a la actual'
      });
    }

    // 7. Actualizar la contraseña (el middleware pre-save la encriptará automáticamente)
    usuario.password = nuevaPassword;
    await usuario.save();

    // 8. Responder con éxito
    res.json({
      success: true,
      message: 'Contraseña actualizada correctamente'
    });

  } catch (error) {
    console.error('Error al cambiar contraseña:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'ID de usuario inválido'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error al cambiar la contraseña'
    });
  }
});

module.exports = router;
